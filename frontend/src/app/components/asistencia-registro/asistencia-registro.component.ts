// // src/app/components/asistencia-registro/asistencia-registro.component.ts
// import { Component, inject, signal, ViewChild, ElementRef } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatButtonModule } from '@angular/material/button';
// import { MatIconModule } from '@angular/material/icon';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { AsistenteService } from '../../services/asistente.service';
// import { Asistente } from '../../models/asistente.model';
// import { Subject } from 'rxjs';
// import { debounceTime } from 'rxjs/operators';

// @Component({
//   selector: 'app-asistencia-registro',
//   standalone: true,
//   imports: [
//     CommonModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatButtonModule,
//     MatIconModule
//   ],
//   templateUrl: './asistencia-registro.component.html',
//   styleUrls: ['./asistencia-registro.component.scss']
// })
// export class AsistenciaRegistroComponent {
//   private asistenteService = inject(AsistenteService);
//   private snackBar = inject(MatSnackBar);

//   @ViewChild('dniInput') dniInput!: ElementRef<HTMLInputElement>;

//   private dniSubject = new Subject<string>();
//   asistenteEncontrado = signal<Asistente | null>(null);
//   mensaje = signal<string | null>(null);
//   esExito = signal<boolean>(false);

//   constructor() {
//     this.dniSubject
//       .pipe(debounceTime(100)) // lectores suelen enviar rápido
//       .subscribe(dni => this.buscarAsistente(dni));
//   }

//   onDniInput(value: string): void {
//     const cleanDni = value.trim();
//     if (/^\d{8,9}$/.test(cleanDni)) {
//       this.dniSubject.next(cleanDni);
//     } else if (cleanDni === '') {
//       this.limpiar();
//     }
//   }

//   private buscarAsistente(dni: string): void {
//     this.asistenteService.getAll().subscribe({
//       next: (asistentes) => {
//         const coincidencias = asistentes.filter(a => a.dni === dni);
//         if (coincidencias.length === 1) {
//           const asistente = coincidencias[0];
//           this.asistenteEncontrado.set(asistente);
//           if (asistente.asistio) {
//             this.mostrarMensaje('Ya se registró su asistencia', false);
//           } else {
//             this.mostrarMensaje('Asistente encontrado. Confirma para registrar.', true);
//           }
//         } else if (coincidencias.length > 1) {
//           this.mostrarMensaje('Múltiples asistentes con ese DNI', false);
//           this.asistenteEncontrado.set(null);
//         } else {
//           this.mostrarMensaje('Asistente no encontrado', false);
//           this.asistenteEncontrado.set(null);
//         }
//       },
//       error: () => {
//         this.mostrarMensaje('Error al buscar asistente', false);
//         this.asistenteEncontrado.set(null);
//       }
//     });
//   }

//   registrarAsistencia(asistente: Asistente): void {
//     this.asistenteService.actualizarAsistencia(asistente.id, true).subscribe({
//     next: () => {
//       this.mostrarMensaje('Asistencia registrada correctamente', true);
//       this.asistenteEncontrado.set({ ...asistente, asistio: true });
//       this.limpiarInput();
//     },
//     error: () => {
//       this.mostrarMensaje('Error al registrar asistencia', false);
//     }
//   });
// }

//   private mostrarMensaje(texto: string, exito: boolean): void {
//     this.mensaje.set(texto);
//     this.esExito.set(exito);
//     // Auto-ocultar después de 3 segundos
//     setTimeout(() => {
//       if (exito) this.limpiar();
//     }, 3000);
//   }

//   private limpiar(): void {
//     this.asistenteEncontrado.set(null);
//     this.mensaje.set(null);
//     this.limpiarInput();
//   }

//   private limpiarInput(): void {
//     if (this.dniInput) {
//       this.dniInput.nativeElement.value = '';
//       // Opcional: volver a enfocar
//       setTimeout(() => this.dniInput.nativeElement.focus(), 100);
//     }
//   }
// }