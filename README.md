# Angular — What's New (16.x → 19.x)

Progetto playground del corso **"Angular what's new (16.x → 19.x)"**, rivolto a sviluppatori che migrano da versioni precedenti di Angular. Accompagna le slide illustrando le principali novità del framework fino alla versione 19.2:

- componenti standalone, Directive Composition API, lazy loading dei componenti;
- nuovi lifecycle hook (`afterRender`, `afterNextRender`) e `DestroyRef`;
- content projection con contenuto di fallback, `@defer`, `@let`, template literals nei template;
- Signal (`signal`, `computed`, `effect`, interop RxJS), `input()` / `output()`, `model()`;
- signal queries (`viewChild`, `viewChildren`, `contentChild`, `contentChildren`);
- `linkedSignal`, `resource()`, `rxResource()`, `httpResource()`.

## Struttura del progetto

```
projects/
└── playground-signal/   ← app Angular con gli esempi e gli esercizi del corso
slides.org               ← slide del corso (formato Org-mode)
.planning/               ← piani di revisione del corso
.docs/                   ← documentazione del sistema di agenti AI e del formato dei piani
.github/agents/          ← definizione degli agenti AI per la manutenzione
```

> Per dettagli sul sistema di agenti AI usato per mantenere il corso, vedi [`.docs/agents.md`](.docs/agents.md).

## Branch

| Branch      | Contenuto                                                                 |
|-------------|---------------------------------------------------------------------------|
| `main`      | slide, documentazione e codebase iniziale: il punto di partenza degli esercizi |
| `solutions` | `main` + le soluzioni agli esercizi (solo modifiche sotto `projects/`)    |

`solutions` viene sempre ribasato su `main`: slide e documentazione si modificano solo su `main`.

## Esercizi

Ogni pagina del playground corrisponde a una sezione delle slide (link "Playground" in `slides.org`). Gli esercizi sono descritti in un blocco di commento all'inizio del componente, ad esempio:

```ts
/**
 * - provare ad utilizzare computed() per risolvere il problema
 * - utilizzare linkedSignal(() => ...)
 */
```

Per confrontare il tuo lavoro con la soluzione:

```bash
git diff main solutions -- projects/playground-signal/src/app/features/<feature>
# oppure
git checkout solutions
```

## Avvio

Requisiti: Node.js `22.11.0` (vedi `.nvmrc`).

```bash
npm ci
npm start                                  # ng serve --project playground-signal
npx ng build --configuration development   # build di verifica
```

Apri `http://localhost:4200/`: il menu in alto elenca tutte le pagine del playground.
