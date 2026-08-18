# Piano di revisione — Angular what's new (16.x → 19.x)

Questo file traccia gli step incrementali per portare il corso a uno stato
consistente e aggiornato, senza aggiungere nuove funzionalità al contenuto.

Ogni step è indipendente e può essere eseguito in sessioni separate.
Segna ogni step come `[x]` quando completato.

---

## Fase 1 — Correzioni tecniche in `slides.org`

Errori di codice, API errate o esempi mal formati.

- [x] **1.1** — *Linked Signal*: correggere l'esempio di `linkedSignal` che usa `this.basePrice` / `this.taxRate` dentro una funzione standalone (il `this` non ha contesto valido lì).
- [x] **1.2** — *resource / rxResource / httpResource*: sostituire `.replay()` con `.reload()`, che è il nome corretto nell'API ufficiale di `ResourceRef`.
- [x] **1.3** — *Template literals*: correggere il primo snippet della sezione (il blocco "prima") che contiene la sintassi malformata `title="{{ user.name }} + "" + {{ user.lastname }}"`.
- [x] **1.4** — *resource / rxResource / httpResource*: riformulare la colonna "Reattività" nella tabella di confronto — `resource()` è reattiva se si usa un `request` signal, la distinzione va spiegata più accuratamente.

---

## Fase 2 — Contenuto incompleto o da aggiornare in `slides.org`

Sezioni corrette ma che mancano di aggiornamenti rispetto al range 16→19.

- [x] **2.1** — *Standalone Components*: aggiungere una nota che in Angular 19 `standalone: true` è il default e non va più dichiarato esplicitamente.
- [x] **2.2** — *Standalone Components (forRoot/forChild)*: aggiungere un riferimento a `app.config.ts` come alternativa moderna a `main.ts` per `bootstrapApplication` (pattern introdotto nello scaffolding dalla v17).
- [x] **2.3** — *Signal Form*: la sezione è commentata con `#+BEGIN_COMMENT`. Decidere se:
  - rimuoverla del tutto (la feature non è stabile in 19.x), oppure
  - aggiungere una nota esplicita tipo "in lavorazione / non ancora stabile".
- [x] **2.4** — *Template literals*: verificare che la versione di riferimento (19.2) sia coerente con la copertura del corso (16→19) e aggiungere una nota se si tratta di una feature in preview/RC.

---

## Fase 3 — Playground e link mancanti in `slides.org`

I seguenti playground sono commentati o assenti. Per ognuno verificare se esiste già un esempio nel progetto e aggiungere il link a `localhost:4200/<route>`, oppure lasciare il placeholder con una nota "TODO".

- [x] **3.1** — *Standalone Components*: link playground mancante.
- [x] **3.2** — *Content Projection (`<ng-content>`)* : link playground mancante.
- [x] **3.3** — *@let (Angular 18)*: link playground mancante.
- [x] **3.4** — *Template literals*: link playground mancante.
- [x] **3.5** — *View Queries (ViewChild / ViewChildren)*: link playground mancante.
- [x] **3.6** — *Two-Way Binding con Model Inputs*: link playground mancante.

---

## Fase 4 — Revisione e pulizia dei branch

Obiettivo: passare dalla struttura attuale (`main`, `lessons`, `solution`) a:

```
main       → slides.org + codebase iniziale (base per gli esercizi)
solutions  → codebase con tutte le soluzioni agli esercizi
```

- [ ] **4.1** — Analizzare il diff tra `main` e `solution` per classificare le modifiche: quali sono soluzioni effettive agli esercizi e quali sono modifiche strutturali/spurie accumulate nel tempo.
- [ ] **4.2** — Verificare che la codebase su `main` compili e che `ng serve` funzioni correttamente.
- [ ] **4.3** — Verificare il branch `lessons`: controllare che non contenga nulla di unico non presente in `main` o `solution`.
- [ ] **4.4** — Eliminare il branch `lessons` sia in locale che su `origin` (dopo conferma del punto 4.3).
- [ ] **4.5** — Eseguire il rebase di `solution` su `main`, risolvendo i conflitti e mantenendo solo le modifiche che rappresentano soluzioni agli esercizi.
- [ ] **4.6** — Rinominare il branch `solution` → `solutions` (locale e remoto).
- [ ] **4.7** — Verificare che la codebase su `solutions` compili correttamente dopo il rebase.

---

## Fase 5 — Uniformità di stile e linguaggio in `slides.org`

Obiettivo: rendere il testo omogeneo dall'inizio alla fine del corso.
Registro di riferimento: **italiano tecnico ma accessibile**, adatto a un corso di formazione (non saggistico, non informale).

### 5.1 — Emoji: valutazione e uniformazione

Il file usa emoji in modo non uniforme: alcune sezioni ne fanno largo uso (✅, ❌, 🔹, 💡, 📌, 🔴, 👉), altre ne sono prive.

- [ ] **5.1.1** — Decidere una policy: mantenere le emoji solo come marcatori visivi nelle liste (es. ✅/❌ per confronti, 💡 per note importanti) oppure rimuoverle completamente in favore di grassetto/corsivo.
- [ ] **5.1.2** — Applicare la policy in modo coerente a tutto il documento: aggiungere o rimuovere emoji secondo la scelta fatta al punto precedente.

### 5.2 — Struttura dei capitoli

Ogni sezione principale del corso segue una struttura diversa: alcune hanno Introduzione + Conclusione, altre no; alcune usano tabelle comparative, altre no.

- [ ] **5.2.1** — Definire la struttura standard di una sezione: es. `Introduzione → Esempio base → Approfondimento → Conclusione/Quando usare`.
- [ ] **5.2.2** — Verificare ogni sezione rispetto alla struttura definita e aggiungere le parti mancanti (o rimuovere quelle superflue).

### 5.3 — Registro linguistico

- [ ] **5.3.1** — Uniformare l'uso del "tu" vs. "si impersonal" nel testo (alcune sezioni usano "puoi importare", altre "è possibile importare") — scegliere una forma e applicarla ovunque.
- [ ] **5.3.2** — Rivedere i titoli delle sezioni: alcuni usano il sostantivo ("Signal in Angular"), altri la forma descrittiva ("Lazy-loading Components"), altri ancora includono la versione ("Novità dalla v17"). Uniformare il pattern dei titoli.
- [ ] **5.3.3** — Uniformare le didascalie delle tabelle: alcune hanno intestazioni in grassetto, altre no; alcune usano il punto fermo nelle celle, altre no.

---

## Note

- Le fasi 1, 2 e 3 riguardano solo il file `slides.org` e possono essere eseguite in qualsiasi ordine.
- La fase 5 va eseguita **dopo** le fasi 1–3, per evitare di rileggere sezioni che verranno ancora modificate tecnicamente.
- La fase 4 è indipendente dalle precedenti e può essere eseguita in parallelo.
- Prima di eseguire la fase 4, assicurarsi che `main` sia nello stato finale desiderato (fasi 1–3 completate o almeno 1 e 2).
