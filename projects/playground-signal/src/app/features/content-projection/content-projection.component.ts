import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CardComponent } from './ui/card.component';

/**
 * - aggiungere un contenuto di fallback per l'header
 * - aggiungere un contenuto di fallback per il footer
 * - proiettare nell'header un <ng-container> usando ngProjectAs
 */

@Component({
  imports: [CardComponent],
  template: `
    <h1>Content projection</h1>

    <app-card>
      <h3 card-header>Card completa</h3>
      <p>Questa card riceve header, corpo e footer.</p>
      <span card-footer>Aggiornata oggi</span>
    </app-card>

    <app-card>
      <p>Questa card non riceve un header: oggi l'intestazione resta vuota.</p>
      <span card-footer>Aggiornata ieri</span>
    </app-card>

    <app-card>
      <h3 card-header>Card senza footer</h3>
      <p>Questa card non riceve un footer: oggi il piè di pagina resta vuoto.</p>
    </app-card>

    <app-card>
      <ng-container>
        <em>Titolo</em> composto da più nodi
      </ng-container>
      <p>L'intestazione di questa card è dentro un ng-container: oggi finisce nel corpo.</p>
    </app-card>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentProjectionComponent {}
