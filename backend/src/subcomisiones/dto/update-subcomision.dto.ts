import { PartialType } from '@nestjs/mapped-types';
import { CreateSubComisionDto } from './create-subcomision.dto';

export class UpdateSubComisionDto extends PartialType(CreateSubComisionDto) {}
