import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { RatingComponent } from './ui/rating.component';

/**
 * - convertire value/valueChange in un model()
 * - nel padre trasformare rating in un signal mantenendo [(value)]
 * - mostrare nel figlio un'etichetta derivata (es. "Ottimo" se >= 4) con computed()
 * - rendere value obbligatorio con model.required()
 */

@Component({
  imports: [RatingComponent],
  template: `
    <h1>Model inputs</h1>

    <app-rating [(value)]="rating" />

    <p>Valutazione: {{ rating() }}</p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModelInputsComponent {
  rating = signal(3);
}
