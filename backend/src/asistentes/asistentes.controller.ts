import { Body, Controller, Delete, Get, Param, Post, Put, ParseIntPipe, HttpCode, HttpStatus, Patch } from '@nestjs/common';
import { AsistentesService } from './asistentes.service';
import { CreateAsistenteDto } from './dto/create-asistente.dto';
import { UpdateAsistenteDto } from './dto/update-asistente.dto';
import { Asistente } from './asistentes.entity';
import { CreateBulkAsistentesDto } from './dto/create-bulk-asistentes.dto';

@Controller('asistentes')
export class AsistentesController {
  constructor(private readonly asistentesService: AsistentesService) {}

  // ✅ Obtener todos los asistentes
  @Get()
  async findAll(): Promise<Asistente[]> {
    return this.asistentesService.findAll();
  }

  // ✅ Obtener un asistente por ID
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Asistente> {
    return this.asistentesService.findOne(id);
  }

  // ✅ Crear un nuevo asistente con validación de DTO
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createAsistenteDto: CreateAsistenteDto,
  ): Promise<Asistente> {
    return this.asistentesService.create(createAsistenteDto);
  }

  // ✅ Actualizar un asistente existente
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAsistenteDto: UpdateAsistenteDto,
  ): Promise<Asistente> {
    return this.asistentesService.update(id, updateAsistenteDto);
  }

  // ✅ Actualizar solo el campo de asistencia
  @Patch(':id/asistencia')
  async updateAsistencia(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { asistio: boolean },
  ): Promise<Asistente> {
    return this.asistentesService.updateAsistencia(id, body.asistio);
  }

  // ✅ Eliminar un asistente (eliminación real)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.asistentesService.remove(id);
  }

  @Post('bulk')
  @HttpCode(HttpStatus.CREATED)
  async createBulk(@Body() createBulkDto: CreateBulkAsistentesDto): Promise<Asistente[]> {
    return this.asistentesService.createBulk(createBulkDto.asistentes);
}


}