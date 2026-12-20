# Controlla la tua luce notturna via Internet - Wio Terminal

Il dispositivo IoT deve essere programmato per comunicare con *test.mosquitto.org* usando MQTT per inviare valori di telemetria con la lettura del sensore di luce e ricevere comandi per controllare il LED.

In questa parte della lezione, collegherai il tuo Wio Terminal a un broker MQTT.

## Installa le librerie Arduino WiFi e MQTT

Per comunicare con il broker MQTT, devi installare alcune librerie Arduino per usare il chip WiFi del Wio Terminal e comunicare tramite MQTT. Quando sviluppi per dispositivi Arduino, puoi usare un'ampia gamma di librerie che contengono codice open source e implementano moltissime funzionalità. Seeed pubblica librerie per il Wio Terminal che gli consentono di comunicare tramite WiFi. Altri sviluppatori hanno pubblicato librerie per comunicare con i broker MQTT, che userai con il tuo dispositivo.

Queste librerie sono fornite come codice sorgente, che può essere importato automaticamente in PlatformIO e compilato per il tuo dispositivo. In questo modo le librerie Arduino funzioneranno su qualsiasi dispositivo che supporti il framework Arduino, a condizione che il dispositivo disponga dell'hardware specifico necessario alla libreria. Alcune librerie, come quelle WiFi di Seeed, sono specifiche per determinati hardware.

Le librerie possono essere installate globalmente e compilate quando necessario, oppure installate in un progetto specifico. Per questa esercitazione, le librerie verranno installate nel progetto.

✅ Puoi approfondire la gestione delle librerie e scoprire come trovarle e installarle nella [documentazione delle librerie PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Attività: installare le librerie Arduino WiFi e MQTT

Installa le librerie Arduino.

1. Apri il progetto nightlight in VS Code.

1. Aggiungi quanto segue alla fine del `platformio.ini` file:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Queste righe importano le librerie WiFi di Seeed. La `@ <number>` sintassi fa riferimento a un numero di versione specifico della libreria.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Aggiungi quanto segue al `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Queste righe importano [PubSubClient](https://github.com/knolleary/pubsubclient), un client MQTT per Arduino

## Connettersi al WiFi

Ora è possibile connettere il Wio Terminal al WiFi.

### Attività: connettersi al WiFi

Connetti il Wio Terminal al WiFi.

1. Crea un nuovo file nella `src` cartella denominata `config.h`. Puoi farlo selezionando la `src` cartella oppure il file `main.cpp` al suo interno e selezionando il pulsante **Nuovo file** dall'esplora risorse. Questo pulsante compare solo quando il cursore si trova sopra l'esplora risorse.

    ![Il pulsante per creare un nuovo file](../../../../../translated_images/it/vscode-new-file-button.182702340fe6723c.webp)

1. Aggiungi il seguente codice a questo file per definire le costanti delle credenziali WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Sostituisci `<SSID>` con l'SSID della tua rete WiFi. Sostituisci `<PASSWORD>` con la password della tua rete WiFi.

1. Apri il file `main.cpp` file

1. Aggiungi le seguenti `#include` direttive all'inizio del file:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Questo include i file header delle librerie aggiunte in precedenza, nonché il file header di configurazione. Questi file header servono a indicare a PlatformIO di includere il codice delle librerie. Se non includi esplicitamente questi file header, parte del codice non verrà compilata e si verificheranno errori del compilatore.

1. Aggiungi il seguente codice prima della `setup` funzione:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Questo codice esegue un ciclo finché il dispositivo non è connesso al WiFi e prova a connettersi usando l'SSID e la password presenti nel file header di configurazione.

1. Aggiungi una chiamata a questa funzione alla fine della `setup` funzione, dopo aver configurato i pin.

    ```cpp
    connectWiFi();
    ```

1. Carica questo codice sul dispositivo per verificare che la connessione WiFi funzioni. Dovresti vedere quanto segue nel monitor seriale.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Connettersi a MQTT

Una volta connesso al WiFi, il Wio Terminal può connettersi al broker MQTT.

### Attività: connettersi a MQTT

Connettiti al broker MQTT.

1. Aggiungi il seguente codice alla fine del `config.h` file per definire i dettagli di connessione al broker MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Sostituisci `<ID>` con un ID univoco che verrà usato come nome del client di questo dispositivo e, in seguito, per gli argomenti a cui il dispositivo pubblica e a cui si iscrive. Il broker *test.mosquitto.org* è pubblico e viene usato da molte persone, compresi altri studenti che stanno svolgendo questa esercitazione. Un nome univoco per il client MQTT e per gli argomenti garantisce che il tuo codice non entri in conflitto con quello di altri. Ti servirà questo ID anche quando creerai il codice del server più avanti nell'esercitazione.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Apri il file `main.cpp` file e aggiungi il seguente codice sotto la `connectWiFi` funzione e prima della `setup` funzione:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Questo codice crea un client WiFi usando le librerie WiFi del Wio Terminal e lo usa per creare un client MQTT.

1. Sotto questo codice, aggiungi quanto segue:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Questa funzione verifica la connessione al broker MQTT e si riconnette se non è connessa. Continua a eseguire il ciclo finché non c'è connessione e prova a connettersi usando il nome univoco del client definito nel file header di configurazione.

    If the connection fails, it retries after 5 seconds.

1. Aggiungi il seguente codice sotto la `reconnectMQTTClient` funzione:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Questo codice imposta il broker MQTT per il client e configura la funzione di callback da eseguire alla ricezione di un messaggio. Poi prova a connettersi al broker.

1. Richiama la `createMQTTClient` funzione nella `setup` funzione dopo la connessione al WiFi.

1. Sostituisci l'intera `loop` funzione con quanto segue:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Questo codice inizia riconnettendosi al broker MQTT. Queste connessioni possono interrompersi facilmente, quindi è consigliabile controllarle regolarmente e riconnettersi se necessario. Poi richiama il `loop` metodo sul client MQTT per elaborare i messaggi in arrivo sull'argomento a cui si è iscritto. Questa app è a thread singolo, quindi non è possibile ricevere messaggi in un thread in background; è pertanto necessario dedicare del tempo nel thread principale all'elaborazione dei messaggi in attesa sulla connessione di rete.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Carica il codice sul Wio Terminal e usa il monitor seriale per vedere il dispositivo connettersi al WiFi e a MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Puoi trovare questo codice nella cartella [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Hai connesso correttamente il tuo dispositivo a un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->