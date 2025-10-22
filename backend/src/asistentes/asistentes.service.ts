import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, QueryFailedError, Repository } from 'typeorm';
import { Asistente } from './asistentes.entity';
import { SubComision } from '../subcomisiones/subcomisiones.entity';
import { CreateAsistenteDto } from './dto/create-asistente.dto';

@Injectable()
export class AsistentesService {
  constructor(
    @InjectRepository(Asistente)
    private readonly asistenteRepo: Repository<Asistente>,

    @InjectRepository(SubComision)
    private readonly subComisionRepo: Repository<SubComision>,
  ) {}

  // 🔹 Mapeo de entidad a DTO
  private mapToDto(asistente: Asistente): CreateAsistenteDto {
    return {
      subComisionId: asistente.subComision?.id,
      subComisionNombre: asistente.subComision?.nombre ?? undefined,
      apellidos_nombres: asistente.apellidos_nombres,
      dni: asistente.dni,
      celular: asistente.celular,
      cargo: asistente.cargo,
      comunidad_nativa: asistente.comunidad_nativa,
      distrito: asistente.distrito,
      responsables: asistente.responsables,
      asistio: asistente.asistio,
      // fecha_registro: asistente.fecha_registro, // si lo necesitas
    };
  }

  // 🔹 Obtener todos los asistentes (con su subcomisión)
  async findAll(): Promise<Asistente[]> {
    return this.asistenteRepo.find({
      relations: ['subComision'],
      order: { id: 'ASC' },
    });
  }

  // 🔹 Obtener un asistente por ID
  async findOne(id: number): Promise<Asistente> {
    const asistente = await this.asistenteRepo.findOne({
      where: { id },
      relations: ['subComision'],
    });
    if (!asistente) {
      throw new NotFoundException(`Asistente con ID ${id} no encontrado`);
    }
    return asistente;
  }

  // 🔹 Crear un nuevo asistente
  async create(data: any): Promise<Asistente> {
    const asistente = new Asistente();

    asistente.apellidos_nombres = data.apellidos_nombres;
    asistente.dni = data.dni;
    asistente.celular = data.celular;
    asistente.cargo = data.cargo;
    asistente.comunidad_nativa = data.comunidad_nativa;
    asistente.distrito = data.distrito;
    asistente.responsables = data.responsables;
    asistente.asistio = data.asistio ?? false;

    // 🔸 Vincular subcomisión si existe
    if (data.subComisionId) {
      const subComision = await this.subComisionRepo.findOne({
        where: { id: data.subComisionId }
      });

      if (!subComision) {
        throw new NotFoundException(
          `SubComisión con ID ${data.subCComisionId} no encontrada`,
        );
      }

      asistente.subComision = subComision;
    }

    return this.asistenteRepo.save(asistente);
  }

  // 🔹 Actualizar un asistente existente
  async update(id: number, data: any): Promise<Asistente> {
    const asistente = await this.findOne(id);

    Object.assign(asistente, {
      apellidos_nombres: data.apellidos_nombres ?? asistente.apellidos_nombres,
      dni: data.dni ?? asistente.dni,
      celular: data.celular ?? asistente.celular,
      cargo: data.cargo ?? asistente.cargo,
      comunidad_nativa: data.comunidad_nativa ?? asistente.comunidad_nativa,
      distrito: data.distrito ?? asistente.distrito,
      responsables: data.responsables ?? asistente.responsables,
      asistio: data.asistio ?? asistente.asistio,
    });

    // 🔸 Si se cambia la subcomisión
    if (data.subComisionId) {
      const subComision = await this.subComisionRepo.findOne({
        where: { id: data.subComisionId },
      });

      if (!subComision) {
        throw new NotFoundException(
          `SubComisión con ID ${data.subComisionId} no encontrada`,
        );
      }

      asistente.subComision = subComision;
    }

    return this.asistenteRepo.save(asistente);
  }

  async updateAsistencia(id: number, asistio: boolean): Promise<Asistente> {
    const asistente = await this.findOne(id);
    asistente.asistio = asistio;
    return this.asistenteRepo.save(asistente);
  }

  // 🔹 Eliminar un asistente
  async remove(id: number): Promise<void> {
    const asistente = await this.findOne(id);
    await this.asistenteRepo.remove(asistente);
  }

  async createBulk(asistentesData: any[]): Promise<Asistente[]> {
    if (!asistentesData || asistentesData.length === 0) {
      throw new BadRequestException('El arreglo de asistentes no puede estar vacío');
    }

    // ✅ Paso 1: Extraer todos los subComisionId únicos para cargar en un solo query
    const subComisionIds = [
      ...new Set(
        asistentesData
          .map(a => a.subComisionId)
          .filter(id => id !== undefined && id !== null)
      )
    ];

    // ✅ Paso 2: Cargar todas las subcomisiones existentes
    const subComisionesMap = new Map<number, SubComision>();
    if (subComisionIds.length > 0) {
      const subComisiones = await this.subComisionRepo.findBy({ id: In(subComisionIds) });
      for (const sub of subComisiones) {
        subComisionesMap.set(sub.id, sub);
      }

      // ✅ Paso 3: Validar que todas las subcomisiones existan
      for (const id of subComisionIds) {
        if (!subComisionesMap.has(id)) {
          throw new NotFoundException(`SubComisión con ID ${id} no encontrada`);
        }
      }
    }

    // ✅ Paso 4: Crear asistentes con la relación completa
    const asistentesToSave = asistentesData.map(data => {
      const asistente = this.asistenteRepo.create({
        responsables: data.responsables,
        apellidos_nombres: data.apellidos_nombres,
        dni: data.dni,
        celular: data.celular,
        cargo: data.cargo,
        comunidad_nativa: data.comunidad_nativa,
        distrito: data.distrito,
        asistio: data.asistio ?? false,
        // ✅ No asignamos subComisionId, sino la entidad
      });

      if (data.subComisionId !== undefined && data.subComisionId !== null) {
        const subComision = subComisionesMap.get(data.subComisionId);
        if (!subComision) {
          // Esto no debería pasar por la validación previa, pero por seguridad:
          throw new NotFoundException(`SubComisión con ID ${data.subComisionId} no encontrada`);
        }
        asistente.subComision = subComision; // ✅ Asignación correcta
      }

      return asistente;
    });

    try {
      return await this.asistenteRepo.save(asistentesToSave);
    } catch (error) {
      if (error instanceof QueryFailedError) {
        throw new BadRequestException('Error al guardar los asistentes');
      }
      throw error;
    }
  }


}
