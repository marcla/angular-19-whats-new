import { Component } from '@angular/core';

import { TabComponent } from './ui/tab.component';
import { TabsComponent } from './ui/tabs.component';

/**
 * - convertire @ContentChildren in contentChildren()
 * - gestire il tab attivo con un signal e calcolare il tab corrente con computed()
 * - includere anche il tab annidato nel <div> usando descendants: true
 */

@Component({
  imports: [TabsComponent, TabComponent],
  template: `
    <h1>Content queries</h1>

    <app-tabs>
      <app-tab label="Panoramica">Contenuto della panoramica.</app-tab>
      <app-tab label="Dettagli">Contenuto dei dettagli.</app-tab>

      <div class="wrapper">
        <app-tab label="Annidato">Questo tab è dentro un div: grazie a descendants: true compare tra i pulsanti.</app-tab>
      </div>
    </app-tabs>
  `,
})
export class ContentQueriesComponent {}
