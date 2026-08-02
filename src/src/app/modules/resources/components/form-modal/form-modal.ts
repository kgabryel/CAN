import { Component, Inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';

import { ResourceForm, ResourceFormFactory } from '../../../../core/forms/resource-form.factory';
import { ProfessionResource } from '../../../../core/models/profession-resource';
import { Card } from '../../../layout/components/card/card';
import { FormErrors } from '../../../layout/components/form-errors/form-errors';
import { IconButton } from '../../../layout/components/icon-button/icon-button';
import { TextButton } from '../../../layout/components/text-button/text-button';

@Component({
  imports: [
    Card,
    FormErrors,
    FormsModule,
    IconButton,
    MatFormField,
    MatInput,
    MatLabel,
    TextButton,
    ReactiveFormsModule,
    MatDialogClose,
  ],
  providers: [ResourceFormFactory],
  selector: 'resources-form-modal',
  standalone: true,
  templateUrl: './form-modal.html',
})
export class FormModal {
  public form: ResourceForm;
  public errors: Map<string, string>;
  private dialogRef: MatDialogRef<FormModal>;

  public constructor(
    dialogRef: MatDialogRef<FormModal>,
    @Inject(MAT_DIALOG_DATA) data: ResourceData | null,
    resourceFormFactory: ResourceFormFactory,
  ) {
    this.dialogRef = dialogRef;
    if (data !== null) {
      resourceFormFactory.setResourceData(data.resource);
    }
    this.form = resourceFormFactory.get();
    this.errors = ResourceFormFactory.getNameErrors();
  }

  public submit(): void {
    if (this.form.invalid) {
      return;
    }
    this.dialogRef.close({
      name: this.form.controls.name.value,
    });
  }
}

export interface ResourceData {
  resource: ProfessionResource;
}

export interface FormData {
  name: string;
}
