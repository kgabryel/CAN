import { createAction, props } from '@ngrx/store';

import { CraftId } from '../../models/craft';
import { CraftIngredient } from '../../models/craft-ingredient';
import { IngredientId } from '../../models/ingredient';
import { ResourceId } from '../../models/profession-resource';

export const add = createAction(
  '[Craft] Add',
  props<{ resourceId: ResourceId; name: string; price: number; resourceAmount: number }>(),
);

export const remove = createAction('[Craft] Remove', props<{ craftId: CraftId }>());

export const updateProperties = createAction(
  '[Craft] Update Properties',
  props<{ craftId: CraftId; name: string; salePrice: number; resourceAmount: number }>(),
);

export const addIngredient = createAction(
  '[Craft] Add Ingredient',
  props<{ craftId: CraftId; ingredient: CraftIngredient }>(),
);

export const removeIngredient = createAction(
  '[Craft] Remove Ingredient',
  props<{ craftId: CraftId; ingredient: IngredientId }>(),
);

export const updateIngredient = createAction(
  '[Craft] Update Ingredient',
  props<{ craftId: CraftId; newValue: CraftIngredient; oldId: IngredientId }>(),
);
