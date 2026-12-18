import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'hideno',
})
export class HidenoPipe implements PipeTransform {
  transform(value: number):string{
    return "*".repeat(6);
  }
}
