import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'price',
  standalone: true,
})
export class PricePipe implements PipeTransform {
  public transform(value: number | null): string {
    if (value === null) {
      return '-';
    }
    if (value === 0) {
      return '0 $';
    }
    const symbol = value < 0 ? '-' : '';
    value = Math.round(Math.abs(value));
    if (value < 1000) {
      return `${symbol}${value} $`;
    }
    const tier = Math.floor(Math.log10(value) / 3);
    value = value / 1000 ** tier;
    const suffix = tier === 0 ? '' : 'k'.repeat(tier);

    return `${symbol}${parseFloat(value.toFixed(2))}${suffix} $`;
  }
}
