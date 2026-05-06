import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { ApiService } from '../../../core/api.service';
import { CacheService } from '../../../core/cache.service';
import { Note } from '../../../core/models/note.model';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private readonly path = '/api/notes';
  private readonly CACHE_KEY = 'notes';
  private readonly TTL = 5;
  private cache$ = new BehaviorSubject<Note[] | null>(null);

  constructor(private api: ApiService, private cache: CacheService) {
    const persisted = this.cache.get<Note[]>(this.CACHE_KEY);
    if (persisted) this.cache$.next(persisted);
  }

  getAll(forceRefresh = false): Observable<Note[]> {
    if (!forceRefresh && this.cache$.value) {
      return this.cache$.asObservable() as Observable<Note[]>;
    }
    return this.api.get<Note[]>(this.path).pipe(
      tap(data => {
        this.cache$.next(data);
        this.cache.set(this.CACHE_KEY, data, this.TTL);
      })
    );
  }

  getById(id: number): Observable<Note> {
    return this.api.get<Note>(`${this.path}/${id}`);
  }

  create(dto: Omit<Note, 'id'>): Observable<Note> {
    return this.api.post<Note>(this.path, dto).pipe(
      tap(created => {
        const updated = [...(this.cache$.value ?? []), created];
        this.cache$.next(updated);
        this.cache.set(this.CACHE_KEY, updated, this.TTL);
      })
    );
  }

  update(id: number, dto: Partial<Note>): Observable<void> {
    return this.api.put<void>(`${this.path}/${id}`, dto).pipe(
      tap(() => {
        const updated = (this.cache$.value ?? []).map(n =>
          n.id === id ? { ...n, ...dto } : n
        );
        this.cache$.next(updated);
        this.cache.set(this.CACHE_KEY, updated, this.TTL);
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`${this.path}/${id}`).pipe(
      tap(() => {
        const updated = (this.cache$.value ?? []).filter(n => n.id !== id);
        this.cache$.next(updated);
        this.cache.set(this.CACHE_KEY, updated, this.TTL);
      })
    );
  }
}
