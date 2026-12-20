# Classificare un’immagine con un classificatore di immagini basato su IoT Edge - Wio Terminal

In questa parte della lezione, userai il classificatore di immagini in esecuzione sul dispositivo IoT Edge.

## Usare il classificatore IoT Edge

È possibile reindirizzare il dispositivo IoT per usare il classificatore di immagini IoT Edge. L’URL del classificatore di immagini è `http://<IP address or name>/image`, sostituendo `<IP address or name>` con l’indirizzo IP o il nome host del computer che esegue IoT Edge.

### Attività - usare il classificatore IoT Edge

1. Apri il `fruit-quality-detector` progetto dell’app, se non è già aperto.

1. Il classificatore di immagini è in esecuzione come API REST che usa HTTP, non HTTPS, quindi la chiamata deve usare un client Wi-Fi compatibile solo con le chiamate HTTP. Ciò significa che il certificato non è necessario. Elimina il `CERTIFICATE` dal `config.h` file.

1. L’URL di previsione nel `config.h` file deve essere aggiornato con il nuovo URL. Puoi anche eliminare il `PREDICTION_KEY` perché non è necessario.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Sostituisci `<URL>` con l’URL del tuo classificatore.

1. In `main.cpp`, modifica la direttiva include del client Wi-Fi sicuro per importare la versione HTTP standard:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Modifica la dichiarazione di `WiFiClient` in modo che sia la versione HTTP:

    ```cpp
    WiFiClient client;
    ```

1. Seleziona la riga che imposta il certificato sul client Wi-Fi. Rimuovi la riga `client.setCACert(CERTIFICATE);` da `connectWiFi` funzione.

1. Nella `classifyImage` funzione, rimuovi la `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` riga che imposta la chiave di previsione nell’intestazione.

1. Carica ed esegui il codice. Punta la fotocamera su un frutto e premi il pulsante C. Vedrai il risultato nel monitor seriale:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Puoi trovare questo codice nella cartella [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 Il programma per classificare la qualità della frutta è stato eseguito correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->