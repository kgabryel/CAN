import { Component, input, InputSignal } from '@angular/core';

import { ProfessionResource } from '../../../../core/models/profession-resource';
import { List } from '../../../crafts/components/list/list';

@Component({
  imports: [List],
  selector: 'layout-craft-wrapper',
  standalone: true,
  templateUrl: './craft-wrapper.html',
})
export class CraftWrapper {
  public resource: InputSignal<ProfessionResource | null> =
    input.required<ProfessionResource | null>();
}
