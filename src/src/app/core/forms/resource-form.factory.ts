import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';

import { UNIQUE_NAME_ERROR } from '../constants/validation';
import { ProfessionResource, ResourceId } from '../models/profession-resource';
import { State } from '../store/reducers';
import { UniqueValidator } from '../validators/unique.validator';

@Injectable()
export class ResourceFormFactory {
  private readonly store: Store<State>;
  private resourceId: ResourceId;
  private resourceName: string;
  public constructor(store: Store<State>) {
    this.store = store;
    this.resourceId = '';
    this.resourceName = '';
  }

  public static getNameErrors(): Map<string, string> {
    return UNIQUE_NAME_ERROR;
  }

  public setResourceData(resource: ProfessionResource): this {
    this.resourceId = resource.id;
    this.resourceName = resource.name;

    return this;
  }

  public get(): ResourceForm {
    return new FormGroup({
      name: new FormControl<string>(this.resourceName, {
        asyncValidators: [UniqueValidator.uniqueResource(this.store, this.resourceId)],
        nonNullable: true,
        validators: [Validators.required],
      }),
    });
  }
}

export type ResourceForm = FormGroup<{
  name: FormControl<string>;
}>;
