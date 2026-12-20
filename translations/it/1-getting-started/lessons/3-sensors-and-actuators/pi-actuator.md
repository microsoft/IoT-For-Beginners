# Crea una luce notturna - Raspberry Pi

In questa parte della lezione aggiungerai un LED al Raspberry Pi e lo userai per creare una luce notturna.

## Hardware

Ora la luce notturna ha bisogno di un attuatore.

L'attuatore è un **LED**, un [diodo a emissione luminosa](https://wikipedia.org/wiki/Light-emitting_diode) che emette luce quando vi scorre corrente. È un attuatore digitale con 2 stati: acceso e spento. Inviando il valore 1 si accende il LED, mentre con 0 lo si spegne. Il LED è un attuatore Grove esterno e deve essere collegato alla Grove Base Hat del Raspberry Pi.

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

1. Scegli il tuo LED preferito e inserisci i piedini nei due fori del modulo LED.

    I LED sono diodi a emissione luminosa e i diodi sono dispositivi elettronici in cui la corrente può scorrere in una sola direzione. Questo significa che il LED deve essere collegato nel verso giusto, altrimenti non funzionerà.

    Uno dei piedini del LED è positivo, l'altro è negativo. Il LED non è perfettamente rotondo ed è leggermente più piatto su un lato. Il lato leggermente più piatto corrisponde al piedino negativo. Quando colleghi il LED al modulo, assicurati che il piedino sul lato arrotondato sia collegato alla presa contrassegnata con **+** sul lato esterno del modulo e che il lato più piatto sia collegato alla presa più vicina al centro del modulo.

1. Il modulo LED è dotato di una manopola che consente di controllare la luminosità. Per iniziare, portala al massimo ruotandola completamente in senso antiorario con un piccolo cacciavite a croce.

1. Inserisci un'estremità di un cavo Grove nella presa del modulo LED. Può essere inserita in un solo verso.

1. Con il Raspberry Pi spento, collega l'altra estremità del cavo Grove alla presa digitale contrassegnata con **D5** sulla Grove Base Hat collegata al Pi. Questa presa è la seconda da sinistra, nella fila di prese accanto ai pin GPIO.

![Il LED Grove collegato alla presa D5](../../../../../translated_images/it/pi-led.97f1d474981dc35d.webp)

## Programma la luce notturna

Ora puoi programmare la luce notturna usando il sensore di luminosità Grove e il LED Grove.

### Attività - programma la luce notturna

Programma la luce notturna.

1. Accendi il Pi e attendi che si avvii

1. Apri in VS Code il progetto della luce notturna che hai creato nella parte precedente di questa attività, eseguendolo direttamente sul Pi oppure connettendoti tramite l'estensione Remote SSH.

1. Aggiungi il codice seguente al `app.py` file per importare una libreria necessaria. Va aggiunto in cima, sotto le altre `import` righe.

    ```python
    from grove.grove_led import GroveLed
    ```

    L' `from grove.grove_led import GroveLed` istruzione `GroveLed` importa la libreria Grove Python. Questa libreria contiene codice per interagire con un LED Grove.

1. Aggiungi il codice seguente dopo la `light_sensor` dichiarazione per creare un'istanza della classe che gestisce il LED:

    ```python
    led = GroveLed(5)
    ```

    La riga `led = GroveLed(5)` crea un'istanza della classe `GroveLed` collegata al pin **D5** , il pin digitale Grove a cui è collegato il LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Aggiungi un controllo all'interno del ciclo `while` e prima di `time.sleep` per controllare i livelli di luminosità e accendere o spegnere il LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Questo codice controlla il valore `light` . Se è inferiore a 300, chiama il metodo `on` della classe `GroveLed` , che invia al LED un valore digitale pari a 1, accendendolo. Se il valore di luminosità è maggiore o uguale a 300, chiama il metodo `off` , inviando al LED un valore digitale pari a 0 e spegnendolo.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Dal terminale di VS Code, esegui il comando seguente per avviare l'app Python:

    ```sh
    python3 app.py
    ```

    I valori di luminosità verranno visualizzati nella console.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Copri e scopri il sensore di luminosità. Nota come il LED si accende quando il livello di luminosità è pari o inferiore a 300 e si spegne quando è superiore a 300.

    > 💁 Se il LED non si accende, assicurati che sia collegato nel verso giusto e che la manopola sia impostata al massimo.

![Il LED collegato al Pi si accende e si spegne al variare del livello di luminosità](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Puoi trovare questo codice nella cartella [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Il programma della luce notturna funziona correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->