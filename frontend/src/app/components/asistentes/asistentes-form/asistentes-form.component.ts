// src/app/components/asistentes/asistentes-form/asistentes-form.component.ts
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { Asistente } from '../../../models/asistente.model';
import { SubComision } from '../../../models/subcomision.model';
import { SubcomisionService } from '../../../services/subcomision.service';

// ✅ Validador personalizado para celular (9 dígitos)
export function celularValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value as string)?.trim() || '';
    if (!value) return null; // opcional
    const valid = /^\d{9}$/.test(value);
    return valid ? null : { celularInvalido: true };
  };
}

// ✅ Validador personalizado para DNI (8 dígitos)
export function dniValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value as string)?.trim() || '';
    if (!value) return null; // opcional
    const valid = /^\d{8}$/.test(value);
    return valid ? null : { dniInvalido: true };
  };
}

export interface AsistentesFormDialogData {
  asistente?: Asistente;
}

@Component({
  selector: 'app-asistentes-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatDialogModule
  ],
  templateUrl: './asistentes-form.component.html',
  styleUrls: ['./asistentes-form.component.scss']
})
export class AsistentesFormComponent {
  private fb = inject(FormBuilder);
  private subcomisionService = inject(SubcomisionService);
  private dialogRef = inject(MatDialogRef<AsistentesFormComponent>);
  private data = inject<AsistentesFormDialogData>(MAT_DIALOG_DATA);

  subcomisiones = signal<SubComision[]>([]);
  editMode = !!this.data.asistente;

  form: FormGroup = this.fb.group({
    subComisionId: this.editMode ? [null] : [null, Validators.required],
    apellidos_nombres: ['', [Validators.required, Validators.minLength(2)]],
    responsables: [''],
    dni: ['', dniValidator()], // ✅ Validación de 8 dígitos
    celular: ['', celularValidator()], // ✅ Validación de 9 dígitos
    cargo: [''],
    comunidad_nativa: [''],
    distrito: [''],
    asistio: [false]
  });

  constructor() {
    this.loadSubcomisiones();    
  }

  loadSubcomisiones(): void {
    this.subcomisionService.getAll().subscribe({
      next: (data) => {
        //extrae solo id y nombre de cada subcomision
        const simple = data.map(sub => ({ id: sub.id, nombre: sub.nombre, activo: sub.activo }));
        this.subcomisiones.set(simple);

        if (this.data.asistente) {
          // ✅ Mapeo correcto: snake_case → camelCase
          this.form.patchValue({
            //subComisionId: this.data.asistente.sub_comision_id,
            apellidos_nombres: this.data.asistente.apellidos_nombres,
            responsables: this.data.asistente.responsables || '',
            dni: this.data.asistente.dni || '',
            celular: this.data.asistente.celular || '',
            cargo: this.data.asistente.cargo || '',
            comunidad_nativa: this.data.asistente.comunidad_nativa || '',
            distrito: this.data.asistente.distrito || '',
            asistio: this.data.asistente.asistio
          });
        }
      },
      error: (err) => console.error('Error al cargar subcomisiones:', err)
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const raw = this.form.value;
    const payload = {
      subComisionId: raw.subComisionId,
      apellidos_nombres: raw.apellidos_nombres.trim(),
      responsables: raw.responsables?.trim() || '',
      dni: raw.dni?.trim() || '',
      celular: raw.celular?.trim() || '',
      cargo: raw.cargo?.trim() || '',
      comunidad_nativa: raw.comunidad_nativa?.trim() || '',
      distrito: raw.distrito?.trim() || '',
      asistio: raw.asistio
    };

    this.dialogRef.close(payload);
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}