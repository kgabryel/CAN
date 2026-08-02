import { createAction, props } from '@ngrx/store';

import { IngredientId } from '../../models/ingredient';

export const remove = createAction('[Ingredient] Remove', props<{ id: IngredientId }>());

export const updatePrice = createAction(
  '[Ingredient] Update Price',
  props<{ id: IngredientId; price: number | null }>(),
);

export const add = createAction('[Ingredient] Add', props<{ name: string; id: IngredientId }>());
