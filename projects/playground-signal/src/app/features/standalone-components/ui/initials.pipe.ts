import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'initials',
  standalone: false,
})
export class InitialsPipe implements PipeTransform {
  transform(fullName: string): string {
    return fullName
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0].toUpperCase())
      .join('');
  }
}
