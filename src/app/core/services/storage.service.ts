import { Injectable } from '@angular/core';

type StorageArea = 'local' | 'session';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly prefix = 'fitathome.v1.';

  read<T>(key: string, fallback: T, area: StorageArea = 'local'): T {
    const storage = this.getStorage(area);
    if (!storage) return fallback;

    try {
      const raw = storage.getItem(this.prefix + key);
      if (raw === null) return fallback;
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  write<T>(key: string, value: T, area: StorageArea = 'local'): void {
    const storage = this.getStorage(area);
    if (!storage) return;

    try {
      storage.setItem(this.prefix + key, JSON.stringify(value));
    } catch {
      // Storage can fail in private mode or when full. The app keeps working
      // in memory for the current session.
    }
  }

  remove(key: string, area: StorageArea = 'local'): void {
    this.getStorage(area)?.removeItem(this.prefix + key);
  }

  clearAll(): void {
    for (const area of ['local', 'session'] as const) {
      const storage = this.getStorage(area);
      if (!storage) continue;

      const keys: string[] = [];
      for (let index = 0; index < storage.length; index += 1) {
        const key = storage.key(index);
        if (key?.startsWith(this.prefix)) keys.push(key);
      }
      keys.forEach((key) => storage.removeItem(key));
    }
  }

  private getStorage(area: StorageArea): Storage | null {
    try {
      return area === 'local' ? window.localStorage : window.sessionStorage;
    } catch {
      return null;
    }
  }
}
