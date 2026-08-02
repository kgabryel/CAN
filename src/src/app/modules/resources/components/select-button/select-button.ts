import { NgClass } from '@angular/common';
import { Component, input, InputSignal } from '@angular/core';
import { Store } from '@ngrx/store';

import { ProfessionResource } from '../../../../core/models/profession-resource';
import * as ResourcesActions from '../../../../core/store/actions/resources.actions';
import { State } from '../../../../core/store/reducers';

@Component({
  imports: [NgClass],
  selector: 'resources-select-button',
  standalone: true,
  styleUrl: './select-button.scss',
  templateUrl: './select-button.html',
})
export class SelectButton {
  public readonly resource: InputSignal<ProfessionResource> = input.required<ProfessionResource>();
  public readonly isActive: InputSignal<boolean> = input<boolean>(false);
  private store: Store<State>;

  public constructor(store: Store<State>) {
    this.store = store;
  }
  public select(): void {
    this.store.dispatch(ResourcesActions.changeCurrent({ id: this.resource().id }));
  }
}
