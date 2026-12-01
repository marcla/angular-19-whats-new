import { AfterContentInit, Component, ContentChildren, QueryList } from '@angular/core';

import { TabComponent } from './tab.component';

@Component({
  selector: 'app-tabs',
  template: `
    <nav>
      @for (tab of tabs; track tab) {
        <button type="button" [class.active]="tab.active" (click)="select(tab)">{{ tab.label }}</button>
      }
    </nav>

    <div class="panel">
      <ng-content />
    </div>
  `,
  styles: `
    nav {
      display: flex;
      gap: 4px;
    }

    button.active {
      font-weight: bold;
    }

    .panel {
      border: 1px solid #999;
      padding: 8px 16px;
    }
  `,
})
export class TabsComponent implements AfterContentInit {
  @ContentChildren(TabComponent) tabs!: QueryList<TabComponent>;

  ngAfterContentInit(): void {
    const first = this.tabs.first;

    if (first) {
      first.active = true;
    }
  }

  select(selected: TabComponent) {
    this.tabs.forEach((tab) => (tab.active = tab === selected));
  }
}
