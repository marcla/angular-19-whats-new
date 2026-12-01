import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { HighlightDirective } from './highlight.directive';
import { InitialsPipe } from './initials.pipe';

@Component({
  selector: 'app-greeting',
  imports: [HighlightDirective, InitialsPipe],
  template: `<p appHighlight="lightblue">Ciao {{ name }} ({{ name | initials }})</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GreetingComponent {
  @Input({ required: true }) name!: string;
}
