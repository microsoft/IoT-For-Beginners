# Feilsøkingsveiledning

Denne veiledningen hjelper deg med å løse vanlige problemer når du arbeider med IoT for Beginners-læreplanen. Problemene er organisert etter kategori for enkel navigering.

## Innholdsfortegnelse

- [Installasjonsproblemer](#installation-issues)
  - [Python-installasjon](#python-installation)
  - [VS Code og utvidelser](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove-biblioteker](#grove-libraries)
- [Maskinvareproblemer](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtuell enhet (CounterFit)](#virtual-device-counterfit)
- [Tilkoblingsproblemer](#connectivity-issues)
  - [WiFi-tilkobling](#wifi-connection)
  - [Skytjenester](#cloud-services)
  - [MQTT](#mqtt)
- [Problemer med sensorer og aktuatorer](#sensor-and-actuator-issues)
  - [Grove-sensorer](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon og høyttaler](#microphone-and-speaker)
- [Problemer med utviklingsmiljøet](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Virtuelle Python-miljøer](#python-virtual-environments)
  - [Avhengigheter](#dependencies)
- [Ytelsesproblemer](#performance-issues)
- [Vanlige feilmeldinger](#common-error-messages)
- [Få hjelp](#getting-help)

---

## Installasjonsproblemer

### Python-installasjon

#### Problem: Python-versjonen er for gammel
**Feil:** `Python 3.6 or higher is required`

**Løsning:**
1. Last ned den nyeste Python 3 fra [python.org](https://www.python.org/downloads/)
2. Under installasjonen i Windows merker du av for «Add Python to PATH»
3. Bekreft installasjonen:
   ```bash
   python3 --version
   ```

#### Problem: Flere Python-versjoner skaper konflikter
**Symptomer:** Feil Python-versjon kjøres, eller pakker installeres på feil sted

**Løsning:**
- **Windows:** Bruk `py -3` i stedet for `python` for å starte Python 3 eksplisitt
- **macOS/Linux:** Bruk `python3` i stedet for `python`
- Opprett og bruk alltid virtuelle miljøer for prosjekter

#### Problem: pip-kommandoen ble ikke funnet
**Feil:** `'pip' is not recognized as an internal or external command`

**Løsning:**
1. Prøv `pip3` i stedet for `pip`
2. Eller bruk `python -m pip` eller `python3 -m pip`
3. Sørg for at Python er lagt til i PATH (installer Python på nytt, og merk av for alternativet)

### VS Code og utvidelser

#### Problem: Pylance-utvidelsen fungerer ikke
**Symptomer:** Ingen Python IntelliSense, kodefullføring eller typesjekking

**Løsning:**
1. Åpne kommandopaletten i VS Code (`Ctrl+Shift+P` eller `Cmd+Shift+P`)
2. Kjør «Python: Select Interpreter»
3. Velg riktig Python-tolker (det virtuelle miljøet hvis du bruker et)
4. Last inn VS Code-vinduet på nytt

#### Problem: VS Code finner ikke det virtuelle miljøet
**Symptomer:** Feil Python-tolker er valgt

**Løsning:**
1. Sørg for at du har aktivert det virtuelle miljøet i terminalen
2. Åpne kommandopaletten og kjør «Python: Select Interpreter»
3. Velg tolken fra mappen `.venv` mappe
4. Kontroller statuslinjen (nederst til venstre) viser riktig Python-versjon

### PlatformIO (Wio Terminal)

#### Problem: Installasjonen av PlatformIO mislykkes
**Feil:** Ulike feil under installasjonen av PlatformIO

**Løsning:**
1. Sørg for at VS Code er oppdatert
2. Installer C/C++-utvidelsen først
3. Start VS Code på nytt etter installasjonen av PlatformIO
4. Kontroller internettilkoblingen (PlatformIO laster ned store filer)

#### Problem: PlatformIO finner ikke kortet
**Symptomer:** Kan ikke laste opp kode til Wio Terminal

**Løsning:**
1. Prøv en annen USB-kabel (noen kabler støtter bare lading)
2. Kontroller Enhetsbehandling (Windows) eller `ls /dev/tty*` (macOS/Linux)
3. Installer eller oppdater USB-drivere
4. Prøv en annen USB-port
5. Skyv strømbryteren på Wio Terminal raskt to ganger for å gå til oppstartslastemodus

#### Problem: Kompileringsfeil i PlatformIO
**Feil:** `fatal error: Arduino.h: No such file or directory`

**Løsning:**
1. Slett `.pio` mappen i prosjektet ditt
2. Kjør «PlatformIO: Rebuild» fra kommandopaletten
3. Sørg for at `platformio.ini` har riktig kortkonfigurasjon:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove-biblioteker

#### Problem: Import av Grove-bibliotek mislykkes på Raspberry Pi
**Feil:** `ModuleNotFoundError: No module named 'grove'`

**Løsning:**
1. Installer Grove-bibliotekene på nytt:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Hvis du bruker et virtuelt miljø, må du kanskje installere bibliotekene globalt eller kopiere dem
3. Bekreft at I2C er aktivert: `sudo raspi-config nonint do_i2c 0`

#### Problem: Grove-sensoren blir ikke oppdaget
**Feil:** `IOError: [Errno 121] Remote I/O error`

**Løsning:**
1. Kontroller de fysiske tilkoblingene (sørg for at Grove-kabelen er satt helt inn)
2. Kontroller at sensoren er koblet til riktig port (analog, digital, I2C, UART)
3. Kjør `i2cdetect -y 1` for å se om enheten vises på I2C-bussen
4. Prøv en annen Grove-kabel
5. Sørg for at Grove Base Hat er riktig plassert på GPIO-pinnene på Raspberry Pi

---

## Maskinvareproblemer

### Raspberry Pi

#### Problem: Raspberry Pi starter ikke
**Symptomer:** Ingen visning, ingen LED-aktivitet eller regnbueskjerm

**Løsning:**
1. **Kontroller strømforsyningen:** Bruk en offisiell 5 V 3 A USB-C-strømforsyning til Pi 4
2. **Problemer med SD-kortet:** 
   - Formater SD-kortet på nytt og installer Raspberry Pi OS på nytt
   - Prøv et annet SD-kort (bruk anbefalte merker)
   - Sørg for at SD-kortet er satt riktig inn
3. **Kontroller HDMI-tilkoblingen:** Prøv begge HDMI-portene på Pi 4, og bruk HDMI-porten nærmest strømtilkoblingen

#### Problem: Kan ikke koble til Raspberry Pi via SSH
**Symptomer:** Tilkoblingen avvises eller får tidsavbrudd

**Løsning:**
1. Aktiver SSH:
   - Når du skriver SD-kortet med Raspberry Pi Imager, konfigurerer du SSH i de avanserte alternativene
   - Eller opprett en tom fil med navnet `ssh` (uten filtype) i oppstartspartisjonen
2. Finn IP-adressen til Pi-en:
   - Kontroller de tilkoblede enhetene i ruteren
   - Bruk `ping raspberrypi.local` (hvis mDNS fungerer)
   - Bruk nettverksskanningsverktøy som `nmap` eller Angry IP Scanner
3. Kontroller nettverket:
   - Sørg for at Pi-en er på samme nettverk som datamaskinen
   - Prøv en Ethernet-tilkobling i stedet for WiFi
4. Bekreft brukernavn/passord (standard: brukernavn `pi`, passord `raspberry`)

#### Problem: Grove Base Hat gjenkjennes ikke
**Symptomer:** Sensorer fungerer ikke, I2C-feil

**Løsning:**
1. Sørg for at Base Hat er riktig plassert på alle GPIO-pinnene
2. Se etter bøyde pinner på Pi-en eller Base Hat
3. Aktiver I2C-grensesnittet:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Kontroller at I2C fungerer: `i2cdetect -y 1`

#### Problem: Raspberry Pi kjører sakte
**Symptomer:** Tregt brukergrensesnitt, langsom respons

**Løsning:**
1. Kontroller SD-korthastigheten (bruk Class 10 eller bedre, eller en SSD via USB)
2. Frigjør diskplass: `df -h` for å kontrollere, slett unødvendige filer
3. Reduser GPU-minnet i `raspi-config` hvis du ikke bruker kamera/mye til visning
4. Lukk unødvendige programmer
5. Vurder å oppgradere til Pi 4 med mer RAM hvis du bruker Pi 3 eller eldre

### Wio Terminal

#### Problem: Skjermen på Wio Terminal forblir blank
**Symptomer:** Ingen visning etter at kode er lastet opp

**Løsning:**
1. Kontroller om koden initialiserer skjermen (TFT_eSPI bibliotek)
2. Oppdater fastvaren på Wio Terminal fra [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Legg til kode for initialisering av skjermen:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Prøv å laste opp et eksempelprogram fra PlatformIO for å teste maskinvaren

#### Problem: WiFi fungerer ikke på Wio Terminal
**Symptomer:** Kan ikke koble til WiFi, nettverksfeil

**Løsning:**
1. **Oppdater WiFi-fastvaren:** Følg [veiledningen for oppdatering av WiFi-fastvaren på Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Kontroller WiFi-legitimasjonen:** Sørg for at SSID og passord er riktige
3. **WiFi-bånd:** Wio Terminal støtter bare 2,4 GHz WiFi (ikke 5 GHz)
4. **Signalstyrke:** Flytt nærmere ruteren
5. **Ruterinnstillinger:** Enkelte bedriftsnettverk/WPA-Enterprise-nettverk fungerer kanskje ikke

#### Problem: Datamaskinen gjenkjenner ikke Wio Terminal
**Symptomer:** USB-enheten blir ikke oppdaget

**Løsning:**
1. **Prøv en annen USB-kabel:** Bruk en datakabel, ikke en kabel som bare støtter lading
2. **Gå til oppstartslastemodus:** Skyv strømbryteren raskt ned to ganger
   - Den blå LED-lampen skal pulsere, og enheten vises som «Arduino» i Enhetsbehandling
3. **Installer drivere (Windows):**
   - Last ned og installer [Seeed USB-driver](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Prøv en annen USB-port:** Unngå USB-huber, bruk en direkte tilkobling
5. **Oppdater USB-driverne på systemet**

#### Problem: Sensorer fungerer ikke på Wio Terminal
**Symptomer:** Grove-sensorer sender ikke data

**Løsning:**
1. Kontroller Grove-kabeltilkoblingene
2. Kontroller at du bruker riktig Grove-port (venstre eller høyre)
3. Inkluder riktige biblioteker for sensoren
4. Kontroller sensorens strømkrav
5. Test sensoren med eksempelkode fra biblioteket

### Virtuell enhet (CounterFit)

#### Problem: CounterFit-appen starter ikke
**Feil:** Ulike Python-feil ved oppstart av CounterFit

**Løsning:**
1. Sørg for at det virtuelle miljøet er aktivert
2. Installer/installer CounterFit på nytt:
   ```bash
   pip install CounterFit
   ```
3. Kontroller at port 5000 ikke allerede er i bruk:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Avslutt prosessen som bruker port 5000, eller bruk en annen port:
   ```bash
   counterfit --port 5001
   ```

#### Problem: Kan ikke koble til CounterFit fra koden
**Feil:** Tilkoblingen avvises eller får tidsavbrudd

**Løsning:**
1. Kontroller at CounterFit kjører: Åpne nettleseren på `http://127.0.0.1:5000`
2. Kontroller at tilkoblingsadressen i koden samsvarer med CounterFit-adressen
3. Sørg for at brannmuren ikke blokkerer tilkoblingen
4. Prøv å starte både CounterFit-appen og koden på nytt

#### Problem: Sensorer vises ikke i CounterFit
**Symptomer:** Sensorer som er opprettet, vises ikke i CounterFit-brukergrensesnittet

**Løsning:**
1. Opprett sensorer i CounterFit-brukergrensesnittet før du kjører koden
2. Oppdater nettlesersiden
3. Kontroller at sensortypen samsvarer med det koden forventer
4. Tøm nettleserbufferen

---

## Tilkoblingsproblemer

### WiFi-tilkobling

#### Problem: Enheten kan ikke koble til WiFi
**Symptomer:** Tidsavbrudd for tilkobling, autentisering mislyktes

**Løsning:**
1. **Kontroller SSID og passord:** Kontroller at legitimasjonen er riktig
2. **WiFi-bånd:** De fleste IoT-enheter støtter bare 2,4 GHz (ikke 5 GHz)
3. **Ruterinnstillinger:**
   - Deaktiver AP-isolering hvis den er aktivert
   - Bruk WPA2-PSK-sikkerhet (unngå WPA3, WEP eller åpne nettverk)
   - Sørg for at DHCP er aktivert
4. **Skjulte nettverk:** Hvis SSID-en er skjult, må du kanskje konfigurere den eksplisitt
5. **Signalstyrke:** Flytt enheten nærmere ruteren
6. **Forstyrrelser:** Andre enheter, mikrobølgeovner eller vegger kan forstyrre signalet

#### Problem: WiFi-tilkoblingen faller ofte ut
**Symptomer:** Ustabil tilkobling

**Løsning:**
1. Kontroller at ruteren er stabil, og vurder å starte den på nytt
2. Oppdater fastvaren på enheten
3. Bruk en statisk IP-adresse i stedet for DHCP
4. Reduser avstanden til ruteren, eller legg til en WiFi-forsterker
5. Se etter forstyrrelser fra andre enheter
6. Kontroller at strømforsyningen er tilstrekkelig (særlig for Raspberry Pi)

### Skytjenester

#### Problem: Kan ikke koble til Azure IoT Hub
**Feil:** Autentisering mislyktes, tilkoblingen avvist

**Løsning:**
1. **Bekreft legitimasjonen:**
   - Kontroller at tilkoblingsstrengen er riktig
   - Sørg for at det ikke finnes ekstra mellomrom eller linjeskift i tilkoblingsstrengen
2. **Kontroller enhetsregistreringen:** Enheten må være registrert i IoT Hub
3. **Brannmur/proxy:** Sørg for at utgående MQTT-trafikk (port 8883) eller HTTPS-trafikk (port 443) er tillatt
4. **IoT Hub-region:** Sørg for at IoT Hub kjører og ikke befinner seg i en annen region som gir forsinkelser
5. **Kvotebegrensninger:** Kontroller om grensene for gratisnivået er overskredet
6. **Test tilkoblingen:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problem: Azure Functions utløses ikke
**Symptomer:** Meldinger sendes, men funksjonen kjøres ikke

**Løsning:**
1. Kontroller at Function App kjører (ikke er stoppet)
2. Bekreft tilkoblingsstrengen i innstillingene for Function App
3. Kontroller funksjonsloggene i Azure Portal
4. Sørg for at det kompatible Event Hub-endepunktet er konfigurert riktig
5. Kontroller at meldingsformatet samsvarer med funksjonens forventninger
6. Kontroller tjenesteplanen for Function App (forbruk kontra dedikert)

### MQTT

#### Problem: MQTT-tilkoblingen mislykkes
**Feil:** Tilkobling avvist, autentisering mislyktes

**Løsning:**
1. **Megleradresse:** Kontroller at meglerens URL/og IP-adresse er riktig
2. **Port:** Kontroller portnummeret (1883 for ukryptert, 8883 for TLS)
3. **Autentisering:** Kontroller brukernavn/passord hvis nødvendig
4. **TLS/SSL:** Kontroller at sertifikatene er gyldige og betrodde
5. **Brannmur:** Kontroller at porten ikke er blokkert
6. **Test med en MQTT-klient:** Bruk MQTT Explorer eller mosquitto_pub/sub for å teste

#### Problem: MQTT-meldinger mottas ikke
**Symptomer:** Meldinger publiseres, men mottas ikke av abonnentene

**Løsning:**
1. **Emnenavn:** Kontroller at abonnentens emne samsvarer nøyaktig med utgiverens emne
2. **QoS-nivå:** Prøv QoS 1 eller 2 i stedet for 0
3. **Jokertegn:** Kontroller at emnejokertegn brukes riktig (`+` for ett nivå, `#` for flere nivåer)
4. **Beholdte meldinger:** Utgiveren kan angi retain-flagget for å beholde den siste meldingen
5. **Tilkoblingstidspunkt:** Kontroller at abonnenten kobler seg til før meldingene publiseres

---

## Problemer med sensorer og aktuatorer

### Grove-sensorer

#### Problem: Sensoren returnerer feil verdier
**Symptomer:** Avlesningene er 0, -1 eller meningsløse verdier

**Løsning:**
1. **Kontroller tilkoblingene:** Kontroller at sensoren er riktig tilkoblet
2. **Riktig port:** Kontroller at sensoren er koblet til riktig porttype:
   - Analoge sensorer → analoge porter (A0, A2, A4)
   - Digitale sensorer → digitale porter (D5, D16, D18 osv.)
   - I2C-sensorer → I2C-porter
3. **Kalibrering:** Noen sensorer må kalibreres (jordfuktighet, lys)
4. **Slå strømmen av og på:** Koble fra sensoren og koble den til igjen
5. **Sensorens datablad:** Kontroller sensorens spesifikasjoner og krav

#### Problem: Kapasitiv jordfuktighetssensor viser alltid vått
**Symptomer:** Sensoren viser høy fuktighet selv når jorden er tørr

**Løsning:**
1. **Kalibrering er nødvendig:** Jordsensorer må kalibreres:
   - Les av verdien i luft (tørr referanseverdi)
   - Les av verdien i vann (våt referanseverdi)
   - Skaler avlesningene mellom disse verdiene
2. **Kontroller sensorbelegget:** Fuktighetssensorer kan forringes hvis belegget er skadet
3. **Plassering:** Kontroller at sensoren er satt helt ned i jorden

#### Problem: Temperatur-/og fuktighetssensoren viser feil verdier
**Symptomer:** DHT11/DHT22 viser feil temperatur eller fuktighet

**Løsning:**
1. **Sensorplassering:** Unngå direkte sollys, varmekilder eller luftstrøm
2. **Oppvarmingstid:** Vent 2 sekunder etter at strømmen er slått på før du leser av sensoren
3. **Avlesningsfrekvens:** DHT-sensorer trenger tid mellom avlesningene (minst 2 sekunder)
4. **Kontroller om det er kondens:** Det kan påvirke avlesningene
5. **Sensorkvalitet:** DHT11 er mindre nøyaktig enn DHT22

### Kamera

#### Problem: Kameraet oppdages ikke på Raspberry Pi
**Feil:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Løsning:**
1. **Aktiver kameragrensesnittet:**
   ```bash
   sudo raspi-config
   ```
   Gå til Grensesnittalternativer → Kamera → Aktiver
2. **Kontroller flatkabelen:** Kontroller at kamerakabelen er satt riktig inn
   - Den blå siden skal vende mot USB-portene på Pi Zero
   - Den blå siden skal vende bort fra USB-portene på Pi 4
3. **Oppdater fastvaren:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Test kameraet:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problem: Kamerabildene har dårlig kvalitet
**Symptomer:** Uskarpe, mørke eller utvaskede bilder

**Løsning:**
1. **Fokus:** Fjern beskyttelsesfilmen fra linsen, og juster fokuset hvis det kan justeres
2. **Belysning:** Sørg for tilstrekkelig belysning
3. **Kamerainnstillinger:** Juster eksponering, ISO og hvitbalanse i koden
4. **Stabilitet:** Hold kameraet stødig, og bruk stativ om nødvendig
5. **Oppløsning:** Ikke overskrid kameraets maksimale oppløsning

### Mikrofon og høyttaler

#### Problem: Ingen lydinngang/eller lydutgang
**Symptomer:** Mikrofonen tar ikke opp, høyttaleren spiller ikke av lyd

**Løsning:**
1. **Kontroller tilkoblingene:** Kontroller at lydenhetene er riktig tilkoblet
2. **Test maskinvaren:**
   - Høyttaler: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` for å vise listen, `arecord test.wav` for å ta opp
3. **Voluminnstillinger:** Kontroller og juster volumet:
   ```bash
   alsamixer
   ```
4. **Velg lydenhet:** Angi riktig lydenhet i koden
5. **Driverproblemer:** Oppdater ALSA eller installer lyddriverne på nytt

#### Problem: ReSpeaker-hatten fungerer ikke
**Symptomer:** Lydenheten oppdages ikke

**Løsning:**
1. **Installer drivere:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Kontroller installasjonen:** `arecord -l` skal vise ReSpeaker
3. **Oppdater fastvaren:** Noen versjoner av Pi OS krever driveroppdateringer
4. **Kontroller tilkoblingen:** Kontroller at hatten er riktig koblet til GPIO-pinnene

---

## Problemer med utviklingsmiljøet

### VS Code

#### Problem: Terminalen aktiverer ikke det virtuelle miljøet automatisk
**Symptomer:** Terminalen åpnes, men venv er ikke aktivert

**Løsning:**
1. **Angi Python-tolken:** Kommandopalett → «Python: Select Interpreter» → Velg venv
2. **Start VS Code på nytt** etter at du har valgt tolk
3. **Kontroller innstillingene:** I `settings.json`, legg til:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problem: Koden kjører ikke på enheten
**Symptomer:** Koden kjører, men ingenting skjer på enheten

**Løsning:**
1. **Kontroller at koden er lagret** (se etter prikken på filfanen)
2. **Kontroller hvilken Python-versjon som kjører:** `which python` eller `where python`
3. **For Wio Terminal:** Kontroller at koden er lastet opp via PlatformIO (klikk på opplastingsknappen)
4. **For Raspberry Pi:** Koble til Pi-en via SSH og kjør koden der
5. **Kontroller utdatavinduet** for feil

#### Problem: IntelliSense viser ikke biblioteksfunksjoner
**Symptomer:** Ingen autofullføring for importerte moduler

**Løsning:**
1. Kontroller at biblioteket er installert i det gjeldende miljøet
2. Last VS Code-vinduet inn på nytt
3. Kontroller at riktig Python-tolk er valgt
4. Installer typeskeletter hvis de er tilgjengelige: `pip install types-<library-name>`

### Python-virtuelle miljøer

#### Problem: Kan ikke opprette et virtuelt miljø
**Feil:** `The virtual environment was not created successfully`

**Løsning:**
1. **Installer venv-modulen:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Skal følge med Python
   - Windows: Installer Python på nytt med alle komponentene
2. **Kontroller Python-installasjonen:** Kontroller at Python er riktig installert
3. **Bruk fullstendig bane:** Prøv `python3 -m venv .venv` med et eksplisitt kall til python3

#### Problem: Pakker installeres på feil sted
**Symptomer:** Importfeil etter installasjon av en pakke

**Løsning:**
1. **Kontroller at venv er aktivert:** Kommandoprompten skal vise `(.venv)`
2. **Kontroller pip-plasseringen:** `which pip` skal peke til `.venv/bin/pip`
3. **Installer på nytt i venv:** Aktiver venv, og kjør deretter `pip install <package>`
4. **Ikke bruk sudo med pip** i et virtuelt miljø

#### Problem: Det virtuelle miljøet kan ikke flyttes
**Symptomer:** Venv fungerer ikke etter flytting eller på en annen datamaskin

**Løsning:**
1. **Ikke flytt venv-miljøer:** Slett og opprett på nytt på den nye plasseringen
2. **Bruk requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Opprett venv på nytt:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Avhengigheter

#### Problem: Pakkeinstallasjonen mislykkes
**Feil:** Ulike pip-feil under installasjonen

**Løsning:**
1. **Oppdater pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Installer byggeverktøy:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Installer Visual Studio Build Tools
3. **Kontroller internettilkoblingen**
4. **Prøv en annen pakkekilde:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Installer en bestemt versjon:** `pip install <package>==<version>`

#### Problem: Avhengighetskonflikter
**Feil:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Løsning:**
1. **Bruk et nytt virtuelt miljø** for hvert prosjekt
2. **Oppdater pakkene:** `pip install --upgrade <package>`
3. **Kontroller kravene:** Bruk `pip check` for å finne konflikter
4. **Installer kompatible versjoner:** Angi versjonsintervaller i requirements.txt

---

## Ytelsesproblemer

### Problem: Koden kjører sakte
**Symptomer:** Forsinkelser, tidsavbrudd, manglende respons

**Løsning:**
1. **Reduser sensoravlesningsfrekvensen:** Ikke les av sensorer for ofte
2. **Optimaliser løkker:** Unngå aktiv venting, bruk sleep() eller forsinkelser
3. **Minneproblemer:**
   - Lukk unødvendige programmer
   - Frigjør lagringsplass
   - Overvåk med `top` eller `htop` på Pi
4. **SD-korthastighet:** Bruk et raskere SD-kort eller en SSD til Raspberry Pi
5. **Nettverksforsinkelser:** Bruk asynkrone operasjoner for nettverkskall

### Problem: Feil om at minnet er fullt
**Feil:** `MemoryError` eller at systemet fryser

**Løsning:**
1. **For Raspberry Pi:**
   - Lukk unødvendige programmer
   - Øk swap-plassen
   - Bruk et lettere operativsystem (Lite-versjon)
   - Oppgrader RAM (Pi 4 har alternativer på 2,/4/og 8 GB)
2. **For Wio Terminal:**
   - Reduser bufferstørrelser
   - Bruk mindre bilder
   - Optimaliser bruken av strenger
   - Se etter minnelekkasjer (minne som ikke frigjøres)

### Problem: Tap eller ødeleggelse av data
**Symptomer:** Manglende meldinger, ødelagte filer

**Løsning:**
1. **Problemer med SD-kort:**
   - Bruk SD-kort av god kvalitet (unngå billige/forfalskede kort)
   - Ta regelmessige sikkerhetskopier
   - Slå av på riktig måte (ikke koble fra strømmen)
2. **Bufferoverløp:** Øk bufferstørrelsene i koden
3. **Nettverkspålitelighet:** Implementer logikk for nye forsøk og feilhåndtering
4. **Quality of Service:** Bruk MQTT QoS 1 eller 2 for viktige meldinger

---

## Vanlige feilmeldinger

### `ModuleNotFoundError: No module named 'X'`
**Årsak:** Pakken er ikke installert, eller det virtuelle miljøet er ikke aktivert

**Løsning:**
```bash
pip install X
```
Kontroller at det virtuelle miljøet først er aktivert.

### `Permission denied` på Linux/macOS
**Årsak:** Krever forhøyede tillatelser, eller det er et problem med filtillatelser

**Løsning:**
- For systemoperasjoner: Bruk `sudo`
- For pip: IKKE bruk sudo med venv; aktiver venv først
- For serieporten: Legg brukeren til i dialout-gruppen: `sudo usermod -a -G dialout $USER`, og logg deretter ut/og inn igjen

### `OSError: [Errno 98] Address already in use`
**Årsak:** Porten brukes allerede av en annen prosess

**Løsning:**
1. Finn prosessen som bruker porten: `lsof -i :<port>` eller `netstat -ano | findstr :<port>`
2. Avslutt prosessen, eller bruk en annen port i koden

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Årsak:** Validering av SSL-sertifikatet mislykkes

**Løsning:**
1. Oppdater sertifikatene: `pip install --upgrade certifi`
2. Kontroller at systemklokken viser riktig tid: `date`
3. Kun for utvikling (ikke produksjon): Deaktiver validering i koden

### `IndentationError: unexpected indent`
**Årsak:** Problemer med innrykk i Python (blanding av tabulatorer/og mellomrom)

**Løsning:**
1. Bruk konsekvent innrykk (4 mellomrom er standard i Python)
2. Konfigurer redigeringsprogrammet til å bruke mellomrom i stedet for tabulatorer
3. VS Code: Angi `"editor.insertSpaces": true` og `"editor.tabSize": 4`

### `UnicodeDecodeError` eller `UnicodeEncodeError`
**Årsak:** Problemer med tegnkoding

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

## Få hjelp

Hvis du har prøvd disse feilsøkingstrinnene og fortsatt har problemer:

### 1. Se gjennom eksisterende ressurser
- **Dokumentasjon:** Se gjennom [README](README.md) og instruksjonene til leksjonen
- **Maskinvareveiledninger:** Se i [hardware.md](hardware.md) for informasjon om spesifikk maskinvare
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) for Grove-komponenter

### 2. Søk etter lignende problemer
- **GitHub Issues:** Søk i [eksisterende saker](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Søk etter feilmeldinger
- **Enhetsfora:** Se i Raspberry Pi-forumene eller Arduino-forumene

### 3. Opprett en GitHub-sak
Hvis du ikke finner en løsning:
1. Gå til [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Klikk på «New Issue»
3. Oppgi:
   - En tydelig beskrivelse av problemet
   - Trinn for å gjenskape problemet
   - Feilmeldinger (fullstendig tekst)
   - Maskinvare-/og programvareversjoner
   - Hva du allerede har prøvd
   - Skjermbilder hvis relevant

### 4. Bli med i fellesskapet
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Skriv gode feilrapporter
En god feilrapport inneholder:
- **Miljø:** Operativsystem, Python-versjon, brukt maskinvare
- **Trinn for å gjenskape problemet:** Nøyaktige trinn som fører til problemet
- **Forventet virkemåte:** Hva som skal skje
- **Faktisk virkemåte:** Hva som faktisk skjer
- **Feilmeldinger:** Fullstendig feiltekst, ikke skjermbilder
- **Kode:** Minimalt kodeeksempel som gjenskaper problemet

---

## Tips for å forebygge problemer

### Generelle anbefalinger
1. **Ta sikkerhetskopier:** Ta regelmessige sikkerhetskopier av fungerende SD-kort/kode
2. **Dokumenter endringer:** Noter hva som fungerer i kommentarer
3. **Versjonskontroll:** Bruk git til å spore kodeendringer
4. **Test trinnvis:** Test små endringer før du kombinerer dem
5. **Les feilmeldinger:** De forteller ofte nøyaktig hva som er galt
6. **Oppdater jevnlig:** Hold programvaren/og fastvaren oppdatert
7. **Bruk komponenter av god kvalitet:** Unngå billige kabler/og strømforsyninger
8. **Stabil strømforsyning:** Bruk en egnet strømforsyning (særlig til Pi)

### Utviklingsarbeidsflyt
1. **Begynn enkelt:** Begynn med eksempelkode som fungerer
2. **Gjør én endring om gangen:** Det blir enklere å finne hva som skaper problemer
3. **Test ofte:** Oppdag problemer tidlig
4. **Hold det ryddig:** Organiser filer og kode på en logisk måte
5. **Kommenter koden:** Fremtidige deg vil sette pris på det

---

*Denne feilsøkingsveiledningen vedlikeholdes av fellesskapet. Hvis du finner en løsning på et problem som ikke er oppført her, kan du gjerne vurdere å [bidra](CONTRIBUTING.md) for å hjelpe andre!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->