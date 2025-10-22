// src/app/components/asistentes/asistentes-list/asistentes-list.component.ts
import { Component, inject, signal, computed, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { AsistenteService } from '../../../services/asistente.service';
import { SubcomisionService } from '../../../services/subcomision.service';
import { Asistente } from '../../../models/asistente.model';
import { SubComision } from '../../../models/subcomision.model';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { AsistentesFormComponent } from '../asistentes-form/asistentes-form.component';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

// ✅ Interfaz expandida (mantenida)
interface AsistenteConSubcomision extends Asistente {
  subcomisionNombre: string | null;
}


@Component({
  selector: 'app-asistentes-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    AsistentesFormComponent,
    ConfirmDialogComponent
  ],
  templateUrl: './asistentes-list.component.html',
  styleUrls: ['./asistentes-list.component.scss']
})
export class AsistentesListComponent {
  private asistenteService = inject(AsistenteService);
  private subcomisionService = inject(SubcomisionService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;

  private asistentesRaw = signal<Asistente[]>([]);
  private subcomisiones = signal<SubComision[]>([]);
  
  // Señal derivada con subcomisión (para tabla)
  asistentesConSubcomision = computed<AsistenteConSubcomision[]>(() => {
    const subMap = new Map<number, string>();
    this.subcomisiones().forEach(sub => subMap.set(sub.id, sub.nombre));
    return this.asistentesRaw().map(asistente => ({
      ...asistente,
      subcomisionNombre: asistente.sub_comision_id ? subMap.get(asistente.sub_comision_id) || null : null
    }));
  });

  // ✅ Búsqueda opera sobre los datos crudos
  searchTerm = signal('');
  asistentesFiltrados = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.asistentesConSubcomision();

    return this.asistentesConSubcomision().filter(a =>
      (a.dni && a.dni.toLowerCase().includes(term)) ||
      a.apellidos_nombres.toLowerCase().includes(term)
    );
  });

  displayedColumns = ['id', 'apellidos_nombres', 'dni', 'comunidad_nativa', 'cargo', 'asistio', 'acciones'];

  private searchSubject = new Subject<string>();

  constructor() {
    this.loadAsistentes();
    this.loadSubcomisiones();

    this.searchSubject
      .pipe(debounceTime(300))
      .subscribe(term => {
        this.searchTerm.set(term);
        this.handleBarcodeScan(term);
      });
  }

  ngAfterViewInit() {
    // Opcional: enfocar el campo al cargar (útil para lectores de barras)
    // this.searchInput.nativeElement.focus();
  }

  loadAsistentes() {
    this.asistenteService.getAll().subscribe({
      next: (data) => this.asistentesRaw.set(data),
      error: () => this.snackBar.open('Error cargando asistentes', 'Cerrar', { duration: 3000 })
    });
  }

  loadSubcomisiones() {
    this.subcomisionService.getAll().subscribe({
      next: (data) => this.subcomisiones.set(data),
      error: () => this.snackBar.open('Error cargando subcomisiones', 'Cerrar', { duration: 3000 })
    });
  }

  onSearch(value: string): void {
    this.searchSubject.next(value);
  }

  clearSearch(): void {
    this.searchSubject.next('');
  }

  handleBarcodeScan(term: string): void {
      const cleanTerm = term.trim();
      if (/^\d{8,9}$/.test(cleanTerm)) {
        const coincidencias = this.asistentesRaw().filter(a => a.dni === cleanTerm);
        if (coincidencias.length === 1) {
          const asistente = coincidencias[0];
          if (!asistente.asistio) {
            this.toggleAsistencia(asistente); // ✅ más simple
          } else {
            this.snackBar.open('Ya asistió', 'Cerrar', { duration: 3000 });
          }
        }
      }
  }

  toggleAsistencia(asistente: Asistente): void {
    if (asistente.asistio) {
      // Ya asistió → preguntar si desea revertir
      const dialogRef = this.dialog.open(ConfirmDialogComponent, {
        width: '350px',
        data:{ mensaje: '¿Desea marcar al asistente como NO asistente?' }
      });

      dialogRef.afterClosed().subscribe(confirm => {
        if (confirm) {
          this.asistenteService.toggleAsistencia(asistente.id, false).subscribe({
            next: (updated) => this.actualizarLocal(updated),
            error: () => this.snackBar.open('Error al anular asistencia', 'Cerrar', { duration: 3000 })
          });
        }
      });
    } else {
      // No ha asistido → marcar como asistió sin confirmación
      this.asistenteService.toggleAsistencia(asistente.id, true).subscribe({
        next: (updated) => this.actualizarLocal(updated),
        error: () => this.snackBar.open('Error al registrar asistencia', 'Cerrar', { duration: 3000 })
      });
    }
  }

  private actualizarLocal(updated: Asistente): void {
    const current = this.asistentesRaw();
    const index = current.findIndex(a => a.id === updated.id);
    if (index !== -1) {
      current[index] = updated;
      this.asistentesRaw.set([...current]);
    }
    this.snackBar.open(
      updated.asistio ? 'Asistencia registrada' : 'Asistencia anulada',
      'Cerrar',
      { duration: 2000 }
    );
  }

  verDetalle(id: number) {
    this.router.navigate(['/asistentes', id]);
  }

  abrirFormulario(asistente?: Asistente): void {
    const dialogRef = this.dialog.open(AsistentesFormComponent, {
      width: '600px',
      data: { asistente }
    });

    dialogRef.afterClosed().subscribe((resultado: Asistente | null) => {
      if (!resultado) return;

      if (asistente) {
        this.asistenteService.update(asistente.id, resultado).subscribe({
          next: () => {
            this.snackBar.open('Asistente actualizado correctamente', 'Cerrar', { duration: 3000 });
            this.loadAsistentes();
          },
          error: () => this.snackBar.open('Error al actualizar', 'Cerrar', { duration: 3000 })
        });
      } else {
        this.asistenteService.create(resultado).subscribe({
          next: () => {
            this.snackBar.open('Asistente registrado correctamente', 'Cerrar', { duration: 3000 });
            this.loadAsistentes();
          },
          error: () => this.snackBar.open('Error al registrar', 'Cerrar', { duration: 3000 })
        });
      }
    });
  }

  eliminar(id: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { mensaje: '¿Deseas eliminar este asistente?' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.asistenteService.delete(id).subscribe({
          next: () => {
            this.snackBar.open('Asistente eliminado correctamente', 'Cerrar', { duration: 3000 });
            this.loadAsistentes();
          },
          error: () => this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 })
        });
      }
    });
  }
}

