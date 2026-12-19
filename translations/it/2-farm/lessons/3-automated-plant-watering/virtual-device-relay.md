# Controllare un relè - Hardware IoT virtuale

In questa parte della lezione aggiungerai un relè al tuo dispositivo IoT virtuale, oltre al sensore di umidità del suolo, e lo controllerai in base al livello di umidità del suolo.

## Hardware virtuale

Il dispositivo IoT virtuale userà un relè Grove simulato. In questo modo il laboratorio sarà equivalente a quello eseguito con un Raspberry Pi e un relè Grove fisico.

In un dispositivo IoT fisico, il relè sarebbe normalmente aperto (ovvero il circuito di uscita sarebbe aperto o scollegato quando non viene inviato alcun segnale al relè). Un relè di questo tipo può gestire circuiti di uscita fino a 250 V e 10 A.

### Aggiungere il relè a CounterFit

Per usare un relè virtuale, devi aggiungerlo all'app CounterFit

#### Attività

Aggiungi il relè all'app CounterFit.

1. Apri il `soil-moisture-sensor` progetto della lezione precedente in VS Code, se non è già aperto. Aggiungerai il codice a questo progetto.

1. Assicurati che l'app Web CounterFit sia in esecuzione

1. Crea un relè:

    1. Nella casella *Crea attuatore* del riquadro *Attuatori* apri il menu a discesa della casella *Tipo di attuatore* e seleziona *Relè*.

    1. Imposta il *Pin* su *5*

    1. Seleziona il pulsante **Aggiungi** per creare il relè sul Pin 5

    ![Le impostazioni del relè](../../../../../translated_images/it/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Il relè verrà creato e apparirà nell'elenco degli attuatori.

    ![Il relè creato](../../../../../translated_images/it/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programmare il relè

Ora è possibile programmare l'app del sensore di umidità del suolo per usare il relè virtuale.

### Attività

Programma il dispositivo virtuale.

1. Apri il `soil-moisture-sensor` progetto della lezione precedente in VS Code, se non è già aperto. Aggiungerai il codice a questo progetto.

1. Aggiungi il codice seguente al `app.py` file, sotto le importazioni esistenti:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Questa istruzione importa il `GroveRelay` dalle librerie shim Python Grove per interagire con il relè Grove virtuale.

1. Aggiungi il codice seguente sotto la dichiarazione della `ADC` classe per creare un'istanza di `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    In questo modo si crea un relè usando il pin **5**, il pin a cui hai collegato il relè.

1. Per verificare che il relè funzioni, aggiungi quanto segue al `while True:` ciclo:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Il codice accende il relè, attende 0,5 secondi e poi lo spegne.

1. Esegui l'app Python. Il relè si accenderà e spegnerà ogni 10 secondi, con un ritardo di mezzo secondo tra l'accensione e lo spegnimento. Nell'app CounterFit vedrai il relè virtuale chiudersi e aprirsi mentre si accende e si spegne.

    ![Il relè virtuale che si accende e si spegne](../../../../../images/virtual-relay-turn-on-off.gif)

## Controllare il relè in base all'umidità del suolo

Ora che il relè funziona, è possibile controllarlo in risposta alle letture dell'umidità del suolo.

### Attività

Controlla il relè.

1. Elimina le 3 righe di codice aggiunte per testare il relè. Sostituiscile con il codice seguente:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Questo codice controlla il livello di umidità del suolo rilevato dal sensore. Se supera 450, accende il relè; lo spegne se scende sotto 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Esegui l'app Python. Vedrai il relè accendersi o spegnersi in base ai livelli di umidità del suolo. Modifica l'impostazione *Valore* o l'impostazione *Casuale* del sensore di umidità del suolo per vedere cambiare il valore.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Puoi trovare questo codice nella cartella [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Il programma del sensore virtuale di umidità del suolo che controlla un relè è stato completato con successo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->