import { Craft } from './craft';
import { ProfessionResource, ResourceId } from './profession-resource';

export interface ResourceCraftList {
  id: ResourceId;
  resource: ProfessionResource;
  crafts: Craft[];
}
