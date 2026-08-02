import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { debounceTime, Observable, Subject, takeUntil } from 'rxjs';

import { AUTOSAVE_DEBOUNCE_MS } from '../constants/timing';
import { Schema } from '../models/schema';
import { State } from '../store/reducers';
import { selectState } from '../store/selectors';

export const STORAGE_KEY = 'crafts';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private store: Store<State>;
  private state$: Observable<State>;
  private destroy$: Subject<void>;

  public constructor(store: Store<State>) {
    this.store = store;
    this.state$ = this.store.select(selectState);
    this.destroy$ = new Subject<void>();
  }

  public watch(): void {
    this.state$
      .pipe(debounceTime(AUTOSAVE_DEBOUNCE_MS), takeUntil(this.destroy$))
      .subscribe((data: State) => this.save(data));
  }

  public stop(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public load(): Schema | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    let parsed;

    try {
      parsed = raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }

    return parsed;
  }

  private save(data: State): void {
    const serialized = JSON.stringify({
      crafts: Object.values(data.crafts.entities),
      currentResource: data.currentResource,
      ingredients: Object.values(data.ingredients.entities),
    });

    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (error) {
      console.error('Nie udało się zapisać danych:', error);
    }
  }
}
