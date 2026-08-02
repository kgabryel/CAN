import { Component, DestroyRef, input, InputSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { filter } from 'rxjs';

import { dialogConfig } from '../../../../core/config/dialog.config';
import { ProfessionResource } from '../../../../core/models/profession-resource';
import * as ResourcesActions from '../../../../core/store/actions/resources.actions';
import { State } from '../../../../core/store/reducers';
import { TextButton } from '../../../layout/components/text-button/text-button';
import { FormData, FormModal } from '../form-modal/form-modal';

@Component({
  imports: [TextButton],
  selector: 'resources-edit-button',
  standalone: true,
  templateUrl: './edit-button.html',
})
export class EditButton {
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
    const dialogRef = this.dialog.open(FormModal, dialogConfig({ resource: this.resource() }));
    dialogRef
      .afterClosed()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((data: FormData | undefined) => data !== undefined),
      )
      .subscribe((data: FormData) =>
        this.store.dispatch(
          ResourcesActions.update({
            resource: {
              id: this.resource().id,
              name: data.name,
            },
          }),
        ),
      );
  }
}
