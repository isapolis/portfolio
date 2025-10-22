import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubComision } from './subcomisiones.entity';
import { CreateSubComisionDto } from './dto/create-subcomision.dto';
import { UpdateSubComisionDto } from './dto/update-subcomision.dto';

@Injectable()
export class SubComisionesService {
  constructor(
    @InjectRepository(SubComision)
    private readonly subComRepo: Repository<SubComision>,
  ) {}

  // Listar (por defecto solo activas). includeInactive = true devuelve todas
  async findAll(includeInactive = false): Promise<SubComision[]> {
    if (includeInactive) {
      return this.subComRepo.find({ relations: ['asistentes'], order: { id: 'ASC' } });
    }
    return this.subComRepo.find({
      where: { activo: true },
      relations: ['asistentes'],
      order: { id: 'ASC' },
    });
  }

  // Buscar por ID. Por defecto busca solo activas; si includeInactive=true, busca cualquiera
  async findOne(id: number, includeInactive = false): Promise<SubComision> {
    const where = includeInactive ? { id } : { id, activo: true };
    const sub = await this.subComRepo.findOne({ where, relations: ['asistentes'] });
    if (!sub) {
      throw new NotFoundException(`SubComision id=${id} no encontrada`);
    }
    return sub;
  }

  // Crear (activo por defecto)
  async create(dto: CreateSubComisionDto): Promise<SubComision> {
    const nuevo = this.subComRepo.create({
      ...dto,
      activo: dto['activo'] ?? true,
    });
    return this.subComRepo.save(nuevo);
  }

  // Actualizar (permite cambiar nombre y/o activo)
  async update(id: number, dto: UpdateSubComisionDto): Promise<SubComision> {
    // permitimos actualizar incluso si está inactiva (includeInactive = true)
    const subExis = await this.findOne(id, true);
    Object.assign(subExis, dto);
    return this.subComRepo.save(subExis);
  }

  // Soft-delete: marcar como inactiva
  async remove(id: number): Promise<void> {
    const sub = await this.findOne(id, true); // buscar incluso si ya está inactiva
    if (!sub.activo) return; // ya inactiva -> nada que hacer
    sub.activo = false;
    await this.subComRepo.save(sub);
  }

  // Restaurar (reactivar)
  async restore(id: number): Promise<SubComision> {
    const sub = await this.findOne(id, true);
    if (sub.activo) return sub; // ya activa
    sub.activo = true;
    return this.subComRepo.save(sub);
  }

  // (Opcional) borrado físico - Úsalo con precaución
  async hardDelete(id: number): Promise<void> {
    await this.subComRepo.delete(id);
  }
}
