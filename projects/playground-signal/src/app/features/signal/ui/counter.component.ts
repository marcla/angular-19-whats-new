import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  inject,
  Injectable,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

/**
 * - aggiungere il quadrato del contatore (power counter)
 * - aggiungere un incremento di 2
 * - aggiungere un incremento di 4
 * - indicare se il valore è pari / dispari
 * - rendere casuale il valore iniziale
 * - spostare lo stato in un service
 * - aggiornare il valore periodicamente con un setInterval
 */

const isOdd = (n: number) => !!(n % 2);
const pow = (n: number) => Math.pow(n, 2);
const randomize = () => Math.floor(Math.random() * 10);

@Injectable()
class SignalCounterService {
  count = signal(randomize());

  powerCount = computed(() => pow(this.count()));
  isOdd = computed(() => isOdd(this.count()));
  isEven = computed(() => !this.isOdd());
}

@Component({
  selector: 'app-signal-counter',
  providers: [SignalCounterService],
  template: `
    <p>Count: {{ store.count() }}</p>
    <p>Power Count: {{ store.powerCount() }}</p>
    <p>Is odd: {{ store.isOdd() }}</p>
    <p>Is even: {{ store.isEven() }}</p>

    <button (click)="increment()">Increment</button>
    <button (click)="incrementByTwo()">Increment by two</button>
    <button (click)="incrementByThree()">Increment by three</button>
    <button (click)="reset()">Reset</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignalCounterComponent {
  store = inject(SignalCounterService);

  constructor() {
    interval(5000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.store.count.set(randomize()));
  }

  increment() {
    this.store.count.update((value) => value + 1);
  }

  incrementByTwo() {
    this.store.count.update((value) => value + 2);
  }

  incrementByThree() {
    this.store.count.update((value) => value + 3);
  }

  reset() {
    this.store.count.set(0);
  }
}

@Injectable()
class CounterService {
  count = randomize();
  powerCount = pow(this.count);
  isOdd = isOdd(this.count);
  isEven = !this.isOdd;

  updateData() {
    this.powerCount = pow(this.count);
    this.isOdd = isOdd(this.count);
    this.isEven = !this.isOdd;
  }
}

@Component({
  selector: 'app-counter',
  providers: [CounterService],
  template: `
    <p>Count: {{ store.count }}</p>
    <p>Power Count: {{ store.powerCount }}</p>
    <p>Is odd: {{ store.isOdd }}</p>
    <p>Is even: {{ store.isEven }}</p>

    <button (click)="increment()">Increment</button>
    <button (click)="incrementByTwo()">Increment by two</button>
    <button (click)="incrementByThree()">Increment by three</button>
    <button (click)="reset()">Reset</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterComponent {
  store = inject(CounterService);
  cdr = inject(ChangeDetectorRef);

  constructor() {
    interval(5000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        this.store.count = randomize();
        this.store.updateData();
        this.cdr.markForCheck();
      });
  }

  increment() {
    this.store.count = this.store.count + 1;
    this.store.updateData();
  }

  incrementByTwo() {
    this.store.count = this.store.count + 2;
    this.store.updateData();
  }

  incrementByThree() {
    this.store.count = this.store.count + 3;
    this.store.updateData();
  }

  reset() {
    this.store.count = 0;
    this.store.updateData();
  }
}
