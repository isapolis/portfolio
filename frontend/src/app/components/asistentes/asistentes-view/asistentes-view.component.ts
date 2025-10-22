// src/app/components/asistentes/asistentes-view/asistentes-view.component.ts
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router'; // ✅ RouterLink eliminado
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AsistenteService } from '../../../services/asistente.service';
import { SubcomisionService } from '../../../services/subcomision.service';
import { Asistente } from '../../../models/asistente.model';
import { SubComision } from '../../../models/subcomision.model';
import { MatDialog } from '@angular/material/dialog';
import { AsistentesFormComponent } from '../asistentes-form/asistentes-form.component';

@Component({
  selector: 'app-asistentes-view',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
    // ✅ RouterLink eliminado (no se usa en template)
  ],
  templateUrl: './asistentes-view.component.html',
  styleUrls: ['./asistentes-view.component.scss']
})
export class AsistentesViewComponent {
  // ✅ router debe ser público para usarlo en el template
  protected router = inject(Router);
  private dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);
  private asistenteService = inject(AsistenteService);
  private subcomisionService = inject(SubcomisionService);
  private snackBar = inject(MatSnackBar);

  asistente = signal<Asistente | null>(null);
  subcomision = signal<SubComision | null>(null);
  loading = signal(true);

  constructor() {
    
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(id)) {
      this.router.navigate(['/asistentes']);
      return;
    }
    this.loadAsistente(id);
    
  }

  private loadAsistente(id: number): void {
    this.asistenteService.getById(id).subscribe({
      next: (asistente) => {
        this.asistente.set(asistente);
        if (asistente.sub_comision_id) {
          this.loadSubcomision(asistente.sub_comision_id);
        }
        this.loading.set(false);
      },
      error: () => {
        this.snackBar.open('Asistente no encontrado', 'Cerrar', { duration: 3000 });
        this.router.navigate(['/asistentes']);
      }
    });
  }

  private loadSubcomision(id: number): void {
    this.subcomisionService.getById(id).subscribe({
      next: (sub) => this.subcomision.set(sub),
      error: () => this.subcomision.set(null)
    });
  }

  volver(): void {
    this.router.navigate(['/asistentes']);
  }

  editarAsistente(): void {
    if (this.asistente()) {
      this.dialog.open(AsistentesFormComponent, {
        width: '600px',
        data: { asistente: this.asistente() }
      }).afterClosed().subscribe(resultado => {
        if (resultado) {
          this.loadAsistente(this.asistente()!.id); // recarga los datos
        }
      });
    }
  }
}