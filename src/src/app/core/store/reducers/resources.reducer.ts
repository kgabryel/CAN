import { on } from '@ngrx/store';

import * as ResourcesActions from '../actions/resources.actions';
import { craftsAdapter, State } from '../reducers';

export const removeReducer = on(
  ResourcesActions.remove,
  (state: State, action: ReturnType<typeof ResourcesActions.remove>) => ({
    ...state,
    crafts: craftsAdapter.removeOne(action.resourceId, state.crafts),
    currentResource: state.currentResource === action.resourceId ? null : state.currentResource,
  }),
);

export const updateReducer = on(
  ResourcesActions.update,
  (state: State, action: ReturnType<typeof ResourcesActions.update>) => {
    return {
      ...state,
      crafts: craftsAdapter.updateOne(
        {
          changes: {
            resource: action.resource,
          },
          id: action.resource.id,
        },
        state.crafts,
      ),
    };
  },
);

export const addReducer = on(
  ResourcesActions.add,
  (state: State, action: ReturnType<typeof ResourcesActions.add>) => {
    const id = crypto.randomUUID();

    return {
      ...state,
      crafts: craftsAdapter.addOne(
        {
          crafts: [],
          id: id,
          resource: {
            id: id,
            name: action.name,
          },
        },
        state.crafts,
      ),
    };
  },
);

export const changeCurrentResourceReducer = on(
  ResourcesActions.changeCurrent,
  (state: State, action: ReturnType<typeof ResourcesActions.changeCurrent>) => ({
    ...state,
    currentResource: action.id,
  }),
);
