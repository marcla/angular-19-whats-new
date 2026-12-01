import { Directive, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: false,
  host: {
    '[style.backgroundColor]': 'appHighlight || "yellow"',
    '[style.padding.px]': '4',
  },
})
export class HighlightDirective {
  @Input() appHighlight = '';
}
