import { on } from '@ngrx/store';

import * as IngredientsActions from '../actions/ingredients.actions';
import { ingredientsAdapter, State } from '../reducers';

export const updatePriceReducer = on(
  IngredientsActions.updatePrice,
  (state: State, action: ReturnType<typeof IngredientsActions.updatePrice>) => ({
    ...state,
    ingredients: ingredientsAdapter.updateOne(
      {
        changes: {
          price: action.price,
        },
        id: action.id,
      },
      state.ingredients,
    ),
  }),
);

export const removeReducer = on(
  IngredientsActions.remove,
  (state: State, action: ReturnType<typeof IngredientsActions.remove>) => ({
    ...state,
    ingredients: ingredientsAdapter.removeOne(action.id, state.ingredients),
  }),
);

export const addReducer = on(
  IngredientsActions.add,
  (state: State, action: ReturnType<typeof IngredientsActions.add>) => {
    return {
      ...state,
      ingredients: ingredientsAdapter.addOne(
        {
          id: action.id,
          name: action.name,
          price: null,
        },
        state.ingredients,
      ),
    };
  },
);
