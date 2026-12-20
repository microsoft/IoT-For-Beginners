# Aggiungi un sensore - Wio Terminal

In questa parte della lezione userai il sensore di luce del tuo Wio Terminal.

## Hardware

Il sensore di questa lezione è un **sensore di luce** che usa un [fotodiodo](https://wikipedia.org/wiki/Photodiode) per convertire la luce in un segnale elettrico. È un sensore analogico che invia un valore intero da 0 a 1.023 per indicare la quantità relativa di luce, che non corrisponde ad alcuna unità di misura standard come [lux](https://wikipedia.org/wiki/Lux).

Il sensore di luce è integrato nel Wio Terminal ed è visibile attraverso la finestra di plastica trasparente sul retro.

![Il sensore di luce sul retro del Wio Terminal](../../../../../translated_images/it/wio-light-sensor.b1f529f3c95f5165.webp)

## Programma il sensore di luce

Ora è possibile programmare il dispositivo per usare il sensore di luce integrato.

### Attività

Programma il dispositivo.

1. Apri in VS Code il progetto nightlight che hai creato nella parte precedente di questo esercizio

1. Aggiungi la seguente riga in fondo alla `setup` funzione:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Questa riga configura i pin usati per comunicare con l'hardware del sensore.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Elimina il contenuto della `loop` funzione.

1. Aggiungi il seguente codice alla `loop` funzione, ora vuota.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Questo codice legge un valore analogico dal `WIO_LIGHT` pin. In questo modo legge un valore da 0 a 1.023 dal sensore di luce integrato. Il valore viene quindi inviato alla porta seriale, così puoi leggerlo nel Monitor seriale mentre questo codice è in esecuzione. `Serial.print` scrive il testo senza aggiungere una nuova riga alla fine, quindi ogni riga inizierà con `Light value:` e terminerà con il valore effettivo della luce.

1. Aggiungi una breve pausa di un secondo (1.000 ms) alla fine della `loop` poiché non è necessario controllare continuamente i livelli di luce. Una pausa riduce il consumo energetico del dispositivo.

    ```cpp
    delay(1000);
    ```

1. Ricollega il Wio Terminal al computer e carica il nuovo codice come hai fatto prima.

1. Apri il Monitor seriale. I valori di luce verranno mostrati nel terminale. Copri e scopri il sensore di luce sul retro del Wio Terminal: i valori cambieranno.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Puoi trovare questo codice nella cartella [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 Aggiungere un sensore al programma della luce notturna è stato un successo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->