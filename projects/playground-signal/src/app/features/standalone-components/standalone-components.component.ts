import { ChangeDetectionStrategy, Component } from '@angular/core';

import { GreetingComponent } from './ui/greeting.component';

/**
 * - convertire InitialsPipe in pipe standalone e importarla direttamente dove serve
 * - convertire HighlightDirective in direttiva standalone
 * - convertire GreetingComponent in componente standalone dichiarando le sue dipendenze in imports
 * - eliminare LegacyModule
 */

@Component({
  imports: [GreetingComponent],
  template: `
    <h1>Componenti standalone</h1>

    <app-greeting name="Ada Lovelace" />
    <app-greeting name="Alan Mathison Turing" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StandaloneComponentsComponent {}
