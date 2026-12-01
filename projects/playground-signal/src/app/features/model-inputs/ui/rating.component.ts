import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-rating',
  template: `
    @for (star of stars; track star) {
      <button type="button" (click)="valueChange.emit(star)" [class.active]="star <= value">★</button>
    }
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
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RatingComponent {
  readonly stars = [1, 2, 3, 4, 5];

  @Input() value = 0;
  @Output() valueChange = new EventEmitter<number>();
}
