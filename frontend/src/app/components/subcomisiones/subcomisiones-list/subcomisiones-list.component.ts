// src/app/components/subcomisiones/subcomisiones-list/subcomisiones-list.component.ts
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { SubcomisionService } from '../../../services/subcomision.service';
import { SubComision } from '../../../models/subcomision.model';
import { SubcomisionesFormComponent } from '../subcomisiones-form/subcomisiones-form.component';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-subcomisiones-list',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatSnackBarModule,
    SubcomisionesFormComponent,
    ConfirmDialogComponent,
    MatCardModule
  ],
  templateUrl: './subcomisiones-list.component.html',
  styleUrls: ['./subcomisiones-list.component.scss']
})
export class SubcomisionesListComponent {
  private subcomisionService = inject(SubcomisionService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  subcomisiones = signal<SubComision[]>([]);
  loading = signal(false);

  constructor() {
    this.loadSubcomisiones();
  }

  loadSubcomisiones(): void {
    this.loading.set(true);
    this.subcomisionService.getAll().subscribe({
      next: (data) => this.subcomisiones.set(data),
      error: () => this.snackBar.open('Error al cargar subcomisiones', 'Cerrar', { duration: 3000 }),
      complete: () => this.loading.set(false),
    });
  }

  abrirFormulario(subcomision?: SubComision): void {
    const dialogRef = this.dialog.open(SubcomisionesFormComponent, {
      width: '500px',
      data: { subcomision }
    });

    dialogRef.afterClosed().subscribe((resultado: { nombre: string; activo: boolean } | null) => {
      if (!resultado) return;

      // ✅ Sanitizar nombre
      const nombre = resultado.nombre.trim();
      if (!nombre) {
        this.snackBar.open('El nombre no puede estar vacío', 'Cerrar', { duration: 3000 });
        return;
      }

      if (subcomision) {
        // ✅ Edición: envía nombre y activo
        this.subcomisionService.update(subcomision.id, { nombre, activo: resultado.activo }).subscribe({
          next: () => {
            this.snackBar.open('Subcomisión actualizada', 'Cerrar', { duration: 3000 });
            this.loadSubcomisiones();
          },
          error: () => this.snackBar.open('Error al actualizar', 'Cerrar', { duration: 3000 })
        });
      } else {
        // ✅ Creación: SOLO envía nombre (activo lo maneja el backend)
        this.subcomisionService.create({ nombre }).subscribe({
          next: () => {
            this.snackBar.open('Subcomisión creada', 'Cerrar', { duration: 3000 });
            this.loadSubcomisiones();
          },
          error: () => this.snackBar.open('Error al crear', 'Cerrar', { duration: 3000 })
        });
      }
    });
  }

  delete(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { mensaje: '¿Deseas eliminar esta subcomisión?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.subcomisionService.delete(id).subscribe({
          next: () => {
            this.snackBar.open('Subcomisión eliminada', 'Cerrar', { duration: 3000 });
            this.loadSubcomisiones();
          },
          error: () => this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 })
        });
      }
    });
  }
}