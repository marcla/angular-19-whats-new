import { afterNextRender, ChangeDetectionStrategy, Component, computed, viewChildren } from '@angular/core';
import { TaskColumnComponent, TaskStoreService } from './ui/task-column.component';

/**
 * - accedere all'elemento all'interno di ngOnInit
 * - leggere il service TaskStoreService presente nell'elemento con read e senza
 * - ciclare sui risultati
 * - convertire in signal
 * - crea un contatore globale dei task nelle colonne
 */

@Component({
  selector: 'app-view-children',
  imports: [TaskColumnComponent],
  template: `
    <app-task-column />
    <app-task-column />
    <app-task-column />

    <p>Task totali: {{ totalCount() }}</p>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewChildrenComponent {
  // Con read si ottiene il TaskStoreService di ciascuna colonna invece del componente
  taskColumns = viewChildren(TaskColumnComponent, { read: TaskStoreService });

  // Contatore globale: si aggiorna quando cambia il numero di task in una qualunque colonna
  totalCount = computed(() => this.taskColumns().reduce((acc, column) => acc + column.count(), 0));

  constructor() {
    // Ciclo sui risultati, una volta che la view è stata renderizzata
    afterNextRender(() => {
      this.taskColumns().forEach((column, index) => console.log(`colonna ${index + 1}:`, column.count()));
    });
  }
}
