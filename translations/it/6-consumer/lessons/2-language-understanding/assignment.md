# Annullare il timer

## Istruzioni

Finora, in questa lezione hai addestrato un modello a comprendere l'impostazione di un timer. Un'altra funzione utile è annullare un timer: magari il pane è pronto e puoi toglierlo dal forno prima che il timer scada.

Aggiungi alla tua app LUIS un nuovo intento per annullare il timer. Non avrà bisogno di entità, ma serviranno alcune frasi di esempio. Gestisci questa operazione nel tuo codice serverless se è l'intento principale, registrando che l'intento è stato riconosciuto e restituendo una risposta appropriata.

## Griglia di valutazione

| Criteri | Eccellente | Adeguato | Da migliorare |
| -------- | --------- | -------- | ----------------- |
| Aggiungere all'app LUIS l'intento di annullare il timer | È riuscito ad aggiungere l'intento e ad addestrare il modello | È riuscito ad aggiungere l'intento, ma non ad addestrare il modello | Non è riuscito ad aggiungere l'intento e ad addestrare il modello  |
| Gestire l'intento nell'app serverless | È riuscito a rilevare l'intento come intento principale e a registrarlo | È riuscito a rilevare l'intento come intento principale | Non è riuscito a rilevare l'intento come intento principale |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->