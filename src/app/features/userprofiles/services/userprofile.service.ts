import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { ApiService } from '../../../core/api.service';
import { UserProfile } from '../../../core/models/userprofile.model';

@Injectable({ providedIn: 'root' })
export class UserprofileService {
  private readonly path = '/api/userprofiles';
  private cache$ = new BehaviorSubject<UserProfile[] | null>(null);

  constructor(private api: ApiService) {}

  getAll(forceRefresh = false): Observable<UserProfile[]> {
    if (!forceRefresh && this.cache$.value) {
      return this.cache$.asObservable() as Observable<UserProfile[]>;
    }
    return this.api.get<UserProfile[]>(this.path).pipe(
      tap(data => this.cache$.next(data))
    );
  }

  getById(id: number): Observable<UserProfile> {
    return this.api.get<UserProfile>(`${this.path}/${id}`);
  }

  create(dto: UserProfile): Observable<UserProfile> {
    return this.api.post<UserProfile>(this.path, dto).pipe(
      tap(() => this.cache$.next(null))
    );
  }

  update(id: number, dto: Partial<UserProfile>): Observable<void> {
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
