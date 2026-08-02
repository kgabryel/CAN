import { Ingredient } from './ingredient';
import { ResourceId } from './profession-resource';
import { ResourceCraftList } from './resource-craft-list';

export interface Schema {
  crafts: ResourceCraftList[];
  ingredients: Ingredient[];
  currentResource: ResourceId | null;
}
