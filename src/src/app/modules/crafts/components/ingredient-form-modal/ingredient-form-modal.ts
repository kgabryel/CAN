import { Component, Inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { Store } from '@ngrx/store';

import {
  CraftIngredientForm,
  CraftIngredientFormFactory,
} from '../../../../core/forms/craft-ingredient-form.factory';
import { Craft } from '../../../../core/models/craft';
import { Ingredient, IngredientId } from '../../../../core/models/ingredient';
import * as IngredientsActions from '../../../../core/store/actions/ingredients.actions';
import { State } from '../../../../core/store/reducers';
import { selectIngredientByName } from '../../../../core/store/selectors';
import { Card } from '../../../layout/components/card/card';
import { FormErrors } from '../../../layout/components/form-errors/form-errors';
import { IconButton } from '../../../layout/components/icon-button/icon-button';
import { TextButton } from '../../../layout/components/text-button/text-button';

@Component({
  imports: [
    Card,
    FormErrors,
    IconButton,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    TextButton,
    MatDialogClose,
  ],
  providers: [CraftIngredientFormFactory],
  selector: 'crafts-ingredient-form-modal',
  standalone: true,
  templateUrl: './ingredient-form-modal.html',
})
export class IngredientFormModal {
  public form: CraftIngredientForm;
  public errors: Map<string, string>;
  private store: Store<State>;
  private dialogRef: MatDialogRef<IngredientFormModal>;

  public constructor(
    dialogRef: MatDialogRef<IngredientFormModal>,
    store: Store<State>,
    @Inject(MAT_DIALOG_DATA) data: IngredientData,
    craftIngredientFormFactory: CraftIngredientFormFactory,
  ) {
    this.dialogRef = dialogRef;
    this.store = store;
    if (data.craftIngredient !== undefined) {
      craftIngredientFormFactory
        .setData(data.craftIngredient.ingredient.name, data.craftIngredient.amount)
        .setIngredientId(data.craftIngredient.ingredient.id);
    }
    this.form = craftIngredientFormFactory.get(data.craft);
    this.errors = CraftIngredientFormFactory.getNameErrors();
  }
  public submit(): void {
    if (this.form.invalid) {
      return;
    }
    let name = this.form.controls.name.value;
    const amount = this.form.controls.amount.value;
    name = name.toLowerCase();
    const selectedIngredient = this.store.selectSignal(selectIngredientByName(name))();
    const id = selectedIngredient?.id ?? crypto.randomUUID();

    if (selectedIngredient === undefined) {
      this.store.dispatch(
        IngredientsActions.add({
          id: id,
          name: name,
        }),
      );
    }
    this.dialogRef.close({
      amount: amount,
      ingredientId: id,
    });
  }
}

export interface FormData {
  amount: number;
  ingredientId: IngredientId;
}

interface CraftIngredient {
  amount: number;
  ingredient: Ingredient;
}

export interface IngredientData {
  craft: Craft;
  craftIngredient: CraftIngredient | undefined;
}
