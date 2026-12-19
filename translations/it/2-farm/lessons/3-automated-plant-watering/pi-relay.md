# Controllare un relè - Raspberry Pi

In questa parte della lezione aggiungerai un relè al Raspberry Pi, oltre al sensore di umidità del suolo, e lo controllerai in base al livello di umidità del suolo.

## Hardware

Il Raspberry Pi ha bisogno di un relè.

Il relè che userai è un [relè Grove](https://www.seeedstudio.com/Grove-Relay.html), un relè normalmente aperto (cioè il circuito di uscita è aperto, o scollegato, quando non viene inviato alcun segnale al relè) che può gestire circuiti di uscita fino a 250 V e 10 A.

È un attuatore digitale, quindi si collega a un pin digitale del Grove Base Hat.

### Collega il relè

Il relè Grove può essere collegato al Raspberry Pi.

#### Attività

Collega il relè.

![Un relè Grove](../../../../../translated_images/it/grove-relay.d426958ca210fbd0.webp)

1. Inserisci un'estremità di un cavo Grove nella presa del relè. Può essere inserito in un solo verso.

1. Con il Raspberry Pi spento, collega l'altra estremità del cavo Grove alla presa digitale contrassegnata con **D5** sul Grove Base Hat collegato al Pi. Questa presa è la seconda da sinistra, nella fila di prese accanto ai pin GPIO. Lascia il sensore di umidità del suolo collegato alla presa **A0** .

![Il relè Grove collegato alla presa D5 e il sensore di umidità del suolo collegato alla presa A0](../../../../../translated_images/it/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Inserisci il sensore di umidità del suolo nel terreno, se non l'hai già fatto nella lezione precedente.

## Programma il relè

Ora è possibile programmare il Raspberry Pi per usare il relè collegato.

### Attività

Programma il dispositivo.

1. Accendi il Pi e attendi che si avvii

1. Apri il `soil-moisture-sensor` progetto dell'ultima lezione in VS Code, se non è già aperto. Aggiungerai del codice a questo progetto.

1. Aggiungi il seguente codice al `app.py` file, sotto le importazioni esistenti:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Questa istruzione importa `GroveRelay` dalle librerie Python Grove per interagire con il relè Grove.

1. Aggiungi il seguente codice sotto la dichiarazione della classe `ADC` per creare un'istanza di `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Questo crea un relè usando il pin **D5**, , il pin digitale a cui hai collegato il relè.

1. Per verificare che il relè funzioni, aggiungi il seguente codice al `while True:` ciclo:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Il codice accende il relè, attende 0,5 secondi e poi lo spegne.

1. Esegui l'app Python. Il relè si accenderà e spegnerà ogni 10 secondi, con mezzo secondo di intervallo tra l'accensione e lo spegnimento. Sentirai il relè fare clic quando si accende e poi quando si spegne. Un LED sulla scheda Grove si illuminerà quando il relè è acceso e si spegnerà quando il relè è spento.

    ![Il relè che si accende e si spegne](../../../../../images/relay-turn-on-off.gif)

## Controlla il relè tramite l'umidità del suolo

Ora che il relè funziona, può essere controllato in risposta alle letture dell'umidità del suolo.

### Attività

Controlla il relè.

1. Elimina le 3 righe di codice aggiunte per testare il relè. Sostituiscile con il seguente codice:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Questo codice controlla il livello di umidità del suolo rilevato dal sensore. Se supera 450, accende il relè; lo spegne quando scende sotto 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Esegui l'app Python. Il relè si accenderà o spegnerà in base al livello di umidità del suolo. Prova con il terreno asciutto, poi aggiungi acqua.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Puoi trovare questo codice nella cartella [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Il programma che controlla un relè con il sensore di umidità del suolo funziona correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->