import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { ApiService } from '../../../core/api.service';
import { Note } from '../../../core/models/note.model';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private readonly path = '/api/notes';
  private cache$ = new BehaviorSubject<Note[] | null>(null);

  constructor(private api: ApiService) {}

  getAll(forceRefresh = false): Observable<Note[]> {
    if (!forceRefresh && this.cache$.value) {
      return this.cache$.asObservable() as Observable<Note[]>;
    }
    return this.api.get<Note[]>(this.path).pipe(
      tap(data => this.cache$.next(data))
    );
  }

  getById(id: number): Observable<Note> {
    return this.api.get<Note>(`${this.path}/${id}`);
  }

  create(dto: Omit<Note, 'id'>): Observable<Note> {
    return this.api.post<Note>(this.path, dto).pipe(
      tap(() => this.cache$.next(null))
    );
  }

  update(id: number, dto: Partial<Note>): Observable<void> {
    return this.api.put<void>(`${this.path}/${id}`, dto).pipe(
      tap(() => this.cache$.next(null))
    );
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`${this.path}/${id}`).pipe(
      tap(() => this.cache$.next(null))
    );
  }
}
