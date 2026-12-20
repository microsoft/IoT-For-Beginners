# Quiz

Questi sono i quiz prima e dopo la lezione per [IoT for Beginners](https://aka.ms/iot-beginners). L'app usa Vue 3, Vue Router 4 e Vue I18n 11, con Vite per le build di sviluppo e produzione.

Le domande dei quiz sono incluse da `src/assets/translations`. Quando modifichi le domande, mantieni il formato JSON esistente; il testo delle domande viene visualizzato come testo semplice, non come HTML o espressioni di messaggi di traduzione.

## Configurazione del progetto

Installa Node.js 22.12 o versioni successive della linea Node 22, oppure Node 24 o versioni successive. Dalla `quiz-app` cartella, installa le versioni esatte registrate nel file di lock:

```sh
npm ci
```

Avvia il server di sviluppo, poi apri l'URL localhost mostrato nel terminale:

```sh
npm run serve
```

Il server di sviluppo si associa a `127.0.0.1`. Mantienilo locale: non è un server di produzione e non deve essere esposto a Internet.

## Build e controlli

Crea i file statici di produzione in `dist`, poi controlla il codice sorgente con ESLint:

```sh
npm run build
npm run lint
```

Per provare localmente la build di produzione, esegui `npm run preview`. Sia i comandi di sviluppo sia quelli di anteprima sono solo per uso locale.

I test di regressione del browser coprono tutte e quattro le lingue supportate, le risposte e il completamento dei quiz, la navigazione e gli input di lingua non supportati. Dopo aver creato la build dell'app per i quiz come indicato sopra, esegui questi comandi dalla directory principale del repository per installare le dipendenze di test e il browser, quindi avviare i test:

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## Distribuzione su Azure

Distribuisci il contenuto di `quiz-app/dist`, non l'albero dei sorgenti né il server di sviluppo. In [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started), collega il tuo fork e usa queste impostazioni di build:

| Impostazione | Valore |
| --- | --- |
| Percorso dell'app | `quiz-app` |
| Percorso dell'API | Lascia vuoto |
| Percorso di output | `dist` |
| Node.js | Una versione supportata da `package.json` |

Lascia che Azure generi il workflow di distribuzione e salva il token di distribuzione come segreto di GitHub Actions. Non inserire mai il token nel codice sorgente.

Il file incluso `public/staticwebapp.config.json` riscrive i percorsi lato client, ad esempio `/quiz/1` in `index.html`, così l'aggiornamento di un URL del quiz funziona. Altri host statici richiedono lo stesso fallback della cronologia. Per distribuire in una sottodirectory, imposta l'opzione di Vite `base` in `vite.config.mjs`; il router usa automaticamente questa base.

Crediti: basato su [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->