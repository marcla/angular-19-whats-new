import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-greeting',
  standalone: false,
  template: `<p appHighlight="lightblue">Ciao {{ name }} ({{ name | initials }})</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GreetingComponent {
  @Input({ required: true }) name!: string;
}
