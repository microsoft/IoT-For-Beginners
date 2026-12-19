# Guida alla risoluzione dei problemi

Questa guida ti aiuta a risolvere i problemi più comuni che si verificano durante l'utilizzo del programma IoT for Beginners. I problemi sono organizzati per categoria per facilitarne la consultazione.

## Indice

- [Problemi di installazione](#installation-issues)
  - [Installazione di Python](#python-installation)
  - [VS Code ed estensioni](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Librerie Grove](#grove-libraries)
- [Problemi hardware](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Dispositivo virtuale (CounterFit)](#virtual-device-counterfit)
- [Problemi di connettività](#connectivity-issues)
  - [Connessione Wi-Fi](#wifi-connection)
  - [Servizi cloud](#cloud-services)
  - [MQTT](#mqtt)
- [Problemi relativi a sensori e attuatori](#sensor-and-actuator-issues)
  - [Sensori Grove](#grove-sensors)
  - [Fotocamera](#camera)
  - [Microfono e altoparlante](#microphone-and-speaker)
- [Problemi dell'ambiente di sviluppo](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Ambienti virtuali Python](#python-virtual-environments)
  - [Dipendenze](#dependencies)
- [Problemi di prestazioni](#performance-issues)
- [Messaggi di errore comuni](#common-error-messages)
- [Richiedere assistenza](#getting-help)

---

## Problemi di installazione

### Installazione di Python

#### Problema: la versione di Python è troppo vecchia
**Errore:** `Python 3.6 or higher is required`

**Soluzione:**
1. Scarica l'ultima versione di Python 3 da [python.org](https://www.python.org/downloads/)
2. Durante l'installazione su Windows, seleziona "Add Python to PATH"
3. Verifica l'installazione:
   ```bash
   python3 --version
   ```

#### Problema: più versioni di Python causano conflitti
**Sintomi:** Viene eseguita la versione errata di Python, i pacchetti vengono installati nella posizione sbagliata

**Soluzione:**
- **Windows:** Usa `py -3` anziché `python` per richiamare esplicitamente Python 3
- **macOS/Linux:** Usa `python3` anziché `python`
- Crea e usa sempre ambienti virtuali per i progetti

#### Problema: comando pip non trovato
**Errore:** `'pip' is not recognized as an internal or external command`

**Soluzione:**
1. Prova `pip3` anziché `pip`
2. Oppure usa `python -m pip` o `python3 -m pip`
3. Assicurati che Python sia aggiunto a PATH (reinstalla Python e seleziona l'opzione)

### VS Code ed estensioni

#### Problema: l'estensione Pylance non funziona
**Sintomi:** Nessun IntelliSense Python, completamento del codice o controllo dei tipi

**Soluzione:**
1. Apri la tavolozza dei comandi di VS Code (`Ctrl+Shift+P` oppure `Cmd+Shift+P`)
2. Esegui "Python: Select Interpreter"
3. Scegli l'interprete Python corretto (l'ambiente virtuale, se ne stai usando uno)
4. Ricarica la finestra di VS Code

#### Problema: VS Code non rileva l'ambiente virtuale
**Sintomi:** È selezionato l'interprete Python errato

**Soluzione:**
1. Assicurati di aver attivato l'ambiente virtuale nel terminale
2. Apri la tavolozza dei comandi ed esegui "Python: Select Interpreter"
3. Seleziona l'interprete dalla `.venv` cartella
4. Controlla la barra di stato (in basso a sinistra) mostra la versione corretta di Python

### PlatformIO (Wio Terminal)

#### Problema: installazione di PlatformIO non riuscita
**Errore:** Vari errori durante l'installazione di PlatformIO

**Soluzione:**
1. Assicurati che VS Code sia aggiornato
2. Installa prima l'estensione/C/C++
3. Riavvia VS Code dopo aver installato PlatformIO
4. Controlla la connessione a Internet (PlatformIO scarica file di grandi dimensioni)

#### Problema: PlatformIO non rileva la scheda
**Sintomi:** Impossibile caricare il codice su Wio Terminal

**Soluzione:**
1. Prova un altro cavo USB (alcuni cavi servono solo per la ricarica)
2. Controlla Gestione dispositivi (Windows) oppure `ls /dev/tty*` (macOS/Linux)
3. Installa o aggiorna i driver USB
4. Prova un'altra porta USB
5. Fai scorrere rapidamente due volte l'interruttore di alimentazione di Wio Terminal per entrare in modalità bootloader

#### Problema: errori di compilazione in PlatformIO
**Errore:** `fatal error: Arduino.h: No such file or directory`

**Soluzione:**
1. Elimina la cartella `.pio` nel progetto
2. Esegui "PlatformIO: Rebuild" dalla tavolozza dei comandi
3. Assicurati che `platformio.ini` abbia la configurazione corretta della scheda:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Librerie Grove

#### Problema: importazione della libreria Grove non riuscita su Raspberry Pi
**Errore:** `ModuleNotFoundError: No module named 'grove'`

**Soluzione:**
1. Reinstalla le librerie Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Se usi un ambiente virtuale, potrebbe essere necessario installare le librerie globalmente o copiarle
3. Verifica che I2C sia abilitato: `sudo raspi-config nonint do_i2c 0`

#### Problema: il sensore Grove non viene rilevato
**Errore:** `IOError: [Errno 121] Remote I/O error`

**Soluzione:**
1. Controlla i collegamenti fisici (assicurati che il cavo Grove sia inserito completamente)
2. Verifica che il sensore sia collegato alla porta corretta (analogica, digitale, I2C, UART)
3. Esegui `i2cdetect -y 1` per verificare se il dispositivo compare sul bus I2C
4. Prova un altro cavo Grove
5. Assicurati che Grove Base Hat sia inserito correttamente nei pin GPIO di Raspberry Pi

---

## Problemi hardware

### Raspberry Pi

#### Problema: Raspberry Pi non si avvia
**Sintomi:** Nessun segnale video, nessuna attività dei LED o schermata arcobaleno

**Soluzione:**
1. **Controlla l'alimentatore:** Usa l'alimentatore USB-C ufficiale da 5 V e 3 A per Pi 4
2. **Problemi con la scheda SD:** 
   - Riformatta la scheda SD e reinstalla Raspberry Pi OS
   - Prova un'altra scheda SD (usa marche consigliate)
   - Assicurati che la scheda SD sia inserita correttamente
3. **Controlla il collegamento HDMI:** Prova entrambe le porte HDMI su Pi 4; usa quella più vicina all'alimentazione

#### Problema: impossibile connettersi a Raspberry Pi tramite SSH
**Sintomi:** Connessione rifiutata o scaduta

**Soluzione:**
1. Abilita SSH:
   - Quando prepari la scheda SD con Raspberry Pi Imager, configura SSH nelle opzioni avanzate
   - Oppure crea un file vuoto denominato `ssh` (senza estensione) nella partizione di avvio
2. Trova l'indirizzo IP di Pi:
   - Controlla i dispositivi connessi al router
   - Usa `ping raspberrypi.local` (se mDNS funziona)
   - Usa strumenti di scansione della rete come `nmap` o Angry IP Scanner
3. Controlla la rete:
   - Assicurati che Pi sia sulla stessa rete del computer
   - Prova una connessione Ethernet anziché Wi-Fi
4. Verifica nome utente/password (predefinito: nome utente `pi`, password `raspberry`)

#### Problema: Grove Base Hat non viene riconosciuto
**Sintomi:** Sensori non funzionanti, errori I2C

**Soluzione:**
1. Assicurati che Base Hat sia inserito correttamente su tutti i pin GPIO
2. Controlla che non ci siano pin piegati su Pi o Base Hat
3. Abilita l'interfaccia I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Verifica che I2C funzioni: `i2cdetect -y 1`

#### Problema: Raspberry Pi è lento
**Sintomi:** Interfaccia utente lenta, risposta lenta

**Soluzione:**
1. Controlla la velocità della scheda SD (usa una scheda di classe 10 o superiore, oppure un SSD tramite USB)
2. Libera spazio su disco: `df -h` per controllare, elimina i file non necessari
3. Riduci la memoria GPU in `raspi-config` se non usi la fotocamera/intensivamente per il display
4. Chiudi le applicazioni non necessarie
5. Se usi Pi 3 o versioni precedenti, valuta l'aggiornamento a Pi 4 con più RAM

### Wio Terminal

#### Problema: lo schermo di Wio Terminal rimane vuoto
**Sintomi:** Nessuna immagine dopo il caricamento del codice

**Soluzione:**
1. Controlla che il codice inizializzi il display (TFT_eSPI libreria)
2. Aggiorna il firmware di Wio Terminal da [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Aggiungi il codice di inizializzazione del display:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Prova a caricare uno sketch di esempio da PlatformIO per verificare l'hardware

#### Problema: il Wi-Fi non funziona su Wio Terminal
**Sintomi:** Impossibile connettersi al Wi-Fi, errori di rete

**Soluzione:**
1. **Aggiorna il firmware Wi-Fi:** Segui la [guida all'aggiornamento del firmware Wi-Fi di Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Controlla le credenziali Wi-Fi:** Assicurati che SSID e password siano corretti
3. **Banda Wi-Fi:** Wio Terminal supporta solo il Wi-Fi a 2,4 GHz (non a 5 GHz)
4. **Potenza del segnale:** Avvicinati al router
5. **Impostazioni del router:** Alcune reti aziendali/WPA-Enterprise potrebbero non funzionare

#### Problema: Wio Terminal non viene riconosciuto dal computer
**Sintomi:** Dispositivo USB non rilevato

**Soluzione:**
1. **Prova un altro cavo USB:** Usa un cavo dati, non un cavo solo per la ricarica
2. **Entra in modalità bootloader:** Fai scorrere rapidamente l'interruttore di alimentazione verso il basso due volte
   - Il LED blu dovrebbe lampeggiare e il dispositivo dovrebbe comparire come "Arduino" in Gestione dispositivi
3. **Installa i driver (Windows):**
   - Scarica e installa [il driver USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Prova un'altra porta USB:** Evita gli hub USB e collega il dispositivo direttamente
5. **Aggiorna i driver USB di sistema**

#### Problema: i sensori non funzionano su Wio Terminal
**Sintomi:** I sensori Grove non restituiscono dati

**Soluzione:**
1. Controlla i collegamenti dei cavi Grove
2. Verifica di usare la porta Grove corretta (sinistra o destra)
3. Includi le librerie corrette per il sensore
4. Controlla i requisiti di alimentazione del sensore
5. Prova il sensore con il codice di esempio della libreria

### Dispositivo virtuale (CounterFit)

#### Problema: l'app CounterFit non si avvia
**Errore:** Vari errori Python all'avvio di CounterFit

**Soluzione:**
1. Assicurati che l'ambiente virtuale sia attivato
2. Installa/reinstalla CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Controlla che la porta 5000 non sia già in uso:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Termina il processo che usa la porta 5000 oppure usa un'altra porta:
   ```bash
   counterfit --port 5001
   ```

#### Problema: impossibile connettersi a CounterFit dal codice
**Errore:** Connessione rifiutata o scaduta

**Soluzione:**
1. Verifica che CounterFit sia in esecuzione: apri il browser all'indirizzo `http://127.0.0.1:5000`
2. Controlla che l'URL di connessione nel codice corrisponda all'indirizzo di CounterFit
3. Assicurati che il firewall non blocchi la connessione
4. Prova a riavviare sia l'app CounterFit sia il codice

#### Problema: i sensori non compaiono in CounterFit
**Sintomi:** I sensori creati non compaiono nell'interfaccia di CounterFit

**Soluzione:**
1. Crea i sensori nell'interfaccia di CounterFit prima di eseguire il codice
2. Aggiorna la pagina del browser
3. Controlla che il tipo di sensore corrisponda a quello previsto dal codice
4. Svuota la cache del browser

---

## Problemi di connettività

### Connessione Wi-Fi

#### Problema: il dispositivo non riesce a connettersi al Wi-Fi
**Sintomi:** Connessione scaduta, autenticazione non riuscita

**Soluzione:**
1. **Controlla SSID e password:** Verifica che le credenziali siano corrette
2. **Banda Wi-Fi:** La maggior parte dei dispositivi IoT supporta solo il Wi-Fi a 2,4 GHz (non a 5 GHz)
3. **Impostazioni del router:**
   - Disattiva l'isolamento AP, se attivo
   - Usa la sicurezza WPA2-PSK (evita WPA3, WEP o reti aperte)
   - Assicurati che DHCP sia abilitato
4. **Reti nascoste:** Se l'SSID è nascosto, potrebbe essere necessario configurarlo esplicitamente
5. **Potenza del segnale:** Avvicina il dispositivo al router
6. **Interferenze:** Altri dispositivi, microonde o pareti possono causare interferenze

#### Problema: la connessione Wi-Fi si interrompe spesso
**Sintomi:** Connettività intermittente

**Soluzione:**
1. Controlla la stabilità del router e valuta di riavviarlo
2. Aggiorna il firmware del dispositivo
3. Usa un IP statico anziché DHCP
4. Riduci la distanza dal router o aggiungi un ripetitore Wi-Fi
5. Controlla che non ci siano interferenze da altri dispositivi
6. Verifica che l'alimentatore sia adeguato (soprattutto per Raspberry Pi)

### Servizi cloud

#### Problema: impossibile connettersi ad Azure IoT Hub
**Errore:** Autenticazione non riuscita, connessione rifiutata

**Soluzione:**
1. **Verifica le credenziali:**
   - Controlla che la stringa di connessione sia corretta
   - Assicurati che non ci siano spazi o interruzioni di riga aggiuntivi nella stringa di connessione
2. **Controlla la registrazione del dispositivo:** Il dispositivo deve essere registrato in IoT Hub
3. **Firewall/proxy:** Assicurati che il traffico MQTT in uscita sulla (porta 8883) o HTTPS sulla (porta 443) sia consentito
4. **Area geografica di IoT Hub:** Assicurati che IoT Hub sia attivo e non si trovi in un'area geografica diversa, causando latenza
5. **Limiti di quota:** Controlla se sono stati superati i limiti del piano gratuito
6. **Verifica la connessione:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problema: Azure Functions non si attiva
**Sintomi:** I messaggi vengono inviati ma la funzione non viene eseguita

**Soluzione:**
1. Controlla che l'app Function sia in esecuzione (non arrestata)
2. Verifica la stringa di connessione nelle impostazioni dell'app Function
3. Controlla i log della funzione nel portale Azure
4. Assicurati che l'endpoint compatibile con Event Hub sia configurato correttamente
5. Verifica che il formato del messaggio corrisponda alle aspettative della funzione
6. Controlla il piano di servizio dell'app Function (a consumo o dedicato)

### MQTT

#### Problema: la connessione MQTT non riesce
**Errore:** Connessione rifiutata, autenticazione non riuscita

**Soluzione:**
1. **Indirizzo del broker:** Verifica che l'URL del broker/e l'indirizzo IP siano corretti
2. **Porta:** Controlla il numero di porta (1883 per connessioni non crittografate, 8883 per TLS)
3. **Autenticazione:** Verifica il nome utente/e la password, se richiesta
4. **TLS/SSL:** Assicurati che i certificati siano validi e attendibili
5. **Firewall:** Controlla che la porta non sia bloccata
6. **Esegui un test con un client MQTT:** Usa MQTT Explorer o mosquitto_pub/sub per eseguire il test

#### Problema: i messaggi MQTT non vengono ricevuti
**Sintomi:** I messaggi vengono pubblicati ma non ricevuti dagli iscritti

**Soluzione:**
1. **Nomi degli argomenti:** Verifica che l'argomento dell'iscritto corrisponda esattamente a quello del mittente
2. **Livello QoS:** Prova QoS 1 o 2 invece di 0
3. **Caratteri jolly:** Verifica che i caratteri jolly negli argomenti siano usati correttamente (`+` per un singolo livello, `#` per più livelli)
4. **Messaggi conservati:** Il mittente può impostare il flag retain per conservare l'ultimo messaggio
5. **Tempistiche di connessione:** Assicurati che l'iscritto si connetta prima della pubblicazione dei messaggi

---

## Problemi con sensori e attuatori

### Sensori Grove

#### Problema: il sensore restituisce valori errati
**Sintomi:** Le letture sono 0, -1 o valori senza senso

**Soluzione:**
1. **Controlla i collegamenti:** Assicurati che il sensore sia collegato correttamente
2. **Porta corretta:** Verifica che il sensore sia collegato al tipo di porta corretto:
   - Sensori analogici → Porte analogiche (A0, A2, A4)
   - Sensori digitali → Porte digitali (D5, D16, D18, ecc.)
   - Sensori I2C → Porte I2C
3. **Calibrazione:** Alcuni sensori richiedono la calibrazione (umidità del suolo, luce)
4. **Riavvia il sensore:** Scollega e ricollega il sensore
5. **Scheda tecnica del sensore:** Controlla le specifiche e i requisiti del sensore

#### Problema: il sensore capacitivo di umidità del suolo indica sempre terreno bagnato
**Sintomi:** Il sensore indica un'umidità elevata anche quando il terreno è asciutto

**Soluzione:**
1. **È necessaria la calibrazione:** I sensori del suolo richiedono la calibrazione:
   - Leggi il valore in aria (valore di riferimento a secco)
   - Leggi il valore in acqua (valore di riferimento a umido)
   - Mappa le letture tra questi valori
2. **Controlla il rivestimento del sensore:** I sensori di umidità possono deteriorarsi se il rivestimento è danneggiato
3. **Posizionamento:** Assicurati che il sensore sia inserito completamente nel terreno

#### Problema: letture errate del sensore di temperatura/e umidità
**Sintomi:** DHT11/DHT22 mostra temperatura o umidità errate

**Soluzione:**
1. **Posizionamento del sensore:** Evita la luce solare diretta, le fonti di calore e le correnti d'aria
2. **Tempo di riscaldamento:** Dopo l'accensione, attendi 2 secondi prima di leggere i dati
3. **Frequenza di lettura:** I sensori DHT richiedono un intervallo tra una lettura e l'altra (almeno 2 secondi)
4. **Controlla la presenza di condensa:** Può influire sulle letture
5. **Qualità del sensore:** Il DHT11 è meno preciso del DHT22

### Fotocamera

#### Problema: la fotocamera non viene rilevata su Raspberry Pi
**Errore:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Soluzione:**
1. **Abilita l'interfaccia della fotocamera:**
   ```bash
   sudo raspi-config
   ```
   Vai a Opzioni interfaccia → Fotocamera → Abilita
2. **Controlla il cavo a nastro:** Assicurati che il cavo della fotocamera sia inserito correttamente
   - Il lato blu è rivolto verso le porte USB su Pi Zero
   - Il lato blu è rivolto dalla parte opposta alle porte USB su Pi 4
3. **Aggiorna il firmware:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Esegui un test della fotocamera:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problema: le immagini della fotocamera sono di scarsa qualità
**Sintomi:** Immagini sfocate, scure o sovraesposte

**Soluzione:**
1. **Messa a fuoco:** Rimuovi la pellicola protettiva dall'obiettivo e regola la messa a fuoco, se possibile
2. **Illuminazione:** Assicurati che l'illuminazione sia adeguata
3. **Impostazioni della fotocamera:** Regola esposizione, ISO e bilanciamento del bianco nel codice
4. **Stabilità:** Tieni ferma la fotocamera e, se necessario, usa un treppiede
5. **Risoluzione:** Non superare la risoluzione massima della fotocamera

### Microfono e altoparlante

#### Problema: nessun ingresso audio/o uscita audio
**Sintomi:** Il microfono non registra, l'altoparlante non riproduce audio

**Soluzione:**
1. **Controlla i collegamenti:** Verifica che i dispositivi audio siano collegati correttamente
2. **Verifica l'hardware:**
   - Altoparlante: `speaker-test -t wav -c 2`
   - Microfono: `arecord -l` per elencare, `arecord test.wav` per registrare
3. **Impostazioni del volume:** Controlla e regola il volume:
   ```bash
   alsamixer
   ```
4. **Seleziona il dispositivo audio:** Specifica il dispositivo audio corretto nel codice
5. **Problemi con i driver:** Aggiorna ALSA o reinstalla i driver audio

#### Problema: la scheda ReSpeaker non funziona
**Sintomi:** Il dispositivo audio non viene rilevato

**Soluzione:**
1. **Installa i driver:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Controlla l'installazione:** `arecord -l` dovrebbe elencare ReSpeaker
3. **Aggiorna il firmware:** Alcune versioni di Pi OS richiedono aggiornamenti dei driver
4. **Controlla il collegamento:** Assicurati che la scheda sia collegata correttamente ai pin GPIO

---

## Problemi con l'ambiente di sviluppo

### VS Code

#### Problema: il terminale non attiva automaticamente l'ambiente virtuale
**Sintomi:** Il terminale si apre, ma venv non è attivato

**Soluzione:**
1. **Imposta l'interprete Python:** Tavolozza dei comandi → "Python: Select Interpreter" → Scegli venv
2. **Riavvia VS Code** dopo aver selezionato l'interprete
3. **Controlla le impostazioni:** In `settings.json`aggiungi:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problema: il codice non viene eseguito sul dispositivo
**Sintomi:** Il codice viene eseguito, ma sul dispositivo non succede nulla

**Soluzione:**
1. **Verifica che il codice sia stato salvato** (controlla il puntino sulla scheda del file)
2. **Controlla quale versione di Python è in esecuzione:** `which python` oppure `where python`
3. **Per Wio Terminal:** Assicurati che il codice sia caricato tramite PlatformIO (fai clic sul pulsante di caricamento)
4. **Per Raspberry Pi:** Collegati al Pi tramite SSH ed esegui lì il codice
5. **Controlla la finestra di output** per individuare eventuali errori

#### Problema: IntelliSense non mostra le funzioni della libreria
**Sintomi:** Nessun completamento automatico per i moduli importati

**Soluzione:**
1. Assicurati che la libreria sia installata nell'ambiente corrente
2. Ricarica la finestra di VS Code
3. Verifica che l'interprete Python sia quello corretto
4. Installa gli stub dei tipi, se disponibili: `pip install types-<library-name>`

### Ambienti virtuali Python

#### Problema: impossibile creare un ambiente virtuale
**Errore:** `The virtual environment was not created successfully`

**Soluzione:**
1. **Installa il modulo venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: dovrebbe essere incluso con Python
   - Windows: reinstalla Python con tutti i componenti
2. **Controlla l'installazione di Python:** Verifica che Python sia installato correttamente
3. **Usa il percorso completo:** Prova `python3 -m venv .venv` con una chiamata esplicita a python3

#### Problema: i pacchetti vengono installati nella posizione sbagliata
**Sintomi:** Errore di importazione dopo l'installazione del pacchetto

**Soluzione:**
1. **Verifica che venv sia attivato:** Il prompt dei comandi dovrebbe mostrare `(.venv)`
2. **Controlla la posizione di pip:** `which pip` dovrebbe puntare a `.venv/bin/pip`
3. **Reinstalla nell'ambiente venv:** Attiva venv, quindi `pip install <package>`
4. **Non usare sudo con pip** nell'ambiente virtuale

#### Problema: l'ambiente virtuale non è portabile
**Sintomi:** Venv non funziona dopo lo spostamento o su un altro computer

**Soluzione:**
1. **Non spostare gli ambienti venv:** Elimina e ricrea l'ambiente nella nuova posizione
2. **Usa requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Ricrea venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Dipendenze

#### Problema: l'installazione del pacchetto non riesce
**Errore:** Diversi errori di pip durante l'installazione

**Soluzione:**
1. **Aggiorna pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Installa gli strumenti di compilazione:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: installa Visual Studio Build Tools
3. **Controlla la connessione Internet**
4. **Prova un indice di pacchetti diverso:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Installa una versione specifica:** `pip install <package>==<version>`

#### Problema: conflitti tra dipendenze
**Errore:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Soluzione:**
1. **Usa un ambiente virtuale pulito** per ogni progetto
2. **Aggiorna i pacchetti:** `pip install --upgrade <package>`
3. **Controlla i requisiti:** Usa `pip check` per individuare i conflitti
4. **Installa versioni compatibili:** Specifica gli intervalli di versione in requirements.txt

---

## Problemi di prestazioni

### Problema: il codice è lento
**Sintomi:** Ritardi, timeout, mancata risposta

**Soluzione:**
1. **Riduci la frequenza di lettura dei sensori:** Non leggere i sensori troppo spesso
2. **Ottimizza i cicli:** Evita l'attesa attiva, usa sleep() o altre attese
3. **Problemi di memoria:**
   - Chiudi le applicazioni non necessarie
   - Libera spazio di archiviazione
   - Monitora con `top` o `htop` su Pi
4. **Velocità della scheda SD:** Usa una scheda SD più veloce o un SSD per Raspberry Pi
5. **Ritardi di rete:** Usa operazioni asincrone per le chiamate di rete

### Problema: errori di memoria esaurita
**Errore:** `MemoryError` o blocco del sistema

**Soluzione:**
1. **Per Raspberry Pi:**
   - Chiudi le applicazioni non necessarie
   - Aumenta lo spazio di swap
   - Usa un sistema operativo più leggero (versione Lite)
   - Aumenta la RAM (Pi 4 è disponibile con 2,/4/4 o 8 GB di RAM)
2. **Per Wio Terminal:**
   - Riduci le dimensioni dei buffer
   - Usa immagini più piccole
   - Ottimizza l'uso delle stringhe
   - Controlla la presenza di perdite di memoria (memoria non rilasciata)

### Problema: perdita o danneggiamento dei dati
**Sintomi:** Messaggi mancanti, file danneggiati

**Soluzione:**
1. **Problemi con la scheda SD:**
   - Usa schede SD di qualità (evita quelle economiche/e contraffatte)
   - Esegui backup regolari
   - Spegnimento corretto (non scollegare l'alimentazione)
2. **Overflow del buffer:** Aumenta le dimensioni dei buffer nel codice
3. **Affidabilità della rete:** Implementa una logica di nuovi tentativi e la gestione degli errori
4. **Qualità del servizio:** Usa MQTT QoS 1 o 2 per i messaggi importanti

---

## Messaggi di errore comuni

### `ModuleNotFoundError: No module named 'X'`
**Causa:** Pacchetto non installato o ambiente virtuale non attivato

**Soluzione:**
```bash
pip install X
```
Assicurati che l'ambiente virtuale sia attivato per primo.

### `Permission denied` su Linux/macOS
**Causa:** Sono necessari permessi elevati o si è verificato un problema di autorizzazioni sui file

**Soluzione:**
- Per le operazioni di sistema: usa `sudo`
- Per pip: NON usare sudo con venv, attiva prima venv
- Per la porta seriale: aggiungi l'utente al gruppo dialout: `sudo usermod -a -G dialout $USER`, quindi esci/e accedi di nuovo

### `OSError: [Errno 98] Address already in use`
**Causa:** La porta è già in uso da un altro processo

**Soluzione:**
1. Individua il processo che usa la porta: `lsof -i :<port>` oppure `netstat -ano | findstr :<port>`
2. Termina il processo o usa un'altra porta nel codice

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Causa:** La convalida del certificato SSL non riesce

**Soluzione:**
1. Aggiorna i certificati: `pip install --upgrade certifi`
2. Controlla che l'ora di sistema sia corretta: `date`
3. Solo per lo sviluppo (non per la produzione): disabilita la verifica nel codice

### `IndentationError: unexpected indent`
**Causa:** Problemi di indentazione Python (misto di tabulazioni/e spazi)

**Soluzione:**
1. Usa un'indentazione uniforme (Lo standard Python prevede 4 spazi)
2. Configura l'editor per usare gli spazi invece delle tabulazioni
3. VS Code: imposta `"editor.insertSpaces": true` e `"editor.tabSize": 4`

### `UnicodeDecodeError` oppure `UnicodeEncodeError`
**Causa:** Problemi di codifica dei caratteri

**Soluzione:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Richiedere assistenza

Se hai seguito questi passaggi per la risoluzione dei problemi ma continui ad avere difficoltà:

### 1. Consulta le risorse disponibili
- **Documentazione:** Consulta il [README](README.md) e le istruzioni della lezione
- **Guide hardware:** Consulta [hardware.md](hardware.md) per informazioni specifiche sull'hardware
- **Wiki di Seeed Studio:** [Wiki di Seeed Studio](https://wiki.seeedstudio.com/) per i componenti Grove

### 2. Cerca problemi simili
- **Problemi su GitHub:** Cerca tra i [problemi esistenti](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Cerca i messaggi di errore
- **Forum dei dispositivi:** Consulta i forum di Raspberry Pi o Arduino

### 3. Crea un problema su GitHub
Se non riesci a trovare una soluzione:
1. Vai a [Problemi su GitHub](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Fai clic su "New Issue"
3. Fornisci:
   - Una descrizione chiara del problema
   - I passaggi per riprodurlo
   - I messaggi di errore (testo completo)
   - Le versioni/hardware e software
   - Le soluzioni già tentate
   - Screenshot, se pertinenti

### 4. Entra nella community
- **Discord:** [Discord di Microsoft Foundry](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Scrivi segnalazioni di bug efficaci
Una buona segnalazione di bug include:
- **Ambiente:** Sistema operativo, versione di Python, hardware utilizzato
- **Passaggi per riprodurre il problema:** I passaggi esatti che causano il problema
- **Comportamento previsto:** Cosa dovrebbe accadere
- **Comportamento effettivo:** Cosa accade realmente
- **Messaggi di errore:** Testo completo dell'errore, non screenshot
- **Codice:** Esempio minimo di codice che riproduce il problema

---

## Consigli per la prevenzione

### Buone pratiche generali
1. **Fai dei backup:** Backup regolari delle schede SD di lavoro/codice
2. **Documenta le modifiche:** Annota nei commenti ciò che funziona
3. **Controllo delle versioni:** Usa git per tenere traccia delle modifiche al codice
4. **Testa gradualmente:** Prova le piccole modifiche prima di combinarle
5. **Leggi i messaggi di errore:** Spesso indicano esattamente cosa non va
6. **Aggiorna regolarmente:** Mantieni il software/e il firmware aggiornati
7. **Usa componenti di qualità:** Evita i cavi economici/e gli alimentatori economici
8. **Alimentazione stabile:** Usa un alimentatore adeguato (soprattutto per il Pi)

### Flusso di lavoro per lo sviluppo
1. **Inizia con semplicità:** Parti da un esempio di codice funzionante
2. **Una modifica alla volta:** È più facile individuare cosa causa il problema
3. **Fai test frequenti:** Individua i problemi tempestivamente
4. **Mantieni tutto in ordine:** Organizza logicamente i file e il codice
5. **Commenta il codice:** Il te del futuro ti ringrazierà

---

*Questa guida alla risoluzione dei problemi è mantenuta dalla community. Se trovi una soluzione a un problema non elencato qui, considera di [contribuire](CONTRIBUTING.md) per aiutare gli altri!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->