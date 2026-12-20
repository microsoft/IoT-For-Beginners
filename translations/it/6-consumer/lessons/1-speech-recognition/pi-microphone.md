# Configura il microfono e gli altoparlanti - Raspberry Pi

In questa parte della lezione aggiungerai un microfono e degli altoparlanti al tuo Raspberry Pi.

## Hardware

Il Raspberry Pi ha bisogno di un microfono.

Il Pi non ha un microfono integrato, quindi dovrai aggiungerne uno esterno. Ci sono diversi modi per farlo:

* Microfono USB
* Cuffie con microfono USB
* Vivavoce USB all-in-one
* Adattatore audio USB e microfono con jack da 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Non tutti i microfoni Bluetooth sono supportati dal Raspberry Pi, quindi se hai un microfono o delle cuffie Bluetooth potresti avere problemi di abbinamento o di acquisizione dell'audio.

I Raspberry Pi sono dotati di un jack per cuffie da 3,5 mm. Puoi usarlo per collegare cuffie, cuffie con microfono o un altoparlante. Puoi anche aggiungere altoparlanti usando:

* Audio HDMI tramite un monitor o un televisore
* Altoparlanti USB
* Cuffie con microfono USB
* Vivavoce USB all-in-one
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) con un altoparlante collegato, al jack da 3,5 mm o alla porta JST

## Collega e configura il microfono e gli altoparlanti

Il microfono e gli altoparlanti devono essere collegati e configurati.

### Attività - collega e configura il microfono

1. Collega il microfono usando il metodo appropriato. Ad esempio, collegalo a una delle porte USB.

1. Se usi il ReSpeaker 2-Mics Pi HAT, puoi rimuovere la scheda Grove Base HAT e inserire al suo posto la scheda ReSpeaker HAT.

    ![Un Raspberry Pi con un ReSpeaker HAT](../../../../../translated_images/it/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Più avanti in questa lezione ti servirà un pulsante Grove, ma questa scheda ne integra già uno, quindi la Grove Base HAT non è necessaria.

    Una volta montata la scheda, dovrai installare alcuni driver. Consulta le [istruzioni introduttive di Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) per le istruzioni di installazione dei driver.

    > ⚠️ Le istruzioni usano `git` per clonare un repository. Se non hai `git` installato sul tuo Pi, puoi installarlo eseguendo il seguente comando:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Esegui il seguente comando nel Terminale, direttamente sul Pi oppure tramite VS Code con una sessione SSH remota, per visualizzare le informazioni sul microfono collegato:

    ```sh
    arecord -l
    ```

    Vedrai un elenco dei microfoni collegati. Sarà simile al seguente:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Supponendo che tu abbia un solo microfono, dovresti vedere una sola voce. Configurare i microfoni può essere complicato su Linux, quindi è più semplice usarne uno solo e scollegare tutti gli altri.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Attività - collega e configura l'altoparlante

1. Collega gli altoparlanti usando il metodo appropriato.

1. Esegui il seguente comando nel Terminale, direttamente sul Pi oppure tramite VS Code con una sessione SSH remota, per visualizzare le informazioni sugli altoparlanti collegati:

    ```sh
    aplay -l
    ```

    Vedrai un elenco degli altoparlanti collegati. Sarà simile al seguente:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Vedrai sempre `card 0: Headphones` perché si tratta del jack per cuffie integrato. Se hai aggiunto altri altoparlanti, ad esempio un altoparlante USB, vedrai anche questi nell'elenco.

1. Se usi un altoparlante aggiuntivo, invece di un altoparlante o delle cuffie collegati al jack per cuffie integrato, devi configurarlo come predefinito. Per farlo, esegui il seguente comando:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Si aprirà un file di configurazione in `nano`, un editor di testo per il terminale. Scorri verso il basso usando i tasti freccia della tastiera fino a trovare la seguente riga:

    ```output
    defaults.pcm.card 0
    ```

    Modifica il valore da `0` al numero della scheda che vuoi usare, tra quelle restituite dalla chiamata a `aplay -l`. Ad esempio, nell'output qui sopra è presente una seconda scheda audio chiamata `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, che usa la scheda 1. Per usarla, modificherei la riga così:

    ```output
    defaults.pcm.card 1
    ```

    Imposta questo valore sul numero della scheda appropriato. Puoi raggiungere il numero usando i tasti freccia della tastiera, quindi cancellarlo e digitare il nuovo numero come di consueto quando modifichi file di testo.

1. Salva le modifiche e chiudi il file premendo `Ctrl+x`. Premi `y` per salvare il file, quindi `return` per selezionare il nome del file.

### Attività - verifica il microfono e l'altoparlante

1. Esegui il seguente comando per registrare 5 secondi di audio tramite il microfono:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Mentre il comando è in esecuzione, fai rumore nel microfono, ad esempio parlando, cantando, facendo beatboxing, suonando uno strumento o come preferisci.

1. Dopo 5 secondi, la registrazione si interromperà. Esegui il seguente comando per riprodurre l'audio:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Sentirai l'audio riprodotto dagli altoparlanti. Se necessario, regola il volume di uscita dell'altoparlante.

1. Se devi regolare il volume della porta del microfono integrato o il guadagno del microfono, puoi usare l'utility `alsamixer` . Puoi trovare ulteriori informazioni su questa utility nella [pagina man di Linux per alsamixer](https://linux.die.net/man/1/alsamixer)

1. Se si verificano errori durante la riproduzione dell'audio, controlla la scheda impostata come `defaults.pcm.card` nel file `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->