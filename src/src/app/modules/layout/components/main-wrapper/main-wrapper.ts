import { Component, computed, Signal } from '@angular/core';
import { Store } from '@ngrx/store';

import { ProfessionResource, ResourceId } from '../../../../core/models/profession-resource';
import { State } from '../../../../core/store/reducers';
import { selectCurrentResourceId, selectResourceById } from '../../../../core/store/selectors';
import { AddButton } from '../../../crafts/components/add-button/add-button';
import { DeleteButton } from '../../../resources/components/delete-button/delete-button';
import { EditButton } from '../../../resources/components/edit-button/edit-button';
import { CraftWrapper } from '../craft-wrapper/craft-wrapper';
import { IngredientsWrapper } from '../ingredients-wrapper/ingredients-wrapper';

@Component({
  imports: [CraftWrapper, IngredientsWrapper, DeleteButton, AddButton, EditButton],
  selector: 'layout-main-wrapper',
  standalone: true,
  styleUrl: './main-wrapper.scss',
  templateUrl: './main-wrapper.html',
})
export class MainWrapper {
  public resource: Signal<ProfessionResource | null>;
  public resourceId: Signal<ResourceId | null>;
  public constructor(store: Store<State>) {
    this.resourceId = store.selectSignal(selectCurrentResourceId);

    this.resource = computed(() => {
      const id = this.resourceId();

      if (id !== null) {
        return store.selectSignal(selectResourceById(id))();
      }

      return null;
    });
  }
}
