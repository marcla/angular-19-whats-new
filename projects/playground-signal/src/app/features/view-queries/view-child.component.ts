import { AfterViewInit, ChangeDetectionStrategy, Component, OnInit, viewChild } from '@angular/core';
import { TaskColumnComponent, TaskStoreService } from './ui/task-column.component';

/**
 * - accedere all'elemento all'interno di ngOnInit
 * - leggere il service TaskStoreService presente nell'elemento con read e senza
 * - convertire in signal
 */

/**
 * Passo 1: con il decoratore, l'elemento è disponibile in ngOnInit solo con
 * `@ViewChild(TaskColumnComponent, { static: true })` (l'elemento non è dentro @if/@for).
 * Le signal query non hanno l'opzione static: il loro valore è disponibile appena la view è creata.
 *
 * Passo 2: il service si può leggere in due modi:
 * - senza read: `viewChild(TaskStoreService)`, perché le query trovano anche i provider
 *   definiti dai componenti figli presenti nel template;
 * - con read: `viewChild(TaskColumnComponent, { read: TaskStoreService })`, che individua
 *   l'elemento tramite il componente e legge il service dal suo injector.
 */

@Component({
  selector: 'app-view-child',
  imports: [TaskColumnComponent],
  template: `
    <app-task-column />
    <p>Numero di task nella colonna: {{ taskColumnService()?.count() }}</p>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ViewChildComponent implements OnInit, AfterViewInit {
  taskColumn = viewChild(TaskColumnComponent);
  taskColumnService = viewChild(TaskColumnComponent, { read: TaskStoreService });

  constructor() {
    console.log(`constructor()`, this.taskColumn());
  }

  ngOnInit(): void {
    console.log(`ngOnInit()`, this.taskColumn());
  }

  ngAfterViewInit(): void {
    console.log(`ngAfterViewInit()`, this.taskColumn(), this.taskColumnService());
  }
}
