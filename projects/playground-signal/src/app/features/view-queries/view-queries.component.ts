import { Component, signal } from '@angular/core';

import { ViewChildComponent } from './view-child.component';
import { ViewChildrenComponent } from './view-children.component';

@Component({
  imports: [ViewChildComponent, ViewChildrenComponent],
  template: `
    <p>
      <button type="button" (click)="showViewChild.set(!showViewChild())">
        {{ showViewChild() ? 'Nascondi' : 'Mostra' }} viewChild
      </button>
      <button type="button" (click)="showViewChildren.set(!showViewChildren())">
        {{ showViewChildren() ? 'Nascondi' : 'Mostra' }} viewChildren
      </button>
    </p>

    @if (showViewChild()) {
      <app-view-child />
    }

    @if (showViewChildren()) {
      <app-view-children />
    }
  `,
})
export class ViewQueriesComponent {
  showViewChild = signal(true);
  showViewChildren = signal(true);
}
