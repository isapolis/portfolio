// src/asistentes/dto/create-bulk-asistentes.dto.ts
import { IsString, IsOptional, IsBoolean, IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class CreateAsistenteBulkItemDto {
  @IsString()
  @IsOptional()
  responsables?: string;

  @IsString()
  apellidos_nombres: string;

  @IsString()
  @IsOptional()
  dni?: string;

  @IsString()
  @IsOptional()
  celular?: string;

  @IsString()
  @IsOptional()
  cargo?: string;

  @IsString()
  @IsOptional()
  comunidad_nativa?: string;

  @IsString()
  @IsOptional()
  distrito?: string;

  @IsBoolean()
  @IsOptional()
  asistio?: boolean;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  subComisionId?: number;
}

export class CreateBulkAsistentesDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateAsistenteBulkItemDto)
  asistentes: CreateAsistenteBulkItemDto[];
}