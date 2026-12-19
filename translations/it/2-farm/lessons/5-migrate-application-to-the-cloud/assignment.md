# Aggiungere il controllo manuale del relè

## Istruzioni

Il codice serverless può essere attivato da molti eventi diversi, incluse le richieste HTTP. Puoi usare i trigger HTTP per aggiungere un controllo manuale al relè, consentendo a qualcuno di accenderlo o spegnerlo tramite una richiesta web.

Per questo compito, devi aggiungere due trigger HTTP alla tua app Functions per accendere e spegnere il relè, riutilizzando ciò che hai imparato in questa lezione per inviare comandi al dispositivo.

Alcuni suggerimenti:

* Puoi aggiungere un trigger HTTP alla tua app Functions esistente con il comando seguente:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Sostituisci `<trigger name>` con il nome del tuo trigger HTTP. Puoi usare qualcosa come `relay_on` e `relay_off`

* I trigger HTTP possono prevedere il controllo degli accessi. Per impostazione predefinita, richiedono che venga fornita nell'URL una chiave API specifica della funzione per eseguirla. Per questo compito, puoi rimuovere questa restrizione, in modo che chiunque possa eseguire la funzione. Per farlo, aggiorna l' `authLevel` impostazione nel file `function.json` per i trigger HTTP con il valore seguente:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Puoi approfondire questo controllo degli accessi nella [documentazione sulle chiavi di accesso alle funzioni](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Per impostazione predefinita, i trigger HTTP supportano le richieste GET e POST. Ciò significa che puoi richiamarli usando il browser web: i browser web effettuano richieste GET.

    Quando esegui localmente la tua app Functions, vedrai l'URL del trigger:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Incolla l'URL nel browser e premi `return`, oppure `Ctrl+click` (`Cmd+click` su macOS) il collegamento nella finestra del terminale in VS Code per aprirlo nel browser predefinito. In questo modo verrà eseguito il trigger.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Quando distribuisci l'app Functions, l'URL del trigger HTTP sarà:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    dove `<functions app name>` è il nome della tua app Functions e `<trigger name>` è il nome del tuo trigger.

## Griglia di valutazione

| Criteri | Eccellente | Adeguato | Da migliorare |
| -------- | --------- | -------- | ----------------- |
| Creare trigger HTTP | Sono stati creati 2 trigger con nomi appropriati per accendere e spegnere il relè | È stato creato un trigger con un nome appropriato | Non è stato possibile creare alcun trigger |
| Controllare il relè dai trigger HTTP | È stato possibile collegare entrambi i trigger a IoT Hub e controllare correttamente il relè | È stato possibile collegare un trigger a IoT Hub e controllare correttamente il relè | Non è stato possibile collegare i trigger a IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->