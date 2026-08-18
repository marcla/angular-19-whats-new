# Come avviare il ciclo di revisione

L'orchestratore **non usa più un file di pianificazione fisso**: devi indicarglielo tu nel prompt.
Il file deve essere un piano di lavoro diviso in step/task (checklist `[ ]` / `[x]`) eseguibili uno alla volta.

Per avviare il ciclo, usa il comando `/agent` nel Copilot CLI e seleziona `course-orchestrator`,
oppure invocalo direttamente nel prompt specificando il file di pianificazione da usare:

```
Usa l'agente course-orchestrator per iniziare il ciclo di revisione del corso,
usando il file di pianificazione .planning/course-revision-plan.md
```

Se non indichi alcun file, l'orchestratore te lo chiederà esplicitamente prima di iniziare.

L'orchestratore leggerà il file di pianificazione indicato, ti mostrerà il primo task
disponibile e aspetterà la tua conferma prima di procedere.

## Ciclo di lavoro

1. Indichi (o confermi) il file di pianificazione da usare
2. L'orchestratore mostra il task → tu confermi (o scegli un altro)
3. L'agente operativo (testo o codice) esegue il task
4. Il revisore analizza e segnala problemi
5. I problemi minori vengono corretti automaticamente; quelli critici richiedono la tua approvazione
6. L'orchestratore ti consegna il risultato
7. **Tu** verifichi con `/diff`, fai commit manualmente e segni il task come `[x]` nel file di pianificazione

## Agenti disponibili

| Agente | File | Invocazione diretta |
|--------|------|---------------------|
| Orchestratore | `.github/agents/course-orchestrator.agent.md` | `/agent course-orchestrator` |
| Agente Testo | `.github/agents/course-text-editor.agent.md` | `/agent course-text-editor` |
| Agente Codice | `.github/agents/course-code-editor.agent.md` | `/agent course-code-editor` |
| Agente Revisore | `.github/agents/course-reviewer.agent.md` | `/agent course-reviewer` |

> Gli agenti operativi e il revisore possono essere invocati anche singolarmente,
> senza passare per l'orchestratore, per task puntuali o revisioni manuali.
