import { computed, Signal } from '@angular/core';
import { Store } from '@ngrx/store';

import { Craft } from '../models/craft';
import { Ingredient } from '../models/ingredient';
import { State } from '../store/reducers';
import { selectIngredientsByCraft } from '../store/selectors';

export class CraftCalculatorService {
  private craft: Signal<Craft>;
  private readonly cost: Signal<number | null>;

  public constructor(store: Store<State>, craft: Signal<Craft>) {
    this.craft = craft;
    this.cost = computed(() => {
      const ingredients = new Map<string, Ingredient>(
        store
          .selectSignal(selectIngredientsByCraft(this.craft()))()
          .map((i: Ingredient) => [i.id, i]),
      );

      let totalCost = 0;

      for (const ci of this.craft().ingredients) {
        const ingredient = ingredients.get(ci.ingredient);

        if (!ingredient || ingredient.price === null) {
          return null;
        }
        totalCost += ci.amount * ingredient.price;
      }

      return totalCost;
    });
  }

  public getCost(): number | null {
    return this.cost();
  }

  public getProfit(): number | null {
    const totalCost = this.getCost();

    if (totalCost === null) {
      return null;
    }

    return this.craft().salePrice - totalCost;
  }

  public getROI(): string {
    const totalCost = this.getCost();
    const profit = this.getProfit();

    if (totalCost === null || profit === null) {
      return '-';
    }
    if (totalCost === 0) {
      return '∞';
    }
    const roi = (profit / totalCost) * 100;

    return `${roi.toFixed(2)}%`;
  }
}
