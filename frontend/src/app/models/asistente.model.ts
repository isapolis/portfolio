export interface Asistente {
  id: number;
  sub_comision_id: number;
  responsables: string; // lista de nombres como string
  apellidos_nombres: string;
  dni: string | null;
  celular: string | null;
  cargo: string | null;
  comunidad_nativa: string | null;
  distrito: string | null;
  asistio: boolean;
  fecha_registro: string; // ISO string desde el backend
}