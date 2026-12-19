# Crea una luce notturna - Hardware IoT virtuale

In questa parte della lezione aggiungerai un LED al tuo dispositivo IoT virtuale e lo userai per creare una luce notturna.

## Hardware virtuale

La luce notturna ha bisogno di un attuatore, creato nell'app CounterFit.

L'attuatore è un **LED**. In un dispositivo IoT fisico, sarebbe un [diodo a emissione luminosa](https://wikipedia.org/wiki/Light-emitting_diode) che emette luce quando la corrente lo attraversa. È un attuatore digitale con 2 stati, acceso e spento. L'invio del valore 1 accende il LED, mentre il valore 0 lo spegne.

La logica della luce notturna in pseudocodice è:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Aggiungere l'attuatore a CounterFit

Per usare un LED virtuale, devi aggiungerlo all'app CounterFit

#### Attività - aggiungere l'attuatore a CounterFit

Aggiungi il LED all'app CounterFit.

1. Assicurati che l'app Web CounterFit sia in esecuzione dalla parte precedente di questa attività. In caso contrario, avviala e aggiungi di nuovo il sensore di luce.

1. Crea un LED:

    1. Nella *Crea attuatore* casella nel riquadro *Attuatore* , apri il menu a discesa della casella *Tipo di attuatore* e seleziona *LED*.

    1. Imposta il *Pin* su *5*

    1. Seleziona il pulsante **Aggiungi** per creare il LED sul Pin 5

    ![Le impostazioni del LED](../../../../../translated_images/it/counterfit-create-led.ba9db1c9b8c622a6.webp)

    Il LED verrà creato e comparirà nell'elenco degli attuatori.

    ![Il LED creato](../../../../../translated_images/it/counterfit-led.c0ab02de6d256ad8.webp)

    Una volta creato il LED, puoi cambiarne il colore usando il *selettore* di colori. Seleziona il pulsante **Imposta** per cambiare il colore dopo averlo selezionato.

### Programmare la luce notturna

Ora è possibile programmare la luce notturna usando il sensore di luce e il LED di CounterFit.

#### Attività - programmare la luce notturna

Programma la luce notturna.

1. Apri in VS Code il progetto della luce notturna che hai creato nella parte precedente di questa attività. Se necessario, arresta e ricrea il terminale per assicurarti che sia in esecuzione nell'ambiente virtuale.

1. Apri il `app.py` file

1. Aggiungi il codice seguente al `app.py` file per connetterti e importare una libreria necessaria. Va aggiunto all'inizio, sotto le altre `import` righe.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    L'istruzione `from counterfit_shims_grove.grove_led import GroveLed` importa il `GroveLed` dalle librerie Python CounterFit Grove shim. Questa libreria contiene codice per interagire con un LED creato nell'app CounterFit.

1. Aggiungi il codice seguente dopo la `light_sensor` dichiarazione per creare un'istanza della classe che gestisce il LED:

    ```python
    led = GroveLed(5)
    ```

    La riga `led = GroveLed(5)` crea un'istanza della classe `GroveLed` collegata al pin **5** : il pin CounterFit Grove a cui è collegato il LED.

1. Aggiungi un controllo all'interno del `while` ciclo, prima di `time.sleep` per controllare i livelli di luce e accendere o spegnere il LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Questo codice controlla il valore `light` . Se è inferiore a 300, chiama il metodo `on` della classe `GroveLed` , che invia al LED il valore digitale 1, accendendolo. Se il valore della luce è maggiore o uguale a 300, chiama il metodo `off` , inviando al LED il valore digitale 0 e spegnendolo.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Dal terminale di VS Code, esegui il comando seguente per avviare l'app Python:

    ```sh
    python3 app.py
    ```

    I valori della luce verranno visualizzati nella console.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Modifica l'impostazione *Valore* o l'impostazione *Casuale* per variare il livello di luce sopra e sotto 300. Il LED si accenderà e si spegnerà.

![Il LED nell'app CounterFit si accende e si spegne al variare del livello di luce](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Puoi trovare questo codice nella cartella [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Il programma della luce notturna è riuscito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->