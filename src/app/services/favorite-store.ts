import { Injectable, signal } from '@angular/core';

export type Favorite = {
  frogName: string;
  visitor: string;
  reason: string;
  love: number;
};

const STORAGE_KEY = 'frosch.favorite';

/** Remembers the favorite frog in this browser. */
@Injectable({ providedIn: 'root' })
export class FavoriteStore {
  private readonly current = signal<Favorite | null>(this.load());
  readonly favorite = this.current.asReadonly();

  save(favorite: Favorite) {
    this.current.set(favorite);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorite));
    } catch {
      // Storage may be blocked or full; the favorite then lasts until reload.
    }
  }

  private load(): Favorite | null {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    } catch {
      return null;
    }
  }
}
