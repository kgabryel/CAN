import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { map, Observable, Subscription } from 'rxjs';

export class FormUtils {
  public static clearNumberInput(
    input: FormControl,
    minValue: number | null = null,
  ): Observable<number | null> {
    return input.valueChanges.pipe(
      map((value: unknown) => {
        if (value === '' || value === null) {
          return null;
        }
        const num = Math.round(Number(value));

        if (isNaN(num)) {
          return null;
        }

        return minValue !== null && num < minValue ? null : num;
      }),
    );
  }

  public static applyClearNumberInput(
    input: FormControl,
    destroyRef: DestroyRef,
    minValue: number | null = null,
  ): Subscription {
    return FormUtils.clearNumberInput(input, minValue)
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe((value: number | null) => input.setValue(value, { emitEvent: false }));
  }
}
