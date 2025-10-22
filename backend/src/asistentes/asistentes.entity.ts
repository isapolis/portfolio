import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { SubComision } from '../subcomisiones/subcomisiones.entity';

@Entity({ name: 'asistentes' })
export class Asistente {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => SubComision, (sub) => sub.asistentes, { nullable: true, onDelete: 'SET NULL', eager: true })
  @JoinColumn({ name: 'sub_comision_id' }) // 👈 Coincide EXACTAMENTE con la columna en la DB
  subComision: SubComision;

  @Column({ type: 'varchar', length: 500, nullable: true })
  responsables?: string;

  @Column({ type: 'varchar', length: 200 })
  apellidos_nombres: string;

  @Column({ type: 'varchar', length: 10, nullable: true })
  dni?: string;

  @Column({ type: 'varchar', length: 15, nullable: true })
  celular?: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  cargo?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  comunidad_nativa?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  distrito?: string;

  @Column({ type: 'boolean', default: false })
  asistio: boolean;

  @CreateDateColumn({ name: 'fecha_registro', type: 'timestamp' })
  fecha_registro: Date;
}
