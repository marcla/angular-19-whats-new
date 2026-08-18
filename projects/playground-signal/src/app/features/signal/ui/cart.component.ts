import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { startWith } from 'rxjs';

/**
 * - usare un campo input per impostare il valore della quantità
 */

@Component({
  selector: 'app-signal-cart',
  imports: [ReactiveFormsModule],
  template: `
    <p>Price: {{ price() }}</p>
    <p>Quantity: {{ quantity() }}</p>
    <p>Total: {{ total() }}</p>

    <input type="number" [formControl]="priceFormControl" />
    <button (click)="updateQuantity()">Update Quantity</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignalCartComponent {
  priceFormControl = new FormControl<number>(10, { nonNullable: true });
  price = toSignal(this.priceFormControl.valueChanges.pipe(startWith(10)));
  quantity = signal(2);

  total = computed(() => (this.price() ?? 0) * this.quantity());

  updateQuantity() {
    this.quantity.update((value) => value + 1);
  }
}
