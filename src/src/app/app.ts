import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';

import { StorageService } from './core/services/storage.service';
import * as AppAction from './core/store/actions/app.actions';
import { State } from './core/store/reducers';
import { Footer } from './modules/layout/components/footer/footer';
import { Header } from './modules/layout/components/header/header';
import { MainWrapper } from './modules/layout/components/main-wrapper/main-wrapper';

@Component({
  imports: [Header, MainWrapper, Footer],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit, OnDestroy {
  private storageService: StorageService;
  private store: Store<State>;
  public constructor(storageService: StorageService, store: Store<State>) {
    this.storageService = storageService;
    this.store = store;
  }

  public ngOnDestroy(): void {
    this.storageService.stop();
  }

  public ngOnInit(): void {
    this.store.dispatch(AppAction.load());
    this.storageService.watch();
  }
}
