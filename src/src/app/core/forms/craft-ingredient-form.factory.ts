import { DestroyRef, Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';

import { UNIQUE_NAME_ERROR } from '../constants/validation';
import { Craft } from '../models/craft';
import { IngredientId } from '../models/ingredient';
import { State } from '../store/reducers';
import { FormUtils } from '../utils/form.utils';
import { UniqueValidator } from '../validators/unique.validator';

@Injectable()
export class CraftIngredientFormFactory {
  private readonly store: Store<State>;
  private name: string;
  private amount: string | number;
  private ingredientId: IngredientId;
  private readonly destroyRef: DestroyRef;
  public constructor(store: Store<State>, destroyRef: DestroyRef) {
    this.store = store;
    this.name = '';
    this.amount = '';
    this.ingredientId = '';
    this.destroyRef = destroyRef;
  }

  public static getNameErrors(): Map<string, string> {
    return UNIQUE_NAME_ERROR;
  }

  public setData(name: string, amount: number): this {
    this.name = name;
    this.amount = amount;

    return this;
  }

  public setIngredientId(ingredientId: IngredientId): this {
    this.ingredientId = ingredientId;

    return this;
  }

  public get(craft: Craft): CraftIngredientForm {
    const form = new FormGroup({
      amount: new FormControl<string | number>(this.amount, {
        nonNullable: true,
        validators: [Validators.required],
      }),
      name: new FormControl<string>(this.name, {
        asyncValidators: [UniqueValidator.uniqueIngredient(this.store, craft, this.ingredientId)],
        nonNullable: true,
        validators: [Validators.required],
      }),
    });
    FormUtils.applyClearNumberInput(form.controls.amount, this.destroyRef, 1);

    return form;
  }
}

export type CraftIngredientForm = FormGroup<{
  amount: FormControl<string | number>;
  name: FormControl<string>;
}>;
