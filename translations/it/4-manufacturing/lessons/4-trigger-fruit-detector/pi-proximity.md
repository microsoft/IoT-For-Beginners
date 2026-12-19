# Rilevare la prossimità - Raspberry Pi

In questa parte della lezione aggiungerai un sensore di prossimità al tuo Raspberry Pi e ne leggerai la distanza.

## Hardware

Il Raspberry Pi ha bisogno di un sensore di prossimità.

Il sensore che userai è un [sensore di distanza Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Questo sensore utilizza un modulo laser per misurare la distanza. Ha un intervallo di misurazione compreso tra 10 mm e 2000 mm (1 cm - 2 m), e rileva con buona precisione i valori in questo intervallo; le distanze superiori a 1000 mm vengono riportate come 8109 mm.

Il telemetro laser si trova sul retro del sensore, sul lato opposto rispetto al connettore Grove.

Questo è un sensore I<sup>2</sup>C.

### Collegare il sensore time of flight

Il sensore Grove time of flight può essere collegato al Raspberry Pi.

#### Attività - collegare il sensore time of flight

Collega il sensore time of flight.

![Un sensore Grove time of flight](../../../../../translated_images/it/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Inserisci un'estremità di un cavo Grove nel connettore del sensore time of flight. Può essere inserito in un solo verso.

1. Con il Raspberry Pi spento, collega l'altra estremità del cavo Grove a una delle prese I<sup>2</sup>C contrassegnate **I<sup>2</sup>C** sulla scheda Grove Base hat collegata al Pi. Queste prese si trovano nella fila inferiore, all'estremità opposta rispetto ai pin GPI e accanto all'alloggiamento del cavo della fotocamera.

![Il sensore Grove time of flight collegato alla presa I²C](../../../../../translated_images/it/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programmare il sensore time of flight

Ora è possibile programmare il Raspberry Pi per utilizzare il sensore time of flight collegato.

### Attività - programmare il sensore time of flight

Programma il dispositivo.

1. Accendi il Pi e attendi che si avvii.

1. Apri il `fruit-quality-detector` codice in VS Code, direttamente sul Pi oppure connettendoti tramite l'estensione Remote SSH.

1. Installa il pacchetto Pip rpi-vl53l0x, un pacchetto Python che interagisce con un sensore di distanza time-of-flight VL53L0X. Installalo con questo comando pip

    ```sh
    pip install rpi-vl53l0x
    ```

1. Crea un nuovo file in questo progetto chiamato `distance-sensor.py`.

    > 💁 Un modo semplice per simulare più dispositivi IoT consiste nel crearne uno per ogni file Python, quindi eseguirli contemporaneamente.

1. Aggiungi il codice seguente a questo file:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Questo importa la libreria del bus Grove I<sup>2</sup>C e una libreria per il sensore, che fornisce le funzionalità hardware di base integrate nel sensore Grove time of flight.

1. Aggiungi il codice seguente per accedere al sensore:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Questo codice dichiara un sensore di distanza utilizzando il bus Grove I<sup>2</sup>C, quindi avvia il sensore.

1. Infine, aggiungi un ciclo infinito per leggere le distanze:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Questo codice attende che il sensore fornisca un valore da leggere, quindi lo stampa nella console.

1. Esegui questo codice.

    > 💁 Non dimenticare che questo file si chiama `distance-sensor.py`! Assicurati di eseguirlo tramite Python, non `app.py`.

1. Nella console vedrai comparire le misurazioni della distanza. Avvicina degli oggetti al sensore e vedrai la distanza misurata:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Il telemetro si trova sul retro del sensore, quindi assicurati di utilizzare il lato corretto per misurare la distanza.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/it/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Puoi trovare questo codice nella [codice-prossimità/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) cartella.

😀 Il programma del sensore di prossimità funziona correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->