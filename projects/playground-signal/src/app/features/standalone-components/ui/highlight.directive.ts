import { Directive, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.backgroundColor]': 'appHighlight || "yellow"',
    '[style.padding.px]': '4',
  },
})
export class HighlightDirective {
  @Input() appHighlight = '';
}
