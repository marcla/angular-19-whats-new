import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <header>
      <ng-content select="[card-header]">Senza titolo</ng-content>
    </header>

    <section>
      <ng-content />
    </section>

    <footer>
      <ng-content select="[card-footer]">Nessuna informazione aggiuntiva</ng-content>
    </footer>
  `,
  styles: `
    :host {
      display: block;
      border: 1px solid #999;
      border-radius: 8px;
      padding: 8px 16px;
      margin-bottom: 16px;
    }

    header {
      font-weight: bold;
      border-bottom: 1px solid #ddd;
    }

    footer {
      font-size: 0.8em;
      color: #666;
      border-top: 1px solid #ddd;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {}
