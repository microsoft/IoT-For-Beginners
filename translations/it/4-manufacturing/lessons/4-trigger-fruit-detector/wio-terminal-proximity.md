# Rilevare la prossimità - Wio Terminal

In questa parte della lezione aggiungerai un sensore di prossimità al tuo Wio Terminal e ne leggerai la distanza.

## Hardware

Il Wio Terminal ha bisogno di un sensore di prossimità.

Il sensore che userai è un [sensore di distanza Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Questo sensore usa un modulo di misurazione laser per rilevare la distanza. Ha una portata da 10 mm a 2000 mm (1 cm - 2 m), e fornisce valori piuttosto precisi entro questo intervallo; per distanze superiori a 1000 mm indica 8109 mm.

Il telemetro laser si trova sul retro del sensore, sul lato opposto rispetto al connettore Grove.

Questo è un sensore I<sup>2</sup>C.

### Collegare il sensore time of flight

Il sensore Grove time of flight può essere collegato al Wio Terminal.

#### Attività - collegare il sensore time of flight

Collega il sensore time of flight.

![Un sensore Grove time of flight](../../../../../translated_images/it/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Inserisci un'estremità di un cavo Grove nel connettore del sensore time of flight. Può essere inserita in un solo verso.

1. Con il Wio Terminal scollegato dal computer o da un'altra fonte di alimentazione, collega l'altra estremità del cavo Grove al connettore Grove sul lato sinistro del Wio Terminal, guardando lo schermo. È il connettore più vicino al pulsante di accensione. Si tratta di un connettore digitale e<sup>2</sup>C combinato.

![Il sensore Grove time of flight collegato al connettore sinistro](../../../../../translated_images/it/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Ora puoi collegare il Wio Terminal al computer.

## Programmare il sensore time of flight

Ora è possibile programmare il Wio Terminal per usare il sensore time of flight collegato.

### Attività - programmare il sensore time of flight

1. Crea un nuovo progetto Wio Terminal con PlatformIO. Assegna al progetto il nome `distance-sensor`. Aggiungi del codice nella `setup` funzione per configurare la porta seriale.

1. Aggiungi una dipendenza dalla libreria del sensore di distanza Seeed Grove time of flight al file `platformio.ini` del progetto:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. In `main.cpp`, aggiungi quanto segue dopo le direttive include esistenti per dichiarare un'istanza della classe `Seeed_vl53l0x` per interagire con il sensore time of flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Aggiungi quanto segue alla fine della `setup` funzione per inizializzare il sensore:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Nella `loop` funzione, leggi un valore dal sensore:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Questo codice inizializza una struttura dati in cui leggere i dati, quindi la passa al `PerformSingleRangingMeasurement` metodo, che la popolerà con la misura della distanza.

1. Sotto, scrivi la misura della distanza, quindi attendi 1 secondo:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Compila, carica ed esegui questo codice. Potrai vedere le misure della distanza nel monitor seriale. Avvicina degli oggetti al sensore e vedrai la misura della distanza:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Il telemetro si trova sul retro del sensore, quindi assicurati di usare il lato corretto quando misuri la distanza.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/it/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Puoi trovare questo codice nella cartella [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Il programma del sensore di prossimità è stato eseguito correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->