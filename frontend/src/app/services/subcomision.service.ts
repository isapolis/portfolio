import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SubComision } from '../models/subcomision.model';

@Injectable({
  providedIn: 'root'
})
export class SubcomisionService {
  private apiUrl = 'http://192.168.63.48:3000/api/subcomisiones';

  constructor(private http: HttpClient) {}

  getAll(): Observable<SubComision[]> {
    return this.http.get<SubComision[]>(this.apiUrl);
  }

  getById(id: number): Observable<SubComision> {
    return this.http.get<SubComision>(`${this.apiUrl}/${id}`);
  }

  create(subcomision: Omit<SubComision, 'id'>): Observable<SubComision> {
    return this.http.post<SubComision>(this.apiUrl, subcomision);
  }

  update(id: number, subcomision: Partial<SubComision>): Observable<SubComision> {
    return this.http.put<SubComision>(`${this.apiUrl}/${id}`, subcomision);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}