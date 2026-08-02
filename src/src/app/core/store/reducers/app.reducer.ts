import { on } from '@ngrx/store';

import * as AppActions from '../actions/app.actions';
import { craftsAdapter, ingredientsAdapter, State } from '../reducers';

export const loadSuccessReducer = on(
  AppActions.loadSuccess,
  (state: State, action: ReturnType<typeof AppActions.loadSuccess>) => ({
    ...state,
    crafts: craftsAdapter.setAll(action.data?.crafts ?? [], state.crafts),
    currentResource: action.data?.currentResource ?? state.currentResource,
    ingredients: ingredientsAdapter.setAll(action.data?.ingredients ?? [], state.ingredients),
  }),
);
