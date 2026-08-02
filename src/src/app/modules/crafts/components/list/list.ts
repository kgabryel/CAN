import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { Store } from '@ngrx/store';

import { Craft } from '../../../../core/models/craft';
import { ProfessionResource } from '../../../../core/models/profession-resource';
import { State } from '../../../../core/store/reducers';
import { selectCraftsByResourceId } from '../../../../core/store/selectors';
import { Card } from '../../../layout/components/card/card';
import { Craft as CraftComponent } from '../craft/craft';

@Component({
  imports: [CraftComponent, Card],
  selector: 'crafts-list',
  standalone: true,
  templateUrl: './list.html',
})
export class List {
  public readonly resource: InputSignal<ProfessionResource> = input.required<ProfessionResource>();
  public crafts: Signal<Craft[]>;
  private store: Store<State>;
  public constructor(store: Store<State>) {
    this.store = store;
    this.crafts = computed(() =>
      this.store.selectSignal(selectCraftsByResourceId(this.resource().id))(),
    );
  }
}
