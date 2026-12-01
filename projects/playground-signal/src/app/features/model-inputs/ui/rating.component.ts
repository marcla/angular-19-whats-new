import { ChangeDetectionStrategy, Component, computed, model } from '@angular/core';

@Component({
  selector: 'app-rating',
  template: `
    @for (star of stars; track star) {
      <button type="button" (click)="value.set(star)" [class.active]="star <= value()">★</button>
    }
    <span class="label">{{ label() }}</span>
  `,
  styles: `
    button {
      border: none;
      background: none;
      font-size: 24px;
      color: #ccc;
      cursor: pointer;
    }

    button.active {
      color: goldenrod;
    }

    .label {
      margin-left: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatingComponent {
  readonly stars = [1, 2, 3, 4, 5];

  // model.required(): il padre deve sempre fornire il valore con [(value)] o [value]
  value = model.required<number>();

  label = computed(() => (this.value() >= 4 ? 'Ottimo' : this.value() >= 3 ? 'Buono' : 'Da migliorare'));
}
