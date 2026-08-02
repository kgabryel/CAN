import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { Store } from '@ngrx/store';
import { map, of, take } from 'rxjs';

import { Craft } from '../models/craft';
import { CraftIngredient } from '../models/craft-ingredient';
import { Ingredient, IngredientId } from '../models/ingredient';
import { ResourceId } from '../models/profession-resource';
import { ResourceCraftList } from '../models/resource-craft-list';
import { State } from '../store/reducers';
import {
  selectAllCrafts,
  selectIngredientByName,
  selectCraftsByResourceId,
} from '../store/selectors';

export class UniqueValidator {
  public static uniqueResource(store: Store<State>, expect: string = ''): AsyncValidatorFn {
    return (control: AbstractControl) => {
      return store.select(selectAllCrafts).pipe(
        map((resourceCrafts: ResourceCraftList[]) => {
          const name = control.value;

          if (name === '') {
            return null;
          }

          return resourceCrafts.some(
            (resourceCraft: ResourceCraftList) =>
              resourceCraft.resource.name.toLowerCase() === name.toLowerCase() &&
              resourceCraft.resource.id !== expect,
          )
            ? { notUnique: true }
            : null;
        }),
        take(1),
      );
    };
  }

  public static uniqueCraft(
    store: Store<State>,
    resourceId: ResourceId,
    expect: string = '',
  ): AsyncValidatorFn {
    return (control: AbstractControl) => {
      return store.select(selectCraftsByResourceId(resourceId)).pipe(
        map((crafts: Craft[]) => {
          const name = control.value;

          if (name === '') {
            return null;
          }

          return crafts.some(
            (craft: Craft) =>
              craft.name.toLowerCase() === name.toLowerCase() && craft.id !== expect,
          )
            ? { notUnique: true }
            : null;
        }),
        take(1),
      );
    };
  }

  public static uniqueIngredient(
    store: Store<State>,
    craft: Craft,
    expected: IngredientId = '',
  ): AsyncValidatorFn {
    return (control: AbstractControl) => {
      const name = control.value;

      if (name === '') {
        return of(null);
      }

      return store.select(selectIngredientByName(name.toLowerCase())).pipe(
        take(1),
        map((ingredient: Ingredient | undefined) => {
          if (ingredient === undefined || ingredient.id === expected) {
            return null;
          }

          const alreadyUsed = craft.ingredients.some(
            (craftIngredient: CraftIngredient) => craftIngredient.ingredient === ingredient.id,
          );

          return alreadyUsed ? { notUnique: true } : null;
        }),
      );
    };
  }
}
