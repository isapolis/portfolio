import { IsNotEmpty, IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateSubComisionDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsOptional()
  @IsBoolean()
  activo?: boolean; // opcional, por defecto true
}
