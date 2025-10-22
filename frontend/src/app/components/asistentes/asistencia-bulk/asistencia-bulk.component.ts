// src/app/components/asistentes/asistencia-bulk/asistencia-bulk.component.ts
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AsistenteService } from '../../../services/asistente.service';
import * as XLSX from 'xlsx';

interface AsistenteBulk {
  apellidos_nombres: string;
  dni?: string;
  celular?: string;
  cargo?: string;
  comunidad_nativa?: string;
  distrito?: string;
  asistio?: boolean;
  subComisionId?: number;
}

@Component({
  selector: 'app-asistencia-bulk',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './asistencia-bulk.component.html',
  styleUrls: ['./asistencia-bulk.component.scss']
})
export class AsistenciaBulkComponent {
  private asistenteService = inject(AsistenteService);
  private snackBar = inject(MatSnackBar);

  file = signal<File | null>(null);
  preview = signal<AsistenteBulk[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    // Acepta CSV, XLSX, XLS
    const validExtensions = ['.csv', '.xlsx', '.xls'];
    const fileExt = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!validExtensions.includes(fileExt)) {
      this.snackBar.open('Formato no soportado. Use .csv, .xlsx o .xls', 'Cerrar', { duration: 3000 });
      return;
    }

    this.file.set(file);
    this.parseFile(file);
  }

  private parseFile(file: File): void {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });

        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        if (jsonData.length < 2) {
          throw new Error('El archivo debe tener encabezados y al menos una fila de datos');
        }

        const headers: string[] = jsonData[0].map((h: any) => String(h).trim());
        const required = ['apellidos_nombres'];
        if (!required.every(h => headers.includes(h))) {
          throw new Error('Falta la columna obligatoria: apellidos_nombres');
        }

        const result: AsistenteBulk[] = [];
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i];
          if (!row || row.length === 0) continue;

          const item: AsistenteBulk = { apellidos_nombres: '' };

          headers.forEach((header, idx) => {
            const rawValue = row[idx];
            const value = rawValue != null ? String(rawValue).trim() : '';

            switch (header) {
              case 'apellidos_nombres':
                item.apellidos_nombres = value;
                break;
              case 'dni':
                item.dni = value || undefined;
                break;
              case 'celular':
                item.celular = value || undefined;
                break;
              case 'cargo':
                item.cargo = value || undefined;
                break;
              case 'comunidad_nativa':
                item.comunidad_nativa = value || undefined;
                break;
              case 'distrito':
                item.distrito = value || undefined;
                break;
              case 'subComisionId':
                const num = Number(value);
                item.subComisionId = isNaN(num) ? undefined : num;
                break;
              case 'asistio':
                item.asistio = value.toLowerCase() === 'true' || value === '1';
                break;
            }
          });

          if (item.apellidos_nombres) {
            result.push(item);
          }
        }

        this.preview.set(result);
        this.error.set(null);
      } catch (err) {
        console.error('Error al procesar el archivo:', err);
        this.snackBar.open('Error al leer el archivo. Verifique el formato.', 'Cerrar', { duration: 3000 });
        this.error.set('Formato de archivo inválido');
      }
    };
    reader.readAsArrayBuffer(file);
  }

  onSubmit(): void {
    const data = this.preview();
    if (data.length === 0) return;

    this.loading.set(true);
    this.asistenteService.createBulk(data).subscribe({
      next: () => {
        this.snackBar.open(`Se registraron ${data.length} asistentes correctamente`, 'Cerrar', { duration: 4000 });
        this.reset();
      },
      error: (err) => {
        console.error('Error bulk:', err);
        this.snackBar.open('Error al registrar asistentes', 'Cerrar', { duration: 3000 });
        this.loading.set(false);
      }
    });
  }

  reset(): void {
    this.file.set(null);
    this.preview.set([]);
    this.loading.set(false);
    this.error.set(null);
    const input = document.getElementById('csvFile') as HTMLInputElement;
    if (input) input.value = '';
  }

  downloadTemplate(): void {
    // Genera un archivo Excel básico (puedes mejorar esto con SheetJS si lo deseas)
    const csvContent = `apellidos_nombres,dni,celular,cargo,comunidad_nativa,distrito,subComisionId,asistio\n"Apellido Nombre","12345678","987654321","Cargo","Comunidad","Distrito",1,false`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'plantilla_asistentes.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}