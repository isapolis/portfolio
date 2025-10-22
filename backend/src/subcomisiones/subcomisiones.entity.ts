import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Asistente } from '../asistentes/asistentes.entity';

@Entity({ name: 'sub_comisiones' })
export class SubComision {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  nombre: string;

  // nuevo campo de estado (activo/inactivo)
  @Column({ type: 'boolean', default: true })
  activo: boolean;

  @OneToMany(() => Asistente, (asistente) => asistente.subComision)
  asistentes?: Asistente[];
}
