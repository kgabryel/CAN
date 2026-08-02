import { DestroyRef, Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';

import { UNIQUE_NAME_ERROR } from '../constants/validation';
import { State } from '../store/reducers';
import { FormUtils } from '../utils/form.utils';
import { UniqueValidator } from '../validators/unique.validator';

@Injectable()
export class CraftFormFactory {
  private readonly store: Store<State>;
  private name: string;
  private price: string | number;
  private resourceUsage: string | number;
  private craftId: string;
  private readonly destroyRef: DestroyRef;

  public constructor(store: Store<State>, destroyRef: DestroyRef) {
    this.store = store;
    this.name = '';
    this.price = '';
    this.resourceUsage = '';
    this.craftId = '';
    this.destroyRef = destroyRef;
  }

  public static getNameErrors(): Map<string, string> {
    return UNIQUE_NAME_ERROR;
  }

  public setCraftId(craftId: string): this {
    this.craftId = craftId;

    return this;
  }

  public setCraftData(name: string, price: number, resourceUsage: number): this {
    this.name = name;
    this.price = price;
    this.resourceUsage = resourceUsage;

    return this;
  }

  public get(resourceId: string): CraftForm {
    const form = new FormGroup({
      name: new FormControl<string>(this.name, {
        asyncValidators: [UniqueValidator.uniqueCraft(this.store, resourceId, this.craftId)],
        nonNullable: true,
        validators: [Validators.required],
      }),
      price: new FormControl<string | number>(this.price, {
        nonNullable: true,
        validators: [Validators.required],
      }),
      resourceUsage: new FormControl<string | number>(this.resourceUsage, {
        nonNullable: true,
        validators: [Validators.required],
      }),
    });
    FormUtils.applyClearNumberInput(form.controls.price, this.destroyRef, 0);
    FormUtils.applyClearNumberInput(form.controls.resourceUsage, this.destroyRef, 1);

    return form;
  }
}

export type CraftForm = FormGroup<{
  name: FormControl<string>;
  price: FormControl<string | number>;
  resourceUsage: FormControl<string | number>;
}>;
