import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * - aggiungere il quadrato del contatore (power counter)
 * - aggiungere un incremento di 2
 * - aggiungere un incremento di 4
 * - indicare se il valore è pari / dispari
 * - rendere casuale il valore iniziale
 * - spostare lo stato in un service
 * - aggiornare il valore periodicamente con un setInterval
 */

/* @Component({
  selector: 'app-signal-counter',
  template: `
    <p>Count: {{ count() }}</p>

    <button (click)="increment()">Increment</button>
    <button (click)="reset()">Reset</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignalCounterComponent {
  count = signal(0);

  increment() {
    this.count.update((value) => value + 1);
  }

  reset() {
    this.count.set(0);
  }
} */

@Component({
  selector: 'app-counter',
  template: `
    <p>Count: {{ count }}</p>

    <button (click)="increment()">Increment</button>
    <button (click)="reset()">Reset</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterComponent {
  count = 0;

  increment() {
    this.count = this.count + 1;
  }

  reset() {
    this.count = 0;
  }
}
