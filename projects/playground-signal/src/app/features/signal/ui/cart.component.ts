import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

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

    <button (click)="updatePrice()">Update Price</button>
    <input type="number" min="0" [formControl]="quantityFormControl" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignalCartComponent {
  price = signal(10);

  quantityFormControl = new FormControl<number>(2, { nonNullable: true });
  quantity = toSignal(this.quantityFormControl.valueChanges, { initialValue: this.quantityFormControl.value });

  total = computed(() => this.price() * this.quantity());

  updatePrice() {
    this.price.set(20);
  }
}
