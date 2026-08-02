import { Component, DestroyRef, input, InputSignal, OnInit, Signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { Store } from '@ngrx/store';
import { debounceTime } from 'rxjs';

import { AUTOSAVE_DEBOUNCE_MS } from '../../../../core/constants/timing';
import { Ingredient as IngredientModel } from '../../../../core/models/ingredient';
import * as IngredientsActions from '../../../../core/store/actions/ingredients.actions';
import { State } from '../../../../core/store/reducers';
import { selectIsIngredientUsed } from '../../../../core/store/selectors';
import { FormUtils } from '../../../../core/utils/form.utils';
import { IconButton } from '../../../layout/components/icon-button/icon-button';

@Component({
  imports: [ReactiveFormsModule, MatInput, MatFormField, MatLabel, IconButton],
  selector: 'ingredients-ingredient',
  standalone: true,
  styleUrl: './ingredient.scss',
  templateUrl: './ingredient.html',
})
export class Ingredient implements OnInit {
  public readonly ingredient: InputSignal<IngredientModel> = input.required<IngredientModel>();
  public valueInput: FormControl;
  public isUsage!: Signal<boolean>;
  private store: Store<State>;
  private destroyRef: DestroyRef;

  public constructor(store: Store<State>, destroyRef: DestroyRef) {
    this.store = store;
    this.destroyRef = destroyRef;
    this.valueInput = new FormControl();
  }

  public ngOnInit(): void {
    this.valueInput.setValue(this.ingredient().price);
    FormUtils.clearNumberInput(this.valueInput, 0)
      .pipe(debounceTime(AUTOSAVE_DEBOUNCE_MS), takeUntilDestroyed(this.destroyRef))
      .subscribe((price: number | null) => {
        this.valueInput.setValue(price, { emitEvent: false });
        this.store.dispatch(
          IngredientsActions.updatePrice({ id: this.ingredient().id, price: price }),
        );
      });
    this.isUsage = this.store.selectSignal(selectIsIngredientUsed(this.ingredient().id));
  }

  public delete(): void {
    if (this.isUsage()) {
      return;
    }
    this.store.dispatch(IngredientsActions.remove({ id: this.ingredient().id }));
  }
}
