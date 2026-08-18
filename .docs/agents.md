# Course Maintenance — Architettura degli agenti

Il materiale del corso (slides.org e codebase del playground) è mantenuto attraverso un sistema di agenti AI orchestrati. Il flusso è pensato per lavorare un task alla volta, con revisione umana e commit manuale al termine di ogni step.

## Struttura dei file di pianificazione

Il file di pianificazione **non è fisso**: l'orchestratore non ne usa uno predefinito, ma va
indicato nel prompt (es. `.planning/course-revision-plan.md`). Deve essere un piano diviso in
step/task con checkbox (`[ ]` / `[x]`) eseguibili uno alla volta.

```
.planning/
└── course-revision-plan.md   ← esempio di piano: elenco degli step da completare (checkbox)
.docs/
└── run-orchestrator.md       ← istruzioni per avviare l'orchestratore
.github/
└── agents/
    ├── course-orchestrator.agent.md   ← agente orchestratore
    ├── course-text-editor.agent.md    ← agente per slides.org
    ├── course-code-editor.agent.md    ← agente per la codebase Angular
    └── course-reviewer.agent.md       ← agente revisore (claude-opus-4.8)
```

## Agenti coinvolti

| Agente | Ruolo | Modello | File |
|--------|-------|---------|------|
| **Orchestratore** | Legge il piano, delega i task, gestisce il flusso | Default | `.github/agents/course-orchestrator.agent.md` |
| **Agente Testo** | Modifica `slides.org` (contenuto, linguaggio, struttura) | Default | `.github/agents/course-text-editor.agent.md` |
| **Agente Codice** | Modifica la codebase Angular del playground | Default | `.github/agents/course-code-editor.agent.md` |
| **Agente Revisore** | Analizza il lavoro prodotto e segnala problemi | `claude-opus-4.8` | `.github/agents/course-reviewer.agent.md` |

## Flusso di esecuzione

```
Orchestratore
│
├─ 0. Riceve (o chiede) il file di pianificazione da usare
├─ 1. Legge il file di pianificazione indicato
├─ 2. Identifica il primo task non completato [ ]
├─ 3. Classifica: testo (slides.org) o codice (playground)
│
├─ 4. Delega all'Agente Testo o all'Agente Codice
│      └─ L'agente scrive direttamente i file
│
├─ 5. Passa il risultato all'Agente Revisore
│      └─ Il revisore produce una lista di osservazioni classificate:
│            • MINORE  → l'orchestratore delega la correzione automaticamente
│            • CRITICA → l'orchestratore chiede approvazione allo sviluppatore
│
├─ 6. Le correzioni vengono applicate (automatiche o dopo approvazione)
│
└─ 7. Lo sviluppatore rivede le modifiche, fa commit manualmente
       e poi avvia il ciclo successivo
```

> **Nota:** l'orchestratore non marca il task come completato `[x]` nel file di pianificazione. Questo è compito dello sviluppatore dopo aver verificato e committato le modifiche.

## Come avviare il ciclo

Vedi `.docs/run-orchestrator.md` per il prompt da usare, inclusa l'indicazione del file di pianificazione.

## Come scrivere un nuovo file di pianificazione

Vedi `.docs/planning-file-format.md` per il formato che un file di pianificazione deve rispettare
per poter essere usato dall'orchestratore.
