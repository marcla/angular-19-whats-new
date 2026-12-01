import { NgModule } from '@angular/core';

import { GreetingComponent } from './ui/greeting.component';
import { HighlightDirective } from './ui/highlight.directive';
import { InitialsPipe } from './ui/initials.pipe';

/**
 * Modulo "legacy": dichiara componente, direttiva e pipe non standalone
 * ed esporta solo il componente, che è l'unico usato dall'esterno.
 */
@NgModule({
  declarations: [GreetingComponent, HighlightDirective, InitialsPipe],
  exports: [GreetingComponent],
})
export class LegacyModule {}
