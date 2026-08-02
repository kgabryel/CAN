import { Component, Inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';

import { CraftForm, CraftFormFactory } from '../../../../core/forms/craft-form.factory';
import { CraftId } from '../../../../core/models/craft';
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
    MatDialogClose,
    ReactiveFormsModule,
  ],
  providers: [CraftFormFactory],
  selector: 'crafts-craft-form-modal',
  standalone: true,
  templateUrl: './craft-form-modal.html',
})
export class CraftFormModal {
  public form: CraftForm;
  public errors: Map<string, string>;
  public resource: ProfessionResource;
  private dialogRef: MatDialogRef<CraftFormModal>;

  public constructor(
    dialogRef: MatDialogRef<CraftFormModal>,
    @Inject(MAT_DIALOG_DATA) data: ResourceCraft,
    craftFormFactory: CraftFormFactory,
  ) {
    this.dialogRef = dialogRef;
    this.resource = data.resource;
    if (data.craft !== undefined) {
      craftFormFactory
        .setCraftId(data.craft.craftId)
        .setCraftData(data.craft.name, data.craft.salePrice, data.craft.resourceAmount);
    }
    this.form = craftFormFactory.get(data.resource.id);
    this.errors = CraftFormFactory.getNameErrors();
  }

  public submit(): void {
    if (this.form.invalid) {
      return;
    }
    this.dialogRef.close({
      name: this.form.controls.name.value,
      resourceAmount: this.form.controls.resourceUsage.value,
      salePrice: this.form.controls.price.value,
    });
  }
}

export interface FormData {
  name: string;
  salePrice: number;
  resourceAmount: number;
}

export interface ResourceCraft {
  resource: ProfessionResource;
  craft: CraftData | undefined;
}

interface CraftData {
  craftId: CraftId;
  name: string;
  salePrice: number;
  resourceAmount: number;
}
