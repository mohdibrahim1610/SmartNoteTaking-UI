import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { ApiService } from '../../../core/api.service';
import { CacheService } from '../../../core/cache.service';
import { UserProfile } from '../../../core/models/userprofile.model';

@Injectable({ providedIn: 'root' })
export class UserprofileService {
  private readonly path = '/api/userprofiles';
  private readonly CACHE_KEY = 'userprofiles';
  private readonly TTL = 5;
  private cache$ = new BehaviorSubject<UserProfile[] | null>(null);

  constructor(private api: ApiService, private cache: CacheService) {
    const persisted = this.cache.get<UserProfile[]>(this.CACHE_KEY);
    if (persisted) this.cache$.next(persisted);
  }

  getAll(forceRefresh = false): Observable<UserProfile[]> {
    if (!forceRefresh && this.cache$.value) {
      return this.cache$.asObservable() as Observable<UserProfile[]>;
    }
    return this.api.get<UserProfile[]>(this.path).pipe(
      tap(data => {
        this.cache$.next(data);
        this.cache.set(this.CACHE_KEY, data, this.TTL);
      })
    );
  }

  getById(id: number): Observable<UserProfile> {
    return this.api.get<UserProfile>(`${this.path}/${id}`);
  }

  create(dto: UserProfile): Observable<UserProfile> {
    return this.api.post<UserProfile>(this.path, dto).pipe(
      tap(created => {
        const updated = [...(this.cache$.value ?? []), created];
        this.cache$.next(updated);
        this.cache.set(this.CACHE_KEY, updated, this.TTL);
      })
    );
  }

  update(id: number, dto: Partial<UserProfile>): Observable<void> {
    return this.api.put<void>(`${this.path}/${id}`, dto).pipe(
      tap(() => {
        const updated = (this.cache$.value ?? []).map(p =>
          p.userId === id ? { ...p, ...dto } : p
        );
        this.cache$.next(updated);
        this.cache.set(this.CACHE_KEY, updated, this.TTL);
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.api.delete<void>(`${this.path}/${id}`).pipe(
      tap(() => {
        const updated = (this.cache$.value ?? []).filter(p => p.userId !== id);
        this.cache$.next(updated);
        this.cache.set(this.CACHE_KEY, updated, this.TTL);
      })
    );
  }
}
