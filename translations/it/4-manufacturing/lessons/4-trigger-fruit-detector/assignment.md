# Crea un rilevatore della qualità della frutta

## Istruzioni

Crea il rilevatore della qualità della frutta!

Metti in pratica tutto ciò che hai imparato finora e crea il prototipo del rilevatore della qualità della frutta. Attiva la classificazione delle immagini in base alla prossimità utilizzando un modello di IA in esecuzione sul dispositivo edge, archivia i risultati della classificazione e controlla un LED in base al grado di maturazione del frutto.

Dovresti riuscire a mettere insieme tutto questo utilizzando il codice che hai già scritto nelle lezioni precedenti.

## Criteri di valutazione

| Criteri | Eccellente | Adeguato | Da migliorare |
| -------- | --------- | -------- | ----------------- |
| Configurare tutti i servizi | È riuscito a configurare un IoT Hub, un'applicazione Azure Functions e Azure Storage | È riuscito a configurare l'IoT Hub, ma non l'app Azure Functions né Azure Storage | Non è riuscito a configurare alcun servizio IoT su Internet |
| Monitorare la prossimità e inviare i dati a IoT Hub se un oggetto è più vicino di una distanza predefinita, quindi attivare la fotocamera tramite un comando | È riuscito a misurare la distanza e a inviare un messaggio a IoT Hub quando un oggetto è sufficientemente vicino, nonché a inviare un comando per attivare la fotocamera | È riuscito a misurare la prossimità e a inviare i dati a IoT Hub, ma non è riuscito a inviare un comando alla fotocamera | Non è riuscito a misurare la distanza e a inviare un messaggio a IoT Hub, né ad attivare un comando  |
| Acquisire un'immagine, classificarla e inviare i risultati a IoT Hub | È riuscito ad acquisire un'immagine, classificarla utilizzando un dispositivo edge e inviare i risultati a IoT Hub | È riuscito a classificare l'immagine, ma non utilizzando un dispositivo edge, oppure non è riuscito a inviare i risultati a IoT Hub | Non è riuscito a classificare un'immagine |
| Accendere o spegnere il LED in base ai risultati della classificazione, utilizzando un comando inviato a un dispositivo | È riuscito ad accendere un LED tramite un comando se il frutto era acerbo | È riuscito a inviare il comando al dispositivo, ma non a controllare il LED | Non è riuscito a inviare un comando per controllare il LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->