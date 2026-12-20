# Pubblicare la temperatura - Wio Terminal

In questa parte della lezione pubblicherai tramite MQTT i valori di temperatura rilevati dal Wio Terminal, in modo da poterli usare in seguito per calcolare i GDD.

## Pubblicare la temperatura

Una volta letta, la temperatura può essere pubblicata tramite MQTT e inviata a del codice sul “server”, che leggerà i valori e li memorizzerà, pronti per essere usati nel calcolo dei GDD. I microcontrollori non leggono l’ora da Internet né tengono traccia del tempo con un orologio in tempo reale già pronto all’uso: il dispositivo deve essere programmato per farlo, supponendo che disponga dell’hardware necessario.

Per semplificare questa lezione, l’ora non verrà inviata insieme ai dati del sensore; potrà invece essere aggiunta in seguito dal codice del server, quando riceverà i messaggi.

### Attività

Programma il dispositivo per pubblicare i dati della temperatura.

1. Apri il `temperature-sensor` progetto Wio Terminal

1. Ripeti i passaggi svolti nella lezione 4 per connetterti a MQTT e inviare la telemetria. Userai lo stesso broker pubblico Mosquitto.

    I passaggi sono i seguenti:

    - Aggiungi le librerie Seeed WiFi e MQTT al `.ini` file
    - Aggiungi il file di configurazione e il codice per connetterti al WiFi
    - Aggiungi il codice per connetterti al broker MQTT
    - Aggiungi il codice per pubblicare la telemetria

    > ⚠️ Se necessario, consulta le [istruzioni per connettersi a MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) e le [istruzioni per inviare la telemetria](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) della lezione 4.

1. Assicurati che `CLIENT_NAME` nel `config.h` rifletta questo progetto:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Per la telemetria, invece di inviare un valore di luminosità, invia il valore della temperatura rilevato dal sensore DHT in una proprietà del documento JSON chiamata `temperature` modificando la `loop` funzione in `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Non è necessario leggere il valore della temperatura molto spesso: non cambierà molto in un breve intervallo di tempo, quindi imposta `delay` nel `loop` a 10 minuti:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 La `delay` funzione accetta il tempo in millisecondi, quindi, per rendere più semplice la lettura del valore, questo viene passato come risultato di un calcolo. 1.000 ms in un secondo, 60 s in un minuto, quindi 10 x (60 s in un minuto) x (1.000 ms in un secondo) dà un ritardo di 10 minuti.

1. Carica il codice sul Wio Terminal e usa il monitor seriale per vedere la temperatura inviata al broker MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Puoi trovare questo codice nella cartella [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Hai pubblicato correttamente la temperatura come telemetria dal tuo dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->