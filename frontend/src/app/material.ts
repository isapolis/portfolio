import { importProvidersFrom } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

export const materialProviders = importProvidersFrom(
  MatToolbarModule,
  MatCardModule,
  MatButtonModule
);
