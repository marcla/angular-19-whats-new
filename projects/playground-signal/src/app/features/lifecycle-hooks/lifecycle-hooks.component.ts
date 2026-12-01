import { afterRender, ChangeDetectionStrategy, Component, ElementRef, ViewChild } from '@angular/core';

/**
 * - sostituire ngAfterViewChecked e il flag scrollToBottom con afterRender()
 * - valutare se afterNextRender() è sufficiente e perché
 */

@Component({
  imports: [],
  template: `
    <div #listContainer style="height: 100px; overflow-y: auto; border: 1px solid black;">
      @for (item of items; track $index) {
        <div>{{ item }}</div>
      }
    </div>

    <button (click)="aggiungiElemento()">Aggiungi elemento</button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LifecycleHooksComponent {
  @ViewChild('listContainer') listContainer!: ElementRef;
  items: string[] = [];

  /**
   * afterNextRender() registrato nel costruttore non basterebbe: viene eseguito una sola volta,
   * al primo render, e non dopo l'aggiunta dei nuovi elementi. Servirebbe registrarlo di nuovo
   * a ogni click (passando l'injector); afterRender() invece viene eseguito dopo ogni render.
   */
  constructor() {
    afterRender(() => {
      this.listContainer.nativeElement.scrollTop = this.listContainer.nativeElement.scrollHeight; // Scorri in basso dopo l'aggiornamento del DOM
    });
  }

  aggiungiElemento() {
    this.items.push(`Elemento ${this.items.length + 1}`);
  }
}
