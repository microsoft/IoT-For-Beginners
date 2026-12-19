# Computer a scheda singola virtuale

Invece di acquistare un dispositivo IoT insieme a sensori e attuatori, puoi usare il computer per simulare l'hardware IoT. Il progetto [CounterFit](https://github.com/CounterFit-IoT/CounterFit) ti consente di eseguire localmente un'app che simula l'hardware IoT, come sensori e attuatori, e di accedere ai sensori e agli attuatori dal codice Python locale, scritto nello stesso modo in cui scriveresti il codice per un Raspberry Pi con hardware fisico.

## Configurazione

Per usare CounterFit, dovrai installare alcuni software gratuiti sul computer.

### Attività

Installa il software necessario.

1. Installa Python. Consulta la [pagina dei download di Python](https://www.python.org/downloads/) per istruzioni su come installare la versione più recente di Python.

1. Installa Visual Studio Code (VS Code). È l'editor che userai per scrivere il codice del dispositivo virtuale in Python. Consulta la [documentazione di VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) per istruzioni su come installare VS Code.

    > 💁 Puoi usare qualsiasi IDE o editor Python per queste lezioni, se hai uno strumento che preferisci, ma le istruzioni delle lezioni si baseranno sull'uso di VS Code.

1. Installa l'estensione Pylance di VS Code. È un'estensione per VS Code che fornisce il supporto per il linguaggio Python. Consulta la [documentazione dell'estensione Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) per istruzioni su come installare questa estensione in VS Code.

Le istruzioni per installare e configurare l'app CounterFit verranno fornite al momento opportuno nelle istruzioni dell'attività, poiché viene installata separatamente per ogni progetto.

## Hello world

Quando si inizia a usare un nuovo linguaggio di programmazione o una nuova tecnologia, è tradizione creare un'applicazione «Hello World»: una piccola applicazione che visualizza qualcosa come il testo `"Hello World"` per dimostrare che tutti gli strumenti sono configurati correttamente.

L'app Hello World per l'hardware IoT virtuale verificherà che Python e Visual Studio Code siano installati correttamente. Si collegherà anche a CounterFit per i sensori e gli attuatori IoT virtuali. Non userà hardware: si collegherà soltanto per verificare che tutto funzioni.

Questa app si troverà in una cartella chiamata `nightlight`, e verrà riutilizzata con codice diverso nelle parti successive di questa attività per creare l'app della luce notturna.

### Configurare un ambiente virtuale Python

Una delle funzionalità più potenti di Python è la possibilità di installare [pacchetti Pip](https://pypi.org) : si tratta di pacchetti di codice scritti da altre persone e pubblicati su Internet. Puoi installare un pacchetto Pip sul tuo computer con un solo comando, quindi usare quel pacchetto nel tuo codice. Userai Pip per installare un pacchetto che permette di comunicare con CounterFit.

Per impostazione predefinita, quando installi un pacchetto, è disponibile ovunque sul computer. Questo può causare problemi con le versioni dei pacchetti: ad esempio, un'applicazione potrebbe dipendere da una versione di un pacchetto che smette di funzionare quando ne installi una nuova per un'altra applicazione. Per evitare questo problema, puoi usare un [ambiente virtuale Python](https://docs.python.org/3/library/venv.html), essenzialmente una copia di Python in una cartella dedicata. Quando installi pacchetti Pip, questi vengono installati soltanto in quella cartella.

> 💁 Se usi un Raspberry Pi, non hai configurato un ambiente virtuale sul dispositivo per gestire i pacchetti Pip: usi invece pacchetti globali, poiché i pacchetti Grove vengono installati globalmente dallo script di installazione.

#### Attività: configurare un ambiente virtuale Python

Configura un ambiente virtuale Python e installa i pacchetti Pip per CounterFit.

1. Dal terminale o dalla riga di comando, esegui quanto segue in una posizione a tua scelta per creare una nuova directory e accedervi:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. Ora esegui quanto segue per creare un ambiente virtuale nella cartella `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Devi richiamare esplicitamente `python3` per creare l'ambiente virtuale, nel caso in cui sia installato Python 2 oltre a Python 3 (la versione più recente). Se hai installato Python 2, richiamando `python` verrà usato Python 2 anziché Python 3

1. Attiva l'ambiente virtuale:

    * Su Windows:
        * Se usi il Prompt dei comandi, oppure il Prompt dei comandi tramite Windows Terminal, esegui:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Se usi PowerShell, esegui:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > Se viene visualizzato un errore che segnala che l'esecuzione degli script è disabilitata nel sistema, dovrai abilitare l'esecuzione degli script impostando un criterio di esecuzione appropriato. Puoi farlo avviando PowerShell come amministratore e poi eseguendo il seguente comando:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            Immetti `Y` quando ti viene chiesto di confermare. Poi riavvia PowerShell e riprova.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Questi comandi devono essere eseguiti dalla stessa posizione in cui hai eseguito il comando per creare l'ambiente virtuale. Non dovrai mai accedere alla cartella `.venv` : dovrai sempre eseguire il comando di attivazione e tutti i comandi per installare pacchetti o eseguire codice dalla cartella in cui hai creato l'ambiente virtuale.

1. Una volta attivato l'ambiente virtuale, il comando `python` predefinito eseguirà la versione di Python usata per creare l'ambiente virtuale. Esegui quanto segue per visualizzare la versione:

    ```sh
    python --version
    ```

    L'output dovrebbe contenere quanto segue:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 La tua versione di Python potrebbe essere diversa: purché sia la versione 3.6 o una versione successiva, va bene. Altrimenti, elimina questa cartella, installa una versione più recente di Python e riprova.

1. Esegui i seguenti comandi per installare i pacchetti Pip di CounterFit. Questi pacchetti includono l'app CounterFit principale e anche gli shim per l'hardware Grove. Gli shim ti consentono di scrivere codice come se stessi programmando con sensori e attuatori fisici dell'ecosistema Grove, collegandoti però a dispositivi IoT virtuali.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    Questi pacchetti pip verranno installati solo nell'ambiente virtuale e non saranno disponibili al di fuori di esso.

### Scrivere il codice

Una volta pronto l'ambiente virtuale Python, puoi scrivere il codice per l'applicazione «Hello World».

#### Attività: scrivere il codice

Crea un'applicazione Python che stampi `"Hello World"` nella console.

1. Dal terminale o dalla riga di comando, esegui quanto segue nell'ambiente virtuale per creare un file Python chiamato `app.py`:

    * In Windows, esegui:

        ```cmd
        type nul > app.py
        ```

    * Su macOS o Linux, esegui:

        ```cmd
        touch app.py
        ```

1. Apri la cartella corrente in VS Code:

    ```sh
    code .
    ```

    > 💁 Se il terminale restituisce `command not found` su macOS, significa che VS Code non è stato aggiunto al tuo PATH. Puoi aggiungere VS Code al PATH seguendo le istruzioni nella [sezione Avvio dalla riga di comando della documentazione di VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) e poi eseguendo il comando. In Windows e Linux, VS Code viene aggiunto al PATH per impostazione predefinita.

1. All'avvio di VS Code, verrà attivato l'ambiente virtuale Python. L'ambiente virtuale selezionato apparirà nella barra di stato in basso:

    ![VS Code con l'ambiente virtuale selezionato](../../../../../translated_images/it/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Se il terminale di VS Code è già in esecuzione all'avvio di VS Code, l'ambiente virtuale non sarà attivato. La soluzione più semplice è chiudere il terminale con il pulsante **Termina l'istanza del terminale attiva** :

    ![Pulsante Termina l'istanza del terminale attiva di VS Code](../../../../../translated_images/it/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    Puoi capire se l'ambiente virtuale è attivo nel terminale perché il suo nome compare come prefisso nel prompt. Ad esempio, potrebbe essere:

    ```sh
    (.venv) ➜  nightlight
    ```

    Se il prompt non mostra `.venv` come prefisso, l'ambiente virtuale non è attivo nel terminale.

1. Apri un nuovo terminale di VS Code selezionando *Terminale -> Nuovo terminale oppure premendo `` CTRL+` ``. Il nuovo terminale caricherà l'ambiente virtuale e il comando per attivarlo apparirà nel terminale. Anche il prompt mostrerà il nome dell'ambiente virtuale (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Apri il file `app.py` dall'Esplora risorse di VS Code e aggiungi il seguente codice:

    ```python
    print('Hello World!')
    ```

    La funzione `print` stampa nella console qualsiasi valore le venga passato.

1. Dal terminale di VS Code, esegui quanto segue per avviare la tua app Python:

    ```sh
    python app.py
    ```

    Nell'output comparirà quanto segue:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 Il programma «Hello World» è stato eseguito correttamente!

### Collegare l'«hardware»

Come secondo passaggio di «Hello World», eseguirai l'app CounterFit e collegherai il tuo codice a essa. È l'equivalente virtuale di collegare dell'hardware IoT a un kit di sviluppo.

#### Attività: collegare l'«hardware»

1. Dal terminale di VS Code, avvia l'app CounterFit con il seguente comando:

    ```sh
    counterfit
    ```

    L'app verrà avviata e si aprirà nel browser:

    ![The Counter Fit app running in a browser](../../../../../translated_images/it/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. Aggiungi il seguente codice all'inizio di `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    Questo codice importa la classe `CounterFitConnection` dal modulo `counterfit_connection` , che proviene dal pacchetto `counterfit-connection` pip installato in precedenza. In seguito inizializza una connessione all'app CounterFit in esecuzione su `127.0.0.1`, un indirizzo IP che puoi sempre usare per accedere al tuo computer locale (spesso chiamato *localhost*), sulla porta 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. Dovrai aprire un nuovo terminale di VS Code selezionando il pulsante **Crea un nuovo terminale integrato** . Questo perché l'app CounterFit è in esecuzione nel terminale corrente.

    ![Pulsante Crea un nuovo terminale integrato di VS Code](../../../../../translated_images/it/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. In questo nuovo terminale, esegui il file `app.py` come prima. Lo stato di CounterFit cambierà in **Connesso** e il LED si accenderà.

    ![CounterFit visualizzato come connesso](../../../../../translated_images/it/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 Puoi trovare questo codice nella cartella [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 La connessione all'hardware è riuscita!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->