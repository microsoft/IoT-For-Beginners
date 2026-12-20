# Inviare notifiche usando Twilio

## Istruzioni

Finora nel codice hai semplicemente registrato la distanza dalla geofence. In questa attività dovrai aggiungere una notifica, tramite SMS o email, quando le coordinate GPS si trovano all'interno della geofence.

Azure Functions offre molte opzioni per le associazioni, anche con servizi di terze parti come Twilio, una piattaforma di comunicazione.

* Crea un account gratuito su [Twilio.com](https://www.twilio.com)
* Leggi la documentazione sull'associazione di Azure Functions a Twilio SMS nella [pagina Microsoft Docs sulle associazioni di Twilio per Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Leggi la documentazione sull'associazione di Azure Functions a Twilio SendGrid per inviare email nella [pagina Microsoft Docs sulle associazioni di SendGrid per Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Aggiungi l'associazione all'app Functions per ricevere una notifica quando le coordinate GPS si trovano all'interno oppure all'esterno della geofence, ma non in entrambi i casi.

## Criteri di valutazione

| Criteri | Eccellente | Adeguato | Da migliorare |
| -------- | --------- | -------- | ----------------- |
| Configurare le associazioni delle funzioni e ricevere un'email o un SMS | È stato possibile configurare le associazioni delle funzioni e ricevere un'email o un SMS quando le coordinate si trovavano all'interno oppure all'esterno della geofence, ma non in entrambi i casi | È stato possibile configurare le associazioni, ma non inviare l'email o l'SMS, oppure è stato possibile inviare notifiche solo quando le coordinate si trovavano sia all'interno sia all'esterno | Non è stato possibile configurare le associazioni e inviare un'email o un SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->