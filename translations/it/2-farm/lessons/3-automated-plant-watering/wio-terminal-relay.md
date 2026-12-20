# Controllare un relè - Wio Terminal

In questa parte della lezione aggiungerai un relè al tuo Wio Terminal, oltre al sensore di umidità del suolo, e lo controllerai in base al livello di umidità del suolo.

## Hardware

Il Wio Terminal ha bisogno di un relè.

Il relè che userai è un [relè Grove](https://www.seeedstudio.com/Grove-Relay.html), un relè normalmente aperto (cioè il circuito di uscita è aperto, o scollegato, quando non viene inviato alcun segnale al relè) che può gestire circuiti di uscita fino a 250 V e 10 A.

Questo è un attuatore digitale, quindi si collega ai pin digitali del Wio Terminal. La porta combinata analogica/digitale è già in uso con il sensore di umidità del suolo, quindi si collega all'altra porta, che è una porta combinata I<sub>2</sub>C e digitale.

### Collegare il relè

Il relè Grove può essere collegato alla porta digitale del Wio Terminal.

#### Attività

Collega il relè.

![Un relè Grove](../../../../../translated_images/it/grove-relay.d426958ca210fbd0.webp)

1. Inserisci un'estremità di un cavo Grove nella presa del relè. Può essere inserita in un solo verso.

1. Con il Wio Terminal scollegato dal computer o da qualsiasi altra fonte di alimentazione, collega l'altra estremità del cavo Grove alla presa Grove sul lato sinistro del Wio Terminal, guardando lo schermo. Lascia il sensore di umidità del suolo collegato alla presa sul lato destro.

![Il relè Grove collegato alla presa sul lato sinistro e il sensore di umidità del suolo collegato alla presa sul lato destro](../../../../../translated_images/it/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Inserisci il sensore di umidità del suolo nel terreno, se non l'hai già fatto nella lezione precedente.

## Programmare il relè

Ora è possibile programmare il Wio Terminal per usare il relè collegato.

### Attività

Programma il dispositivo.

1. Apri il `soil-moisture-sensor` progetto dell'ultima lezione in VS Code, se non è già aperto. Aggiungerai del codice a questo progetto.

2. Non esiste una libreria per questo attuatore: è un attuatore digitale controllato da un segnale alto o basso. Per accenderlo, invia un segnale alto al pin (3,3 V), per spegnerlo invia un segnale basso (0 V). Puoi farlo usando la funzione Arduino integrata [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Inizia aggiungendo quanto segue alla fine della funzione `setup` per configurare la porta combinata I<sub>2</sub>C/e digitale come pin di uscita, per inviare una tensione al relè:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` è il numero della porta combinata I<sub>2</sub>C/e digitale.

1. Per verificare che il relè funzioni, aggiungi quanto segue alla funzione `loop` , sotto l'ultima `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Il codice invia un segnale alto al pin a cui è collegato il relè per accenderlo, attende 500 ms (mezzo secondo), quindi invia un segnale basso per spegnere il relè.

1. Compila e carica il codice sul Wio Terminal.

1. Dopo il caricamento, il relè si accenderà e spegnerà ogni 10 secondi, con un intervallo di mezzo secondo tra l'accensione e lo spegnimento. Sentirai il relè fare clic quando si accende e poi quando si spegne. Un LED sulla scheda Grove si illuminerà quando il relè è acceso e si spegnerà quando il relè è spento.

    ![Il relè che si accende e si spegne](../../../../../images/relay-turn-on-off.gif)

## Controllare il relè in base all'umidità del suolo

Ora che il relè funziona, è possibile controllarlo in risposta alle letture dell'umidità del suolo.

### Attività

Controlla il relè.

1. Elimina le 3 righe di codice che hai aggiunto per testare il relè. Sostituiscile con il codice seguente:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Questo codice controlla il livello di umidità del suolo rilevato dal sensore. Se supera 450, accende il relè e lo spegne quando scende sotto 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Compila e carica il codice sul Wio Terminal.

1. Monitora il dispositivo tramite il monitor seriale. Vedrai il relè accendersi o spegnersi a seconda del livello di umidità del suolo. Prova con il terreno asciutto, poi aggiungi dell'acqua.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Puoi trovare questo codice nella cartella [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Il programma che controlla un relè tramite il sensore di umidità del suolo è stato completato con successo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->