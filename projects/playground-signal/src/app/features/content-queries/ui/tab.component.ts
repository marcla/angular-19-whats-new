import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tab',
  template: `
    @if (active) {
      <ng-content />
    }
  `,
})
export class TabComponent {
  @Input({ required: true }) label!: string;

  /** Impostato dal componente TabsComponent */
  active = false;
}
