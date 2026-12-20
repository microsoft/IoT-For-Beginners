# Fejlfindingsvejledning

Denne vejledning hjælper dig med at løse almindelige problemer, når du arbejder med IoT for Beginners-læseplanen. Problemerne er organiseret efter kategori, så de er nemme at finde.

## Indholdsfortegnelse

- [Installationsproblemer](#installation-issues)
  - [Installation af Python](#python-installation)
  - [VS Code og udvidelser](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove-biblioteker](#grove-libraries)
- [Hardwareproblemer](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtuel enhed (CounterFit)](#virtual-device-counterfit)
- [Forbindelsesproblemer](#connectivity-issues)
  - [WiFi-forbindelse](#wifi-connection)
  - [Skytjenester](#cloud-services)
  - [MQTT](#mqtt)
- [Problemer med sensorer og aktuatorer](#sensor-and-actuator-issues)
  - [Grove-sensorer](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon og højttaler](#microphone-and-speaker)
- [Problemer med udviklingsmiljøet](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Virtuelle Python-miljøer](#python-virtual-environments)
  - [Afhængigheder](#dependencies)
- [Ydelsesproblemer](#performance-issues)
- [Almindelige fejlmeddelelser](#common-error-messages)
- [Få hjælp](#getting-help)

---

## Installationsproblemer

### Installation af Python

#### Problem: Python-versionen er for gammel
**Fejl:** `Python 3.6 or higher is required`

**Løsning:**
1. Download den nyeste Python 3 fra [python.org](https://www.python.org/downloads/)
2. Markér "Add Python to PATH" under installationen i Windows
3. Bekræft installationen:
   ```bash
   python3 --version
   ```

#### Problem: Flere Python-versioner skaber konflikter
**Symptomer:** Den forkerte Python-version køres, og pakker installeres på den forkerte placering

**Løsning:**
- **Windows:** Brug `py -3` i stedet for `python` for at starte Python 3 eksplicit
- **macOS/Linux:** Brug `python3` i stedet for `python`
- Opret og brug altid virtuelle miljøer til projekter

#### Problem: Kommandoen pip blev ikke fundet
**Fejl:** `'pip' is not recognized as an internal or external command`

**Løsning:**
1. Prøv `pip3` i stedet for `pip`
2. Eller brug `python -m pip` eller `python3 -m pip`
3. Sørg for, at Python er føjet til PATH (geninstaller Python, og markér indstillingen)

### VS Code og udvidelser

#### Problem: Pylance-udvidelsen fungerer ikke
**Symptomer:** Ingen Python IntelliSense, kodefuldførelse eller typekontrol

**Løsning:**
1. Åbn kommandopaletten i VS Code (`Ctrl+Shift+P` eller `Cmd+Shift+P`)
2. Kør "Python: Select Interpreter"
3. Vælg den korrekte Python-fortolker (det virtuelle miljø, hvis du bruger et)
4. Genindlæs VS Code-vinduet

#### Problem: VS Code registrerer ikke det virtuelle miljø
**Symptomer:** Den forkerte Python-fortolker er valgt

**Løsning:**
1. Sørg for, at du har aktiveret det virtuelle miljø i terminalen
2. Åbn kommandopaletten, og kør "Python: Select Interpreter"
3. Vælg fortolkeren fra mappen `.venv` -mappen
4. Kontrollér statuslinjen (nederst til venstre) viser den korrekte Python-version

### PlatformIO (Wio Terminal)

#### Problem: PlatformIO-installationen mislykkes
**Fejl:** Forskellige fejl under installationen af PlatformIO

**Løsning:**
1. Sørg for, at VS Code er opdateret
2. Installér C/C++-udvidelsen først
3. Genstart VS Code, når du har installeret PlatformIO
4. Kontrollér internetforbindelsen (PlatformIO downloader store filer)

#### Problem: PlatformIO registrerer ikke kortet
**Symptomer:** Kan ikke overføre kode til Wio Terminal

**Løsning:**
1. Prøv et andet USB-kabel (nogle kabler kan kun bruges til opladning)
2. Kontrollér Enhedshåndtering (Windows) eller `ls /dev/tty*` (macOS/Linux)
3. Installér eller opdatér USB-drivere
4. Prøv en anden USB-port
5. Skub hurtigt to gange på afbryderen på Wio Terminal for at gå i bootloader-tilstand

#### Problem: Kompileringsfejl i PlatformIO
**Fejl:** `fatal error: Arduino.h: No such file or directory`

**Løsning:**
1. Slet mappen `.pio` i dit projekt
2. Kør "PlatformIO: Rebuild" fra kommandopaletten
3. Sørg for, at `platformio.ini` har den korrekte konfiguration af kortet:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove-biblioteker

#### Problem: Import af Grove-bibliotek mislykkes på Raspberry Pi
**Fejl:** `ModuleNotFoundError: No module named 'grove'`

**Løsning:**
1. Geninstallér Grove-bibliotekerne:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Hvis du bruger et virtuelt miljø, skal du muligvis installere globalt eller kopiere bibliotekerne
3. Kontrollér, at I2C er aktiveret: `sudo raspi-config nonint do_i2c 0`

#### Problem: Grove-sensoren registreres ikke
**Fejl:** `IOError: [Errno 121] Remote I/O error`

**Løsning:**
1. Kontrollér de fysiske forbindelser (sørg for, at Grove-kablet er sat helt i)
2. Kontrollér, at sensoren er tilsluttet den korrekte port (analog, digital, I2C, UART)
3. Kør `i2cdetect -y 1` for at se, om enheden vises på I2C-bussen
4. Prøv et andet Grove-kabel
5. Sørg for, at Grove Base Hat sidder korrekt på GPIO-benene på Raspberry Pi

---

## Hardwareproblemer

### Raspberry Pi

#### Problem: Raspberry Pi vil ikke starte
**Symptomer:** Intet på skærmen, ingen LED-aktivitet eller regnbueskærm

**Løsning:**
1. **Kontrollér strømforsyningen:** Brug den officielle 5 V, 3 A USB-C-strømforsyning til Pi 4
2. **Problemer med SD-kortet:** 
   - Formatér SD-kortet igen, og geninstallér Raspberry Pi OS
   - Prøv et andet SD-kort (brug anbefalede mærker)
   - Sørg for, at SD-kortet er sat korrekt i
3. **Kontrollér HDMI-forbindelsen:** Prøv begge HDMI-porte på Pi 4, og brug HDMI-porten nærmest strømforsyningen

#### Problem: Kan ikke oprette SSH-forbindelse til Raspberry Pi
**Symptomer:** Forbindelsen afvises eller får timeout

**Løsning:**
1. Aktivér SSH:
   - Når du skriver SD-kortet med Raspberry Pi Imager, skal du konfigurere SSH under de avancerede indstillinger
   - Eller opret en tom fil med navnet `ssh` (uden filtypenavn) på boot-partitionen
2. Find Pi-enhedens IP-adresse:
   - Kontrollér de tilsluttede enheder på routeren
   - Brug `ping raspberrypi.local` (hvis mDNS fungerer)
   - Brug netværksscanningsværktøjer som `nmap` eller Angry IP Scanner
3. Kontrollér netværket:
   - Sørg for, at Pi er på samme netværk som din computer
   - Prøv en Ethernet-forbindelse i stedet for WiFi
4. Kontrollér brugernavn/adgangskode (standard: brugernavn `pi`, adgangskode `raspberry`)

#### Problem: Grove Base Hat genkendes ikke
**Symptomer:** Sensorerne fungerer ikke, I2C-fejl

**Løsning:**
1. Sørg for, at Base Hat sidder korrekt på alle GPIO-ben
2. Kontrollér, om der er bøjede ben på Pi eller Base Hat
3. Aktivér I2C-grænsefladen:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Kontrollér, at I2C fungerer: `i2cdetect -y 1`

#### Problem: Raspberry Pi kører langsomt
**Symptomer:** Grænsefladen hakker, langsom reaktion

**Løsning:**
1. Kontrollér SD-kortets hastighed (brug Class 10 eller bedre, eller en SSD via USB)
2. Frigør diskplads: `df -h` for at kontrollere; slet unødvendige filer
3. Reducer GPU-hukommelsen i `raspi-config` hvis du ikke bruger kameraet/meget til skærmvisning
4. Luk unødvendige programmer
5. Overvej at opgradere til Pi 4 med mere RAM, hvis du bruger Pi 3 eller ældre

### Wio Terminal

#### Problem: Wio Terminal-skærmen forbliver sort
**Symptomer:** Intet vises på skærmen efter overførsel af kode

**Løsning:**
1. Kontrollér, om koden initialiserer skærmen (TFT_eSPI bibliotek)
2. Opdatér firmwaren på Wio Terminal fra [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Tilføj kode til initialisering af skærmen:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Prøv at overføre et eksempelskitse fra PlatformIO for at teste hardwaren

#### Problem: WiFi fungerer ikke på Wio Terminal
**Symptomer:** Kan ikke oprette forbindelse til WiFi, netværksfejl

**Løsning:**
1. **Opdatér WiFi-firmwaren:** Følg vejledningen til [opdatering af WiFi-firmwaren på Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Kontrollér WiFi-legitimationsoplysningerne:** Sørg for, at SSID og adgangskode er korrekte
3. **WiFi-bånd:** Wio Terminal understøtter kun 2,4 GHz WiFi (ikke 5 GHz)
4. **Signalstyrke:** Flyt tættere på routeren
5. **Routerindstillinger:** Nogle virksomhedsnetværk/med WPA-Enterprise fungerer muligvis ikke

#### Problem: Wio Terminal genkendes ikke af computeren
**Symptomer:** USB-enheden registreres ikke

**Løsning:**
1. **Prøv et andet USB-kabel:** Brug et datakabel, ikke et kabel, der kun kan bruges til opladning
2. **Gå i bootloader-tilstand:** Skub hurtigt to gange ned på afbryderen
   - Den blå LED bør pulsere, og enheden vises som "Arduino" i Enhedshåndtering
3. **Installér drivere (Windows):**
   - Download og installér [Seeed USB-driveren](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Prøv en anden USB-port:** Undgå USB-hubs, og tilslut direkte
5. **Opdatér systemets USB-drivere**

#### Problem: Sensorerne fungerer ikke på Wio Terminal
**Symptomer:** Grove-sensorerne leverer ingen data

**Løsning:**
1. Kontrollér Grove-kabelforbindelserne
2. Kontrollér, at du bruger den korrekte Grove-port (venstre eller højre)
3. Medtag de korrekte biblioteker til sensoren
4. Kontrollér sensorens strømkrav
5. Test sensoren med eksempelkode fra biblioteket

### Virtuel enhed (CounterFit)

#### Problem: CounterFit-appen starter ikke
**Fejl:** Forskellige Python-fejl, når CounterFit startes

**Løsning:**
1. Sørg for, at det virtuelle miljø er aktiveret
2. Installér/geninstallér CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Kontrollér, at port 5000 ikke allerede er i brug:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Afslut processen, der bruger port 5000, eller brug en anden port:
   ```bash
   counterfit --port 5001
   ```

#### Problem: Kan ikke oprette forbindelse til CounterFit fra kode
**Fejl:** Forbindelsen afvises eller får timeout

**Løsning:**
1. Kontrollér, at CounterFit kører: Åbn `http://127.0.0.1:5000`
2. i browseren. Kontrollér, at forbindelses-URL'en i koden stemmer overens med CounterFit-adressen
3. Sørg for, at firewallen ikke blokerer forbindelsen
4. Prøv at genstarte både CounterFit-appen og din kode

#### Problem: Sensorer vises ikke i CounterFit
**Symptomer:** Oprettede sensorer vises ikke i CounterFits brugergrænseflade

**Løsning:**
1. Opret sensorer i CounterFits brugergrænseflade, før du kører koden
2. Opdatér browsersiden
3. Kontrollér, at sensortypen stemmer overens med det, koden forventer
4. Ryd browserens cache

---

## Forbindelsesproblemer

### WiFi-forbindelse

#### Problem: Enheden kan ikke oprette forbindelse til WiFi
**Symptomer:** Forbindelsestimeout, godkendelse mislykkedes

**Løsning:**
1. **Kontrollér SSID og adgangskode:** Kontrollér, at legitimationsoplysningerne er korrekte
2. **WiFi-bånd:** De fleste IoT-enheder understøtter kun 2,4 GHz (ikke 5 GHz)
3. **Routerindstillinger:**
   - Deaktiver AP-isolering, hvis den er aktiveret
   - Brug WPA2-PSK-sikkerhed (undgå WPA3, WEP eller åbne netværk)
   - Sørg for, at DHCP er aktiveret
4. **Skjulte netværk:** Hvis SSID'et er skjult, skal du muligvis konfigurere det eksplicit
5. **Signalstyrke:** Flyt enheden tættere på routeren
6. **Interferens:** Andre enheder, mikrobølgeovne eller vægge kan forstyrre

#### Problem: WiFi-forbindelsen afbrydes ofte
**Symptomer:** Ustabil forbindelse

**Løsning:**
1. Kontrollér routerens stabilitet, og overvej at genstarte den
2. Opdatér enhedens firmware
3. Brug en statisk IP i stedet for DHCP
4. Reducer afstanden til routeren, eller tilføj en WiFi-forlænger
5. Kontrollér, om andre enheder skaber interferens
6. Kontrollér, at strømforsyningen er tilstrækkelig (især til Raspberry Pi)

### Skytjenester

#### Problem: Kan ikke oprette forbindelse til Azure IoT Hub
**Fejl:** Godkendelse mislykkedes, forbindelsen afvises

**Løsning:**
1. **Bekræft legitimationsoplysningerne:**
   - Kontrollér, at forbindelsesstrengen er korrekt
   - Sørg for, at der ikke er ekstra mellemrum eller linjeskift i forbindelsesstrengen
2. **Kontrollér enhedsregistreringen:** Enheden skal være registreret i IoT Hub
3. **Firewall/proxy:** Sørg for, at udgående MQTT (port 8883) eller HTTPS (port 443) er tilladt
4. **IoT Hub-region:** Sørg for, at IoT Hub kører og ikke befinder sig i en anden region, der giver forsinkelse
5. **Kvotebegrænsninger:** Kontrollér, om grænserne for det gratis niveau er overskredet
6. **Test forbindelsen:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problem: Azure Functions udløses ikke
**Symptomer:** Meddelelser sendes, men funktionen udføres ikke

**Løsning:**
1. Kontrollér, at Function App kører (ikke er stoppet)
2. Kontrollér forbindelsesstrengen i Function App-indstillingerne
3. Kontrollér funktionslogfilerne i Azure Portal
4. Sørg for, at et Event Hub-kompatibelt slutpunkt er konfigureret korrekt
5. Kontrollér, at meddelelsesformatet stemmer overens med funktionens forventninger
6. Kontrollér Function App-tjenesteplanen (forbrug eller dedikeret)

### MQTT

#### Problem: MQTT-forbindelsen mislykkes
**Fejl:** Forbindelsen afvist, godkendelse mislykkedes

**Løsning:**
1. **Brokeradresse:** Kontrollér, at brokerens URL/IP-adresse er korrekt
2. **Port:** Kontrollér portnummeret (1883 til ukrypteret, 8883 til TLS)
3. **Godkendelse:** Kontrollér brugernavn/adgangskode, hvis påkrævet
4. **TLS/SSL:** Sørg for, at certifikaterne er gyldige og betroede
5. **Firewall:** Kontrollér, at porten ikke er blokeret
6. **Test med MQTT-klient:** Brug MQTT Explorer eller mosquitto_pub/sub til at teste

#### Problem: MQTT-meddelelser modtages ikke
**Symptomer:** Meddelelser publiceres, men modtages ikke af abonnenter

**Løsning:**
1. **Emnenavne:** Kontrollér, at abonnentens emne præcist stemmer overens med udgiverens emne
2. **QoS-niveau:** Prøv QoS 1 eller 2 i stedet for 0
3. **Wildcards:** Kontrollér, at emne-wildcards bruges korrekt (`+` til ét niveau, `#` til flere niveauer)
4. **Bibeholdte meddelelser:** Udgiveren kan angive retain-flaget for at gemme den seneste meddelelse
5. **Forbindelsestiming:** Sørg for, at abonnenten opretter forbindelse, før meddelelser publiceres

---

## Problemer med sensorer og aktuatorer

### Grove-sensorer

#### Problem: Sensoren returnerer forkerte værdier
**Symptomer:** Målingerne er 0, -1 eller meningsløse værdier

**Løsning:**
1. **Kontrollér forbindelserne:** Sørg for, at sensoren er tilsluttet korrekt
2. **Korrekt port:** Kontrollér, at sensoren er tilsluttet den korrekte porttype:
   - Analoge sensorer → analoge porte (A0, A2, A4)
   - Digitale sensorer → digitale porte (D5, D16, D18 osv.)
   - I2C-sensorer → I2C-porte
3. **Kalibrering:** Nogle sensorer skal kalibreres (jordfugtighed, lys)
4. **Sluk og tænd:** Frakobl sensoren, og tilslut den igen
5. **Sensorens datablad:** Kontrollér sensorens specifikationer og krav

#### Problem: Kapacitiv jordfugtighedssensor viser altid vådt
**Symptomer:** Sensoren viser høj fugtighed, selv når jorden er tør

**Løsning:**
1. **Kalibrering nødvendig:** Jordsensorer skal kalibreres:
   - Aflæs værdien i luft (tør referenceværdi)
   - Aflæs værdien i vand (våd referenceværdi)
   - Tilpas målingerne mellem disse værdier
2. **Kontrollér sensorens belægning:** Fugtsensorer kan blive forringet, hvis belægningen beskadiges
3. **Placering:** Sørg for, at sensoren er sat helt ned i jorden

#### Problem: Temperatur-/og fugtighedssensorens målinger er forkerte
**Symptomer:** DHT11/DHT22 viser forkert temperatur eller fugtighed

**Løsning:**
1. **Sensorens placering:** Undgå direkte sollys, varmekilder eller luftstrømme
2. **Opvarmningstid:** Vent 2 sekunder efter tænding, før du aflæser sensoren
3. **Aflæsningshyppighed:** DHT-sensorer skal have tid mellem aflæsninger (mindst 2 sekunder)
4. **Kontrollér for kondens:** Det kan påvirke målingerne
5. **Sensorkvalitet:** DHT11 er mindre nøjagtig end DHT22

### Kamera

#### Problem: Kameraet registreres ikke på Raspberry Pi
**Fejl:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Løsning:**
1. **Aktivér kameraets grænseflade:**
   ```bash
   sudo raspi-config
   ```
   Gå til Interface Options → Camera → Enable
2. **Kontrollér båndkablet:** Sørg for, at kamerakablet er sat korrekt i
   - Den blå side vender mod USB-portene på Pi Zero
   - Den blå side vender væk fra USB-portene på Pi 4
3. **Opdatér firmwaren:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Test kameraet:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problem: Kamerabillederne er af dårlig kvalitet
**Symptomer:** Slørede, mørke eller udvaskede billeder

**Løsning:**
1. **Fokus:** Fjern beskyttelsesfilmen fra linsen, og justér fokus, hvis det er muligt
2. **Belysning:** Sørg for tilstrækkelig belysning
3. **Kameraindstillinger:** Justér eksponering, ISO og hvidbalance i koden
4. **Stabilitet:** Hold kameraet stille, og brug et stativ om nødvendigt
5. **Opløsning:** Overskrid ikke kameraets maksimale opløsning

### Mikrofon og højttaler

#### Problem: Ingen lydindgang/eller lydudgang
**Symptomer:** Mikrofonen optager ikke, og højttaleren afspiller ikke

**Løsning:**
1. **Kontrollér forbindelserne:** Kontrollér, at lydenhederne er tilsluttet korrekt
2. **Test hardwaren:**
   - Højttaler: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` for at vise listen, `arecord test.wav` for at optage
3. **Lydstyrkeindstillinger:** Kontrollér og justér lydstyrken:
   ```bash
   alsamixer
   ```
4. **Vælg lydenhed:** Angiv den korrekte lydenhed i koden
5. **Driverproblemer:** Opdatér ALSA, eller geninstaller lyddriverne

#### Problem: ReSpeaker-hat fungerer ikke
**Symptomer:** Lydenheden registreres ikke

**Løsning:**
1. **Installér drivere:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Kontrollér installationen:** `arecord -l` bør vise ReSpeaker
3. **Opdatér firmwaren:** Nogle versioner af Pi OS kræver driveropdateringer
4. **Kontrollér monteringen:** Sørg for, at hatten er korrekt tilsluttet GPIO-benene

---

## Problemer med udviklingsmiljøet

### VS Code

#### Problem: Terminalen aktiverer ikke automatisk det virtuelle miljø
**Symptomer:** Terminalen åbner, men venv er ikke aktiveret

**Løsning:**
1. **Angiv Python-fortolker:** Command Palette → "Python: Select Interpreter" → Vælg venv
2. **Genstart VS Code** efter valg af fortolker
3. **Kontrollér indstillingerne:** I `settings.json`, tilføj:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problem: Koden kører ikke på enheden
**Symptomer:** Koden kører, men der sker ikke noget på enheden

**Løsning:**
1. **Kontrollér, at koden er gemt** (se prikken på filfanen)
2. **Kontrollér, hvilken Python der kører:** `which python` eller `where python`
3. **For Wio Terminal:** Sørg for, at koden er uploadet via PlatformIO (klik på uploadknappen)
4. **For Raspberry Pi:** Opret SSH-forbindelse til Pi, og kør koden dér
5. **Kontrollér outputvinduet** for fejl

#### Problem: IntelliSense viser ikke biblioteksfunktioner
**Symptomer:** Ingen autofuldførelse for importerede moduler

**Løsning:**
1. Sørg for, at biblioteket er installeret i det aktuelle miljø
2. Genindlæs VS Code-vinduet
3. Kontrollér, at den korrekte Python-fortolker er valgt
4. Installér type-stubs, hvis de findes: `pip install types-<library-name>`

### Virtuelle Python-miljøer

#### Problem: Kan ikke oprette virtuelt miljø
**Fejl:** `The virtual environment was not created successfully`

**Løsning:**
1. **Installér venv-modulet:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Bør være inkluderet med Python
   - Windows: Geninstaller Python med alle komponenter
2. **Kontrollér Python-installationen:** Kontrollér, at Python er installeret korrekt
3. **Brug den fulde sti:** Prøv `python3 -m venv .venv` med et eksplicit kald til python3

#### Problem: Pakker installeres det forkerte sted
**Symptomer:** Importfejl efter installation af en pakke

**Løsning:**
1. **Kontrollér, at venv er aktiveret:** Kommandoprompten bør vise `(.venv)`
2. **Kontrollér pip-placeringen:** `which pip` bør pege på `.venv/bin/pip`
3. **Geninstaller i venv:** Aktivér venv, og kør derefter `pip install <package>`
4. **Brug ikke sudo med pip** i et virtuelt miljø

#### Problem: Det virtuelle miljø kan ikke flyttes
**Symptomer:** Venv fungerer ikke efter flytning eller på en anden computer

**Løsning:**
1. **Flyt ikke venv-miljøer:** Slet og genskab miljøet på den nye placering
2. **Brug requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Genskab venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Afhængigheder

#### Problem: Pakkeinstallation mislykkes
**Fejl:** Forskellige pip-fejl under installation

**Løsning:**
1. **Opdatér pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Installér byggeværktøjer:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Installér Visual Studio Build Tools
3. **Kontrollér internetforbindelsen**
4. **Prøv et andet pakkeregister:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Installér en bestemt version:** `pip install <package>==<version>`

#### Problem: Afhængighedskonflikter
**Fejl:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Løsning:**
1. **Brug et nyt virtuelt miljø** til hvert projekt
2. **Opdatér pakker:** `pip install --upgrade <package>`
3. **Kontrollér kravene:** Brug `pip check` til at finde konflikter
4. **Installér kompatible versioner:** Angiv versionsintervaller i requirements.txt

---

## Ydelsesproblemer

### Problem: Koden kører langsomt
**Symptomer:** Forsinkelser, timeout, manglende respons

**Løsning:**
1. **Reducér hyppigheden af sensoraflæsninger:** Aflæs ikke sensorerne for ofte
2. **Optimér løkker:** Undgå aktiv ventetid, og brug sleep() eller forsinkelser
3. **Hukommelsesproblemer:**
   - Luk unødvendige programmer
   - Frigør lagerplads
   - Overvåg med `top` eller `htop` på Pi
4. **SD-kortets hastighed:** Brug et hurtigere SD-kort eller en SSD til Raspberry Pi
5. **Netværksforsinkelser:** Brug asynkrone operationer til netværkskald

### Problem: Fejl på grund af for lidt hukommelse
**Fejl:** `MemoryError` eller systemet fryser

**Løsning:**
1. **Til Raspberry Pi:**
   - Luk unødvendige programmer
   - Forøg swap-pladsen
   - Brug et lettere operativsystem (Lite-version)
   - Opgradér RAM (Pi 4 fås med 2/4/og 8 GB)
2. **Til Wio Terminal:**
   - Reducér bufferstørrelser
   - Brug mindre billeder
   - Optimér brugen af strenge
   - Kontrollér for hukommelseslækager (hukommelse, der ikke frigives)

### Problem: Datatab eller beskadigede data
**Symptomer:** Manglende meddelelser, beskadigede filer

**Løsning:**
1. **Problemer med SD-kort:**
   - Brug SD-kort af god kvalitet (undgå billige/forfalskede)
   - Regelmæssige sikkerhedskopier
   - Luk systemet korrekt ned (afbryd ikke strømmen)
2. **Bufferoverløb:** Forøg bufferstørrelserne i koden
3. **Netværkets pålidelighed:** Implementér gentagelseslogik og fejlhåndtering
4. **Quality of Service:** Brug MQTT QoS 1 eller 2 til vigtige meddelelser

---

## Almindelige fejlmeddelelser

### `ModuleNotFoundError: No module named 'X'`
**Årsag:** Pakken er ikke installeret, eller det virtuelle miljø er ikke aktiveret

**Løsning:**
```bash
pip install X
```
Sørg for først at aktivere det virtuelle miljø.

### `Permission denied` på Linux/macOS
**Årsag:** Kræver forhøjede tilladelser, eller der er et problem med filtilladelser

**Løsning:**
- Til systemhandlinger: Brug `sudo`
- Til pip: Brug IKKE sudo med venv; aktivér venv først
- Til serielport: Føj brugeren til dialout-gruppen: `sudo usermod -a -G dialout $USER`, og log derefter ud/og ind igen

### `OSError: [Errno 98] Address already in use`
**Årsag:** Porten bruges allerede af en anden proces

**Løsning:**
1. Find processen, der bruger porten: `lsof -i :<port>` eller `netstat -ano | findstr :<port>`
2. Afslut processen, eller brug en anden port i koden

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Årsag:** Validering af SSL-certifikat mislykkes

**Løsning:**
1. Opdatér certifikater: `pip install --upgrade certifi`
2. Kontrollér, at systemtiden er korrekt: `date`
3. Kun til udvikling (ikke produktion): Deaktivér validering i koden

### `IndentationError: unexpected indent`
**Årsag:** Indrykningsproblemer i Python (blanding af tabulatorer/og mellemrum)

**Løsning:**
1. Brug ensartet indrykning (4 mellemrum er standarden i Python)
2. Konfigurér editoren til at bruge mellemrum i stedet for tabulatorer
3. VS Code: Angiv `"editor.insertSpaces": true` og `"editor.tabSize": 4`

### `UnicodeDecodeError` eller `UnicodeEncodeError`
**Årsag:** Problemer med tegnkodning

**Løsning:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Få hjælp

Hvis du har prøvet disse fejlfindingstrin og stadig har problemer:

### 1. Se eksisterende ressourcer
- **Dokumentation:** Gennemgå [README](README.md) og lektionsvejledningen
- **Hardwarevejledninger:** Se [hardware.md](hardware.md) for oplysninger om specifik hardware
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) for Grove-komponenter

### 2. Søg efter lignende problemer
- **GitHub Issues:** Søg efter [eksisterende problemer](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Søg efter fejlmeddelelser
- **Enhedsfora:** Se Raspberry Pi-fora eller Arduino-fora

### 3. Opret et GitHub-issue
Hvis du ikke kan finde en løsning:
1. Gå til [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Klik på "New Issue"
3. Angiv:
   - En tydelig beskrivelse af problemet
   - Trin til at genskabe problemet
   - Fejlmeddelelser (hele teksten)
   - Hardware-/og softwareversioner
   - Hvad du allerede har prøvet
   - Skærmbilleder, hvis det er relevant

### 4. Bliv en del af fællesskabet
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Skriv gode fejlrapporter
En god fejlrapport indeholder:
- **Miljø:** Operativsystem, Python-version, anvendt hardware
- **Trin til at genskabe problemet:** De præcise trin, der forårsager problemet
- **Forventet funktionsmåde:** Hvad der burde ske
- **Faktisk funktionsmåde:** Hvad der rent faktisk sker
- **Fejlmeddelelser:** Den fulde fejltekst, ikke skærmbilleder
- **Kode:** Minimalt kodeeksempel, der genskaber problemet

---

## Tips til forebyggelse

### Generelle anbefalinger
1. **Lav sikkerhedskopier:** Regelmæssige sikkerhedskopier af fungerende SD-kort/kode
2. **Dokumentér ændringer:** Notér i kommentarer, hvad der virker
3. **Versionsstyring:** Brug git til at holde styr på kodeændringer
4. **Test løbende:** Test små ændringer, før du kombinerer dem
5. **Læs fejlmeddelelserne:** De fortæller ofte præcis, hvad der er galt
6. **Opdatér regelmæssigt:** Hold software/firmware opdateret
7. **Brug kvalitetskomponenter:** Undgå billige kabler/strømforsyninger
8. **Stabil strømforsyning:** Brug en passende strømforsyning (især til Pi)

### Udviklingsarbejdsgang
1. **Begynd enkelt:** Begynd med fungerende eksempelkode
2. **Én ændring ad gangen:** Det er nemmere at finde ud af, hvad der går galt
3. **Test ofte:** Opdag problemer tidligt
4. **Hold det ryddeligt:** Organisér filer og kode logisk
5. **Kommentér koden:** Dit fremtidige jeg vil sætte pris på det

---

*Denne fejlfindingsvejledning vedligeholdes af fællesskabet. Hvis du finder en løsning på et problem, der ikke er nævnt her, kan du overveje at [bidrage](CONTRIBUTING.md) for at hjælpe andre!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->