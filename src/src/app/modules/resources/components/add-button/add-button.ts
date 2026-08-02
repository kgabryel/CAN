import { Component, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { filter } from 'rxjs';

import { dialogConfig } from '../../../../core/config/dialog.config';
import * as ResourcesActions from '../../../../core/store/actions/resources.actions';
import { State } from '../../../../core/store/reducers';
import { IconButton } from '../../../layout/components/icon-button/icon-button';
import { FormData, FormModal } from '../form-modal/form-modal';

@Component({
  imports: [IconButton],
  selector: 'resources-add-button',
  standalone: true,
  templateUrl: './add-button.html',
})
export class AddButton {
  private dialog: MatDialog;
  private store: Store<State>;
  private destroyRef: DestroyRef;

  public constructor(dialog: MatDialog, store: Store<State>, destroyRef: DestroyRef) {
    this.dialog = dialog;
    this.store = store;
    this.destroyRef = destroyRef;
  }

  public openDialog(): void {
    const dialogRef = this.dialog.open(FormModal, dialogConfig());
    dialogRef
      .afterClosed()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((data: FormData | undefined) => data !== undefined),
      )
      .subscribe((data: FormData) =>
        this.store.dispatch(ResourcesActions.add({ name: data.name })),
      );
  }
}
