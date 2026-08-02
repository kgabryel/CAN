import { Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'layout-text-button',
  standalone: true,
  styleUrl: './text-button.scss',
  templateUrl: './text-button.html',
})
export class TextButton {
  public readonly type: InputSignal<string> = input<string>('button');
  public readonly disabled: InputSignal<boolean> = input<boolean>(false);
}
