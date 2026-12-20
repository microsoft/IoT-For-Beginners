# Rispondere ai risultati della classificazione

## Istruzioni

Il dispositivo ha classificato le immagini e dispone dei valori delle previsioni. Può usare queste informazioni per fare qualcosa: potrebbe inviarle a IoT Hub affinché vengano elaborate da altri sistemi oppure controllare un attuatore, come un LED che si accende quando il frutto non è maturo.

Aggiungi al dispositivo del codice che risponda nel modo che preferisci: invia dati a IoT Hub, controlla un attuatore oppure combina le due opzioni inviando dati a IoT Hub, dove del codice serverless determina se il frutto è maturo e invia un comando per controllare un attuatore.

## Criteri di valutazione

| Criteri | Eccellente | Adeguato | Da migliorare |
| -------- | --------- | -------- | ----------------- |
| Rispondere alle previsioni | È riuscito a implementare una risposta che funziona in modo coerente con previsioni aventi lo stesso valore. | È riuscito a implementare una risposta non dipendente dalle previsioni, ad esempio inviando semplicemente dati grezzi a IoT Hub. | Non è riuscito a programmare il dispositivo affinché rispondesse alle previsioni. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->