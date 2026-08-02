import { on } from '@ngrx/store';

import { Craft } from '../../models/craft';
import { CraftIngredient } from '../../models/craft-ingredient';
import { ResourceId } from '../../models/profession-resource';
import { ResourceCraftList } from '../../models/resource-craft-list';
import * as CraftsActions from '../actions/crafts.actions';
import { craftsAdapter, State } from '../reducers';

function updateCraftById(state: State, craftId: string, updateFn: (craft: Craft) => Craft): State {
  const resource = findResourceByCraftId(state, craftId);

  if (!resource) {
    return state;
  }

  const crafts = resource.crafts.map((craft: Craft) =>
    craft.id === craftId ? updateFn(craft) : craft,
  );

  return updateCrafts(state, crafts, resource.id);
}

function findResourceByCraftId(state: State, craftId: string): ResourceCraftList | undefined {
  return Object.values(state.crafts.entities).find((rc: ResourceCraftList | undefined) =>
    rc?.crafts.some((craft: Craft) => craft.id === craftId),
  );
}

function updateCrafts(state: State, crafts: Craft[], resourceId: ResourceId): State {
  return {
    ...state,
    crafts: craftsAdapter.updateOne(
      {
        changes: {
          crafts: crafts,
        },
        id: resourceId,
      },
      state.crafts,
    ),
  };
}

export const removeReducer = on(
  CraftsActions.remove,
  (state: State, action: ReturnType<typeof CraftsActions.remove>) => {
    const resource = findResourceByCraftId(state, action.craftId);

    if (!resource) {
      return state;
    }
    const resourceId = resource.id;
    const crafts = resource.crafts.filter((craft: Craft) => craft.id !== action.craftId);

    return updateCrafts(state, crafts, resourceId);
  },
);

export const removeIngredientReducer = on(
  CraftsActions.removeIngredient,
  (state: State, action: ReturnType<typeof CraftsActions.removeIngredient>) => {
    return updateCraftById(state, action.craftId, (craft: Craft) => ({
      ...craft,
      ingredients: craft.ingredients.filter(
        (ingredient: CraftIngredient) => ingredient.ingredient !== action.ingredient,
      ),
    }));
  },
);

export const updateIngredientReducer = on(
  CraftsActions.updateIngredient,
  (state: State, action: ReturnType<typeof CraftsActions.updateIngredient>) => {
    return updateCraftById(state, action.craftId, (craft: Craft) => ({
      ...craft,
      ingredients: craft.ingredients.map((craftIngredient: CraftIngredient) =>
        craftIngredient.ingredient === action.oldId ? action.newValue : craftIngredient,
      ),
    }));
  },
);

export const addIngredientReducer = on(
  CraftsActions.addIngredient,
  (state: State, action: ReturnType<typeof CraftsActions.addIngredient>) => {
    return updateCraftById(state, action.craftId, (craft: Craft) => ({
      ...craft,
      ingredients: [...craft.ingredients, action.ingredient],
    }));
  },
);

export const updatePropertiesReducer = on(
  CraftsActions.updateProperties,
  (state: State, action: ReturnType<typeof CraftsActions.updateProperties>) => {
    return updateCraftById(state, action.craftId, (craft: Craft) => ({
      ...craft,
      name: action.name,
      resourceAmount: action.resourceAmount,
      salePrice: action.salePrice,
    }));
  },
);

export const addReducer = on(
  CraftsActions.add,
  (state: State, action: ReturnType<typeof CraftsActions.add>) => {
    const resourceCraftList = state.crafts.entities[action.resourceId];

    if (!resourceCraftList) {
      return state;
    }
    const craft = {
      id: crypto.randomUUID(),
      ingredients: [],
      name: action.name,
      resourceAmount: action.resourceAmount,
      salePrice: action.price,
    };

    return updateCrafts(state, [...resourceCraftList.crafts, craft], action.resourceId);
  },
);
