# Crea una luce notturna - Wio Terminal

In questa parte della lezione aggiungerai un LED al tuo Wio Terminal e lo userai per creare una luce notturna.

## Hardware

Ora la luce notturna ha bisogno di un attuatore.

L'attuatore è un **LED**, un [diodo a emissione luminosa](https://wikipedia.org/wiki/Light-emitting_diode) che emette luce quando la corrente lo attraversa. È un attuatore digitale con 2 stati: acceso e spento. Inviando il valore 1, il LED si accende; inviando 0, si spegne. È un attuatore Grove esterno e deve essere collegato al Wio Terminal.

La logica della luce notturna in pseudocodice è:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Collega il LED

Il LED Grove è fornito come modulo con una selezione di LED, così puoi scegliere il colore.

#### Attività - collega il LED

Collega il LED.

![Un LED Grove](../../../../../translated_images/it/grove-led.6c853be93f473cf2.webp)

1. Scegli il LED che preferisci e inserisci i piedini nei due fori del modulo LED.

    I LED sono diodi a emissione luminosa e i diodi sono dispositivi elettronici che possono far passare la corrente in una sola direzione. Questo significa che il LED deve essere collegato nel verso corretto, altrimenti non funzionerà.

    Uno dei piedini del LED è il pin positivo, l'altro è quello negativo. Il LED non è perfettamente rotondo ed è leggermente più piatto su un lato. Il lato leggermente più piatto corrisponde al pin negativo. Quando colleghi il LED al modulo, assicurati che il pin sul lato arrotondato sia collegato alla presa contrassegnata **+** sulla parte esterna del modulo, mentre il lato più piatto è collegato alla presa più vicina al centro del modulo.

1. Il modulo LED ha una manopola che consente di controllarne la luminosità. Per iniziare, impostala al massimo ruotandola completamente in senso antiorario con un piccolo cacciavite a croce.

1. Inserisci un'estremità di un cavo Grove nella presa del modulo LED. Si può inserire in un solo verso.

1. Con il Wio Terminal scollegato dal computer o da un'altra fonte di alimentazione, collega l'altra estremità del cavo Grove alla presa Grove sul lato destro del Wio Terminal, guardando lo schermo. È la presa più lontana dal pulsante di accensione.

    > 💁 La presa Grove destra può essere usata con sensori e attuatori analogici o digitali. La presa sinistra è per I<sup>2</sup>C e soltanto per sensori e attuatori digitali. I<sup>2</sup>C verrà trattato in una lezione successiva.

![Il LED Grove collegato alla presa destra](../../../../../translated_images/it/wio-led.265a1897e72d7f21.webp)

## Programma la luce notturna

Ora è possibile programmare la luce notturna usando il sensore di luminosità integrato e il LED Grove.

### Attività - programma la luce notturna

Programma la luce notturna.

1. Apri in VS Code il progetto della luce notturna che hai creato nella parte precedente di questa attività

1. Aggiungi la seguente riga in fondo alla `setup` funzione:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Questa riga configura il pin usato per comunicare con il LED tramite la porta Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Aggiungi il seguente codice subito prima di `delay` nella funzione loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Questo codice controlla il valore `light` . Se è inferiore a 300, invia un valore `HIGH` al pin digitale. Questo `D0` è un valore di 1, che accende il LED. Se il livello di luminosità è maggiore o uguale a 300, viene inviato un valore `HIGH` al pin, spegnendo il LED. `LOW` 0

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Ricollega il Wio Terminal al computer e carica il nuovo codice come hai fatto prima.

1. Collega il Monitor seriale. I valori di luminosità verranno visualizzati nel terminale.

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

1. Copri e scopri il sensore di luminosità. Nota che il LED si accende quando il livello di luminosità è pari o inferiore a 300 e si spegne quando è superiore a 300.

![Il LED collegato al WIO si accende e si spegne al variare del livello di luminosità](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Puoi trovare questo codice nella [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) cartella.

😀 Il programma della luce notturna ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->