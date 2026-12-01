import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

/**
 * - riscrivere il binding [title] usando un template literal
 * - riscrivere la descrizione in un'unica interpolazione con template literal
 * - costruire la classe del badge con un template literal
 */

type Level = 'junior' | 'senior';

@Component({
  template: `
    <h1>Template literals</h1>

    <div class="user-card" [title]="\`\${user().name} \${user().lastname} (\${user().level})\`">
      <p>{{ \`Descrizione: \${user().name} \${user().lastname}, \${user().age} anni\` }}</p>
      <span [class]="\`badge badge-\${user().level}\`">{{ user().level }}</span>
    </div>

    <button (click)="toggleLevel()">Cambia livello</button>
  `,
  styles: `
    .user-card {
      border: 1px solid #999;
      padding: 8px 16px;
      margin-bottom: 16px;
    }

    .badge {
      padding: 2px 8px;
      border-radius: 8px;
      color: white;
    }

    .badge-junior {
      background: seagreen;
    }

    .badge-senior {
      background: rebeccapurple;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemplateLiteralsComponent {
  readonly user = signal<{ name: string; lastname: string; age: number; level: Level }>({
    name: 'Ada',
    lastname: 'Lovelace',
    age: 36,
    level: 'junior',
  });

  toggleLevel() {
    this.user.update((user) => ({ ...user, level: user.level === 'junior' ? 'senior' : 'junior' }));
  }
}
