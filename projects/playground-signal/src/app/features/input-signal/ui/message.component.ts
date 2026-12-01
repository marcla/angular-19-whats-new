import { ChangeDetectionStrategy, Component, computed, input, Signal } from '@angular/core';

/**
 * - convertire @Input in input.required() mantenendo il transform
 * - sostituire ngOnChanges con valori derivati tramite computed()
 */

@Component({
  selector: 'app-account',
  imports: [],
  template: `
    <p>Username: {{ username() }}</p>
    <p>Iniziali: {{ initial() }}</p>
    <p>Nome: {{ name() }}</p>
    <p>Cognome: {{ lastName() }}</p>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountComponent {
  username = input.required({
    transform: (value: string) => value.toUpperCase(),
  });

  private splitted: Signal<[string, string]> = computed(() => {
    const [user = '', lastName = ''] = this.username().split(' ');

    return [user, lastName];
  });
  name = computed(() => this.splitted()[0]?.toLowerCase());
  lastName = computed(() => this.splitted()[1].toLowerCase());
  initial = computed(() => `${this.name()![0]}${this.lastName()![0]}`.toUpperCase());
}

