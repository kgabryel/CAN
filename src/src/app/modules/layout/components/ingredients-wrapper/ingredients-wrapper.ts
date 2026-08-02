import { Component, Signal } from '@angular/core';
import { Store } from '@ngrx/store';

import { Ingredient } from '../../../../core/models/ingredient';
import { State } from '../../../../core/store/reducers';
import { selectAllIngredients } from '../../../../core/store/selectors';
import { Ingredient as IngredientComponent } from '../../../ingredients/components/ingredient/ingredient';
import { Card } from '../card/card';

@Component({
  imports: [IngredientComponent, Card],
  selector: 'layout-ingredients-wrapper',
  standalone: true,
  styleUrl: './ingredients-wrapper.scss',
  templateUrl: './ingredients-wrapper.html',
})
export class IngredientsWrapper {
  public ingredients: Signal<Ingredient[]>;
  public constructor(store: Store<State>) {
    this.ingredients = store.selectSignal(selectAllIngredients);
  }
}
