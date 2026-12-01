import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { delay, of } from 'rxjs';

/**
 * - eliminare le ripetizioni di order.customer.address.city con @let
 * - calcolare il totale di riga con @let dentro il @for
 * - sottoscrivere user$ una sola volta con @let e la pipe async
 */

type OrderItem = { name: string; price: number; quantity: number };

@Component({
  imports: [AsyncPipe, CurrencyPipe],
  template: `
    <h1>Riepilogo ordine</h1>

    <p>Operatore: {{ (user$ | async)?.name }} ({{ (user$ | async)?.role }})</p>

    <h2>Spedizione</h2>
    <p>Città: {{ order.customer.address.city }}</p>
    <p>Consegna prevista a {{ order.customer.address.city }} entro 3 giorni.</p>
    <p>Spedizione gratuita per {{ order.customer.address.city }}: {{ order.customer.address.city === 'Milano' ? 'sì' : 'no' }}</p>

    <h2>Articoli</h2>
    <ul>
      @for (item of order.items; track item.name) {
        <li>
          {{ item.name }}: {{ item.price * item.quantity | currency: 'EUR' }}
          @if (item.price * item.quantity > 100) {
            <strong>(sopra i 100 €: {{ item.price * item.quantity | currency: 'EUR' }})</strong>
          }
        </li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LetSyntaxComponent {
  readonly user$ = of({ name: 'Grace Hopper', role: 'admin' }).pipe(delay(1000));

  readonly order: {
    customer: { name: string; address: { city: string } };
    items: OrderItem[];
  } = {
    customer: { name: 'Mario Rossi', address: { city: 'Milano' } },
    items: [
      { name: 'Tastiera', price: 45, quantity: 1 },
      { name: 'Monitor', price: 189, quantity: 2 },
      { name: 'Cavo HDMI', price: 9.9, quantity: 3 },
    ],
  };
}
