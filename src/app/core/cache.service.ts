import { Injectable } from '@angular/core';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

@Injectable({ providedIn: 'root' })
export class CacheService {
  private readonly PREFIX = 'app_cache_';
  private memory = new Map<string, CacheEntry<unknown>>();

  get<T>(key: string): T | null {
    const mem = this.memory.get(key);
    if (mem && !this.expired(mem)) return mem.data as T;

    try {
      const raw = localStorage.getItem(this.PREFIX + key);
      if (raw) {
        const entry: CacheEntry<T> = JSON.parse(raw);
        if (!this.expired(entry)) {
          this.memory.set(key, entry as CacheEntry<unknown>);
          return entry.data;
        }
        localStorage.removeItem(this.PREFIX + key);
      }
    } catch { /* storage unavailable */ }

    return null;
  }

  set<T>(key: string, data: T, ttlMinutes = 5): void {
    const entry: CacheEntry<T> = { data, timestamp: Date.now(), ttl: ttlMinutes * 60_000 };
    this.memory.set(key, entry as CacheEntry<unknown>);
    try {
      localStorage.setItem(this.PREFIX + key, JSON.stringify(entry));
    } catch { /* quota exceeded */ }
  }

  invalidate(key: string): void {
    this.memory.delete(key);
    try { localStorage.removeItem(this.PREFIX + key); } catch { /* ignore */ }
  }

  private expired(entry: CacheEntry<unknown>): boolean {
    return Date.now() - entry.timestamp > entry.ttl;
  }
}
