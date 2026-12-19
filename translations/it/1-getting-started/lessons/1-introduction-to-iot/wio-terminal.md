# Wio Terminal

Il [Wio Terminal di Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) è un microcontrollore compatibile con Arduino, con Wi-Fi e alcuni sensori e attuatori integrati, oltre a porte per aggiungere altri sensori e attuatori, utilizzando un ecosistema hardware chiamato [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Un Wio Terminal di Seeed Studios](../../../../../translated_images/it/wio-terminal.b8299ee16587db9a.webp)

## Configurazione

Per usare Wio Terminal, dovrai installare alcuni software gratuiti sul tuo computer. Dovrai inoltre aggiornare il firmware di Wio Terminal prima di poterlo connettere al Wi-Fi.

### Attività - configurazione

Installa il software richiesto e aggiorna il firmware.

1. Installa Visual Studio Code (VS Code). Questo è l'editor che userai per scrivere il codice del dispositivo in C/C++. Consulta la [documentazione di VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) per le istruzioni su come installare VS Code.

    > 💁 Un altro IDE molto usato per lo sviluppo con Arduino è [Arduino IDE](https://www.arduino.cc/en/software). Se hai già familiarità con questo strumento, puoi usarlo al posto di VS Code e PlatformIO, ma le lezioni forniranno istruzioni basate sull'uso di VS Code.

1. Installa l'estensione PlatformIO per VS Code. È un'estensione per VS Code che supporta la programmazione di microcontrollori in C/C++. Consulta la [documentazione dell'estensione PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) per le istruzioni su come installare questa estensione in VS Code. Questa estensione dipende dall'estensione Microsoft C/C++ per funzionare con il codice C e C++; l'estensione C/C++ viene installata automaticamente quando installi PlatformIO.

1. Collega Wio Terminal al computer. Wio Terminal ha una porta USB-C sul lato inferiore, che deve essere collegata a una porta USB del computer. Wio Terminal viene fornito con un cavo da USB-C a USB-A, ma se il computer ha solo porte USB-C, ti servirà un cavo USB-C oppure un adattatore da USB-A a USB-C.

1. Segui le istruzioni nella [documentazione WiFi Overview del wiki di Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) per configurare Wio Terminal e aggiornare il firmware.

## Hello World

Quando si inizia a usare un nuovo linguaggio di programmazione o una nuova tecnologia, è tradizione creare un'applicazione «Hello World»: una piccola applicazione che mostra qualcosa come il testo `"Hello World"` per dimostrare che tutti gli strumenti sono configurati correttamente.

L'app Hello World per Wio Terminal ti permetterà di verificare che Visual Studio Code sia installato correttamente con PlatformIO e configurato per lo sviluppo di microcontrollori.

### Crea un progetto PlatformIO

Il primo passo è creare un nuovo progetto con PlatformIO configurato per Wio Terminal.

#### Attività - crea un progetto PlatformIO

Crea il progetto PlatformIO.

1. Collega Wio Terminal al computer

1. Avvia VS Code

1. L'icona di PlatformIO si troverà nella barra laterale del menu:

    ![L'opzione del menu PlatformIO](../../../../../translated_images/it/vscode-platformio-menu.297be26b9733e5c4.webp)

    Seleziona questa voce di menu, quindi seleziona *PIO Home -> Apri*

    ![L'opzione di apertura di PlatformIO](../../../../../translated_images/it/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Dalla schermata di benvenuto, seleziona il pulsante **+ Nuovo progetto** button

    ![Il pulsante per creare un nuovo progetto](../../../../../translated_images/it/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Configura il progetto con la *procedura guidata del progetto*:

    1. Assegna un nome al progetto `nightlight`

    1. Nel menu a discesa *Board* digita `WIO` per filtrare le schede e seleziona *Seeeduino Wio Terminal*

    1. Lascia il *Framework* impostato su *Arduino*

    1. Lascia selezionata la casella *Usa posizione predefinita* oppure deselezionala e scegli una posizione per il progetto

    1. Seleziona il pulsante **Fine** button

    ![La procedura guidata del progetto completata](../../../../../translated_images/it/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO scaricherà i componenti necessari per compilare il codice per Wio Terminal e creerà il progetto. L'operazione potrebbe richiedere alcuni minuti.

### Esamina il progetto PlatformIO

L'esplora risorse di VS Code mostrerà alcuni file e cartelle creati dalla procedura guidata di PlatformIO.

#### Cartelle

* `.pio` - questa cartella contiene dati temporanei necessari a PlatformIO, come librerie o codice compilato. Se viene eliminata, viene ricreata automaticamente; non è necessario aggiungerla al controllo del codice sorgente se condividi il progetto su siti come GitHub.
* `.vscode` - questa cartella contiene la configurazione usata da PlatformIO e VS Code. Se viene eliminata, viene ricreata automaticamente; non è necessario aggiungerla al controllo del codice sorgente se condividi il progetto su siti come GitHub.
* `include` - questa cartella contiene i file di intestazione esterni necessari quando si aggiungono altre librerie al codice. Non userai questa cartella in nessuna di queste lezioni.
* `lib` - questa cartella contiene le librerie esterne che vuoi richiamare dal codice. Non userai questa cartella in nessuna di queste lezioni.
* `src` - questa cartella contiene il codice sorgente principale dell'applicazione. Inizialmente conterrà un solo file: `main.cpp`.
* `test` - questa cartella è destinata ai test unitari del codice

#### File

* `main.cpp` - questo file nella cartella `src` contiene il punto di ingresso dell'applicazione. Apri questo file: conterrà il seguente codice:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    All'avvio del dispositivo, il framework Arduino eseguirà la funzione `setup` una volta, quindi eseguirà ripetutamente la funzione `loop` finché il dispositivo non verrà spento.

* `.gitignore` - questo file elenca i file e le directory da ignorare quando si aggiunge il codice al controllo del codice sorgente git, ad esempio quando lo si carica in un repository su GitHub.

* `platformio.ini` - questo file contiene la configurazione del dispositivo e dell'app. Aprilo: conterrà il seguente codice:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    La `[env:seeed_wio_terminal]` sezione contiene la configurazione di Wio Terminal. Puoi avere più sezioni `env` in modo da poter compilare il codice per più schede.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` definisce l'hardware usato da Wio Terminal (un microcontrollore basato su ATSAMD51)
  * `board = seeed_wio_terminal` definisce il tipo di scheda microcontrollore (Wio Terminal)
  * `framework = arduino` definisce che questo progetto usa il framework Arduino.

### Scrivi l'app Hello World

Ora sei pronto per scrivere l'app Hello World.

#### Attività - scrivi l'app Hello World

Scrivi l'app Hello World.

1. Apri il file `main.cpp` in VS Code

1. Modifica il codice in modo che corrisponda a quanto segue:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    La funzione `setup` inizializza una connessione alla porta seriale, in questo caso la porta USB usata per collegare Wio Terminal al computer. Il parametro `9600` è il [baud rate](https://wikipedia.org/wiki/Symbol_rate) (noto anche come Symbol rate), ovvero la velocità con cui i dati vengono inviati attraverso la porta seriale, in bit al secondo. Questa impostazione significa che vengono inviati 9.600 bit (0 e 1) di dati al secondo. Poi attende che la porta seriale sia pronta.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Imposta Wio Terminal in modalità di caricamento. Dovrai farlo ogni volta che carichi nuovo codice sul dispositivo:

    1. Abbassa rapidamente due volte l'interruttore di alimentazione: ogni volta tornerà in posizione di accensione.

    1. Controlla il LED di stato blu a destra della porta USB. Dovrebbe lampeggiare.
    
    [![Un video che mostra come impostare Wio Terminal in modalità di caricamento](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Fai clic sull'immagine qui sopra per vedere un video che mostra come farlo.

1. Compila e carica il codice su Wio Terminal

    1. Apri la tavolozza dei comandi di VS Code

    1. Digita `PlatformIO Upload` per cercare l'opzione di caricamento e seleziona *PlatformIO: Upload*

        ![L'opzione di caricamento di PlatformIO nella tavolozza dei comandi](../../../../../translated_images/it/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        Se necessario, PlatformIO compilerà automaticamente il codice prima di caricarlo.

    1. Il codice verrà compilato e caricato su Wio Terminal

        > 💁 Se usi macOS, verrà visualizzata una notifica relativa a *DISCO NON ESPULSO CORRETTAMENTE* . Questo accade perché, durante il processo di programmazione, Wio Terminal viene montato come unità e viene disconnesso quando il codice compilato viene scritto sul dispositivo. Puoi ignorare questa notifica.

    ⚠️ Se ricevi errori che indicano che la porta di caricamento non è disponibile, verifica innanzitutto che Wio Terminal sia collegato al computer, acceso tramite l'interruttore sul lato sinistro dello schermo e impostato in modalità di caricamento. La luce verde nella parte inferiore dovrebbe essere accesa e quella blu dovrebbe lampeggiare. Se l'errore persiste, abbassa di nuovo rapidamente due volte l'interruttore di accensione/spegnimento per forzare Wio Terminal a entrare in modalità di caricamento, quindi prova a caricare di nuovo il codice.

PlatformIO dispone di un monitor seriale che può monitorare i dati inviati da Wio Terminal tramite il cavo USB. Questo ti consente di monitorare i dati inviati dal comando `Serial.println("Hello World");` .

1. Apri la tavolozza dei comandi di VS Code

1. Digita `PlatformIO Serial` per cercare l'opzione Monitor seriale e seleziona *PlatformIO: Serial Monitor*

    ![L'opzione Monitor seriale di PlatformIO nella tavolozza dei comandi](../../../../../translated_images/it/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Si aprirà un nuovo terminale e i dati inviati tramite la porta seriale verranno trasmessi in streaming a questo terminale:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` verrà stampato sul monitor seriale ogni 5 secondi.

> 💁 Puoi trovare questo codice nella cartella [del codice/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Il tuo programma «Hello World» è stato eseguito correttamente!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->