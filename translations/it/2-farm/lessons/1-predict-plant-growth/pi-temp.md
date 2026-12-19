# Misurare la temperatura - Raspberry Pi

In questa parte della lezione aggiungerai un sensore di temperatura al tuo Raspberry Pi.

## Hardware

Il sensore che userai è un [sensore di umidità e temperatura DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), che combina 2 sensori in un unico dispositivo. È abbastanza diffuso e sono disponibili in commercio numerosi sensori che combinano temperatura, umidità e talvolta pressione atmosferica. Il componente del sensore di temperatura è un termistore a coefficiente di temperatura negativo (NTC) : un termistore la cui resistenza diminuisce all'aumentare della temperatura.

È un sensore digitale, quindi è dotato di un ADC integrato che genera un segnale digitale contenente i dati di temperatura e umidità che il microcontrollore può leggere.

### Collegare il sensore di temperatura

Il sensore di temperatura Grove può essere collegato al Raspberry Pi.

#### Attività

Collega il sensore di temperatura

![Un sensore di temperatura Grove](../../../../../translated_images/it/grove-dht11.07f8eafceee17004.webp)

1. Inserisci un'estremità di un cavo Grove nella presa del sensore di umidità e temperatura. Può essere inserito in un solo verso.

1. Con il Raspberry Pi spento, collega l'altra estremità del cavo Grove alla presa digitale contrassegnata con **D5** sull'header Grove Base collegato al Pi. Questa presa è la seconda da sinistra, nella fila di prese accanto ai pin GPIO.

![Il sensore di temperatura Grove collegato alla presa A0](../../../../../translated_images/it/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programmare il sensore di temperatura

Ora è possibile programmare il dispositivo per usare il sensore di temperatura collegato.

### Attività

Programma il dispositivo.

1. Accendi il Pi e attendi che si avvii

1. Avvia VS Code direttamente sul Pi oppure connettiti tramite l'estensione Remote SSH.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per configurare e avviare VS Code nella lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Dal terminale, crea una nuova cartella nella `pi` directory home degli utenti chiamata `temperature-sensor`. Crea in questa cartella un file chiamato `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Apri questa cartella in VS Code

1. Per usare il sensore di temperatura e umidità, è necessario installare un pacchetto Pip aggiuntivo. Dal Terminale di VS Code, esegui il seguente comando per installare questo pacchetto Pip sul Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Aggiungi il codice seguente al `app.py` file per importare le librerie necessarie:

    ```python
    import time
    from seeed_dht import DHT
    ```

    L' `from seeed_dht import DHT` istruzione importa la `DHT` classe del sensore per interagire con un sensore di temperatura Grove dal `seeed_dht` modulo.

1. Aggiungi il codice seguente dopo quello precedente per creare un'istanza della classe che gestisce il sensore di temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Questo dichiara un'istanza della `DHT` classe che gestisce il **D**igitale **H**umidità e **T**emperatura. Il primo parametro indica al codice che il sensore in uso è il *sensore DHT11* : la libreria che stai usando supporta anche altre varianti di questo sensore. Il secondo parametro indica al codice che il sensore è collegato alla porta digitale `D5` sull'header Grove Base.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Aggiungi un ciclo infinito dopo il codice precedente per interrogare il valore del sensore di temperatura e stamparlo nella console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    La chiamata a `sensor.read()` restituisce una tupla con l'umidità e la temperatura. Ti serve solo il valore della temperatura, quindi l'umidità viene ignorata. Il valore della temperatura viene quindi stampato nella console.

1. Aggiungi una breve pausa di dieci secondi alla fine di `loop` perché non è necessario controllare continuamente i livelli di temperatura. Una pausa riduce il consumo energetico del dispositivo.

    ```python
    time.sleep(10)
    ```

1. Dal Terminale di VS Code, esegui il comando seguente per avviare la tua app Python:

    ```sh
    python3 app.py
    ```

    Dovresti vedere i valori della temperatura stampati nella console. Usa un metodo per riscaldare il sensore, ad esempio premendolo con il pollice o usando un ventilatore, per osservare come cambiano i valori:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Puoi trovare questo codice nella cartella [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Il programma del sensore di temperatura è stato eseguito correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->