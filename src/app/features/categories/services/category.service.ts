import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { ApiService } from '../../../core/api.service';
import { Category } from '../../../core/models/category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly path = '/api/categories';
  private cache$ = new BehaviorSubject<Category[] | null>(null);

  constructor(private api: ApiService) {}

  getAll(forceRefresh = false): Observable<Category[]> {
    if (!forceRefresh && this.cache$.value) {
      return this.cache$.asObservable() as Observable<Category[]>;
    }
    return this.api.get<Category[]>(this.path).pipe(
      tap(data => this.cache$.next(data))
    );
  }

  getById(id: number): Observable<Category> {
    return this.api.get<Category>(`${this.path}/${id}`);
  }

  create(dto: Omit<Category, 'id'>): Observable<Category> {
    return this.api.post<Category>(this.path, dto).pipe(
      tap(() => this.cache$.next(null))
    );
  }

  update(id: number, dto: Partial<Category>): Observable<void> {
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
