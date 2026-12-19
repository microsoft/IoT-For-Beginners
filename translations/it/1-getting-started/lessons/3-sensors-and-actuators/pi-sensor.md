# Costruire una luce notturna - Raspberry Pi

In questa parte della lezione aggiungerai un sensore di luce al tuo Raspberry Pi.

## Hardware

Il sensore utilizzato in questa lezione è un **sensore di luce** che utilizza un [fotodiodo](https://wikipedia.org/wiki/Photodiode) per convertire la luce in un segnale elettrico. È un sensore analogico che invia un valore intero compreso tra 0 e 1.000, che indica la quantità relativa di luce e non corrisponde ad alcuna unità di misura standard, come [lux](https://wikipedia.org/wiki/Lux).

Il sensore di luce è un sensore Grove esterno e deve essere collegato alla scheda Grove Base sul Raspberry Pi.

### Collegare il sensore di luce

Il sensore di luce Grove utilizzato per rilevare i livelli di luce deve essere collegato al Raspberry Pi.

#### Attività - collegare il sensore di luce

Collega il sensore di luce

![Un sensore di luce Grove](../../../../../translated_images/it/grove-light-sensor.b8127b7c434e632d.webp)

1. Inserisci un'estremità di un cavo Grove nella presa del modulo del sensore di luce. Può essere inserita in un solo verso.

1. Con il Raspberry Pi spento, collega l'altra estremità del cavo Grove alla presa analogica contrassegnata con **A0** sulla scheda Grove Base collegata al Pi. Questa presa è la seconda da destra, nella fila di prese accanto ai pin GPIO.

![Il sensore di luce Grove collegato alla presa A0](../../../../../translated_images/it/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programmare il sensore di luce

Ora è possibile programmare il dispositivo utilizzando il sensore di luce Grove.

### Attività - programmare il sensore di luce

Programma il dispositivo.

1. Accendi il Pi e attendi che si avvii

1. Apri in VS Code il progetto nightlight che hai creato nella parte precedente di questo compito, eseguendolo direttamente sul Pi oppure connettendoti tramite l'estensione Remote SSH.

1. Apri il `app.py` file e rimuovi tutto il codice al suo interno

1. Aggiungi il seguente codice al `app.py` file per importare alcune librerie necessarie:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    L'istruzione `import time` importa il `time` modulo che verrà utilizzato più avanti in questo compito.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Aggiungi il seguente codice dopo quello precedente per creare un'istanza della classe che gestisce il sensore di luce:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    La riga `light_sensor = GroveLightSensor(0)` crea un'istanza della `GroveLightSensor` classe collegandola al pin **A0** - il pin analogico Grove a cui è collegato il sensore di luce.

1. Aggiungi un ciclo infinito dopo il codice precedente per leggere il valore del sensore di luce e stamparlo nella console:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Questo leggerà il livello di luce corrente su una scala da 0 a 1.023 utilizzando la `light` proprietà della `GroveLightSensor` classe. Questa proprietà legge il valore analogico dal pin. Il valore viene quindi stampato nella console.

1. Aggiungi una breve pausa di un secondo alla fine del `loop` poiché non è necessario controllare continuamente i livelli di luce. Una pausa riduce il consumo energetico del dispositivo.

    ```python
    time.sleep(1)
    ```

1. Dal terminale di VS Code, esegui il comando seguente per avviare la tua app Python:

    ```sh
    python3 app.py
    ```

    I valori di luce verranno visualizzati nella console. Copri e scopri il sensore di luce: i valori cambieranno:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Puoi trovare questo codice nella [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) cartella.

😀 Aggiungere un sensore al programma della tua luce notturna è stato un successo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->