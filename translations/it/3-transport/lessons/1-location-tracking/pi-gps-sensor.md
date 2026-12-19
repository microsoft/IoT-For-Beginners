# Leggere i dati GPS - Raspberry Pi

In questa parte della lezione aggiungerai un sensore GPS al tuo Raspberry Pi e ne leggerai i valori.

## Hardware

Il Raspberry Pi ha bisogno di un sensore GPS.

Il sensore che userai è un [sensore Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Questo sensore può connettersi a più sistemi GPS per ottenere una posizione precisa e rapidamente. Il sensore è composto da 2 parti: l'elettronica principale del sensore e un'antenna esterna collegata tramite un filo sottile, che riceve le onde radio dai satelliti.

Questo è un sensore UART, quindi invia i dati GPS tramite UART.

## Collegare il sensore GPS

Il sensore GPS Grove può essere collegato al Raspberry Pi.

### Attività - collegare il sensore GPS

Collega il sensore GPS.

![Un sensore GPS Grove](../../../../../translated_images/it/grove-gps-sensor.247943bf69b03f0d.webp)

1. Inserisci un'estremità del cavo Grove nella presa del sensore GPS. Può essere inserita in un solo verso.

1. Con il Raspberry Pi spento, collega l'altra estremità del cavo Grove alla presa UART contrassegnata con **UART** sul Grove Base Hat collegato al Pi. Questa presa si trova nella fila centrale, sul lato più vicino allo slot della scheda SD, all'estremità opposta rispetto alle porte USB e alla presa Ethernet.

    ![Il sensore GPS Grove collegato alla presa UART](../../../../../translated_images/it/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Posiziona il sensore GPS in modo che l'antenna collegata abbia una visuale libera del cielo, idealmente vicino a una finestra aperta o all'esterno. È più facile ottenere un segnale chiaro se non ci sono ostacoli davanti all'antenna.

## Programmare il sensore GPS

Ora è possibile programmare il Raspberry Pi per usare il sensore GPS collegato.

### Attività - programmare il sensore GPS

Programma il dispositivo.

1. Accendi il Pi e attendi che si avvii

1. Il sensore GPS ha 2 LED: un LED blu che lampeggia quando vengono trasmessi dati e un LED verde che lampeggia ogni secondo quando riceve dati dai satelliti. Quando accendi il Pi, verifica che il LED blu lampeggi. Dopo alcuni minuti il LED verde lampeggerà; in caso contrario, potrebbe essere necessario riposizionare l'antenna.

1. Avvia VS Code direttamente sul Pi oppure connettiti tramite l'estensione Remote SSH.

    > ⚠️ Se necessario, puoi consultare [le istruzioni per configurare e avviare VS Code nella lezione 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Nelle versioni più recenti del Raspberry Pi che supportano il Bluetooth, si verifica un conflitto tra la porta seriale usata dal Bluetooth e quella usata dalla porta UART Grove. Per risolvere il problema, procedi come segue:

    1. Dal terminale di VS Code, modifica il `/boot/config.txt` file usando `nano`, un editor di testo integrato nel terminale, con il seguente comando:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Questo file non può essere modificato con VS Code, perché devi modificarlo con `sudo` autorizzazioni, ovvero autorizzazioni elevate. VS Code non viene eseguito con queste autorizzazioni.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Puoi incollare usando le normali scorciatoie da tastiera del tuo dispositivo (`Ctrl+v` su Windows, Linux o Raspberry Pi OS, `Cmd+v` su macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Questo file contiene diverse coppie chiave/valore separate da spazi. Rimuovi tutte le coppie chiave/valore per la chiave `console`. Probabilmente saranno simili a queste:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Puoi raggiungere queste voci usando i tasti cursore, quindi eliminarle usando i normali tasti `del` o `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        La nuova versione sarà:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Segui i passaggi precedenti per salvare questo file e uscire da nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Dal terminale, crea una nuova cartella nella `pi` directory home dell'utente chiamata `gps-sensor`. Crea un file in questa cartella chiamato `app.py`.

1. Apri questa cartella in VS Code

1. Il modulo GPS invia dati UART tramite una porta seriale. Installa il pacchetto `pyserial` Pip per comunicare con la porta seriale dal tuo codice Python:

    ```sh
    pip3 install pyserial
    ```

1. Aggiungi il seguente codice al tuo `app.py` file:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Questo codice importa il modulo `serial` dal pacchetto `pyserial` Pip. Quindi si connette alla `/dev/ttyAMA0` porta seriale, ovvero l'indirizzo della porta seriale usata dalla Grove Pi Base Hat per la porta UART. In seguito elimina tutti i dati esistenti da questa connessione seriale.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Esegui questo codice. Vedrai i dati grezzi in uscita dal sensore GPS, simili a questi:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Se quando interrompi e riavvii il codice si verifica uno dei seguenti errori, aggiungi un blocco `try - except` al tuo ciclo while.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Puoi trovare questo codice nella cartella [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Il programma per il sensore GPS ha funzionato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->