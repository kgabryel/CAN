import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Action } from '@ngrx/store';
import { map, Observable } from 'rxjs';

import { StorageService } from '../services/storage.service';
import * as AppActions from './actions/app.actions';

@Injectable()
export class Effects {
  public load!: Observable<Action>;
  private actions: Actions;
  private storageService: StorageService;

  public constructor(actions: Actions, storageService: StorageService) {
    this.actions = actions;
    this.storageService = storageService;
    this.createLoadEffect();
  }

  private createLoadEffect(): void {
    this.load = createEffect(() =>
      this.actions.pipe(
        ofType(AppActions.load),
        map(() =>
          AppActions.loadSuccess({
            data: this.storageService.load(),
          }),
        ),
      ),
    );
  }
}
