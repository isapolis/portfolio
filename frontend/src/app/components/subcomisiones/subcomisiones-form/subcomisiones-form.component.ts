// src/app/components/subcomisiones/subcomisiones-form/subcomisiones-form.component.ts
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { SubComision } from '../../../models/subcomision.model';

export interface SubcomisionesFormDialogData {
  subcomision?: SubComision; // undefined = crear, defined = editar
}

@Component({
  selector: 'app-subcomisiones-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatDialogModule
  ],
  templateUrl: './subcomisiones-form.component.html',
  styleUrls: ['./subcomisiones-form.component.scss']
})
export class SubcomisionesFormComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<SubcomisionesFormComponent>);
  private data = inject<SubcomisionesFormDialogData>(MAT_DIALOG_DATA);

  editMode = !!this.data.subcomision;

  form: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    activo: [true]
  });

  constructor() {
    if (this.data.subcomision) {
      this.form.patchValue({
        nombre: this.data.subcomision.nombre,
        activo: this.data.subcomision.activo
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const rawNombre = this.form.value.nombre as string;
    const nombre = rawNombre.trim();

    if (!nombre) {
      this.form.get('nombre')?.setErrors({ required: true });
      return;
    }

    // ✅ Solo enviamos nombre (activo se maneja en backend)
    // Opcional: si quieres enviar activo, asegúrate de que sea boolean
    const payload = {
      nombre: nombre,
      // activo: this.form.value.activo  // ← opcional, pero si lo envías, debe ser boolean
    };

    this.dialogRef.close(payload);
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}