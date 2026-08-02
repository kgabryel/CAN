import { Component, DestroyRef, input, InputSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { filter } from 'rxjs';

import { dialogConfig } from '../../../../core/config/dialog.config';
import { ProfessionResource } from '../../../../core/models/profession-resource';
import * as CraftsActions from '../../../../core/store/actions/crafts.actions';
import { State } from '../../../../core/store/reducers';
import { TextButton } from '../../../layout/components/text-button/text-button';
import { CraftFormModal, FormData } from '../craft-form-modal/craft-form-modal';

@Component({
  imports: [TextButton],
  selector: 'crafts-add-button',
  standalone: true,
  templateUrl: './add-button.html',
})
export class AddButton {
  public readonly resource: InputSignal<ProfessionResource> = input.required<ProfessionResource>();
  private dialog: MatDialog;
  private store: Store<State>;
  private destroyRef: DestroyRef;

  public constructor(dialog: MatDialog, store: Store<State>, destroyRef: DestroyRef) {
    this.dialog = dialog;
    this.store = store;
    this.destroyRef = destroyRef;
  }

  public open(): void {
    const dialogRef = this.dialog.open(CraftFormModal, dialogConfig({ resource: this.resource() }));
    dialogRef
      .afterClosed()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((data: FormData | undefined) => data !== undefined),
      )
      .subscribe((data: FormData) =>
        this.store.dispatch(
          CraftsActions.add({
            name: data.name,
            price: data.salePrice,
            resourceAmount: data.resourceAmount,
            resourceId: this.resource().id,
          }),
        ),
      );
  }
}
