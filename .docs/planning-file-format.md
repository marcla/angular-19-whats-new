# Come scrivere un file di pianificazione per l'orchestratore

Questo documento descrive il formato che deve avere un file di pianificazione perché possa
essere usato dall'agente `course-orchestrator` (vedi `.github/agents/course-orchestrator.agent.md`
e `.docs/run-orchestrator.md`). Prendi come riferimento concreto
`.planning/course-revision-plan.md`.

L'orchestratore non legge un file predefinito: qualunque file rispetti questo formato può
essere passato nel prompt e usato per un ciclo di revisione.

## Principi generali

- **Un task alla volta**: ogni task deve essere eseguibile ed eseguito in isolamento, senza
  dipendere dal contesto di conversazioni precedenti.
- **Indipendenza**: per quanto possibile, ogni task dovrebbe essere completabile senza che altri
  task siano già stati eseguiti. Se esistono dipendenze o vincoli di ordine, vanno dichiarati
  esplicitamente (vedi sezione "Note" più sotto).
- **Verificabilità umana**: chi esegue il ciclo deve poter controllare il risultato con `/diff`
  prima di fare commit, quindi ogni task deve produrre modifiche circoscritte e riconoscibili.
- **Nessun automatismo sullo stato**: l'orchestratore non marca mai un task come completato.
  Lo fa lo sviluppatore, manualmente, dopo aver verificato e committato le modifiche.

## Struttura del file

### 1. Intestazione

Un titolo (`#`) che identifica il piano, seguito da un breve paragrafo che spiega l'obiettivo
generale e ricorda le regole chiave (un task alla volta, marcare `[x]` solo dopo commit).

```markdown
# Piano di <nome del piano>

Breve descrizione dell'obiettivo del piano e delle regole di esecuzione.
```

### 2. Fasi (`##`)

I task sono raggruppati in **fasi**, ciascuna introdotta da un titolo `##` con un numero e un
nome descrittivo (es. `## Fase 1 — Correzioni tecniche in slides.org`). Subito sotto il titolo,
una riga o un breve paragrafo che spiega l'obiettivo della fase.

Le fasi possono a loro volta contenere **sotto-sezioni** (`###`) quando un gruppo di task
condivide un tema più specifico (vedi ad es. `Fase 5` in `course-revision-plan.md`, divisa in
`5.1`, `5.2`, `5.3`).

### 3. Task (checklist)

Ogni task è una riga di checklist Markdown:

```markdown
- [ ] **<numero>** — *<area/sezione interessata>*: <descrizione dell'azione richiesta>.
```

Elementi obbligatori di ogni task:

- **Checkbox** `- [ ]` (non completato) / `- [x]` (completato) — è ciò che l'orchestratore usa
  per trovare il primo task da eseguire.
- **Numero** in grassetto, coerente con la numerazione della fase (es. `**1.1**`, `**5.1.2**`).
  Usa la numerazione gerarchica `<fase>.<progressivo>` (o `<fase>.<sotto-sezione>.<progressivo>`
  per le sotto-sezioni).
- **Riferimento all'area** in corsivo, che identifica la sezione/file interessata (es.
  *"Linked Signal"*, *"Standalone Components"*) — serve all'orchestratore per capire dove
  intervenire senza dover analizzare tutto il file.
- **Descrizione azionabile**: una frase imperativa e specifica (correggere, aggiungere,
  verificare, sostituire, eliminare...) che basti da sola a delegare il lavoro a un agente
  operativo, senza bisogno di ulteriore contesto.

### 4. Classificazione del task

L'orchestratore deve poter classificare ogni task per scegliere a quale agente operativo
delegarlo. Ci sono due modi equivalenti per farlo, usa quello più adatto al piano:

- **Per fase**: l'intestazione della fase o le sue note chiariscono che tutti i task al suo
  interno appartengono a una categoria (es. "Fase 1 — Correzioni tecniche in `slides.org`" →
  tutti i task sono di tipo TESTO).
- **Per task**: se una fase mescola categorie diverse, la classificazione va resa esplicita in
  ogni singolo task (es. aggiungendo un tag `[TESTO]` / `[CODICE]` dopo il numero).

Le categorie devono corrispondere agli agenti operativi effettivamente disponibili
(attualmente: TESTO → `course-text-editor`, CODICE → `course-code-editor`; se in futuro si
aggiungono agenti, aggiornare di conseguenza sia il piano sia
`.github/agents/course-orchestrator.agent.md`).

Tag disponibili:

| Tag         | Esecutore                                  | Perimetro                                    |
|-------------|--------------------------------------------|----------------------------------------------|
| `[TESTO]`   | `course-text-editor`                       | solo `slides.org`                            |
| `[CODICE]`  | `course-code-editor`                       | solo `projects/`                             |
| `[MANUALE]` | sviluppatore (l'orchestratore non delega)  | git, README, `.docs/`, `.github/`, verifiche |

Per i task `[MANUALE]` l'orchestratore mostra azione, comandi e criterio di accettazione e
attende che lo sviluppatore confermi di averli eseguiti.

### 4b. Campi di dettaglio (consigliati)

Per piani che toccano più branch o richiedono verifiche precise, ogni task può avere sotto-punti
indentati:

- **Branch:** branch su cui eseguire il task (l'orchestratore lo mostra e chiede conferma).
- **Problema:** cosa non va oggi, citando sezione e testo (non numeri di riga).
- **Azione:** cosa fare, in modo sufficiente a delegare senza altro contesto.
- **Criterio di accettazione:** come verificare il risultato (idealmente un comando).

### 5. Sezione "Note" finale

Il file si chiude con una sezione `## Note` che esplicita eventuali vincoli non ricavabili dalla
sola lista dei task, ad esempio:

- Ordine di esecuzione obbligato tra fasi (es. "la Fase 5 va eseguita dopo le Fasi 1–3").
- Fasi eseguibili in parallelo o indipendenti dalle altre.
- Precondizioni da verificare prima di iniziare una fase (es. stato dei branch, build che deve
  passare).

Se un piano non ha vincoli di questo tipo, la sezione può essere omessa.

## Checklist per un nuovo file di pianificazione

Prima di passare un nuovo file all'orchestratore, verifica che:

- [ ] ogni task abbia una checkbox `- [ ]` a inizio riga;
- [ ] ogni task sia numerato in modo univoco e coerente con la fase di appartenenza;
- [ ] ogni task sia comprensibile e delegabile da solo, senza dover leggere altri task;
- [ ] la classificazione TESTO/CODICE (o le categorie equivalenti) sia deducibile per ogni task,
      dalla fase o dal task stesso;
- [ ] eventuali dipendenze/ordine tra fasi siano dichiarate nella sezione "Note".

## Esempio di riferimento

Il file `.planning/course-revision-plan.md` è l'esempio completo da cui prendere spunto per
scrivere nuovi piani: mostra intestazione, fasi con e senza sotto-sezioni, task numerati con
area e descrizione, e una sezione "Note" con i vincoli di ordine tra fasi.
