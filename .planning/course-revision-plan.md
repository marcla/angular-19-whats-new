# Piano di revisione — Angular what's new (16.x → 19.x)

Questo file traccia gli step incrementali per portare il corso (`slides.org` + playground
`projects/playground-signal`) a uno stato consistente, tecnicamente corretto e allineato tra i
branch `main` e `solutions`.

Regole di esecuzione:

- Ogni task è indipendente e va eseguito **uno alla volta**; le dipendenze sono dichiarate in
  "Note" in fondo al file.
- Segna un task come `[x]` **solo dopo** averlo verificato e committato (lo fa lo sviluppatore,
  non l'orchestratore).
- Ogni task delle fasi 6–11 riporta: **Branch** su cui lavorare, **Problema**, **Azione**,
  **Criterio di accettazione**. I riferimenti a `slides.org` usano il titolo di sezione/sotto-sezione
  e il testo citato (non i numeri di riga, che cambiano a ogni modifica).

Classificazione dei task (vedi `.docs/planning-file-format.md`):

| *Tag*        | *Esecutore*                               | *Perimetro*                                   |
|--------------+-------------------------------------------+-----------------------------------------------|
| `[TESTO]`    | `course-text-editor`                      | solo `slides.org`                             |
| `[CODICE]`   | `course-code-editor`                      | solo `projects/`                              |
| `[MANUALE]`  | sviluppatore (l'orchestratore si ferma)   | git, README, `.docs/`, `.github/`, verifiche  |

Le fasi 1–5 non hanno tag per task: sono tutte `[TESTO]` tranne la Fase 4 (`[MANUALE]`).

---

## Stato verificato (2026-12-01)

Verifica eseguita sul repository prima della riscrittura del piano. È il punto di partenza
delle fasi 6–11.

- Branch corrente: `solutions` (`3035bce`), 1 commit avanti rispetto a `origin/solutions` (`8bf0b8a`).
- Modifiche **non committate** su `solutions`: `slides.org` (lavoro 5.3.x: titoli, registro) e
  questo file.
- `main` locale (`8f03c75`) ha 3 commit non pushati; `origin/main` e `github/main` sono fermi a
  `9d8a35c` (2025-04-17). `github` non ha il branch `solutions`.
- `slides.org` su `main` è **più vecchio** di quello su `solutions` (mancano le conclusioni
  aggiunte in 5.2.2, la rimozione delle emoji, le correzioni resource/template literals, i link
  playground di Linked Signal e resource). Questo contraddice l'obiettivo della Fase 4.
- `git diff main solutions --stat` mostra, oltre a `projects/`, anche `slides.org` e
  `.planning/course-revision-plan.md`.
- Branch `lessons` e `solution` non esistono più (né in locale né su `origin`): 4.4 e 4.6 sono effettive.
- Stash presenti:
  - `stash@{0}` (su `main` @ `9d8a35c`): soluzioni **non portate** per `http-resource`,
    `linked-signal`, `view-queries`.
  - `stash@{1}` (su `main` @ `28ae3da`): versione precedente delle soluzioni signal/input-signal,
    superata da `8bf0b8a`.
  - `stash@{2}` (su `main` @ `f235026`): vecchie modifiche a `slides.org` e una route
    `httpResource` superata dall'attuale `http-resource`.
  - `stash@{3}` (su `solution` @ `48bc8fd`): modifica a `projects/signal/...`, progetto che non
    esiste più.
- Build `npx ng build --configuration development` su `solutions`: **OK** (Angular 19.2.3).
  Build su `main`: non ancora verificata dopo i commit di agosto 2026.
- Soluzioni non coerenti con il testo degli esercizi (vedi Fase 10).
- Restano circa 45 imprecisioni tecniche in `slides.org` (vedi Fase 7) e incoerenze formali
  (vedi Fase 8).
- Sei sezioni hanno il playground come `TODO` commentato (vedi Fase 9).
- Stabilità delle API verificata sui tag JSDoc di `node_modules/@angular/core/index.d.ts` (19.2.3):
  - `@developerPreview`: `afterRender`, `afterNextRender`, `effect`, `linkedSignal`.
  - `@experimental`: `resource`, `rxResource`, `ResourceStatus`, `ResourceRef`, `httpResource`,
    `provideExperimentalZonelessChangeDetection`.
  - Stabili: `signal`, `computed`, `input`, `model`, `viewChild`, `contentChild(ren)`, `DestroyRef`.

---

## Esito (2026-12-01)

Tutte le fasi 6–11 sono state eseguite. Note rispetto a quanto pianificato:

- **7.8.1:** la guida v19 (`v19.angular.dev/guide/templates/expression-syntax`) elenca i template
  string tra i letterali supportati, senza etichette di stabilità. La nota "developer preview" è
  stata rimossa. Il post ufficiale della 19.2 non era leggibile (HTTP 403).
- **8.5:** `v19.angular.dev/guide/http/http-resource` non esiste: per `httpResource` si usa la
  pagina API `v19.angular.dev/api/common/http/httpResource`. Attenzione: il sito risponde 200
  anche alle pagine inesistenti, quindi la verifica si fa sul `<title>` della pagina.
- **9.2.a:** aggiunta una quarta card con un `<ng-container>`, che serve all'esercizio su `ngProjectAs`.
- **9.6.a:** `TabComponent`/`TabsComponent` su `main` non usano OnPush: con le proprietà semplici
  impostate dal genitore la vista non si aggiornerebbe. La soluzione usa signal e OnPush.
- **10.3:** la quantità usa `toSignal(valueChanges, { initialValue })` invece di `startWith`.
- **10.9:** `handleChangeScore()` restituisce un nuovo oggetto: mutare quello esistente non notifica il signal.
- **Route:** riordinate secondo la sequenza delle sezioni di `slides.org`.
- **Smoke test:** eseguito con Chrome headless (`--dump-dom` + log della console) su tutte le 15
  route di entrambi i branch. Nessun errore; verificato il DOM atteso dei nuovi esempi. Le
  interazioni (click) non sono state automatizzate.

---

## Decisioni prese

Riferimento per tutti i task. Se una decisione cambia, aggiornala qui prima di eseguire i task
che ne dipendono.

- **D1 — Branch.** `slides.org`, `.planning/`, `.docs/`, `.github/`, `README.md` vivono su `main`.
  `solutions` = `main` + soli commit di soluzioni sotto `projects/`. Dopo ogni commit su `main`,
  `solutions` viene ribasato su `main`.
- **D2 — Stash.** Le soluzioni di `stash@{0}` vanno portate su `solutions` (Fase 10), verificate
  contro il testo degli esercizi. Gli stash 1–3 vanno scartati dopo verifica.
- **D3 — Errori tecnici residui.** Nuova fase (Fase 7), un task per errore.
- **D4 — Versioni successive alla 19.** Il contenuto resta fedele ad Angular 19.2. Dove un'API è
  stata rinominata o ha cambiato stabilità nella v20+, aggiungi **una sola riga** nel formato:
  `*Nota (v20+):* <cambiamento>.`
- **D5 — Playground mancanti.** Vanno creati i 6 esempi mancanti, **con esercizi** su `main` e
  **soluzioni** su `solutions` (Fase 9).
- **D6 — Argomenti non trattati.** Nessun nuovo capitolo: vanno elencati nella sezione "Backlog"
  di questo file. Il README va corretto perché citi solo ciò che il corso copre.
- **D7 — Fonte di verità degli esercizi.** Fa fede il testo dell'esercizio (blocco `/** - ... */`
  nel componente su `main`). Le soluzioni:
  - non lasciano codice commentato;
  - non rimuovono miglioramenti presenti su `main` estranei all'esercizio;
  - per esercizi in più passi, contengono lo stato finale (eventualmente con un commento breve
    che spiega i passi intermedi).
- **D8 — Task git.** Marcati `[MANUALE]`, con i comandi esatti. Il push va su entrambi i remote:
  `origin` (GitLab) e `github`.
- **D9 — Funzionalità precedenti alla v16** (standalone v14/v15, `hostDirectives` v15, lazy
  `createComponent` v14). Restano nel corso con la versione corretta nel
  titolo e una frase nell'introduzione: "Precede il range del corso (16→19), ma è inclusa come
  base per le sezioni successive."
- **D10 — Emoji** (da 5.1.1). Nessuna emoji; si usano grassetto/corsivo.
- **D11 — Struttura delle sezioni** (da 5.2.1). Introduzione → Esempio base → Approfondimento →
  Tabella comparativa (opzionale) → Playground → Conclusione/Quando usare.
- **D12 — Registro** (da 5.3.1). Forma diretta in seconda persona ("puoi usare") nel testo
  discorsivo. Negli elenchi di casi d'uso è ammesso l'infinito ("Utilizzare ~@defer~ per...").
  Vietate le forme impersonali o alla prima persona plurale ("è possibile", "si utilizza",
  "utilizziamo", "supponiamo", "otteniamo").
- **D13 — Pattern dei titoli** (da 5.3.2). `* <Nome feature> [(<API>)] (Novità dalla vX[.Y][, stabile da vZ])`.
  Per le API non stabili in 19.2: `(Novità dalla vX[.Y], developer preview)`
  oppure `(Novità dalla vX[.Y], experimental)`.
- **D14 — Link alla documentazione.** I link "Guida ufficiale" puntano
  a `https://v19.angular.dev/...`, la documentazione versionata coerente con il corso.
  `angular.dev` documenta l'ultima versione e alcune API sono cambiate.
- **D15 — Convenzioni del playground.**
  - Ogni feature sta in `projects/playground-signal/src/app/features/<route>/`, con un componente
    pagina `<route>.component.ts` e i sotto-componenti in `ui/`.
  - La route è registrata in `app.routes.ts` con `path`, `title` e `loadComponent`; il menu si
    genera da solo da `routes`.
  - Componenti standalone senza `standalone: true` (default in v19), template inline,
    `ChangeDetectionStrategy.OnPush`, `inject()` al posto del costruttore.
  - Il blocco esercizi `/** - ... */` va subito dopo gli import, in **italiano**.
  - Nessuna nuova dipendenza npm.
- **D16 — Verifica degli snippet in `slides.org`.** Ogni snippet TypeScript modificato in Fase 7
  va verificato con la "Procedura di verifica snippet" (vedi "Note").

---

## Fase 1 — Correzioni tecniche in `slides.org`

Errori di codice, API errate o esempi mal formati.

- [x] **1.1** — *Linked Signal*: correggere l'esempio di `linkedSignal` che usa `this.basePrice` / `this.taxRate` dentro una funzione standalone (il `this` non ha contesto valido lì).
- [x] **1.2** — *resource / rxResource / httpResource*: sostituire `.replay()` con `.reload()`, che è il nome corretto nell'API ufficiale di `ResourceRef`.
- [x] **1.3** — *Template literals*: correggere il primo snippet della sezione (il blocco "prima") che contiene la sintassi malformata `title="{{ user.name }} + "" + {{ user.lastname }}"`.
- [x] **1.4** — *resource / rxResource / httpResource*: riformulare la colonna "Reattività" nella tabella di confronto — `resource()` è reattiva se si usa un `request` signal, la distinzione va spiegata più accuratamente.
  - *Nota di verifica (2026-12-01):* la tabella è ancora imprecisa (input e reattività di `rxResource`/`httpResource`) → vedi **7.13.6**.

---

## Fase 2 — Contenuto incompleto o da aggiornare in `slides.org`

Sezioni corrette ma che mancano di aggiornamenti rispetto al range 16→19.

- [x] **2.1** — *Standalone Components*: aggiungere una nota che in Angular 19 `standalone: true` è il default e non va più dichiarato esplicitamente.
  - *Nota di verifica:* il testo di "** Componenti Standalone" contraddice ancora la nota → vedi **7.1.4**.
- [x] **2.2** — *Standalone Components (forRoot/forChild)*: aggiungere un riferimento a `app.config.ts` come alternativa moderna a `main.ts` per `bootstrapApplication` (pattern introdotto nello scaffolding dalla v17).
- [x] **2.3** — *Signal Form*: la sezione è commentata con `#+BEGIN_COMMENT`. Decidere se rimuoverla del tutto oppure aggiungere una nota "non ancora stabile". (**Esito:** sezione rimossa; non è più presente in `slides.org`.)
- [x] **2.4** — *Template literals*: verificare che la versione di riferimento (19.2) sia coerente con la copertura del corso (16→19) e aggiungere una nota se si tratta di una feature in preview/RC.
  - *Nota di verifica:* la nota "developer preview" aggiunta non trova riscontro nelle fonti consultate → vedi **7.8.1**.

---

## Fase 3 — Playground e link mancanti in `slides.org`

- [x] **3.1** — *Standalone Components*: link playground mancante.
- [x] **3.2** — *Content Projection (`<ng-content>`)*: link playground mancante.
- [x] **3.3** — *@let (Angular 18)*: link playground mancante.
- [x] **3.4** — *Template literals*: link playground mancante.
- [x] **3.5** — *View Queries (ViewChild / ViewChildren)*: link playground mancante.
- [x] **3.6** — *Two-Way Binding con Model Inputs*: link playground mancante.
  - *Nota di verifica:* solo 3.5 ha ora un link reale (`/view-queries`). 3.1, 3.2, 3.3, 3.4 e
    3.6, insieme a *Content Queries* (non previsto in origine), sono rimasti placeholder `TODO`
    commentati. Per D5 vengono completati in **Fase 9**.

---

## Fase 4 — Revisione e pulizia dei branch

Obiettivo: `main` → slides + codebase iniziale; `solutions` → codebase con le soluzioni.

- [x] **4.1** — Analizzare il diff tra `main` e `solution` per classificare le modifiche.
  - *Nota di verifica:* l'analisi non ha considerato gli stash → vedi **6.1**, **6.2**, **10.6–10.9**.
- [x] **4.2** — Verificare che la codebase su `main` compili e che `ng serve` funzioni correttamente.
  - *Nota di verifica:* da ripetere dopo l'allineamento → vedi **6.4**.
- [x] **4.3** — Verificare il branch `lessons`: controllare che non contenga nulla di unico non presente in `main` o `solution`.
- [x] **4.4** — Eliminare il branch `lessons` sia in locale che su `origin`.
- [x] **4.5** — Eseguire il rebase di `solution` su `main`, mantenendo solo le modifiche che rappresentano soluzioni agli esercizi.
  - *Nota di verifica:* `solutions` contiene anche commit di documentazione (`3035bce`) → vedi **6.3**, **6.5**.
- [x] **4.6** — Rinominare il branch `solution` → `solutions` (locale e remoto).
- [x] **4.7** — Verificare che la codebase su `solutions` compili correttamente dopo il rebase. (Verificato di nuovo il 2026-12-01: OK.)

---

## Fase 5 — Uniformità di stile e linguaggio in `slides.org`

Registro di riferimento: **italiano tecnico ma accessibile** (vedi D10–D13).

### 5.1 — Emoji

- [x] **5.1.1** — Decidere una policy sulle emoji. (**Decisione:** rimozione completa → D10.)
- [x] **5.1.2** — Applicare la policy in modo coerente a tutto il documento.

### 5.2 — Struttura dei capitoli

- [x] **5.2.1** — Definire la struttura standard di una sezione. (**Decisione:** → D11.)
- [x] **5.2.2** — Verificare ogni sezione rispetto alla struttura definita e aggiungere le parti mancanti.
  - *Nota di verifica:* la sezione resource usa ancora `**resource()**` come pseudo-titolo e non ha "Introduzione" → vedi **8.2**.

### 5.3 — Registro linguistico

- [x] **5.3.1** — Uniformare l'uso del "tu" vs. impersonale. (**Decisione:** → D12.)
- [x] **5.3.2** — Uniformare il pattern dei titoli. (**Decisione:** → D13.)
  - *Nota di verifica:* "Content Projection (<ng-content>)" non riporta la versione; varie versioni nei titoli sono errate → vedi Fase 7 e **8.7**.
- [x] **5.3.3** — Uniformare le didascalie delle tabelle.
  - *Nota di verifica:* righe separatrici e markup Markdown ancora disomogenei → vedi **8.1**, **8.6**.

---

## Fase 6 — Allineamento dei branch e messa in sicurezza degli stash

Tutti i task sono `[MANUALE]`. Va eseguita **prima** di qualunque altra fase aperta (vedi "Note").

- [x] **6.0** [MANUALE] — *Sistema di agenti*: rendere l'orchestratore consapevole del tag `[MANUALE]`.
  - **Branch:** `solutions` (il file arriva su `main` con 6.3).
  - **Problema:** l'orchestratore conosce solo TESTO/CODICE. Davanti a un task `[MANUALE]` tenterebbe di delegarlo.
  - **Azione:**
    - In `.github/agents/course-orchestrator.agent.md`, Step 1: se il task ha il tag
      `[MANUALE]`, mostralo all'utente con i comandi indicati, non delegare e aspetta che l'utente
      confermi di averlo eseguito.
    - Sempre nello Step 1: mostra il campo **Branch** del task e chiedi conferma di trovarsi su
      quel branch.
    - In `.docs/planning-file-format.md`, sezione "Classificazione del task": documenta i tag
      `[TESTO]`, `[CODICE]`, `[MANUALE]` e i campi Branch/Problema/Azione/Criterio di accettazione.
  - **Criterio di accettazione:** entrambi i file descrivono il tag `[MANUALE]` e il campo
    Branch. `grep -n "MANUALE" .github/agents/course-orchestrator.agent.md .docs/planning-file-format.md`
    trova almeno una riga per file.

- [x] **6.1** [MANUALE] — *Stash*: mettere in sicurezza `stash@{0}` in un branch locale di archivio.
  - **Branch:** qualsiasi.
  - **Azione:** `git branch archive/stash-0 'stash@{0}'`
  - **Criterio di accettazione:**
    `git show archive/stash-0:projects/playground-signal/src/app/features/linked-signal/linked-signal.component.ts | grep -c linkedSignal`
    restituisce un valore ≥ 1.

- [x] **6.2** [MANUALE] — *Stash*: verificare ed eliminare gli stash.
  - **Branch:** qualsiasi.
  - **Verifiche preliminari:**
    - `stash@{1}`: `git diff 'stash@{1}' solutions -- projects/playground-signal/src/app/features/signal projects/playground-signal/src/app/features/input-signal`.
      Atteso: `solutions` contiene una versione più completa delle stesse soluzioni.
    - `stash@{2}`: `git diff 'stash@{2}^1' 'stash@{2}' -- projects/playground-signal/src/app/app.routes.ts`.
      Atteso: aggiunge solo la route `httpResource`, già sostituita da `http-resource`.
      Le modifiche a `slides.org` sono superate.
    - `stash@{3}`: `git stash show --stat 'stash@{3}'`. Atteso: tocca solo `projects/signal/`,
      che non esiste più.
  - **Azione** (indici dal più alto, così non slittano):
    `git stash drop 'stash@{3}' && git stash drop 'stash@{2}' && git stash drop 'stash@{1}' && git stash drop 'stash@{0}'`
  - **Criterio di accettazione:** `git stash list` è vuoto e `git branch --list 'archive/*'` mostra `archive/stash-0`.

- [x] **6.3** [MANUALE] — *Allineamento `main`*: portare su `main` documentazione e slide aggiornate.
  - **Branch:** `solutions` → `main`.
  - **Azione:**
    1. Su `solutions`, committa il lavoro pendente:
       `git add slides.org .planning/course-revision-plan.md .github .docs && git commit -m "docs: titles and register (5.3.x), revised plan"`.
    2. `git checkout main`
    3. `git checkout solutions -- slides.org .planning/course-revision-plan.md .docs .github README.md`
    4. `git commit -m "docs: align slides and planning with solutions branch"`
  - **Criterio di accettazione:** `git diff main solutions --stat -- . ':(exclude)projects'` è vuoto.

- [x] **6.4** [MANUALE] — *Verifica `main`*: build e smoke test.
  - **Branch:** `main`.
  - **Azione:**
    1. `npx ng build --configuration development`
    2. `npm start` (= `ng serve --project playground-signal`); apri ogni route del menu:
       `/directive-composition`, `/lazy-loading`, `/lifecycle-hooks`, `/deferred`, `/signal`,
       `/input-signal`, `/view-queries`, `/linked-signal`, `/http-resource`.
  - **Criterio di accettazione:** la build termina senza errori e ogni route si carica senza
    errori in console. Fanno eccezione gli errori intenzionali degli esercizi, per esempio
    `onArticleAdded()` di `linked-signal` che lancia "Method not implemented" al click.

- [x] **6.5** [MANUALE] — *Rebase `solutions`*: ribasare `solutions` su `main`.
  - **Branch:** `solutions`.
  - **Azione:** `git checkout solutions && git rebase main`. I commit di sola documentazione
    diventano vuoti: se git li segnala, eliminali con `git rebase --skip`. In caso di conflitti
    su `slides.org` o `.planning/`, tieni la versione di `main`: `git checkout --ours <file>`
    (durante un rebase *ours* = `main`).
  - **Criterio di accettazione:**
    - `git log --oneline main..solutions` mostra solo commit di soluzioni (oggi: `feat: port exercise solutions...`).
    - `git diff main solutions --stat` elenca solo file sotto `projects/`.
    - `npx ng build --configuration development` passa.

- [x] **6.6** [MANUALE] — *Push*: pubblicare `main` e `solutions` su entrambi i remote.
  - **Branch:** `main`, `solutions`.
  - **Azione:**
    1. `git push origin main && git push github main` (fast-forward: `origin/main` è antenato di `main`).
    2. `git push --force-with-lease origin solutions` (il rebase ha riscritto la storia).
    3. `git push -u github solutions` (il branch non esiste ancora su `github`).
  - **Criterio di accettazione:** `git status -sb` su entrambi i branch non mostra "ahead/behind".
    `git ls-remote --heads github` elenca `main` e `solutions`.

---

## Fase 7 — Correzioni tecniche, secondo giro (`slides.org`)

Tutti i task sono `[TESTO]` su branch **`main`**. Ogni snippet modificato va verificato con la
procedura D16. Sotto-sezioni nell'ordine in cui compaiono in `slides.org`.

### 7.1 — Componenti Standalone

- [x] **7.1.1** [TESTO] — *Componenti Standalone › titolo e Introduzione*: correggere la versione di introduzione.
  - **Problema:** il titolo dice "(Novità dalla v16)" e l'introduzione "In Angular 16 è stata
    introdotta...". I componenti standalone sono nati in developer preview nella v14 e sono
    stabili dalla v15.
  - **Azione:**
    - Titolo: `* Componenti Standalone (Novità dalla v14, stabile da v15)`.
    - Riscrivi la prima frase dell'introduzione con le versioni corrette e aggiungi la frase D9.
    - Rinomina i sotto-titoli "Approccio con moduli (Angular < 16)" → "Approccio con moduli (NgModule)"
      e "Approccio con componenti standalone (Angular >= 16)" → "Approccio con componenti standalone (Angular ≥ 15)".
  - **Criterio di accettazione:** nella sezione non ci sono più riferimenti a v16 come versione di introduzione.

- [x] **7.1.2** [TESTO] — *Componenti Standalone › snippet*: aggiungere le virgole mancanti dopo `imports: [...]`.
  - **Problema:** in "Approccio con componenti standalone" (`ButtonComponent`) e in
    "** Componenti Standalone" (`MyComponent`) manca la virgola tra `imports: [...]` e la
    proprietà successiva: errore di sintassi.
  - **Criterio di accettazione:** entrambi gli snippet passano la procedura D16.

- [x] **7.1.3** [TESTO] — *Componenti Standalone › ButtonComponent*: completare gli import.
  - **Problema:** lo snippet usa `FormGroup` e `FormControl` ma importa solo `ReactiveFormsModule`.
    Inoltre `@Input() icon!: string;` è corretto, ma lo snippet non compila per il problema di 7.1.2.
  - **Azione:** `import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';`
  - **Criterio di accettazione:** lo snippet passa la procedura D16 (con stub per `FooService` e i moduli Material).

- [x] **7.1.4** [TESTO] — *Componenti Standalone › "** Componenti Standalone", "*** Direttive Standalone", "*** Pipe Standalone", "*** Esempio di utilizzo"*: rendere il testo coerente con il default della v19.
  - **Problema:** "viene definito come tale tramite la proprietà ~standalone: true~" contraddice
    la nota della v19.
  - **Azione:** riformula così: "Fino alla v18 un componente standalone si dichiarava con
    ~standalone: true~; dalla v19 è il comportamento predefinito". Negli snippet di questa
    sezione lascia `standalone: true` con il commento `// necessario fino alla v18, implicito dalla v19`.
  - **Criterio di accettazione:** nessuna frase della sezione afferma che `standalone: true` sia
    necessario in v19.

- [x] **7.1.5** [TESTO] — *Fuori dalla sezione Standalone*: rimuovere `standalone: true` dagli snippet delle altre sezioni.
  - **Problema:** il corso è allineato alla v19, dove il flag è ridondante. Occorrenze in
    *Directive Composition API* (5) e *Lazy-loading Components* (2).
  - **Criterio di accettazione:** `grep -n "standalone: true" slides.org` restituisce solo righe
    della sezione "Componenti Standalone".

- [x] **7.1.6** [TESTO] — *Componenti Standalone › "Componenti, direttive e pipe standalone: una distinzione importante" e "Perché questa differenza?"*: correggere la spiegazione su direttive e pipe.
  - **Problema:** "non necessitano di importare la proprietà ~imports~... non hanno dipendenze"
    è impreciso. `@Directive` e `@Pipe` **non hanno** una proprietà `imports`: non avendo un
    template, non devono dichiarare dipendenze di template. Possono però avere dipendenze
    tramite DI (`inject()`, `providers`).
  - **Azione:** riscrivi i due punti elenco e il paragrafo "Perché questa differenza?" con questa distinzione.
  - **Criterio di accettazione:** il testo non afferma più che direttive e pipe "non hanno
    dipendenze" e cita la DI.

- [x] **7.1.7** [TESTO] — *Componenti Standalone › "forRoot e forChild"*: completare gli import negli snippet.
  - **Problema:** nello snippet *Routing* `withComponentInputBinding` è usato senza import.
    Lo snippet importa `./app.routes` mentre il file è `main.ts` (il percorso corretto è
    `./app/app.routes`, coerente con lo snippet `app.config.ts`).
  - **Azione:**
    - `import { provideRouter, withComponentInputBinding } from '@angular/router';`
    - `import { routes } from './app/app.routes';`
  - **Criterio di accettazione:** procedura D16.

### 7.2 — Directive Composition API

- [x] **7.2.1** [TESTO] — *Directive Composition API › Introduzione*: applicare D9.
  - **Azione:** aggiungi la frase D9 dopo "A partire da Angular 15...". Il titolo resta "(Novità dalla v15)".
  - **Criterio di accettazione:** la frase D9 è presente.

- [x] **7.2.2** [TESTO] — *Directive Composition API › tabella "Differenza tra hostDirectives ed extends"*: correggere la riga "Eredita input/output".
  - **Problema:** la tabella dice che con `extends` gli input/output "No (deve essere ridefinito)".
    In Angular la classe figlia **eredita** input, output e host binding della classe base decorata.
  - **Azione:** riga corretta: `extends` → "Sì (ereditati dalla classe base)";
    `hostDirectives` → "Solo se esposti in ~inputs~/~outputs~". Rivedi anche la frase introduttiva
    della sotto-sezione, se la contraddice.
  - **Criterio di accettazione:** tabella e testo sono coerenti con il comportamento reale.

- [x] **7.2.3** [TESTO] — *Directive Composition API › "Cosa succede se non vengono dichiarati?"*: correggere l'affermazione sugli errori.
  - **Problema:** "Angular non genererà errori, ma semplicemente ignorerà tali proprietà" è falso.
    Fare binding nel template a un input non esposto produce un errore di compilazione
    (NG8002 "Can't bind to 'x' since it isn't a known property").
  - **Criterio di accettazione:** il testo spiega che il binding a input non esposti è un errore di compilazione.

- [x] **7.2.4** [TESTO] — *Directive Composition API › "Quando NON usare hostDirectives"*: aggiornare il riferimento a `*ngIf`/`*ngFor`.
  - **Azione:** sostituisci "usa invece una direttiva strutturale (=*ngIf=, =*ngFor=)" con
    "modifica il template del componente (ad esempio con il control flow ~@if~/~@for~ introdotto
    nella v17) o usa una direttiva strutturale".
  - **Criterio di accettazione:** il testo cita il control flow.

### 7.3 — Lazy-loading Components

- [x] **7.3.1** [TESTO] — *Lazy-loading Components › titolo, Introduzione, Conclusione*: correggere la versione.
  - **Problema:** "A partire da Angular 17" e "Prima di Angular 17 si usavano ViewContainerRef e
    ComponentFactoryResolver" sono errati:
    - `ViewContainerRef.createComponent(Classe)` esiste dalla v13, quando `ComponentFactoryResolver`
      è stato deprecato;
    - caricare con `import()` un singolo componente senza NgModule è possibile dalla v14, con i
      componenti standalone;
    - `setInput()` esiste dalla v14.1.
  - **Azione:**
    - Titolo `* Lazy-loading Components (Novità dalla v14)`.
    - Riscrivi l'introduzione con le versioni corrette e la frase D9.
    - Nella conclusione sostituisci "Angular 17+ semplifica il processo" con il riferimento ai
      componenti standalone e cita ~@defer~ (v17) come alternativa dichiarativa.
  - **Criterio di accettazione:** nessun riferimento alla v17 come versione di introduzione di questa tecnica.

### 7.4 — afterRender, afterNextRender e DestroyRef

- [x] **7.4.1** [TESTO] — *afterRender... › titolo e Introduzione*: correggere la stabilità.
  - **Problema:** il titolo dice "stabile da v17". In Angular 19.2 `afterRender` e `afterNextRender`
    sono `@developerPreview` (verificato in `node_modules/@angular/core/index.d.ts`). Sono stati
    introdotti nella v16.2.
  - **Azione:**
    - Titolo: `* afterRender, afterNextRender (Novità dalla v16.2, developer preview) e DestroyRef (Novità dalla v16)`.
    - Nell'introduzione aggiungi: `*Nota (v20+):* ~afterRender~ è stato rinominato ~afterEveryRender~ e, insieme ad ~afterNextRender~, è diventato stabile.`
  - **Criterio di accettazione:** titolo e nota presenti; nessuna occorrenza di "stabile da v17" nella sezione.

- [x] **7.4.2** [TESTO] — *afterRender... › "Esempio pratico di afterRender e afterNextRender"*: correggere il tipo del signal.
  - **Problema:** `count: Signal<number> = signal(0);` seguito da `this.count.set(...)` non compila:
    `Signal` non ha `set`. L'import `effect` non è usato.
  - **Azione:** `count = signal(0);` (inferisce `WritableSignal<number>`); usa
    `this.count.update(v => v + 1)`; rimuovi `effect` e `Signal` dagli import.
  - **Criterio di accettazione:** procedura D16.

- [x] **7.4.3** [TESTO] — *afterRender... › definizioni e tabella "Confronto con i Lifecycle Hooks tradizionali"*: precisare la semantica.
  - **Problema:**
    - `afterRender` non è legato al template del singolo componente: viene eseguito dopo **ogni**
      render dell'applicazione.
    - `afterNextRender` viene eseguito una sola volta al **prossimo** render. Quando viene
      registrato nel costruttore coincide con il primo render.
    - Manca l'informazione chiave sul caso d'uso: nessuno dei due viene eseguito lato server (SSR).
  - **Azione:** aggiorna i punti elenco dell'introduzione, la "Definizione chiara" e le righe
    `afterRender`/`afterNextRender` della tabella; aggiungi una riga sull'SSR.
  - **Criterio di accettazione:** le definizioni riflettono "ogni render dell'applicazione" e "prossimo render, una volta".

- [x] **7.4.4** [TESTO] — *afterRender... › "Vantaggi di DestroyRef" e tabella "Confronto tra ngOnDestroy e DestroyRef"*: correggere l'affermazione sui servizi.
  - **Problema:** "~ngOnDestroy~ è disponibile solo nei componenti o direttive" e la riga
    "Può essere usato nei servizi: No" sono falsi. Anche i servizi possono implementare
    `ngOnDestroy`, che viene invocato quando l'injector viene distrutto.
  - **Azione:** correggi il punto elenco e la riga della tabella (OnDestroy: "Sì"). Come vantaggi
    reali di `DestroyRef` cita la registrazione da qualunque injection context (anche da funzioni
    di utilità) e più callback.
  - **Criterio di accettazione:** testo e tabella non affermano più che i servizi non possano usare `ngOnDestroy`.

### 7.5 — Content Projection

- [x] **7.5.1** [TESTO] — *Content Projection › titolo, Introduzione, "Default Value...", Conclusione*: correggere la versione del contenuto di fallback.
  - **Problema:** il contenuto di default di `<ng-content>` è stato introdotto in **Angular 18**, non nella v16.
  - **Azione:**
    - Titolo: `* Content Projection (<ng-content>) (fallback content dalla v18)`. Conforme a D13
      perché la content projection in sé è precedente al range.
    - Sotto-titolo: `** Contenuto di fallback per <ng-content> (Novità dalla v18)`.
    - Aggiorna introduzione e conclusione.
    - Aggiungi il limite: il fallback viene valutato alla creazione e non ricompare se il
      contenuto proiettato viene rimosso dinamicamente.
  - **Criterio di accettazione:** nella sezione non compare più "v16".

### 7.6 — Deferred Loading (@defer)

- [x] **7.6.1** [TESTO] — *Deferred Loading › titolo*: indicare la stabilità.
  - **Azione:** `* Deferred Loading (@defer) (Novità dalla v17, stabile da v18)`. Nell'introduzione,
    "introduce la direttiva ~@defer~" → "introduce il blocco ~@defer~": non è una direttiva.
    Applica lo stesso termine in tutta la sezione.
  - **Criterio di accettazione:** nessuna occorrenza di "direttiva @defer"/"direttiva ~@defer~".

- [x] **7.6.2** [TESTO] — *Deferred Loading › "Trigger disponibili"*: completare e correggere l'elenco dei trigger.
  - **Problema:**
    - manca ~when <condizione>~, usato più avanti nella sezione resource;
    - ~on immediate~ è descritto come "utile per testare" (in realtà carica subito dopo il render
      lato client, senza bloccarlo);
    - non si dice che `on viewport`/`on interaction`/`on hover` senza riferimento richiedono un
      ~@placeholder~ con un solo elemento radice;
    - `on timer(2000)` è meno chiaro di `on timer(2s)`.
  - **Azione:** aggiungi `when`, correggi `on immediate`, aggiungi la nota sul placeholder, usa
    `on timer(2s)` nell'esempio "Caricamento con ritardo".
  - **Criterio di accettazione:** sette trigger documentati, con la nota sul placeholder.

- [x] **7.6.3** [TESTO] — *Deferred Loading › "Casi d'uso pratici" punto 2 e Conclusione*: correggere il riferimento ai moduli lazy-loaded.
  - **Problema:** ~@defer~ differisce componenti, direttive e pipe **standalone** usati nel
    blocco; non carica NgModule né route ("caricare un modulo di amministrazione" è errato).
  - **Azione:** riscrivi il punto 2 come "Complementare al lazy loading delle route
    (~loadComponent~)" con un esempio coerente. Correggi l'ultimo punto della Conclusione
    ("Integrazione con il lazy loading dei moduli").
  - **Criterio di accettazione:** nessun riferimento a moduli caricati da ~@defer~.

### 7.7 — Variabili nei Template (@let)

- [x] **7.7.1** [TESTO] — *@let › titolo e Introduzione*: precisare la versione.
  - **Azione:** `* Variabili nei Template (@let) (Novità dalla v18.1, stabile da v19)`; allinea l'introduzione.
  - **Criterio di accettazione:** titolo e introduzione citano 18.1.

- [x] **7.7.2** [TESTO] — *@let › "Utilizzo di @let" e "Conclusione: vantaggi di @let"*: aggiungere le regole e correggere il vantaggio "Manutenibilità".
  - **Problema:** mancano le regole fondamentali:
    - la variabile è in sola lettura (non riassegnabile dal template);
    - è visibile nel blocco in cui è dichiarata e nei discendenti;
    - non è "hoisted": va dichiarata prima dell'uso.
    Inoltre "Centralizza la logica di calcolo direttamente nel template" suggerisce di spostare
    logica nel template.
  - **Azione:**
    - Aggiungi un elenco di 3 regole sotto "Utilizzo di @let".
    - Riformula il vantaggio: "Evita di ripetere la stessa espressione (anche con pipe ~async~)".
    - Nell'esempio "Utilizzo con strutture di controllo", una riga che rimanda al control flow ~@if~ (v17).
  - **Criterio di accettazione:** regole presenti; nessun invito a spostare logica nel template.

### 7.8 — Template Literals

- [x] **7.8.1** [TESTO] — *Template Literals › Nota e Conclusione*: verificare e correggere lo stato "developer preview".
  - **Problema:** la nota (aggiunta in 2.4) e la conclusione affermano che la feature è in
    developer preview. Le fonti consultate (blog 19.2 della community, changelog) non riportano
    etichette di stabilità.
  - **Azione:**
    1. Verifica sul post ufficiale "Angular 19.2" di `blog.angular.dev` e sulla pagina
       "Expression syntax" di `v19.angular.dev`.
    2. Se non c'è etichetta, rimuovi le frasi su developer preview e "sperimentale" da nota e
       conclusione. Se c'è, cita la fonte.
    3. Correggi anche "Dalla versione *Angular 19*" → "Dalla versione *Angular 19.2*".
  - **Criterio di accettazione:** l'affermazione sulla stabilità corrisponde alla fonte ufficiale, riportata nel commit.

- [x] **7.8.2** [TESTO] — *Template Literals › link*: sostituire il link commentato `[[TODO][Guida ufficiale Angular]]`.
  - **Azione:** link alla pagina individuata in 7.8.1 (D14), non più commentato.
  - **Criterio di accettazione:** link attivo che risponde HTTP 200.

- [x] **7.8.3** [TESTO] — *Template Literals › "Esempio di base"*: rendere leggibili gli snippet prima/dopo.
  - **Problema:**
    - il primo snippet mette sullo stesso `<ul>` sia `[attr.title]` sia `title` (binding duplicato);
    - il secondo usa backtick escapati dentro il template TS (`\`\${...}\``), poco leggibile e
      fuorviante, perché nel file `.html` non servono escape;
    - `@Input() user: User;` non compila in strict mode.
  - **Azione:**
    - Trasforma entrambi in blocchi `#+BEGIN_SRC html` (template esterno).
    - Nel "prima" mostra le due alternative come due `<ul>` distinti, con commento.
    - Rimuovi la classe TS o usa `user = input.required<User>();`.
    - Introduci i blocchi con "Prima della v19.2:" / "Dalla v19.2:".
  - **Criterio di accettazione:** nessun backtick escapato; nessun attributo duplicato.

### 7.9 — Signal

- [x] **7.9.1** [TESTO] — *Signal › Introduzione*: indicare lo stato di `effect()`.
  - **Problema:** il titolo "stabile da v17" vale per `signal`/`computed`. `effect` in 19.2 è ancora `@developerPreview`.
  - **Azione:**
    - Nella sotto-sezione "Signal e Effetti" aggiungi "(developer preview in v19)".
    - Aggiungi `*Nota (v20+):* ~effect()~ è stabile.`
  - **Criterio di accettazione:** stato di `effect` dichiarato.

- [x] **7.9.2** [TESTO] — *Signal › "Esempio di effetto"*: injection context ed esecuzione asincrona.
  - **Problema:**
    - `effect()` chiamato a livello di modulo fallisce: richiede un injection context, cioè il
      costruttore, un field initializer o l'opzione `injector`;
    - i commenti `count.set(1); // Log: ... 1` e `count.set(2); // Log: ... 2` sono errati: gli
      effect vengono eseguiti in modo asincrono durante la change detection e due `set`
      consecutivi producono un solo log ("2").
  - **Azione:** sposta l'esempio in un componente (effect nel costruttore) e correggi i commenti.
    Aggiungi una frase sull'esecuzione asincrona.
  - **Criterio di accettazione:** procedura D16; i commenti descrivono un solo log con l'ultimo valore.

- [x] **7.9.3** [TESTO] — *Signal › "Conversione da Observable a Signal (toSignal)" e "...(toObservable)"*: injection context e asincronia.
  - **Problema:**
    - `toSignal` e `toObservable` richiedono un injection context (o l'opzione `injector`);
    - `toObservable` emette in modo asincrono tramite un effect: i tre `set` consecutivi non
      producono tre log sincroni.
  - **Azione:** sposta gli snippet in un componente e correggi i commenti di output. Per
    `toObservable` indica che, dopo `set` sincroni consecutivi, viene emesso solo l'ultimo valore.
  - **Criterio di accettazione:** procedura D16; commenti coerenti con il comportamento.

- [x] **7.9.4** [TESTO] — *Signal › "Introduzione ai Signal"*: ridimensionare il confronto con RxJS.
  - **Problema:**
    - "alternativa più efficiente e prevedibile rispetto al tradizionale ~RxJS~" è un'affermazione
      eccessiva: signal e RxJS sono complementari (la sezione stessa mostra l'interop);
    - "privi di effetti collaterali" è vago.
  - **Azione:** riformula: i signal modellano **stato** sincrono; RxJS resta indicato per **eventi**
    e flussi asincroni. Sostituisci "privi di effetti collaterali" con "la lettura di un signal non
    produce effetti collaterali".
  - **Criterio di accettazione:** l'introduzione presenta i signal come complementari a RxJS.

### 7.10 — input() e output()

- [x] **7.10.1** [TESTO] — *input() e output() › "Limitazioni di @Input() e @Output()"*: correggere la descrizione della reattività.
  - **Problema:** "Se il valore cambia, il componente non viene automaticamente aggiornato a meno
    che tu non utilizzi il change detection" è falso: il template si aggiorna con la change
    detection. Il limite reale è che lo **stato derivato** da un `@Input` richiede `ngOnChanges`
    o un setter, mentre con `input()` basta `computed()`.
  - **Criterio di accettazione:** il punto elenco descrive il limite dello stato derivato.

- [x] **7.10.2** [TESTO] — *input() e output() › tabelle di confronto*: correggere le righe errate.
  - **Problema:**
    - tabella input: la riga "Change Detection: Richiede change detection / Automatico" è fuorviante;
    - tabella output: "Proprietà avanzate: @Output No / output() Sì (~alias~)" è errato, perché
      anche `@Output('alias')` supporta l'alias.
  - **Azione:**
    - Sostituisci la riga "Change Detection" con "Stato derivato: ~ngOnChanges~/setter vs ~computed()~".
    - Nella tabella output: "Alias: Sì / Sì".
    - Aggiungi la riga "Interop RxJS: — / ~outputFromObservable~, ~outputToObservable~".
  - **Criterio di accettazione:** nessuna riga della tabella attribuisce l'alias solo a `output()`.

### 7.11 — Two-Way Binding (Model Inputs)

- [x] **7.11.1** [TESTO] — *Two-Way Binding › titolo e Introduzione*: correggere versione e inquadramento.
  - **Problema:**
    - `model()` è della v17.2;
    - "semplifica il two-way binding senza dover utilizzare la sintassi ~[(ngModel)]~" è
      fuorviante: `model()` sostituisce la coppia `@Input() x` + `@Output() xChange`, mentre
      `ngModel` riguarda i form.
  - **Azione:**
    - Titolo `* Two-Way Binding (Model Inputs) (Novità dalla v17.2, stabile da v19)`.
    - Riscrivi l'introduzione.
    - Aggiungi che il padre può legare con `[(count)]` sia una proprietà semplice sia un `WritableSignal`.
  - **Criterio di accettazione:** l'introduzione non contrappone più `model()` a `ngModel`.

### 7.12 — View Queries e Content Queries

- [x] **7.12.1** [TESTO] — *View Queries › esempi*: aggiungere `imports` e i tipi.
  - **Problema:**
    - gli esempi usano `<app-child>` senza `imports: [ChildComponent]`, che è necessario in v19
      con i componenti standalone;
    - `viewChild('child')` senza tipo restituisce `Signal<unknown>`.
  - **Azione:** aggiungi `imports: [ChildComponent]` ai 4 snippet e `viewChild<ChildComponent>('child')`
    (o `viewChild(ChildComponent)`).
  - **Criterio di accettazione:** procedura D16 (con `ChildComponent` stub).

- [x] **7.12.2** [TESTO] — *View Queries › "Differenze e Vantaggi" ed esempi signal*: rendere coerenti testo ed esempi.
  - **Problema:** il testo dice "senza necessità di lifecycle hooks come ~ngAfterViewInit~", ma
    gli esempi signal usano proprio `ngAfterViewInit`.
  - **Azione:** negli esempi signal sostituisci `ngAfterViewInit` con un `computed()` derivato
    (o un `effect()`/`afterNextRender`) che reagisce al valore della query. Lascia il log nel
    costruttore per mostrare `undefined`.
  - **Criterio di accettazione:** gli esempi signal non usano `ngAfterViewInit`.

- [x] **7.12.3** [TESTO] — *Content Queries › "Differenze e Vantaggi" e Conclusione*: correggere l'affermazione su `descendants`.
  - **Problema:** "le Signal Queries non offrono ancora un'opzione equivalente a
    ~{ descendants: true }~" è falso: `contentChildren(Locator, { descendants: true })` è
    supportato (verificato nel `.d.ts` 19.2).
  - **Azione:**
    - Correggi il punto "Limitazioni" e la Conclusione.
    - Aggiungi l'esempio `contentChildren(ChildComponent, { descendants: true })`.
    - Precisa i default: `descendants` è `false` per `contentChildren`/`@ContentChildren` e
      `true` per `contentChild`/`@ContentChild`.
  - **Criterio di accettazione:** nessuna affermazione che le signal query non supportino `descendants`.

- [x] **7.12.4** [TESTO] — *Content Queries › esempi*: tipizzare.
  - **Azione:** `@ContentChild('projectedContent') projectedElement!: any;` →
    `projectedElement?: ElementRef;`; `contentChild('projectedContent')` → `contentChild<ElementRef>('projectedContent')`.
  - **Criterio di accettazione:** nessun `any` negli snippet della sezione.

### 7.13 — Linked Signal e resource

- [x] **7.13.1** [TESTO] — *Linked Signal › titolo e Introduzione*: indicare la developer preview.
  - **Azione:** titolo `* Linked Signal (Novità dalla v19, developer preview)` (D13); aggiungi
    `*Nota (v20+):* ~linkedSignal~ è stabile.`
  - **Criterio di accettazione:** stato dichiarato nel titolo.

- [x] **7.13.2** [TESTO] — *Linked Signal › "Differenze con computed ed effect"*: correggere il confronto con `computed`.
  - **Problema:** "~linkedSignal~ ... calcola e aggiorna immediatamente ... senza dipendere da un
    accesso esplicito come avviene con ~computed~" è errato:
    - `linkedSignal` è lazy come `computed`;
    - anche `computed` può dipendere da più signal;
    - la differenza reale è che `linkedSignal` è **scrivibile** (`set`/`update`) e torna al valore
      calcolato quando la sorgente cambia.
    Inoltre, nell'esempio `computed`, `totalPrice.set(200) // Output: Errore!` è un errore di
    **compilazione** TypeScript.
  - **Azione:** riscrivi il punto `linkedSignal` e il commento dell'esempio `computed`. Correggi
    anche l'esempio `effect` della stessa sotto-sezione come in 7.9.2.
  - **Criterio di accettazione:** il confronto si basa sulla scrivibilità; nessuna affermazione su "aggiornamento immediato".

- [x] **7.13.3** [TESTO] — *Linked Signal › "Esempio di Linked Signal"*: mostrare forma breve e uso di `previous`.
  - **Problema:** l'esempio dichiara `previous` senza usarlo e non mostra la forma breve
    `linkedSignal(() => ...)`. Gli esercizi del playground le richiedono entrambe.
  - **Azione:** aggiungi un primo snippet con la forma breve. Nell'esempio con `source`/`computation`,
    usa `previous?.value` in un caso concreto (es. mantenere il valore precedente se la nuova
    sorgente è `null`).
  - **Criterio di accettazione:** due snippet, entrambi verificati con D16.

- [x] **7.13.4** [TESTO] — *resource... › Introduzione e Conclusione*: correggere lo stato delle API e il legame con `@defer`.
  - **Problema:**
    - `resource`/`rxResource` sono `@experimental` in 19.x, non "developer preview";
    - "integrandosi perfettamente con ~@defer~" è fuorviante (vedi 7.13.5).
  - **Azione:**
    - Titolo `* resource(), rxResource() (Novità dalla v19, experimental) e httpResource() (Novità dalla v19.2, experimental)`.
    - Rimuovi il legame con `@defer` da introduzione e conclusione.
    - Aggiungi `*Nota (v20+):* ~request~ diventa ~params~, il ~loader~ di ~rxResource~ diventa ~stream~ e ~ResourceStatus~ diventa un'unione di stringhe (~'idle' | 'loading' | ...~).`
  - **Criterio di accettazione:** nessuna occorrenza di "developer preview" riferita a resource; nota v20+ presente.

- [x] **7.13.5** [TESTO] — *resource... › "Utilizzo nel template con @defer"*: sostituire con il controllo dello stato.
  - **Problema:**
    - `@loading` e `@error` di `@defer` riguardano il caricamento del chunk JS, non lo stato della resource;
    - `user.error()?.message` non compila (`error()` è `unknown`).
  - **Azione:** sostituisci con:
    `@if (user.isLoading()) { ... } @else if (user.error()) { <p>Errore nel caricamento</p> } @else if (user.hasValue()) { <p>{{ user.value().name }}</p> }`.
    Aggiorna il testo introduttivo dello snippet.
  - **Criterio di accettazione:** nessun `@defer` nella sezione resource.

- [x] **7.13.6** [TESTO] — *resource... › "resource()" e "Quando usare quale funzione"*: mostrare `request` + `abortSignal` e correggere la tabella.
  - **Problema:**
    - il testo parla di `request` reattivo ma nessuno snippet di `resource()` lo mostra;
    - nella tabella "Input principale"/"Reattività", `rxResource` risulta l'unica opzione per
      "chiamate dipendenti da Signal", mentre tutte e tre sono reattive (tramite `request` o la
      funzione URL di `httpResource`).
  - **Azione:**
    - Aggiungi lo snippet
      `resource({ request: () => userId(), loader: ({ request: id, abortSignal }) => fetch(\`/api/users/${id}\`, { signal: abortSignal }).then(r => r.json()) })`.
    - Rifai la tabella con le colonne: *Funzione* | *Loader restituisce* | *Reattività* | *Import* | *Use-case ideale*.
      Import: `@angular/core`, `@angular/core/rxjs-interop`, `@angular/common/http`.
  - **Criterio di accettazione:** tabella con 5 colonne; snippet verificato con D16.

- [x] **7.13.7** [TESTO] — *resource... › "rxResource()"*: rimuovere `inject()` dal loader.
  - **Problema:** `inject(HttpClient)` dentro il `loader` viene eseguito fuori dall'injection
    context → errore runtime NG0203.
  - **Azione:** mostra lo snippet in una classe:
    `private http = inject(HttpClient);` +
    `loader: ({ request: id }) => this.http.get<User>(\`/api/users/${id}\`)`;
    aggiungi `import { rxResource } from '@angular/core/rxjs-interop';`.
  - **Criterio di accettazione:** procedura D16.

- [x] **7.13.8** [TESTO] — *resource... › "httpResource()"*: correggere la descrizione.
  - **Problema:** "forma specializzata di ~rxResource()~ ... si basa su Signal e Observable" è errato.
    `httpResource` è costruita su `resource()` e su `HttpClient`, quindi passa dagli interceptor.
    Restituisce un `HttpResourceRef` con i signal aggiuntivi `headers`, `statusCode`, `progress`.
    Se la funzione URL restituisce `undefined`, la richiesta non parte.
  - **Azione:** riscrivi il paragrafo e aggiungi `import { httpResource } from '@angular/common/http';`
    allo snippet, con un tipo generico (`httpResource<Post>(...)`).
  - **Criterio di accettazione:** nessun riferimento a `rxResource` come base di `httpResource`.

- [x] **7.13.9** [TESTO] — *resource... › "Cos'è una ResourceRef" e "Caratteristiche di ResourceRef"*: correggere il modello dell'oggetto.
  - **Problema:**
    - "Questo oggetto è sia un ~Signal<T | undefined>~" è falso: in 19.x `ResourceRef` non è
      invocabile e il valore si legge con `.value()`;
    - `hasValue()` è un metodo, non un `Signal<boolean>`;
    - mancano `set()`/`update()` (resource scrivibile, usata nel playground) e `destroy()`.
  - **Azione:** riscrivi il paragrafo e l'elenco: `value`, `status`, `error`, `isLoading` sono
    signal; `hasValue()`, `reload()`, `set()`, `update()`, `destroy()` sono metodi.
  - **Criterio di accettazione:** l'elenco corrisponde all'interfaccia `ResourceRef` del `.d.ts` 19.2.

---

## Fase 8 — Coerenza formale e documentazione

Branch **`main`**. Da eseguire **dopo** la Fase 7.

- [x] **8.1** [TESTO] — *Tutto il documento*: sostituire il markup Markdown con quello Org.
  - **Problema:** nel testo discorsivo e nelle tabelle compaiono backtick Markdown (`` `extends` ``,
    `` `Observable` ``, `` `set(value)` ``, tutta la sezione resource) al posto di `~codice~`.
  - **Azione:** fuori dai blocchi `#+BEGIN_SRC`, sostituisci `` `x` `` con `~x~`.
  - **Criterio di accettazione:**
    `awk '/^[ ]*#\+BEGIN_SRC/{s=1} /^[ ]*#\+END_SRC/{s=0;next} !s && /`/' slides.org`
    non restituisce righe.

- [x] **8.2** [TESTO] — *resource... › struttura*: convertire gli pseudo-titoli in titoli Org.
  - **Problema:** `**resource()**`, `**rxResource()**`, `**httpResource()**`, `**Cos'è una ResourceRef**`
    e `**Quando usare quale funzione**` non sono titoli Org. Manca `** Introduzione` (D11).
  - **Azione:** trasformali in `** resource()`, `** rxResource()`, `** httpResource()`,
    `** Cos'è una ResourceRef` (con le relative `***`) e `** Quando usare quale funzione`;
    aggiungi `** Introduzione` prima del paragrafo iniziale.
  - **Criterio di accettazione:** `grep -n '^\*\*[^ *]' slides.org` non restituisce righe.

- [x] **8.3** [TESTO] — *Tutto il documento*: uniformare i separatori.
  - **Problema:** in "afterRender... › Confronto tra ngOnDestroy e DestroyRef" c'è un `---`
    isolato prima di "** Conclusione".
  - **Azione:** rimuovilo. Tra le sezioni di primo livello usa solo `-----`.
  - **Criterio di accettazione:** `grep -n -E '^-{3,}$' slides.org | grep -v -- '-----$'` non restituisce righe.

- [x] **8.4** [TESTO] — *Tutto il documento*: uniformare i delimitatori dei blocchi codice.
  - **Problema:** 39 `#+BEGIN_SRC` contro 24 `#+begin_src`.
  - **Azione:** usa ovunque la forma maiuscola (`#+BEGIN_SRC`/`#+END_SRC`), come indicato in `course-text-editor`.
  - **Criterio di accettazione:** `grep -c -E '#\+(begin|end)_src' slides.org` restituisce 0.

- [x] **8.5** [TESTO] — *Sezioni senza "Guida ufficiale"*: aggiungere i link mancanti e allinearli a D14.
  - **Problema:** non hanno il link alla guida ufficiale *Signal*, *input() e output()*,
    *Content Queries*, *Linked Signal*, *resource...*.
  - **Azione:**
    - Aggiungi come prima riga della sezione, prima del Playground,
      `- [[<url>][Guida ufficiale Angular]]`, con questi URL (D14):
      - `https://v19.angular.dev/guide/signals`
      - `https://v19.angular.dev/guide/components/inputs` e `.../outputs`
      - `https://v19.angular.dev/guide/components/queries#content-queries`
      - `https://v19.angular.dev/guide/signals/linked-signal`
      - `https://v19.angular.dev/guide/signals/resource` e `https://v19.angular.dev/guide/http/http-resource`
    - Converti anche i link `angular.dev` esistenti in `v19.angular.dev`.
  - **Criterio di accettazione:** ogni sezione di primo livello ha "Guida ufficiale" come primo
    elemento. Tutti gli URL rispondono 200:
    `grep -o 'https://v19.angular.dev[^]]*' slides.org | sort -u | xargs -n1 curl -s -o /dev/null -w '%{http_code} %{url_effective}\n'`.

- [x] **8.6** [TESTO] — *Tutte le tabelle*: uniformare formato e intestazioni.
  - **Problema:**
    - le righe separatrici usano `|---|---|` (6 tabelle) oppure `|---+---|` (resource);
    - le colonne non sono allineate;
    - alcune intestazioni sono in grassetto (`*...*`) mescolato a codice.
  - **Azione:** in ogni tabella:
    - riga separatrice `|---+---|`;
    - intestazioni in grassetto `*...*`, senza codice dentro il grassetto (es. `*extends*`);
    - celle senza punto finale;
    - colonne allineate (equivalente di `org-table-align`).
  - **Criterio di accettazione:** `grep -n -E '^\|-' slides.org | grep -v -E '^[0-9]+:\|[-+]+\|$'`
    non restituisce righe; le celle non terminano con `.`.

- [x] **8.7** [TESTO] — *Titoli di primo livello*: verifica finale del pattern D13.
  - **Azione:** confronta ogni riga `^\* ` con D13 e con le versioni corrette dalla Fase 7.
  - **Criterio di accettazione:** `grep -n '^\* ' slides.org` mostra 15 titoli, tutti conformi a D13.

- [x] **8.8** [TESTO] — *Tutto il documento*: verifica finale del registro (D12).
  - **Criterio di accettazione:**
    `grep -n -i -E "è possibile|si utilizz|utilizziamo|vogliamo|supponiamo|otteniamo|possiamo|abbiamo" slides.org`
    non restituisce righe.

- [x] **8.9** [MANUALE] — *README.md*: allineare la descrizione al contenuto reale.
  - **Problema:**
    - il README cita la "Incremental Hydration", che il corso non tratta;
    - parla di "novità di Angular 19" mentre il corso copre 16→19;
    - non spiega i branch `main`/`solutions` né la struttura `.docs/`.
  - **Azione:**
    - Riscrivi il paragrafo introduttivo elencando i macro-argomenti realmente trattati.
    - Aggiungi una sezione "Branch" (D1) e una sezione "Esercizi": dove trovarli (blocchi
      `/** - ... */` nei componenti) e come vedere le soluzioni (`git checkout solutions`).
    - Aggiungi `.docs/` alla struttura.
    - Riduci la parte boilerplate Angular CLI a `npm start` e `npx ng build`.
  - **Criterio di accettazione:** `grep -i hydration README.md` non restituisce nulla; le sezioni "Branch" ed "Esercizi" sono presenti.

---

## Fase 9 — Nuovi esempi nel playground, con esercizi e soluzioni

Per ogni esempio ci sono tre task:

- **a** `[CODICE]` su `main`: esempio iniziale + blocco esercizi + route;
- **b** `[CODICE]` su `solutions`: soluzione, da eseguire dopo aver ribasato `solutions` su `main`;
- **c** `[TESTO]` su `main`: link nella slide.

Convenzioni D15.

Criterio di accettazione comune ai task **a/b**:

- `npx ng build --configuration development` passa;
- la route compare nel menu e si carica senza errori in console;
- per **b**, `git diff main solutions -- <cartella feature>` contiene solo le modifiche richieste
  dagli esercizi.

Criterio comune ai task **c**: il commento `# - [[][Playground]] TODO: ...` è sostituito da
`- [[http://localhost:4200/<route>][Playground]]`.

### 9.1 — Standalone (`standalone-components`)

- [x] **9.1.a** [CODICE] — *Playground › standalone-components*: creare un esempio basato su NgModule da migrare.
  - **Branch:** `main`.
  - **Azione:**
    - Crea `features/standalone-components/` con:
      - `legacy.module.ts`: un `NgModule` che dichiara `GreetingComponent`, `HighlightDirective`
        e `InitialsPipe`, tutti con `standalone: false`;
      - un componente pagina `StandaloneComponentsComponent` (standalone) che importa `LegacyModule`
        e mostra un saluto evidenziato con le iniziali.
    - Route `standalone-components`, title `Standalone Components`.
    - Esercizi:
      ```
      /**
       * - convertire InitialsPipe in pipe standalone e importarla direttamente dove serve
       * - convertire HighlightDirective in direttiva standalone
       * - convertire GreetingComponent in componente standalone dichiarando le sue dipendenze in imports
       * - eliminare LegacyModule
       */
      ```
- [x] **9.1.b** [CODICE] — *Playground › standalone-components*: soluzione.
  - **Branch:** `solutions`.
  - **Azione:** applica i 4 esercizi. `legacy.module.ts` va rimosso; nessun `standalone: true` esplicito (default v19).
- [x] **9.1.c** [TESTO] — *Componenti Standalone*: link `http://localhost:4200/standalone-components`.

### 9.2 — Content Projection (`content-projection`)

- [x] **9.2.a** [CODICE] — *Playground › content-projection*: creare un componente card multi-slot.
  - **Branch:** `main`.
  - **Azione:**
    - Crea `features/content-projection/` con `ui/card.component.ts`: tre `<ng-content>`, con
      `select="[card-header]"`, nessun select (body) e `select="[card-footer]"`, **senza** fallback.
    - Componente pagina con tre card: una completa, una senza header, una senza footer.
    - Route `content-projection`, title `Content Projection`.
    - Esercizi:
      ```
      /**
       * - aggiungere un contenuto di fallback per l'header
       * - aggiungere un contenuto di fallback per il footer
       * - proiettare nell'header un <ng-container> usando ngProjectAs
       */
      ```
- [x] **9.2.b** [CODICE] — *Playground › content-projection*: soluzione dei 3 esercizi.
  - **Branch:** `solutions`.
- [x] **9.2.c** [TESTO] — *Content Projection*: link `http://localhost:4200/content-projection`.

### 9.3 — @let (`let-syntax`)

- [x] **9.3.a** [CODICE] — *Playground › let-syntax*: creare un template con espressioni ripetute.
  - **Branch:** `main`.
  - **Azione:**
    - Crea `features/let-syntax/` con un componente "riepilogo ordine". Il template deve:
      - ripetere `order.customer.address.city` almeno 3 volte;
      - calcolare `item.price * item.quantity` in più punti dentro un `@for`;
      - usare `(user$ | async)` più volte (`user$` = `of({...}).pipe(delay(1000))`).
    - Route `let-syntax`, title `@let`.
    - Esercizi:
      ```
      /**
       * - eliminare le ripetizioni di order.customer.address.city con @let
       * - calcolare il totale di riga con @let dentro il @for
       * - sottoscrivere user$ una sola volta con @let e la pipe async
       */
      ```
- [x] **9.3.b** [CODICE] — *Playground › let-syntax*: soluzione dei 3 esercizi.
  - **Branch:** `solutions`.
- [x] **9.3.c** [TESTO] — *Variabili nei Template (@let)*: link `http://localhost:4200/let-syntax`.

### 9.4 — Template Literals (`template-literals`)

- [x] **9.4.a** [CODICE] — *Playground › template-literals*: creare un template con concatenazioni.
  - **Branch:** `main`.
  - **Azione:**
    - Crea `features/template-literals/` con un componente "scheda utente". Il template deve contenere:
      - un `[title]` costruito con `+`;
      - un'interpolazione multipla `{{ a }} {{ b }} ({{ c }})`;
      - un `[class]` costruito con concatenazione (`'badge badge-' + level`).
    - Route `template-literals`, title `Template Literals`.
    - Esercizi:
      ```
      /**
       * - riscrivere il binding [title] usando un template literal
       * - riscrivere la descrizione in un'unica interpolazione con template literal
       * - costruire la classe del badge con un template literal
       */
      ```
- [x] **9.4.b** [CODICE] — *Playground › template-literals*: soluzione dei 3 esercizi.
  - **Branch:** `solutions`.
- [x] **9.4.c** [TESTO] — *Template Literals*: link `http://localhost:4200/template-literals`.

### 9.5 — Model Inputs (`model-inputs`)

- [x] **9.5.a** [CODICE] — *Playground › model-inputs*: creare un componente con two-way binding tradizionale.
  - **Branch:** `main`.
  - **Azione:**
    - Crea `features/model-inputs/` con:
      - `ui/rating.component.ts`: `@Input() value = 0` + `@Output() valueChange = new EventEmitter<number>()`
        e 5 stelle cliccabili;
      - componente pagina con `rating = 3` (proprietà semplice), `<app-rating [(value)]="rating" />`
        e `Valutazione: {{ rating }}`.
    - Route `model-inputs`, title `Model Inputs`.
    - Esercizi:
      ```
      /**
       * - convertire value/valueChange in un model()
       * - nel padre trasformare rating in un signal mantenendo [(value)]
       * - mostrare nel figlio un'etichetta derivata (es. "Ottimo" se >= 4) con computed()
       * - rendere value obbligatorio con model.required()
       */
      ```
- [x] **9.5.b** [CODICE] — *Playground › model-inputs*: soluzione dei 4 esercizi.
  - **Branch:** `solutions`.
- [x] **9.5.c** [TESTO] — *Two-Way Binding (Model Inputs)*: link `http://localhost:4200/model-inputs`.

### 9.6 — Content Queries (`content-queries`)

- [x] **9.6.a** [CODICE] — *Playground › content-queries*: creare un componente tabs con query decorator-based.
  - **Branch:** `main`.
  - **Azione:**
    - Crea `features/content-queries/` con:
      - `ui/tab.component.ts`: `@Input() label`, contenuto mostrato solo se attivo;
      - `ui/tabs.component.ts`: `@ContentChildren(TabComponent) tabs!: QueryList<TabComponent>`
        + `ngAfterContentInit` che attiva il primo tab;
      - componente pagina con 3 tab, uno dei quali avvolto in un `<div>`, per mostrare `descendants`.
    - Route `content-queries`, title `Content Queries`.
    - Esercizi:
      ```
      /**
       * - convertire @ContentChildren in contentChildren()
       * - gestire il tab attivo con un signal e calcolare il tab corrente con computed()
       * - includere anche il tab annidato nel <div> usando descendants: true
       */
      ```
- [x] **9.6.b** [CODICE] — *Playground › content-queries*: soluzione dei 3 esercizi.
  - **Branch:** `solutions`.
- [x] **9.6.c** [TESTO] — *Content Queries*: link `http://localhost:4200/content-queries`.

---

## Fase 10 — Soluzioni esistenti: allineamento agli esercizi e recupero stash

Decisione D7. Per i task su `main` va poi ribasato `solutions` (vedi "Note").

- [x] **10.1** [CODICE] — *signal › counter (esercizi)*: correggere il testo degli esercizi.
  - **Branch:** `main`.
  - **Problema:** in `features/signal/ui/counter.component.ts` il blocco esercizi è in inglese e
    contiene il refuso "odd / event".
  - **Azione:** traduci in italiano (D15) e correggi in "pari / dispari". Il contenuto resta:
    power counter, incremento di 2, incremento di 4, pari/dispari, valore iniziale casuale,
    service, `setInterval`. Fai lo stesso per `features/signal/ui/cart.component.ts`.
  - **Criterio di accettazione:** blocchi in italiano, nessun refuso, stessi esercizi.

- [x] **10.2** [CODICE] — *signal › counter (soluzione)*: incremento di 4 invece che di 3.
  - **Branch:** `solutions`.
  - **Problema:** l'esercizio chiede "increment by 4"; la soluzione implementa `incrementByThree` (+3).
  - **Azione:** in `SignalCounterComponent` e `CounterComponent` rinomina in `incrementByFour`
    (+4) e il pulsante in "Increment by four".
  - **Criterio di accettazione:** `grep -n -i three features/signal/ui/counter.component.ts` non restituisce nulla.

- [x] **10.3** [CODICE] — *signal › cart (soluzione)*: usare l'input per la quantità, non per il prezzo.
  - **Branch:** `solutions`.
  - **Problema:** l'esercizio chiede "use an input to set quantity value". La soluzione collega
    invece un `<input>` al **prezzo** e rimuove `updatePrice()`.
  - **Azione:**
    - Ripristina `price = signal(10)` e il pulsante `updatePrice()` come su `main`.
    - Sostituisci il pulsante "Update Quantity" con
      `<input type="number" [formControl]="quantityFormControl" />`, con
      `quantity = toSignal(this.quantityFormControl.valueChanges.pipe(startWith(2)), { initialValue: 2 })`
      (stessa tecnica `toSignal` della soluzione attuale).
    - `total = computed(() => this.price() * this.quantity())`.
  - **Criterio di accettazione:** modificando l'input cambiano quantità e totale; il prezzo cambia solo col pulsante.

- [x] **10.4** [CODICE] — *input-signal e lifecycle-hooks (esercizi)*: aggiungere il blocco esercizi mancante.
  - **Branch:** `main`.
  - **Problema:** le soluzioni esistono su `solutions`, ma su `main` mancano i blocchi `/** - ... */`.
  - **Azione:**
    - In `features/input-signal/ui/message.component.ts`:
      ```
      /**
       * - convertire @Input in input.required() mantenendo il transform
       * - sostituire ngOnChanges con valori derivati tramite computed()
       */
      ```
    - In `features/lifecycle-hooks/lifecycle-hooks.component.ts`:
      ```
      /**
       * - sostituire ngAfterViewChecked e il flag scrollToBottom con afterRender()
       * - valutare se afterNextRender() è sufficiente e perché
       */
      ```
  - **Criterio di accettazione:** blocchi presenti; build OK.

- [x] **10.5** [CODICE] — *input-signal (soluzione)*: limitare le modifiche a quanto richiesto.
  - **Branch:** `solutions`.
  - **Problema:** la soluzione rimuove da `input-signal.component.ts` la logica `#previousIndex`,
    il `console.log` e il commento `changeDetection` presenti su `main` (estranei all'esercizio).
    Lascia inoltre in `message.component.ts` la vecchia implementazione commentata.
  - **Azione:**
    - Ripristina `input-signal.component.ts` identico a `main`
      (`git checkout main -- projects/playground-signal/src/app/features/input-signal/input-signal.component.ts`).
    - Rimuovi il blocco commentato da `message.component.ts`.
    - Mantieni il blocco esercizi aggiunto in 10.4.
  - **Criterio di accettazione:** `git diff main solutions -- .../input-signal/input-signal.component.ts`
    è vuoto; `message.component.ts` non contiene righe `// ` di codice.

- [x] **10.6** [CODICE] — *linked-signal (soluzione)*: portare e completare la soluzione da `archive/stash-0`.
  - **Branch:** `solutions`.
  - **Sorgente:** `git show archive/stash-0:projects/playground-signal/src/app/features/linked-signal/linked-signal.component.ts`.
  - **Azione:**
    - Sostituisci `quantity = signal(0)` + `effect` con `linkedSignal`. Lo stash copre solo la
      forma breve (esercizio 2).
    - Implementa l'esercizio 3:
      `linkedSignal<string | null, number>({ source: this.selectedCourse, computation: (code, previous) => this.courses.find(c => c.code === code)?.defaultQuantity ?? previous?.value ?? 1 })`.
      Selezionando l'opzione vuota la quantità precedente viene mantenuta.
    - Aggiungi un commento JSDoc di 2 righe che spiega perché `computed()` (esercizio 1) non basta:
      è in sola lettura e `onQuantityChanged` non potrebbe scriverlo.
    - Non portare il `quantityEffect` di debug né il paragrafo `<p>quantità: ...</p>`.
  - **Criterio di accettazione:** cambiando prodotto la quantità torna al default; con l'opzione
    vuota resta il valore precedente; la quantità resta modificabile a mano.

- [x] **10.7** [CODICE] — *view-queries › view-child (soluzione)*: portare la soluzione da `archive/stash-0`.
  - **Branch:** `solutions`.
  - **Sorgente:** `git show archive/stash-0:projects/playground-signal/src/app/features/view-queries/view-child.component.ts`.
  - **Azione:** applica i 3 esercizi:
    - accesso in `ngOnInit` con `{ static: true }`, mostrato nel commento della soluzione come
      passo intermedio;
    - lettura di `TaskStoreService` con `read` e senza;
    - conversione in `viewChild()`.
    Rimuovi le righe commentate alternative dello stash, tranne il commento esplicativo del passo intermedio.
  - **Criterio di accettazione:** il template mostra `count` letto da `TaskStoreService` via `viewChild(..., { read })`.

- [x] **10.8** [CODICE] — *view-queries › view-children e pagina (soluzione)*: portare la soluzione da `archive/stash-0`.
  - **Branch:** `solutions`.
  - **Sorgente:** stash per `view-children.component.ts` e `view-queries.component.ts`.
  - **Azione:**
    - `taskColumns = viewChildren(TaskColumnComponent, { read: TaskStoreService })`.
    - `totalCount = computed(() => this.taskColumns().reduce((acc, c) => acc + c.count(), 0))`
      mostrato nel template.
    - Esercizio "ciclare sui risultati": un `effect` o un log in `afterNextRender`, a scelta,
      senza codice commentato.
    - In `view-queries.component.ts` rendi visibile `<app-view-children />`: su `main` è dentro
      `@if (hide)` con `hide = false`. Se la condizione `@if` era intenzionale per l'esercizio
      `ngOnInit`, sostituiscila con un pulsante "Mostra/Nascondi" invece di rimuoverla.
  - **Criterio di accettazione:** il contatore globale si aggiorna aggiungendo task in qualunque colonna.

- [x] **10.9** [CODICE] — *http-resource (esercizi + soluzione)*: formalizzare gli esercizi e portare la soluzione da `archive/stash-0`.
  - **Branch:** prima `main` (esercizi), poi `solutions` (soluzione).
  - **Problema:** su `main` `ui/movie-info.component.ts` contiene select e pulsanti commentati ma
    nessun blocco esercizi.
  - **Azione su `main`:** aggiungi
    ```
    /**
     * - abilitare la select dei film e collegarla a movieId
     * - trasformare movieId in un model() e osservare il ricaricamento automatico
     * - passare da resource() a rxResource() e poi a httpResource()
     * - aggiungere un pulsante "Refresh film" che usa reload()
     * - aggiungere un pulsante che incrementa il punteggio localmente con update()
     */
    ```
  - **Azione su `solutions`:** applica la soluzione dello stash: select attiva, `model()`,
    `getSearchMovieHttpResource`, pulsanti Cambia film/Refresh/Incrementa punteggio. Rimuovi le
    righe alternative commentate. Ripristina il ramo `@else { <span>Nessun contenuto</span> }`
    che lo stash rimuoveva senza motivo.
  - **Criterio di accettazione:** cambiando film parte una nuova richiesta; Refresh ricarica;
    il punteggio si incrementa senza nuova richiesta.

---

## Fase 11 — Verifica finale e pubblicazione

Tutti i task sono `[MANUALE]`.

- [x] **11.1** [MANUALE] — *Coerenza link ↔ route*: ogni link playground in `slides.org` corrisponde a una route.
  - **Branch:** `main`.
  - **Azione:**
    ```
    comm -3 \
      <(grep -o 'localhost:4200/[a-z-]*' slides.org | sed 's|.*/||' | sort -u) \
      <(grep -o "path: '[a-z-]*'" projects/playground-signal/src/app/app.routes.ts | sed "s/path: '//;s/'//" | sort -u)
    ```
  - **Criterio di accettazione:** output vuoto (15 route, 15 link); `grep -n 'TODO' slides.org` non restituisce righe.

- [x] **11.2** [MANUALE] — *Build e smoke test su entrambi i branch*.
  - **Azione:**
    - Su `main` e su `solutions` (dopo `git rebase main`): `npx ng build --configuration development`
      + `npm start`, poi visita tutte le 15 route.
    - Su `solutions`, verifica a mano ogni esercizio con il criterio del rispettivo task (Fasi 9 e 10).
  - **Criterio di accettazione:** build OK su entrambi; nessun errore in console non intenzionale.

- [x] **11.3** [MANUALE] — *Pulizia*: eliminare il branch di archivio.
  - **Azione:** `git branch -D archive/stash-0` (solo dopo 10.6–10.9 completati e committati).
  - **Criterio di accettazione:** `git branch --list 'archive/*'` vuoto.

- [x] **11.4** [MANUALE] — *Push finale* su entrambi i remote.
  - **Azione:**
    - `git push origin main && git push github main`
    - `git push --force-with-lease origin solutions && git push --force-with-lease github solutions`
  - **Criterio di accettazione:** `git log --oneline -1 origin/main github/main` mostra lo stesso
    commit di `main`; idem per `solutions`.

---

## Backlog (fuori scope, D6)

Novità del range 16→19 non trattate dal corso. Non vanno sviluppate in questo piano; sono qui
per un eventuale piano futuro.

- Control flow `@if` / `@for` / `@switch` (v17, stabile v18). Già usato negli esempi `@let` e nel playground.
- `inject()` come alternativa al costruttore (v14) e `takeUntilDestroyed` (v16).
- `@Input({ required: true })` e `transform` sui decorator, `booleanAttribute`/`numberAttribute` (v16).
- Binding degli input dal router: `withComponentInputBinding` (v16), già citato in uno snippet.
- Zoneless change detection: `provideExperimentalZonelessChangeDetection` (experimental in 19).
- Hydration SSR (v16), event replay (v18), incremental hydration (developer preview in 19).
- `afterRenderEffect` (19), `outputFromObservable` / `outputToObservable` (17.3).
- Builder `application` basato su esbuild/Vite (v17).
- *Sicurezza:* la API key OMDb è scritta nel sorgente
  (`features/http-resource/ui/movie-info.component.ts`) di un repository pubblico. Valutare un
  proxy o una variabile d'ambiente, oppure documentare che si tratta di una chiave demo gratuita.

---

## Note

### Ordine di esecuzione

1. **Fase 6** prima di tutto (6.0 → 6.6 in ordine): allinea i branch e mette in sicurezza gli stash.
2. **Fasi 7 e 9.x.a / 9.x.c / 10.1 / 10.4 / 10.9 (parte `main`)** su `main`, in qualunque ordine
   tra loro. 9.x.c dipende dal rispettivo 9.x.a, perché la route deve esistere.
3. **Fase 8** dopo la Fase 7: rilegge sezioni che la Fase 7 modifica. 8.7 e 8.8 vanno eseguiti per ultimi.
4. **Task su `solutions`** (9.x.b, 10.2, 10.3, 10.5–10.9): solo dopo aver ribasato `solutions`
   sul `main` aggiornato. 9.x.b dipende da 9.x.a; 10.5 da 10.4; la parte `solutions` di 10.9
   dalla parte `main`.
5. **Fase 11** per ultima.

### Regola di allineamento dei branch (D1)

Dopo ogni commit su `main`, prima del successivo task su `solutions`:
`git checkout solutions && git rebase main && npx ng build --configuration development`.
Su `solutions` non si modificano mai `slides.org`, `.planning/`, `.docs/`, `.github/`, `README.md`.

### Procedura di verifica snippet (D16)

Per ogni snippet TypeScript modificato in `slides.org`:

1. Copia lo snippet in un file temporaneo `projects/playground-signal/src/app/__snippet-check.ts`.
   Aggiungi gli stub minimi per i simboli esterni (es. `class ChildComponent {}`,
   `interface User { name: string }`). I moduli `@angular/material` non sono installati: sostituiscili con stub.
2. Importa il file temporaneamente da `app.routes.ts`, oppure esegui
   `npx tsc --noEmit -p projects/playground-signal/tsconfig.app.json` dopo averlo aggiunto a `files`/`include`.
3. Esegui `npx ng build --configuration development` (verifica anche i template).
4. Elimina il file e annulla le modifiche temporanee (`git status` deve tornare pulito su `projects/`).

Gli snippet volutamente errati (es. `this.logMessage(); // Errore`, `totalPrice.set(200)`) devono
produrre **esattamente** l'errore descritto nel testo.

### Precondizioni generali

- Node `22.11.0` (`.nvmrc`), dipendenze installate (`npm ci`).
- L'orchestratore va aggiornato con 6.0 prima di usarlo sulle fasi 6–11.
