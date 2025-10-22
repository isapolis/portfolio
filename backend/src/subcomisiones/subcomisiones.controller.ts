import { Body, Controller, Delete, Get, Param, Post, Put, Query, Patch } from '@nestjs/common';
import { SubComisionesService } from './subcomisiones.service';
import { SubComision } from './subcomisiones.entity';
import { CreateSubComisionDto } from './dto/create-subcomision.dto';
import { UpdateSubComisionDto } from './dto/update-subcomision.dto';

@Controller('subcomisiones')
export class SubComisionesController {
  constructor(private readonly service: SubComisionesService) {}

  // Obtener todas (por defecto solo activas). ?includeInactive=true para incluir inactivas.
  @Get()
  findAll(@Query('includeInactive') includeInactive?: string): Promise<SubComision[]> {
    const include = includeInactive === 'true';
    return this.service.findAll(include);
  }

  // Obtener una subcomisión por ID (solo activas por defecto)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id));
  }

  // Crear
  @Post()
  create(@Body() dto: CreateSubComisionDto) {
    return this.service.create(dto);
  }

  // Actualizar (PUT mantiene compatibilidad)
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSubComisionDto) {
    return this.service.update(Number(id), dto);
  }

  // Soft-delete: marcar como inactiva
  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.service.remove(Number(id));
    return { message: 'SubComisión desactivada' };
  }

  // Restaurar (reactivar)
  @Patch(':id/restore')
  restore(@Param('id') id: string) {
    return this.service.restore(Number(id));
  }

  // (Opcional) borrado físico
  @Delete(':id/permanent')
  async hardDelete(@Param('id') id: string) {
    await this.service.hardDelete(Number(id));
    return { message: 'SubComisión eliminada permanentemente' };
  }
}
