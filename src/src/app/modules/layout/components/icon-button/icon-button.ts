import { Component, input, InputSignal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatIcon],
  selector: 'layout-icon-button',

  standalone: true,
  styleUrl: './icon-button.scss',
  templateUrl: './icon-button.html',
})
export class IconButton {
  public readonly disabled: InputSignal<boolean> = input<boolean>(false);
}
