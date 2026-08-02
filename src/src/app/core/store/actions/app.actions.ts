import { createAction, props } from '@ngrx/store';

import { Schema } from '../../models/schema';

export const load = createAction('[App] Load');

export const loadSuccess = createAction('[App] Load Success', props<{ data: Schema | null }>());
