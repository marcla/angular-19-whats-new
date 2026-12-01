import { ChangeDetectionStrategy, Component, computed, contentChildren, effect, signal } from '@angular/core';

import { TabComponent } from './tab.component';

@Component({
  selector: 'app-tabs',
  template: `
    <nav>
      @for (tab of tabs(); track tab; let index = $index) {
        <button type="button" [class.active]="tab === current()" (click)="selectedIndex.set(index)">
          {{ tab.label() }}
        </button>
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
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsComponent {
  // descendants: true include anche i tab annidati dentro altri elementi proiettati
  tabs = contentChildren(TabComponent, { descendants: true });

  selectedIndex = signal(0);

  current = computed<TabComponent | undefined>(() => this.tabs()[this.selectedIndex()]);

  constructor() {
    // Sincronizza lo stato "attivo" di ogni tab con il tab corrente
    effect(() => {
      const current = this.current();
      this.tabs().forEach((tab) => tab.active.set(tab === current));
    });
  }
}
