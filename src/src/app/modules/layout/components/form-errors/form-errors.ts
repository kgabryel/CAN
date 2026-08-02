import { Component, input, InputSignal } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { MatError } from '@angular/material/input';

@Component({
  imports: [MatError],
  selector: 'layout-form-errors',
  standalone: true,
  templateUrl: './form-errors.html',
})
export class FormErrors {
  public readonly errors: InputSignal<Map<string, string>> = input.required<Map<string, string>>();
  public readonly field: InputSignal<AbstractControl | null> =
    input.required<AbstractControl | null>();
}
