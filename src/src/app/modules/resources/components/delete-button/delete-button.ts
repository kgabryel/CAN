import { Component, input, InputSignal } from '@angular/core';
import { Store } from '@ngrx/store';

import { ResourceId } from '../../../../core/models/profession-resource';
import * as ResourcesActions from '../../../../core/store/actions/resources.actions';
import { State } from '../../../../core/store/reducers';
import { TextButton } from '../../../layout/components/text-button/text-button';

@Component({
  imports: [TextButton],
  selector: 'resources-delete-button',
  standalone: true,
  templateUrl: './delete-button.html',
})
export class DeleteButton {
  public readonly resourceId: InputSignal<ResourceId> = input.required<ResourceId>();
  private store: Store<State>;

  public constructor(store: Store<State>) {
    this.store = store;
  }

  public delete(): void {
    this.store.dispatch(ResourcesActions.remove({ resourceId: this.resourceId() }));
  }
}
