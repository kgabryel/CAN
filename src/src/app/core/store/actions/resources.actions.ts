import { createAction, props } from '@ngrx/store';

import { ProfessionResource, ResourceId } from '../../models/profession-resource';

export const remove = createAction('[Resource] Remove', props<{ resourceId: ResourceId }>());

export const update = createAction('[Resource] Update', props<{ resource: ProfessionResource }>());

export const changeCurrent = createAction(
  '[Resource] Change Selected',
  props<{ id: ResourceId | null }>(),
);

export const add = createAction('[Resource] Add', props<{ name: string }>());
