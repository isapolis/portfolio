import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Asistente } from '../models/asistente.model';

@Injectable({
  providedIn: 'root'
})
export class AsistenteService {
  private apiUrl = 'http://192.168.63.48:3000/api/asistentes';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Asistente[]> {
    return this.http.get<Asistente[]>(this.apiUrl);
  }

  getById(id: number): Observable<Asistente> {
    return this.http.get<Asistente>(`${this.apiUrl}/${id}`);
  }

  create(asistente: Omit<Asistente, 'id' | 'fecha_registro'>): Observable<Asistente> {
    return this.http.post<Asistente>(this.apiUrl, asistente);
  }

  update(id: number, asistente: Partial<Asistente>): Observable<Asistente> {
    return this.http.put<Asistente>(`${this.apiUrl}/${id}`, asistente);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Método SOLO para actualizar la asistencia
  toggleAsistencia(id: number, asistio: boolean): Observable<Asistente> {
    return this.http.patch<Asistente>(`${this.apiUrl}/${id}/asistencia`, { asistio });
  }

  createBulk(asistentes: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl}/bulk`, { asistentes });
  }

}