# Ghid de depanare

Acest ghid vă ajută să rezolvați problemele frecvente întâlnite în curriculumul IoT for Beginners. Problemele sunt organizate pe categorii, pentru a facilita navigarea.

## Cuprins

- [Probleme de instalare](#installation-issues)
  - [Instalarea Python](#python-installation)
  - [VS Code și extensii](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Biblioteci Grove](#grove-libraries)
- [Probleme hardware](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Dispozitiv virtual (CounterFit)](#virtual-device-counterfit)
- [Probleme de conectivitate](#connectivity-issues)
  - [Conexiunea Wi-Fi](#wifi-connection)
  - [Servicii cloud](#cloud-services)
  - [MQTT](#mqtt)
- [Probleme cu senzorii și actuatoarele](#sensor-and-actuator-issues)
  - [Senzori Grove](#grove-sensors)
  - [Cameră](#camera)
  - [Microfon și difuzor](#microphone-and-speaker)
- [Probleme cu mediul de dezvoltare](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Medii virtuale Python](#python-virtual-environments)
  - [Dependențe](#dependencies)
- [Probleme de performanță](#performance-issues)
- [Mesaje de eroare frecvente](#common-error-messages)
- [Obținerea ajutorului](#getting-help)

---

## Probleme de instalare

### Instalarea Python

#### Problemă: versiunea Python este prea veche
**Eroare:** `Python 3.6 or higher is required`

**Soluție:**
1. Descărcați cea mai recentă versiune Python 3 de la [python.org](https://www.python.org/downloads/)
2. În timpul instalării pe Windows, bifați „Add Python to PATH”
3. Verificați instalarea:
   ```bash
   python3 --version
   ```

#### Problemă: mai multe versiuni Python provoacă conflicte
**Simptome:** Se execută versiunea greșită de Python, iar pachetele se instalează într-o locație greșită

**Soluție:**
- **Windows:** Folosiți `py -3` în loc de `python` pentru a apela explicit Python 3
- **macOS/Linux:** Folosiți `python3` în loc de `python`
- Creați și folosiți întotdeauna medii virtuale pentru proiecte

#### Problemă: comanda pip nu a fost găsită
**Eroare:** `'pip' is not recognized as an internal or external command`

**Soluție:**
1. Încercați `pip3` în loc de `pip`
2. Sau folosiți `python -m pip` sau `python3 -m pip`
3. Asigurați-vă că Python este adăugat la PATH (reinstalați Python și bifați opțiunea)

### VS Code și extensii

#### Problemă: extensia Pylance nu funcționează
**Simptome:** Fără IntelliSense, completare de cod sau verificare a tipurilor pentru Python

**Soluție:**
1. Deschideți paleta de comenzi din VS Code (`Ctrl+Shift+P` sau `Cmd+Shift+P`)
2. Rulați „Python: Select Interpreter”
3. Alegeți interpretorul Python corect (mediul virtual, dacă folosiți unul)
4. Reîncărcați fereastra VS Code

#### Problemă: VS Code nu detectează mediul virtual
**Simptome:** Este selectat interpretorul Python greșit

**Soluție:**
1. Asigurați-vă că ați activat mediul virtual în terminal
2. Deschideți paleta de comenzi și rulați „Python: Select Interpreter”
3. Selectați interpretorul din folderul `.venv` folder
4. Verificați bara de stare (în colțul din stânga jos) afișează versiunea Python corectă

### PlatformIO (Wio Terminal)

#### Problemă: instalarea PlatformIO eșuează
**Eroare:** Diverse erori în timpul instalării PlatformIO

**Soluție:**
1. Asigurați-vă că VS Code este actualizat
2. Instalați extensia C/C++ mai întâi
3. Reporniți VS Code după instalarea PlatformIO
4. Verificați conexiunea la internet (PlatformIO descarcă fișiere mari)

#### Problemă: PlatformIO nu detectează placa
**Simptome:** Nu se poate încărca codul pe Wio Terminal

**Soluție:**
1. Încercați un alt cablu USB (unele cabluri sunt doar pentru încărcare)
2. Verificați Device Manager (Windows) sau `ls /dev/tty*` (macOS/Linux)
3. Instalați sau actualizați driverele USB
4. Încercați un alt port USB
5. Glisați rapid de două ori întrerupătorul de alimentare de pe Wio Terminal pentru a intra în modul bootloader

#### Problemă: erori de compilare în PlatformIO
**Eroare:** `fatal error: Arduino.h: No such file or directory`

**Soluție:**
1. Ștergeți folderul `.pio` din proiect
2. Rulați „PlatformIO: Rebuild” din paleta de comenzi
3. Asigurați-vă că `platformio.ini` are configurația corectă pentru placă:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Biblioteci Grove

#### Problemă: importul bibliotecii Grove eșuează pe Raspberry Pi
**Eroare:** `ModuleNotFoundError: No module named 'grove'`

**Soluție:**
1. Reinstalați bibliotecile Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Dacă folosiți un mediu virtual, poate fi necesar să instalați bibliotecile la nivel global sau să le copiați
3. Verificați dacă I2C este activat: `sudo raspi-config nonint do_i2c 0`

#### Problemă: senzorul Grove nu este detectat
**Eroare:** `IOError: [Errno 121] Remote I/O error`

**Soluție:**
1. Verificați conexiunile fizice (asigurați-vă că este introdus complet cablul Grove)
2. Verificați dacă senzorul este conectat la portul corect (analogic, digital, I2C, UART)
3. Rulați `i2cdetect -y 1` pentru a vedea dacă dispozitivul apare pe magistrala I2C
4. Încercați un alt cablu Grove
5. Asigurați-vă că Grove Base Hat este fixat corect pe pinii GPIO ai Raspberry Pi

---

## Probleme hardware

### Raspberry Pi

#### Problemă: Raspberry Pi nu pornește
**Simptome:** Fără afișaj, fără activitate LED sau ecran curcubeu

**Soluție:**
1. **Verificați sursa de alimentare:** Folosiți o sursă oficială USB-C de 5 V, 3 A pentru Pi 4
2. **Probleme cu cardul SD:** 
   - Reformatați cardul SD și reinstalați Raspberry Pi OS
   - Încercați un alt card SD (folosiți mărci recomandate)
   - Asigurați-vă că cardul SD este introdus corect
3. **Verificați conexiunea HDMI:** Încercați ambele porturi HDMI de pe Pi 4; folosiți portul HDMI cel mai apropiat de alimentare

#### Problemă: nu vă puteți conecta prin SSH la Raspberry Pi
**Simptome:** Conexiune refuzată sau expirare a timpului de așteptare

**Soluție:**
1. Activați SSH:
   - Când inscripționați cardul SD cu Raspberry Pi Imager, configurați SSH în opțiunile avansate
   - Sau creați un fișier gol numit `ssh` (fără extensie) în partiția boot
2. Găsiți adresa IP a Pi-ului:
   - Verificați dispozitivele conectate la router
   - Folosiți `ping raspberrypi.local` (dacă mDNS funcționează)
   - Folosiți instrumente de scanare a rețelei precum `nmap` sau Angry IP Scanner
3. Verificați rețeaua:
   - Asigurați-vă că Pi este în aceeași rețea cu computerul
   - Încercați o conexiune Ethernet în loc de Wi-Fi
4. Verificați numele de utilizator/parola (implicit: nume de utilizator `pi`, parolă `raspberry`)

#### Problemă: Grove Base Hat nu este recunoscut
**Simptome:** Senzorii nu funcționează, erori I2C

**Soluție:**
1. Asigurați-vă că Base Hat este fixat corect pe toți pinii GPIO
2. Verificați dacă pinii de pe Pi sau Base Hat sunt îndoiți
3. Activați interfața I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Verificați dacă I2C funcționează: `i2cdetect -y 1`

#### Problemă: Raspberry Pi funcționează lent
**Simptome:** Interfață cu întârzieri, răspuns lent

**Soluție:**
1. Verificați viteza cardului SD (folosiți Class 10 sau o clasă superioară ori un SSD prin USB)
2. Eliberați spațiu pe disc: `df -h` pentru a verifica, ștergeți fișierele inutile
3. Reduceți memoria GPU în `raspi-config` dacă nu folosiți camera/intensiv pentru afișare
4. Închideți aplicațiile inutile
5. Luați în considerare trecerea la Pi 4 cu mai multă memorie RAM dacă folosiți Pi 3 sau un model mai vechi

### Wio Terminal

#### Problemă: ecranul Wio Terminal rămâne gol
**Simptome:** Nu apare nimic pe ecran după încărcarea codului

**Soluție:**
1. Verificați dacă codul inițializează ecranul (TFT_eSPI biblioteca)
2. Actualizați firmware-ul Wio Terminal de la [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Adăugați codul de inițializare a ecranului:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Încercați să încărcați exemplul de program din PlatformIO pentru a testa hardware-ul

#### Problemă: Wi-Fi nu funcționează pe Wio Terminal
**Simptome:** Nu se poate conecta la Wi-Fi, erori de rețea

**Soluție:**
1. **Actualizați firmware-ul Wi-Fi:** Urmați ghidul [de actualizare a firmware-ului Wi-Fi pentru Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Verificați datele de conectare la Wi-Fi:** Asigurați-vă că SSID-ul și parola sunt corecte
3. **Bandă Wi-Fi:** Wio Terminal acceptă numai Wi-Fi de 2,4 GHz (nu 5 GHz)
4. **Intensitatea semnalului:** Apropiați-vă de router
5. **Setări ale routerului:** Este posibil ca unele rețele de tip enterprise/WPA-Enterprise să nu funcționeze

#### Problemă: computerul nu recunoaște Wio Terminal
**Simptome:** Dispozitivul USB nu este detectat

**Soluție:**
1. **Încercați un alt cablu USB:** Folosiți un cablu pentru transfer de date, nu unul doar pentru încărcare
2. **Intrați în modul bootloader:** Glisați rapid de două ori în jos întrerupătorul de alimentare
   - LED-ul albastru ar trebui să pulseze, iar dispozitivul să apară ca „Arduino” în Device Manager
3. **Instalați driverele (Windows):**
   - Descărcați și instalați [driverul USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Încercați un alt port USB:** Evitați hub-urile USB; conectați dispozitivul direct
5. **Actualizați driverele USB ale sistemului**

#### Problemă: senzorii nu funcționează pe Wio Terminal
**Simptome:** Senzorii Grove nu furnizează date

**Soluție:**
1. Verificați conexiunile cablului Grove
2. Verificați dacă folosiți portul Grove corect (stânga sau dreapta)
3. Includeți bibliotecile corecte pentru senzor
4. Verificați cerințele de alimentare ale senzorului
5. Testați senzorul cu un exemplu de cod din bibliotecă

### Dispozitiv virtual (CounterFit)

#### Problemă: aplicația CounterFit nu pornește
**Eroare:** Diverse erori Python la pornirea CounterFit

**Soluție:**
1. Asigurați-vă că mediul virtual este activat
2. Instalați/reinstalați CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Verificați dacă portul 5000 nu este deja folosit:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Opriți procesul care folosește portul 5000 sau folosiți alt port:
   ```bash
   counterfit --port 5001
   ```

#### Problemă: codul nu se poate conecta la CounterFit
**Eroare:** Conexiune refuzată sau expirare a timpului de așteptare

**Soluție:**
1. Verificați dacă CounterFit rulează: deschideți browserul la `http://127.0.0.1:5000`
2. Verificați dacă URL-ul conexiunii din cod corespunde adresei CounterFit
3. Asigurați-vă că paravanul de protecție nu blochează conexiunea
4. Încercați să reporniți atât aplicația CounterFit, cât și codul

#### Problemă: senzorii nu apar în CounterFit
**Simptome:** Senzorii creați nu apar în interfața CounterFit

**Soluție:**
1. Creați senzori în interfața CounterFit înainte de a rula codul
2. Reîmprospătați pagina din browser
3. Verificați dacă tipul senzorului corespunde celui așteptat de cod
4. Goliți memoria cache a browserului

---

## Probleme de conectivitate

### Conexiunea Wi-Fi

#### Problemă: dispozitivul nu se poate conecta la Wi-Fi
**Simptome:** Expirarea timpului de așteptare la conectare, autentificare eșuată

**Soluție:**
1. **Verificați SSID-ul și parola:** Verificați dacă datele de autentificare sunt corecte
2. **Bandă Wi-Fi:** Majoritatea dispozitivelor IoT acceptă numai 2,4 GHz (nu 5 GHz)
3. **Setări ale routerului:**
   - Dezactivați izolarea AP dacă este activată
   - Folosiți securitatea WPA2-PSK (evitați WPA3, WEP sau rețelele deschise)
   - Asigurați-vă că DHCP este activat
4. **Rețele ascunse:** Dacă SSID-ul este ascuns, poate fi necesar să îl configurați explicit
5. **Intensitatea semnalului:** Apropiați dispozitivul de router
6. **Interferențe:** Alte dispozitive, cuptoarele cu microunde sau pereții pot provoca interferențe

#### Problemă: conexiunea Wi-Fi se întrerupe frecvent
**Simptome:** Conectivitate intermitentă

**Soluție:**
1. Verificați stabilitatea routerului și luați în considerare repornirea acestuia
2. Actualizați firmware-ul dispozitivului
3. Folosiți o adresă IP statică în loc de DHCP
4. Reduceți distanța față de router sau adăugați un repetor Wi-Fi
5. Verificați dacă există interferențe de la alte dispozitive
6. Verificați dacă sursa de alimentare este suficientă (mai ales pentru Raspberry Pi)

### Servicii cloud

#### Problemă: nu vă puteți conecta la Azure IoT Hub
**Eroare:** Autentificare eșuată, conexiune refuzată

**Soluție:**
1. **Verificați datele de autentificare:**
   - Verificați dacă șirul de conexiune este corect
   - Asigurați-vă că șirul de conexiune nu conține spații suplimentare sau întreruperi de rând
2. **Verificați înregistrarea dispozitivului:** Dispozitivul trebuie să fie înregistrat în IoT Hub
3. **Paravan de protecție/proxy:** Asigurați-vă că traficul MQTT de ieșire (prin portul 8883) sau HTTPS (prin portul 443) este permis
4. **Regiunea IoT Hub:** Asigurați-vă că IoT Hub rulează și că nu se află într-o altă regiune care provoacă latență
5. **Limite de cotă:** Verificați dacă au fost depășite limitele nivelului gratuit
6. **Testați conexiunea:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problemă: Azure Functions nu se declanșează
**Simptome:** Mesajele sunt trimise, dar funcția nu se execută

**Soluție:**
1. Verificați dacă Function App rulează (nu este oprită)
2. Verificați șirul de conexiune în setările Function App
3. Verificați jurnalele funcției în Azure Portal
4. Asigurați-vă că punctul final compatibil cu Event Hub este configurat corect
5. Verificați dacă formatul mesajului corespunde așteptărilor funcției
6. Verificați planul de servicii Function App (consum versus dedicat)

### MQTT

#### Problemă: conexiunea MQTT eșuează
**Eroare:** Conexiune refuzată, autentificare eșuată

**Soluție:**
1. **Adresa brokerului:** Verificați dacă URL-ul brokerului/și adresa IP sunt corecte
2. **Port:** Verificați numărul portului (1883 pentru conexiuni necriptate, 8883 pentru TLS)
3. **Autentificare:** Verificați numele de utilizator/și parola, dacă este necesară
4. **TLS/SSL:** Asigurați-vă că certificatele sunt valide și de încredere
5. **Paravan de protecție:** Verificați dacă portul nu este blocat
6. **Testați cu un client MQTT:** Folosiți MQTT Explorer sau mosquitto_pub/sub pentru testare

#### Problemă: mesajele MQTT nu sunt primite
**Simptome:** Mesajele sunt publicate, dar nu sunt primite de abonați

**Soluție:**
1. **Numele subiectelor:** Verificați dacă subiectul abonatului corespunde exact cu subiectul publicatorului
2. **Nivelul QoS:** Încercați QoS 1 sau 2 în loc de 0
3. **Caractere wildcard:** Verificați dacă sunt folosite corect caracterele wildcard din subiect (`+` pentru un singur nivel, `#` pentru mai multe niveluri)
4. **Mesaje reținute:** Publicatorul poate seta indicatorul retain pentru a păstra ultimul mesaj
5. **Momentul conectării:** Asigurați-vă că abonatul se conectează înainte de publicarea mesajelor

---

## Probleme cu senzorii și actuatoarele

### Senzori Grove

#### Problemă: senzorul returnează valori incorecte
**Simptome:** Valorile citite sunt 0, -1 sau fără sens

**Soluție:**
1. **Verificați conexiunile:** Asigurați-vă că senzorul este conectat corespunzător
2. **Portul corect:** Verificați dacă senzorul este conectat la tipul corect de port:
   - Senzori analogici → Porturi analogice (A0, A2, A4)
   - Senzori digitali → Porturi digitale (D5, D16, D18 etc.)
   - Senzori I2C → Porturi I2C
3. **Calibrare:** Unii senzori necesită calibrare (umiditatea solului, lumina)
4. **Repornirea alimentării:** Deconectați și reconectați senzorul
5. **Fișa tehnică a senzorului:** Verificați specificațiile și cerințele senzorului

#### Problemă: senzorul capacitiv de umiditate a solului indică mereu umezeală
**Simptome:** Senzorul indică o umiditate ridicată chiar și când solul este uscat

**Soluție:**
1. **Este necesară calibrarea:** Senzorii de sol necesită calibrare:
   - Citiți valoarea în aer (valoarea de referință pentru uscat)
   - Citiți valoarea în apă (valoarea de referință pentru umed)
   - Maparea valorilor între aceste limite
2. **Verificați învelișul senzorului:** Senzorii de umiditate se pot degrada dacă învelișul este deteriorat
3. **Amplasare:** Asigurați-vă că senzorul este introdus complet în sol

#### Problemă: citirile senzorului de temperatură/și umiditate sunt incorecte
**Simptome:** DHT11/DHT22 indică o temperatură sau umiditate incorectă

**Soluție:**
1. **Amplasarea senzorului:** Evitați lumina directă a soarelui, sursele de căldură sau curenții de aer
2. **Timp de încălzire:** Așteptați 2 secunde după pornire înainte de a citi senzorul
3. **Frecvența citirilor:** Senzorii DHT au nevoie de timp între citiri (cel puțin 2 secunde)
4. **Verificați dacă există condens:** Acesta poate afecta citirile
5. **Calitatea senzorului:** DHT11 este mai puțin precis decât DHT22

### Cameră

#### Problemă: camera nu este detectată pe Raspberry Pi
**Eroare:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Soluție:**
1. **Activați interfața camerei:**
   ```bash
   sudo raspi-config
   ```
   Accesați Interface Options → Camera → Enable
2. **Verificați cablul panglică:** Asigurați-vă că cablul camerei este introdus corespunzător
   - Partea albastră este orientată spre porturile USB de pe Pi Zero
   - Partea albastră este orientată în direcția opusă porturilor USB de pe Pi 4
3. **Actualizați firmware-ul:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Testați camera:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problemă: imaginile camerei au o calitate slabă
**Simptome:** Imagini neclare, întunecate sau supraexpuse

**Soluție:**
1. **Focalizare:** Îndepărtați folia protectoare de pe obiectiv și reglați focalizarea, dacă este posibil
2. **Iluminare:** Asigurați-vă că iluminarea este suficientă
3. **Setările camerei:** Reglați expunerea, ISO și balansul de alb în cod
4. **Stabilitate:** Țineți camera nemișcată și folosiți un trepied dacă este necesar
5. **Rezoluție:** Nu depășiți rezoluția maximă a camerei

### Microfon și difuzor

#### Problemă: nu există intrare audio/sau ieșire audio
**Simptome:** Microfonul nu înregistrează, iar difuzorul nu redă sunet

**Soluție:**
1. **Verificați conexiunile:** Verificați dacă dispozitivele audio sunt conectate corespunzător
2. **Testați hardware-ul:**
   - Difuzor: `speaker-test -t wav -c 2`
   - Microfon: `arecord -l` pentru a lista, `arecord test.wav` pentru a înregistra
3. **Setările volumului:** Verificați și reglați volumul:
   ```bash
   alsamixer
   ```
4. **Selectați dispozitivul audio:** Specificați dispozitivul audio corect în cod
5. **Probleme cu driverele:** Actualizați ALSA sau reinstalați driverele audio

#### Problemă: placa ReSpeaker nu funcționează
**Simptome:** Dispozitivul audio nu este detectat

**Soluție:**
1. **Instalați driverele:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Verificați instalarea:** `arecord -l` ar trebui să afișeze ReSpeaker
3. **Actualizați firmware-ul:** Unele versiuni de Pi OS necesită actualizări ale driverelor
4. **Verificați montarea:** Asigurați-vă că placa este conectată corespunzător la pinii GPIO

---

## Probleme cu mediul de dezvoltare

### VS Code

#### Problemă: terminalul nu activează automat mediul virtual
**Simptome:** Terminalul se deschide, dar venv nu este activat

**Soluție:**
1. **Setați interpretorul Python:** Command Palette → „Python: Select Interpreter” → Alegeți venv
2. **Reporniți VS Code** după selectarea interpretorului
3. **Verificați setările:** În `settings.json`, adăugați:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problemă: codul nu rulează pe dispozitiv
**Simptome:** Codul rulează, dar pe dispozitiv nu se întâmplă nimic

**Soluție:**
1. **Verificați dacă ați salvat codul** (verificați punctul de pe fila fișierului)
2. **Verificați ce versiune de Python rulează:** `which python` sau `where python`
3. **Pentru Wio Terminal:** Asigurați-vă că ați încărcat codul prin PlatformIO (faceți clic pe butonul de încărcare)
4. **Pentru Raspberry Pi:** Conectați-vă prin SSH la Pi și rulați codul acolo
5. **Verificați fereastra de ieșire** pentru a vedea erorile

#### Problemă: IntelliSense nu afișează funcțiile bibliotecilor
**Simptome:** Nu există completare automată pentru modulele importate

**Soluție:**
1. Asigurați-vă că biblioteca este instalată în mediul curent
2. Reîncărcați fereastra VS Code
3. Verificați dacă este selectat interpretorul Python corect
4. Instalați stub-uri de tipuri, dacă sunt disponibile: `pip install types-<library-name>`

### Medii virtuale Python

#### Problemă: nu se poate crea un mediu virtual
**Eroare:** `The virtual environment was not created successfully`

**Soluție:**
1. **Instalați modulul venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: ar trebui să fie inclus cu Python
   - Windows: reinstalați Python cu toate componentele
2. **Verificați instalarea Python:** Verificați dacă Python este instalat corespunzător
3. **Folosiți calea completă:** Încercați `python3 -m venv .venv` cu apelul explicit python3

#### Problemă: pachetele sunt instalate în locația greșită
**Simptome:** Eroare de import după instalarea pachetului

**Soluție:**
1. **Verificați dacă venv este activat:** Promptul de comandă ar trebui să afișeze `(.venv)`
2. **Verificați locația pip:** `which pip` ar trebui să indice către `.venv/bin/pip`
3. **Reinstalați în venv:** Activați venv, apoi `pip install <package>`
4. **Nu folosiți sudo cu pip** într-un mediu virtual

#### Problemă: mediul virtual nu este portabil
**Simptome:** Venv nu funcționează după mutare sau pe alt computer

**Soluție:**
1. **Nu mutați mediile venv:** Ștergeți și recreați mediul în noua locație
2. **Folosiți requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Recreați venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Dependențe

#### Problemă: instalarea pachetului eșuează
**Eroare:** Diverse erori pip în timpul instalării

**Soluție:**
1. **Actualizați pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Instalați instrumentele de compilare:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: instalați Visual Studio Build Tools
3. **Verificați conexiunea la internet**
4. **Încercați un alt index de pachete:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Instalați o versiune specifică:** `pip install <package>==<version>`

#### Problemă: conflicte între dependențe
**Eroare:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Soluție:**
1. **Folosiți un mediu virtual nou** pentru fiecare proiect
2. **Actualizați pachetele:** `pip install --upgrade <package>`
3. **Verificați cerințele:** Folosiți `pip check` pentru a găsi conflictele
4. **Instalați versiuni compatibile:** Specificați intervalele de versiuni în requirements.txt

---

## Probleme de performanță

### Problemă: codul rulează lent
**Simptome:** Întârzieri, expirări ale timpului de așteptare, comportament fără răspuns

**Soluție:**
1. **Reduceți frecvența citirii senzorilor:** Nu citiți senzorii prea des
2. **Optimizați buclele:** Evitați așteptarea activă, folosiți sleep() sau întârzieri
3. **Probleme de memorie:**
   - Închideți aplicațiile inutile
   - Eliberați spațiu de stocare
   - Monitorizați cu `top` sau `htop` pe Pi
4. **Viteza cardului SD:** Folosiți un card SD mai rapid sau un SSD pentru Raspberry Pi
5. **Întârzieri de rețea:** Folosiți operații asincrone pentru apelurile de rețea

### Problemă: erori de memorie insuficientă
**Eroare:** `MemoryError` sau blocarea sistemului

**Soluție:**
1. **Pentru Raspberry Pi:**
   - Închideți aplicațiile inutile
   - Măriți spațiul de swap
   - Folosiți un sistem de operare mai ușor (versiunea Lite)
   - Măriți memoria RAM (Pi 4 are opțiuni de 2,/4/4 sau 8 GB)
2. **Pentru Wio Terminal:**
   - Reduceți dimensiunile bufferelor
   - Folosiți imagini mai mici
   - Optimizați utilizarea șirurilor de caractere
   - Verificați dacă există scurgeri de memorie (memorie neeliberată)

### Problemă: pierderea sau coruperea datelor
**Simptome:** Mesaje lipsă, fișiere corupte

**Soluție:**
1. **Probleme cu cardul SD:**
   - Folosiți carduri SD de calitate (evitați cardurile ieftine/și contrafăcute)
   - Faceți copii de rezervă în mod regulat
   - Oprire corectă (nu deconectați alimentarea)
2. **Depășirea bufferului:** Măriți dimensiunile bufferelor în cod
3. **Fiabilitatea rețelei:** Implementați logica de reîncercare și tratarea erorilor
4. **Calitatea serviciului:** Folosiți MQTT QoS 1 sau 2 pentru mesajele importante

---

## Mesaje de eroare frecvente

### `ModuleNotFoundError: No module named 'X'`
**Cauză:** Pachetul nu este instalat sau mediul virtual nu este activat

**Soluție:**
```bash
pip install X
```
Asigurați-vă că activați mai întâi mediul virtual.

### `Permission denied` pe Linux/macOS
**Cauză:** Sunt necesare permisiuni ridicate sau există o problemă cu permisiunile fișierului

**Soluție:**
- Pentru operații de sistem: folosiți `sudo`
- Pentru pip: NU folosiți sudo cu venv; activați mai întâi venv
- Pentru portul serial: adăugați utilizatorul la grupul dialout: `sudo usermod -a -G dialout $USER`, apoi deconectați-vă/și reconectați-vă

### `OSError: [Errno 98] Address already in use`
**Cauză:** Portul este deja folosit de un alt proces

**Soluție:**
1. Găsiți procesul care folosește portul: `lsof -i :<port>` sau `netstat -ano | findstr :<port>`
2. Opriți procesul sau folosiți un alt port în cod

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Cauză:** Validarea certificatului SSL eșuează

**Soluție:**
1. Actualizați certificatele: `pip install --upgrade certifi`
2. Verificați dacă ora sistemului este corectă: `date`
3. Doar pentru dezvoltare (nu pentru producție): dezactivați verificarea în cod

### `IndentationError: unexpected indent`
**Cauză:** Probleme de indentare în Python (amestecarea taburilor/cu spațiile)

**Soluție:**
1. Folosiți o indentare consecventă (4 spații reprezintă standardul Python)
2. Configurați editorul să folosească spații în loc de taburi
3. În VS Code: setați `"editor.insertSpaces": true` și `"editor.tabSize": 4`

### `UnicodeDecodeError` sau `UnicodeEncodeError`
**Cauză:** Probleme de codificare a caracterelor

**Soluție:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Obțineți ajutor

Dacă ați încercat acești pași de depanare și problema persistă:

### 1. Verificați resursele existente
- **Documentație:** Consultați [README](README.md) și instrucțiunile lecției
- **Ghiduri hardware:** Consultați [hardware.md](hardware.md) pentru informații specifice hardware-ului
- **Wiki-ul Seeed Studio:** [Wiki-ul Seeed Studio](https://wiki.seeedstudio.com/) pentru componente Grove

### 2. Căutați probleme similare
- **Probleme pe GitHub:** Căutați în [problemele existente](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Căutați mesajele de eroare
- **Forumuri pentru dispozitive:** Consultați forumurile Raspberry Pi sau Arduino

### 3. Creați o problemă pe GitHub
Dacă nu găsiți o soluție:
1. Accesați [Probleme pe GitHub](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Faceți clic pe „New Issue”
3. Furnizați:
   - O descriere clară a problemei
   - Pașii pentru reproducerea problemei
   - Mesajele de eroare (textul complet)
   - Versiunile hardware/și software
   - Ce ați încercat deja
   - Capturi de ecran, dacă sunt relevante

### 4. Alăturați-vă comunității
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Furnizați rapoarte de erori utile
Un raport de eroare bun include:
- **Mediu:** Sistemul de operare, versiunea Python, hardware-ul folosit
- **Pași pentru reproducerea problemei:** Pașii exacți care provoacă problema
- **Comportamentul așteptat:** Ce ar trebui să se întâmple
- **Comportamentul efectiv:** Ce se întâmplă de fapt
- **Mesaje de eroare:** Textul complet al erorii, nu capturi de ecran
- **Cod:** Exemplu minimal de cod care reproduce problema

---

## Sfaturi pentru prevenire

### Bune practici generale
1. **Păstrați copii de rezervă:** Copii de rezervă regulate ale cardurilor SD funcționale/cod
2. **Documentați modificările:** Notați în comentarii ce funcționează
3. **Controlul versiunilor:** Folosiți git pentru a urmări modificările codului
4. **Testați incremental:** Testați modificările mici înainte de a le combina
5. **Citiți mesajele de eroare:** Adesea, acestea vă spun exact ce nu funcționează
6. **Actualizați periodic:** Mențineți software-ul/și firmware-ul la zi
7. **Folosiți componente de calitate:** Evitați cablurile ieftine/și sursele de alimentare ieftine
8. **Alimentare stabilă:** Folosiți o sursă de alimentare adecvată (mai ales pentru Pi)

### Fluxul de lucru pentru dezvoltare
1. **Începeți simplu:** Începeți cu un exemplu de cod funcțional
2. **O modificare pe rând:** Este mai ușor să găsiți ce nu funcționează
3. **Testați frecvent:** Depistați problemele din timp
4. **Păstrați lucrurile ordonate:** Organizați logic fișierele și codul
5. **Comentați codul:** Sinele vostru din viitor vă va mulțumi

---

*Acest ghid de depanare este întreținut de comunitate. Dacă găsiți o soluție la o problemă care nu este prezentată aici, vă rugăm să luați în considerare [să contribuiți](CONTRIBUTING.md) pentru a-i ajuta pe ceilalți!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->