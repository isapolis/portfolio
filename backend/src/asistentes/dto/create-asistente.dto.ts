import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Length } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateAsistenteDto {
  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  subComisionId: number;

  @IsOptional()
  @IsString()
  subComisionNombre?: string; // campo adicional para facilitar respuestas

  @IsOptional()
  @IsString()
  responsables?: string;

  @IsString()
  @IsNotEmpty({ message: 'El campo apellidos_nombres es obligatorio.' })
  @Transform(({ value }) => (value === '' ? undefined : value))
  apellidos_nombres: string;

  @IsOptional()
  @IsString()
  @Length(8, 10, { message: 'El DNI debe tener entre 8 y 10 dígitos.' })
  @Transform(({ value }) => (value === '' ? undefined : value))
  dni?: string;

  @IsOptional()
  @IsString()
  @Length(9, 15, { message: 'El número de celular debe tener entre 9 y 15 dígitos.' })
  @Transform(({ value }) => (value === '' ? undefined : value))
  celular?: string;

  @IsOptional()
  @IsString()
  cargo?: string;

  @IsOptional()
  @IsString()
  comunidad_nativa?: string;

  @IsOptional()
  @IsString()
  distrito?: string;

  @IsOptional()
  @IsBoolean()
  @Type(() => Boolean)
  asistio?: boolean;
}
