import { createFeatureSelector, createSelector, MemoizedSelector } from '@ngrx/store';

import { Craft } from '../models/craft';
import { CraftIngredient } from '../models/craft-ingredient';
import { Ingredient, IngredientId } from '../models/ingredient';
import { ProfessionResource, ResourceId } from '../models/profession-resource';
import { ResourceCraftList } from '../models/resource-craft-list';
import { craftsAdapter, ingredientsAdapter, MAIN_KEY, State } from './reducers';

function ensureExists<T>(value: T | undefined | null): asserts value is T {
  if (value === undefined || value === null) {
    throw new Error('Value must exist');
  }
}

export const selectState = createFeatureSelector<State>(MAIN_KEY);

const selectCraftsState = createSelector(selectState, (state: State) => state.crafts);

export const selectIngredientsState = createSelector(
  selectState,
  (state: State) => state.ingredients,
);

export const selectCurrentResourceId = createSelector(
  selectState,
  (state: State) => state.currentResource,
);

export const { selectAll: selectAllCrafts } = craftsAdapter.getSelectors(selectCraftsState);

export const { selectAll: selectAllIngredients } =
  ingredientsAdapter.getSelectors(selectIngredientsState);

export const selectAllResources = createSelector(selectAllCrafts, (crafts: ResourceCraftList[]) =>
  crafts.map((craft: ResourceCraftList) => craft.resource),
);

export const selectResourceById = (
  resourceId: ResourceId,
): MemoizedSelector<object, ProfessionResource> =>
  createSelector(selectAllResources, (resources: ProfessionResource[]) => {
    const resource = resources.find((resource: ProfessionResource) => resource.id === resourceId);
    ensureExists(resource);

    return resource;
  });

export const selectCraftsByResourceId = (
  resourceId: ResourceId,
): MemoizedSelector<object, Craft[]> =>
  createSelector(
    selectAllCrafts,
    (crafts: ResourceCraftList[]) =>
      crafts.find((item: ResourceCraftList) => item.id === resourceId)?.crafts ?? [],
  );

export const selectIngredientById = (id: IngredientId): MemoizedSelector<object, Ingredient> =>
  createSelector(selectAllIngredients, (ingredients: Ingredient[]) => {
    const ingredient = ingredients.find((ingredient: Ingredient) => ingredient.id === id);
    ensureExists(ingredient);

    return ingredient;
  });

export const selectIngredientByName = (
  name: string,
): MemoizedSelector<object, Ingredient | undefined> =>
  createSelector(selectAllIngredients, (ingredients: Ingredient[]) =>
    ingredients.find((ingredient: Ingredient) => ingredient.name === name),
  );

export const selectIsIngredientUsed = (
  ingredientId: IngredientId,
): MemoizedSelector<object, boolean> =>
  createSelector(selectAllCrafts, (crafts: ResourceCraftList[]) =>
    crafts.some((resourceCrafts: ResourceCraftList) =>
      resourceCrafts.crafts.some((craft: Craft) =>
        craft.ingredients.some(
          (craftIngredient: CraftIngredient) => craftIngredient.ingredient === ingredientId,
        ),
      ),
    ),
  );

export const selectIngredientsByCraft = (craft: Craft): MemoizedSelector<object, Ingredient[]> =>
  createSelector(selectAllIngredients, (ingredients: Ingredient[]) => {
    const ids = craft.ingredients.map((ci: CraftIngredient) => ci.ingredient);

    return ingredients.filter((ingredient: Ingredient) => ids.includes(ingredient.id));
  });
