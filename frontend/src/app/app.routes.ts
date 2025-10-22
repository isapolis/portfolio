import { Routes } from '@angular/router';

// Importamos los componentes standalone
import { AsistentesListComponent } from './components/asistentes/asistentes-list/asistentes-list.component';
import { AsistentesFormComponent } from './components/asistentes/asistentes-form/asistentes-form.component';
import { AsistentesViewComponent } from './components/asistentes/asistentes-view/asistentes-view.component';
import { AsistenciaBulkComponent } from './components/asistentes/asistencia-bulk/asistencia-bulk.component';
import { SubcomisionesListComponent } from './components/subcomisiones/subcomisiones-list/subcomisiones-list.component';
import { SubcomisionesFormComponent } from './components/subcomisiones/subcomisiones-form/subcomisiones-form.component';
import { SubcomisionesViewComponent } from './components/subcomisiones/subcomisiones-view/subcomisiones-view.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'asistentes', pathMatch: 'full' },

  // Asistentes → ✅ Orden corregido
  { path: 'asistentes', component: AsistentesListComponent },
  { path: 'asistentes/nuevo', component: AsistentesFormComponent },
  { path: 'asistentes/bulk', component: AsistenciaBulkComponent }, // ✅ ANTES de :id
  { path: 'asistentes/:id', component: AsistentesViewComponent },   // ✅ después

  // Subcomisiones
  { path: 'subcomisiones', component: SubcomisionesListComponent },
  { path: 'subcomisiones/nuevo', component: SubcomisionesFormComponent },
  { path: 'subcomisiones/:id', component: SubcomisionesViewComponent },

  // Ruta por defecto
  { path: '**', redirectTo: 'asistentes' }
];