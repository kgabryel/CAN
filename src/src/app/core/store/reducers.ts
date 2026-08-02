import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { createReducer } from '@ngrx/store';

import { Ingredient } from '../models/ingredient';
import { ResourceId } from '../models/profession-resource';
import { ResourceCraftList } from '../models/resource-craft-list';
import * as AppReducer from './reducers/app.reducer';
import * as CraftsReducer from './reducers/crafts.reducer';
import * as IngredientsReducer from './reducers/ingredients.reducer';
import * as ResourcesReducer from './reducers/resources.reducer';

export interface State {
  crafts: EntityState<ResourceCraftList>;
  ingredients: EntityState<Ingredient>;
  currentResource: ResourceId | null;
}

export const MAIN_KEY = 'state';

export const craftsAdapter: EntityAdapter<ResourceCraftList> =
  createEntityAdapter<ResourceCraftList>();

export const ingredientsAdapter: EntityAdapter<Ingredient> = createEntityAdapter<Ingredient>();

const initialState: State = {
  crafts: craftsAdapter.getInitialState(),
  currentResource: null,
  ingredients: ingredientsAdapter.getInitialState(),
};

export const reducer = createReducer(
  initialState,
  ...Object.values(AppReducer),
  ...Object.values(IngredientsReducer),
  ...Object.values(CraftsReducer),
  ...Object.values(ResourcesReducer),
);
