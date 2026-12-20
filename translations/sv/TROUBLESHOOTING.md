# Felsökningsguide

Den här guiden hjälper dig att lösa vanliga problem när du arbetar med läroplanen IoT for Beginners. Problemen är ordnade efter kategori för att göra det enkelt att hitta rätt.

## Innehållsförteckning

- [Installationsproblem](#installation-issues)
  - [Installation av Python](#python-installation)
  - [VS Code och tillägg](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove-bibliotek](#grove-libraries)
- [Hårdvaruproblem](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtuell enhet (CounterFit)](#virtual-device-counterfit)
- [Anslutningsproblem](#connectivity-issues)
  - [WiFi-anslutning](#wifi-connection)
  - [Molntjänster](#cloud-services)
  - [MQTT](#mqtt)
- [Problem med sensorer och ställdon](#sensor-and-actuator-issues)
  - [Grove-sensorer](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon och högtalare](#microphone-and-speaker)
- [Problem med utvecklingsmiljön](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Virtuella Python-miljöer](#python-virtual-environments)
  - [Beroenden](#dependencies)
- [Prestandaproblem](#performance-issues)
- [Vanliga felmeddelanden](#common-error-messages)
- [Få hjälp](#getting-help)

---

## Installationsproblem

### Installation av Python

#### Problem: Python-versionen är för gammal
**Fel:** `Python 3.6 or higher is required`

**Lösning:**
1. Hämta den senaste versionen av Python 3 från [python.org](https://www.python.org/downloads/)
2. Markera "Add Python to PATH" under installationen i Windows
3. Verifiera installationen:
   ```bash
   python3 --version
   ```

#### Problem: Flera Python-versioner orsakar konflikter
**Symptom:** Fel Python-version körs, paket installeras på fel plats

**Lösning:**
- **Windows:** Använd `py -3` i stället för `python` för att uttryckligen anropa Python 3
- **macOS/Linux:** Använd `python3` i stället för `python`
- Skapa och använd alltid virtuella miljöer för projekt

#### Problem: Kommandot pip hittas inte
**Fel:** `'pip' is not recognized as an internal or external command`

**Lösning:**
1. Prova `pip3` i stället för `pip`
2. Eller använd `python -m pip` eller `python3 -m pip`
3. Se till att Python har lagts till i PATH (installera om Python och markera alternativet)

### VS Code och tillägg

#### Problem: Pylance-tillägget fungerar inte
**Symptom:** Ingen Python IntelliSense, kodkomplettering eller typkontroll

**Lösning:**
1. Öppna kommandopaletten i VS Code (`Ctrl+Shift+P` eller `Cmd+Shift+P`)
2. Kör "Python: Select Interpreter"
3. Välj rätt Python-tolk (virtuell miljö om du använder en sådan)
4. Läs in VS Code-fönstret igen

#### Problem: VS Code upptäcker inte den virtuella miljön
**Symptom:** Fel Python-tolk har valts

**Lösning:**
1. Se till att du har aktiverat den virtuella miljön i terminalen
2. Öppna kommandopaletten och kör "Python: Select Interpreter"
3. Välj tolken från mappen `.venv` mapp
4. Kontrollera statusfältet (längst ned till vänster) visar rätt Python-version

### PlatformIO (Wio Terminal)

#### Problem: Installationen av PlatformIO misslyckas
**Fel:** Olika fel under installationen av PlatformIO

**Lösning:**
1. Se till att VS Code är uppdaterat
2. Installera tillägget C/C++ först
3. Starta om VS Code efter installationen av PlatformIO
4. Kontrollera internetanslutningen (PlatformIO hämtar stora filer)

#### Problem: PlatformIO hittar inte kortet
**Symptom:** Det går inte att överföra kod till Wio Terminal

**Lösning:**
1. Prova en annan USB-kabel (vissa kablar kan bara användas för laddning)
2. Kontrollera Enhetshanteraren (Windows) eller `ls /dev/tty*` (macOS/Linux)
3. Installera eller uppdatera USB-drivrutiner
4. Prova en annan USB-port
5. Skjut snabbt två gånger på strömbrytaren på Wio Terminal för att aktivera bootloader-läget

#### Problem: Kompileringsfel i PlatformIO
**Fel:** `fatal error: Arduino.h: No such file or directory`

**Lösning:**
1. Ta bort mappen `.pio` i projektet
2. Kör "PlatformIO: Rebuild" från kommandopaletten
3. Se till att `platformio.ini` har rätt kortkonfiguration:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove-bibliotek

#### Problem: Det går inte att importera Grove-bibliotek på Raspberry Pi
**Fel:** `ModuleNotFoundError: No module named 'grove'`

**Lösning:**
1. Installera om Grove-biblioteken:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Om du använder en virtuell miljö kan du behöva installera biblioteken globalt eller kopiera dem
3. Verifiera att I2C är aktiverat: `sudo raspi-config nonint do_i2c 0`

#### Problem: Grove-sensorn identifieras inte
**Fel:** `IOError: [Errno 121] Remote I/O error`

**Lösning:**
1. Kontrollera de fysiska anslutningarna (se till att Grove-kabeln sitter helt i)
2. Kontrollera att sensorn är ansluten till rätt port (analog, digital, I2C, UART)
3. Kör `i2cdetect -y 1` för att se om enheten visas på I2C-bussen
4. Prova en annan Grove-kabel
5. Se till att Grove Base Hat sitter ordentligt på Raspberry Pi GPIO-stiften

---

## Hårdvaruproblem

### Raspberry Pi

#### Problem: Raspberry Pi startar inte
**Symptom:** Ingen bild, ingen LED-aktivitet eller regnbågsskärm

**Lösning:**
1. **Kontrollera strömförsörjningen:** Använd den officiella USB-C-strömförsörjningen på 5 V, 3 A för Pi 4
2. **Problem med SD-kortet:** 
   - Formatera om SD-kortet och installera om Raspberry Pi OS
   - Prova ett annat SD-kort (använd rekommenderade märken)
   - Se till att SD-kortet sitter ordentligt i
3. **Kontrollera HDMI-anslutningen:** Prova båda HDMI-portarna på Pi 4, använd HDMI-porten närmast strömporten

#### Problem: Det går inte att ansluta till Raspberry Pi via SSH
**Symptom:** Anslutningen nekas eller får en tidsgränsöverskridning

**Lösning:**
1. Aktivera SSH:
   - När du skriver SD-kortet med Raspberry Pi Imager konfigurerar du SSH i de avancerade alternativen
   - Eller skapa en tom fil med namnet `ssh` (inget filnamnstillägg) i startpartitionen
2. Hitta Pi-enhetens IP-adress:
   - Kontrollera de anslutna enheterna i routern
   - Använd `ping raspberrypi.local` (om mDNS fungerar)
   - Använd nätverksskanningsverktyg som `nmap` eller Angry IP Scanner
3. Kontrollera nätverket:
   - Se till att Pi-enheten är i samma nätverk som datorn
   - Prova en Ethernet-anslutning i stället för WiFi
4. Verifiera användarnamn/lösenord (standard: användarnamn `pi`, lösenord `raspberry`)

#### Problem: Grove Base Hat känns inte igen
**Symptom:** Sensorer fungerar inte, I2C-fel

**Lösning:**
1. Se till att Base Hat sitter ordentligt på alla GPIO-stift
2. Kontrollera om det finns böjda stift på Pi-enheten eller Base Hat
3. Aktivera I2C-gränssnittet:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Verifiera att I2C fungerar: `i2cdetect -y 1`

#### Problem: Raspberry Pi körs långsamt
**Symptom:** Trögt gränssnitt, långsam respons

**Lösning:**
1. Kontrollera SD-kortets hastighet (använd klass 10 eller bättre, eller en SSD via USB)
2. Frigör diskutrymme: `df -h` för att kontrollera, ta bort onödiga filer
3. Minska GPU-minnet i `raspi-config` om du inte använder kameran/i stor utsträckning för bildskärmen
4. Stäng onödiga program
5. Överväg att uppgradera till Pi 4 med mer RAM om du använder Pi 3 eller en äldre modell

### Wio Terminal

#### Problem: Skärmen på Wio Terminal förblir tom
**Symptom:** Ingen bild visas efter att koden har överförts

**Lösning:**
1. Kontrollera om koden initierar skärmen (TFT_eSPI bibliotek)
2. Uppdatera den inbyggda programvaran för Wio Terminal från [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Lägg till kod för skärminitialisering:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Prova att överföra en exempelskiss från PlatformIO för att testa maskinvaran

#### Problem: WiFi fungerar inte på Wio Terminal
**Symptom:** Det går inte att ansluta till WiFi, nätverksfel

**Lösning:**
1. **Uppdatera WiFi-programvaran:** Följ [guiden för uppdatering av WiFi-programvaran på Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Kontrollera WiFi-inloggningsuppgifterna:** Se till att SSID och lösenord är korrekta
3. **WiFi-band:** Wio Terminal stöder endast WiFi på 2,4 GHz (inte 5 GHz)
4. **Signalstyrka:** Flytta närmare routern
5. **Routerinställningar:** Vissa företagsnätverk/med WPA-Enterprise kanske inte fungerar

#### Problem: Wio Terminal känns inte igen av datorn
**Symptom:** USB-enheten identifieras inte

**Lösning:**
1. **Prova en annan USB-kabel:** Använd en datakabel, inte en kabel som bara kan användas för laddning
2. **Aktivera bootloader-läget:** Skjut snabbt ned strömbrytaren två gånger
   - Den blå lysdioden ska pulsera och enheten visas som "Arduino" i Enhetshanteraren
3. **Installera drivrutiner (Windows):**
   - Hämta och installera [Seeed USB-drivrutin](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Prova en annan USB-port:** Undvik USB-hubbar, anslut direkt
5. **Uppdatera systemets USB-drivrutiner**

#### Problem: Sensorer fungerar inte på Wio Terminal
**Symptom:** Grove-sensorerna skickar inga data

**Lösning:**
1. Kontrollera Grove-kabelanslutningarna
2. Kontrollera att du använder rätt Grove-port (vänster eller höger)
3. Ta med rätt bibliotek för sensorn
4. Kontrollera sensorns strömkrav
5. Testa sensorn med exempelkod från biblioteket

### Virtuell enhet (CounterFit)

#### Problem: CounterFit-appen startar inte
**Fel:** Olika Python-fel när CounterFit startas

**Lösning:**
1. Se till att den virtuella miljön är aktiverad
2. Installera/installera om CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Kontrollera att port 5000 inte redan används:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Avsluta processen som använder port 5000 eller använd en annan port:
   ```bash
   counterfit --port 5001
   ```

#### Problem: Det går inte att ansluta till CounterFit från koden
**Fel:** Anslutningen nekas eller får en tidsgränsöverskridning

**Lösning:**
1. Kontrollera att CounterFit körs: Öppna webbläsaren på `http://127.0.0.1:5000`
2. Kontrollera att anslutningsadressen i koden stämmer med CounterFit-adressen
3. Se till att brandväggen inte blockerar anslutningen
4. Prova att starta om både CounterFit-appen och koden

#### Problem: Sensorer visas inte i CounterFit
**Symptom:** Skapade sensorer visas inte i CounterFits gränssnitt

**Lösning:**
1. Skapa sensorer i CounterFits gränssnitt innan du kör koden
2. Uppdatera webbläsarsidan
3. Kontrollera att sensortypen stämmer med vad koden förväntar sig
4. Rensa webbläsarens cacheminne

---

## Anslutningsproblem

### WiFi-anslutning

#### Problem: Enheten kan inte ansluta till WiFi
**Symptom:** Anslutningens tidsgräns överskrids, autentiseringen misslyckas

**Lösning:**
1. **Kontrollera SSID och lösenord:** Verifiera att inloggningsuppgifterna är korrekta
2. **WiFi-band:** De flesta IoT-enheter stöder endast 2,4 GHz (inte 5 GHz)
3. **Routerinställningar:**
   - Inaktivera AP-isolering om den är aktiverad
   - Använd WPA2-PSK-säkerhet (undvik WPA3, WEP eller öppna nätverk)
   - Se till att DHCP är aktiverat
4. **Dolda nätverk:** Om SSID är dolt kan du behöva konfigurera det uttryckligen
5. **Signalstyrka:** Flytta enheten närmare routern
6. **Störningar:** Andra enheter, mikrovågsugnar eller väggar kan orsaka störningar

#### Problem: WiFi-anslutningen bryts ofta
**Symptom:** Oregelbunden anslutning

**Lösning:**
1. Kontrollera routerns stabilitet och överväg att starta om den
2. Uppdatera enhetens inbyggda programvara
3. Använd en statisk IP-adress i stället för DHCP
4. Minska avståndet till routern eller lägg till en WiFi-förlängare
5. Kontrollera om andra enheter orsakar störningar
6. Kontrollera att strömförsörjningen är tillräcklig (särskilt för Raspberry Pi)

### Molntjänster

#### Problem: Det går inte att ansluta till Azure IoT Hub
**Fel:** Autentiseringen misslyckades, anslutningen nekas

**Lösning:**
1. **Verifiera inloggningsuppgifterna:**
   - Kontrollera att anslutningssträngen är korrekt
   - Se till att anslutningssträngen inte innehåller extra mellanslag eller radbrytningar
2. **Kontrollera enhetsregistreringen:** Enheten måste vara registrerad i IoT Hub
3. **Brandvägg/proxy:** Se till att utgående MQTT (port 8883) eller HTTPS (port 443) är tillåten
4. **IoT Hub-region:** Se till att IoT Hub körs och inte finns i en annan region som orsakar fördröjning
5. **Kvotgränser:** Kontrollera om gränserna för den kostnadsfria nivån har överskridits
6. **Testa anslutningen:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problem: Azure Functions utlöses inte
**Symptom:** Meddelanden skickas men funktionen körs inte

**Lösning:**
1. Kontrollera att Function App körs (inte har stoppats)
2. Verifiera anslutningssträngen i inställningarna för Function App
3. Kontrollera funktionsloggarna i Azure Portal
4. Se till att en kompatibel Event Hub-slutpunkt är korrekt konfigurerad
5. Verifiera att meddelandeformatet motsvarar funktionens förväntningar
6. Kontrollera Function App-tjänstplanen (förbrukning kontra dedikerad)

### MQTT

#### Problem: MQTT-anslutningen misslyckas
**Fel:** Anslutningen nekades, autentiseringen misslyckades

**Lösning:**
1. **Brokeradress:** Verifiera att broker-URL:en/och IP-adressen är korrekta
2. **Port:** Kontrollera portnumret (1883 för okrypterad anslutning, 8883 för TLS)
3. **Autentisering:** Verifiera användarnamn/och lösenord om det krävs
4. **TLS/SSL:** Kontrollera att certifikaten är giltiga och betrodda
5. **Brandvägg:** Kontrollera att porten inte är blockerad
6. **Testa med en MQTT-klient:** Använd MQTT Explorer eller mosquitto_pub/sub för att testa

#### Problem: MQTT-meddelanden tas inte emot
**Symtom:** Meddelanden publiceras men tas inte emot av prenumeranter

**Lösning:**
1. **Ämnesnamn:** Kontrollera att prenumerantens ämne exakt matchar publicerarens ämne
2. **QoS-nivå:** Prova QoS 1 eller 2 i stället för 0
3. **Jokertecken:** Kontrollera att jokertecken för ämnen används korrekt (`+` för en nivå, `#` för flera nivåer)
4. **Behållna meddelanden:** Utgivaren kan ange retain-flaggan för att behålla det senaste meddelandet
5. **Anslutningstidpunkt:** Kontrollera att prenumeranten ansluter innan meddelanden publiceras

---

## Problem med sensorer och ställdon

### Grove-sensorer

#### Problem: Sensorn returnerar felaktiga värden
**Symtom:** Avläsningarna är 0, -1 eller orimliga värden

**Lösning:**
1. **Kontrollera anslutningarna:** Kontrollera att sensorn är korrekt ansluten
2. **Korrekt port:** Kontrollera att sensorn är ansluten till rätt porttyp:
   - Analoga sensorer → analoga portar (A0, A2, A4)
   - Digitala sensorer → digitala portar (D5, D16, D18 osv.)
   - I2C-sensorer → I2C-portar
3. **Kalibrering:** Vissa sensorer behöver kalibreras (markfuktighet, ljus)
4. **Starta om strömmen:** Koppla från och återanslut sensorn
5. **Sensordatablad:** Kontrollera sensorns specifikationer och krav

#### Problem: Kapacitiv markfuktighetssensor visar alltid vått
**Symtom:** Sensorn visar hög fukthalt även när det är torrt

**Lösning:**
1. **Kalibrering krävs:** Markfuktighetssensorer måste kalibreras:
   - Läs av värdet i luft (torrt basvärde)
   - Läs av värdet i vatten (vått basvärde)
   - Mappa avläsningarna mellan dessa värden
2. **Kontrollera sensorns beläggning:** Fuktsensorer kan försämras om beläggningen skadas
3. **Placering:** Kontrollera att sensorn är helt nedstucken i jorden

#### Problem: Temperatur-/och luftfuktighetssensorn visar felaktiga värden
**Symtom:** DHT11/DHT22 visar fel temperatur eller luftfuktighet

**Lösning:**
1. **Sensorplacering:** Undvik direkt solljus, värmekällor och luftdrag
2. **Uppvärmningstid:** Vänta 2 sekunder efter att sensorn slagits på innan du läser av den
3. **Avläsningsfrekvens:** DHT-sensorer behöver tid mellan avläsningarna (minst 2 sekunder)
4. **Kontrollera om det bildats kondens:** Det kan påverka avläsningarna
5. **Sensorkvalitet:** DHT11 är mindre exakt än DHT22

### Kamera

#### Problem: Kameran identifieras inte på Raspberry Pi
**Fel:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Lösning:**
1. **Aktivera kameragränssnittet:**
   ```bash
   sudo raspi-config
   ```
   Gå till Interface Options → Camera → Enable
2. **Kontrollera bandkabeln:** Kontrollera att kamerakabeln är ordentligt isatt
   - Den blå sidan ska vara vänd mot USB-portarna på Pi Zero
   - Den blå sidan ska vara vänd bort från USB-portarna på Pi 4
3. **Uppdatera den fasta programvaran:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Testa kameran:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problem: Kamerabilderna har dålig kvalitet
**Symtom:** Suddiga, mörka eller urblekta bilder

**Lösning:**
1. **Fokus:** Ta bort skyddsfilmen från linsen och justera fokus om det går
2. **Belysning:** Kontrollera att belysningen är tillräcklig
3. **Kamerainställningar:** Justera exponering, ISO och vitbalans i koden
4. **Stabilitet:** Håll kameran stilla och använd stativ vid behov
5. **Upplösning:** Överskrid inte kamerans högsta upplösning

### Mikrofon och högtalare

#### Problem: Ingen ljudingång/eller ljudutgång
**Symtom:** Mikrofonen spelar inte in, högtalaren spelar inte upp

**Lösning:**
1. **Kontrollera anslutningarna:** Kontrollera att ljudenheterna är korrekt anslutna
2. **Testa maskinvaran:**
   - Högtalare: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` för att lista enheter, `arecord test.wav` för att spela in
3. **Volyminställningar:** Kontrollera och justera volymen:
   ```bash
   alsamixer
   ```
4. **Välj ljudenhet:** Ange rätt ljudenhet i koden
5. **Drivrutinsproblem:** Uppdatera ALSA eller installera om ljuddrivrutinerna

#### Problem: ReSpeaker-hatten fungerar inte
**Symtom:** Ljudenheten identifieras inte

**Lösning:**
1. **Installera drivrutiner:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Kontrollera installationen:** `arecord -l` bör visa ReSpeaker
3. **Uppdatera den fasta programvaran:** Vissa versioner av Pi OS behöver uppdaterade drivrutiner
4. **Kontrollera att den sitter ordentligt:** Kontrollera att hatten är korrekt ansluten till GPIO-stiften

---

## Problem med utvecklingsmiljön

### VS Code

#### Problem: Terminalen aktiverar inte den virtuella miljön automatiskt
**Symtom:** Terminalen öppnas men venv aktiveras inte

**Lösning:**
1. **Ange Python-tolk:** Command Palette → "Python: Select Interpreter" → Välj venv
2. **Starta om VS Code** när du har valt tolk
3. **Kontrollera inställningarna:** I `settings.json`, lägg till:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problem: Koden körs inte på enheten
**Symtom:** Koden körs men ingenting händer på enheten

**Lösning:**
1. **Kontrollera att koden har sparats** (kontrollera punkten på filfliken)
2. **Kontrollera vilken Python som körs:** `which python` eller `where python`
3. **För Wio Terminal:** Kontrollera att koden laddas upp via PlatformIO (klicka på uppladdningsknappen)
4. **För Raspberry Pi:** Anslut till Pi via SSH och kör koden där
5. **Kontrollera utdatafönstret** efter fel

#### Problem: IntelliSense visar inte biblioteksfunktioner
**Symtom:** Ingen automatisk komplettering för importerade moduler

**Lösning:**
1. Kontrollera att biblioteket är installerat i den aktuella miljön
2. Läs in VS Code-fönstret igen
3. Kontrollera att rätt Python-tolk används
4. Installera typstubbar om sådana finns: `pip install types-<library-name>`

### Virtuella Python-miljöer

#### Problem: Det går inte att skapa en virtuell miljö
**Fel:** `The virtual environment was not created successfully`

**Lösning:**
1. **Installera modulen venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Bör ingå i Python
   - Windows: Installera om Python med alla komponenter
2. **Kontrollera Python-installationen:** Kontrollera att Python är korrekt installerat
3. **Använd fullständig sökväg:** Prova `python3 -m venv .venv` med ett uttryckligt anrop till python3

#### Problem: Paket installeras på fel plats
**Symtom:** Importfel efter att ett paket har installerats

**Lösning:**
1. **Kontrollera att venv är aktiverat:** Kommandotolken bör visa `(.venv)`
2. **Kontrollera pip-sökvägen:** `which pip` bör peka på `.venv/bin/pip`
3. **Installera om i venv:** Aktivera venv och kör sedan `pip install <package>`
4. **Använd inte sudo med pip** i den virtuella miljön

#### Problem: Den virtuella miljön är inte portabel
**Symtom:** Venv fungerar inte efter flytt eller på en annan dator

**Lösning:**
1. **Flytta inte venv-miljöer:** Ta bort och återskapa på den nya platsen
2. **Använd requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Återskapa venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Beroenden

#### Problem: Paketinstallationen misslyckas
**Fel:** Olika pip-fel under installationen

**Lösning:**
1. **Uppdatera pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Installera byggverktyg:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Installera Visual Studio Build Tools
3. **Kontrollera internetanslutningen**
4. **Prova ett annat paketindex:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Installera en specifik version:** `pip install <package>==<version>`

#### Problem: Konflikter mellan beroenden
**Fel:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Lösning:**
1. **Använd en ny virtuell miljö** för varje projekt
2. **Uppdatera paketen:** `pip install --upgrade <package>`
3. **Kontrollera kraven:** Använd `pip check` för att hitta konflikter
4. **Installera kompatibla versioner:** Ange versionsintervall i requirements.txt

---

## Prestandaproblem

### Problem: Koden körs långsamt
**Symtom:** Fördröjningar, tidsgränsöverskridanden och bristande respons

**Lösning:**
1. **Minska sensorernas avläsningsfrekvens:** Läs inte av sensorerna för ofta
2. **Optimera loopar:** Undvik aktiv väntan, använd sleep() eller fördröjningar
3. **Minnesproblem:**
   - Stäng onödiga program
   - Frigör lagringsutrymme
   - Övervaka med `top` eller `htop` på Pi
4. **SD-kortets hastighet:** Använd ett snabbare SD-kort eller en SSD till Raspberry Pi
5. **Nätverksfördröjningar:** Använd asynkrona åtgärder för nätverksanrop

### Problem: Slut på minne
**Fel:** `MemoryError` eller att systemet låser sig

**Lösning:**
1. **För Raspberry Pi:**
   - Stäng onödiga program
   - Öka växlingsutrymmet
   - Använd ett lättare operativsystem (Lite-version)
   - Uppgradera RAM-minnet (Pi 4 har alternativ med 2,/4/4 eller 8 GB)
2. **För Wio Terminal:**
   - Minska buffertstorlekarna
   - Använd mindre bilder
   - Optimera användningen av strängar
   - Kontrollera om det finns minnesläckor (minne som inte frigjorts)

### Problem: Dataförlust eller skadade data
**Symtom:** Meddelanden saknas, filer är skadade

**Lösning:**
1. **Problem med SD-kort:**
   - Använd SD-kort av god kvalitet (undvik billiga/förfalskade kort)
   - Säkerhetskopiera regelbundet
   - Stäng av på rätt sätt (dra inte ur strömmen)
2. **Buffertspill:** Öka buffertstorlekarna i koden
3. **Nätverkets tillförlitlighet:** Implementera återförsökslogik och felhantering
4. **Tjänstekvalitet:** Använd MQTT QoS 1 eller 2 för viktiga meddelanden

---

## Vanliga felmeddelanden

### `ModuleNotFoundError: No module named 'X'`
**Orsak:** Paketet är inte installerat eller den virtuella miljön är inte aktiverad

**Lösning:**
```bash
pip install X
```
Kontrollera att den virtuella miljön aktiveras först.

### `Permission denied` på Linux/macOS
**Orsak:** Behörighet på högre nivå krävs eller så är det problem med filbehörigheter

**Lösning:**
- För systemåtgärder: Använd `sudo`
- För pip: Använd INTE sudo med venv, aktivera venv först
- För serieporten: Lägg till användaren i gruppen dialout: `sudo usermod -a -G dialout $USER`, logga sedan ut/och in igen

### `OSError: [Errno 98] Address already in use`
**Orsak:** Porten används redan av en annan process

**Lösning:**
1. Hitta processen som använder porten: `lsof -i :<port>` eller `netstat -ano | findstr :<port>`
2. Avsluta processen eller använd en annan port i koden

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Orsak:** Valideringen av SSL-certifikatet misslyckas

**Lösning:**
1. Uppdatera certifikaten: `pip install --upgrade certifi`
2. Kontrollera att systemtiden är korrekt: `date`
3. Endast för utveckling (inte produktion): Inaktivera verifiering i koden

### `IndentationError: unexpected indent`
**Orsak:** Problem med indrag i Python (blandning av tabbar/och mellanslag)

**Lösning:**
1. Använd konsekvent indrag (4 mellanslag är standard i Python)
2. Konfigurera redigeraren så att den använder mellanslag i stället för tabbar
3. VS Code: Ange `"editor.insertSpaces": true` och `"editor.tabSize": 4`

### `UnicodeDecodeError` eller `UnicodeEncodeError`
**Orsak:** Teckenkodningsproblem

**Lösning:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Få hjälp

Om du har provat de här felsökningsstegen och fortfarande har problem:

### 1. Kontrollera befintliga resurser
- **Dokumentation:** Läs igenom [README](README.md) och lektionsanvisningarna
- **Maskinvaruguider:** Kontrollera [hardware.md](hardware.md) för information om specifik maskinvara
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) för Grove-komponenter

### 2. Sök efter liknande problem
- **GitHub-ärenden:** Sök bland [befintliga ärenden](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Sök efter felmeddelanden
- **Enhetsforum:** Besök Raspberry Pi-forum eller Arduino-forum

### 3. Skapa ett GitHub-ärende
Om du inte hittar någon lösning:
1. Gå till [GitHub-ärenden](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Klicka på "New Issue"
3. Ange:
   - En tydlig beskrivning av problemet
   - Steg för att återskapa problemet
   - Felmeddelanden (hela texten)
   - Maskinvaru-/och programvaruversioner
   - Vad du redan har provat
   - Skärmbilder om det är relevant

### 4. Gå med i gemenskapen
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Skapa bra felrapporter
En bra felrapport innehåller:
- **Miljö:** Operativsystem, Python-version och använd maskinvara
- **Steg för att återskapa problemet:** De exakta stegen som orsakar problemet
- **Förväntat beteende:** Vad som borde hända
- **Faktiskt beteende:** Vad som faktiskt händer
- **Felmeddelanden:** Fullständig feltext, inte skärmbilder
- **Kod:** Minimalt kodexempel som återskapar problemet

---

## Tips för att förebygga problem

### Allmänna rekommendationer
1. **Säkerhetskopiera:** Säkerhetskopiera regelbundet fungerande SD-kort/kod
2. **Dokumentera ändringar:** Anteckna i kommentarer vad som fungerar
3. **Versionshantering:** Använd git för att spåra kodändringar
4. **Testa stegvis:** Testa små ändringar innan du kombinerar dem
5. **Läs felmeddelanden:** De talar ofta om exakt vad som är fel
6. **Uppdatera regelbundet:** Håll programvara/och fast programvara uppdaterade
7. **Använd komponenter av hög kvalitet:** Undvik billiga kablar/och strömförsörjningar
8. **Stabil strömförsörjning:** Använd en lämplig strömförsörjning (särskilt för Pi)

### Utvecklingsarbetsflöde
1. **Börja enkelt:** Börja med fungerande exempelkod
2. **En ändring i taget:** Det blir lättare att hitta vad som orsakar problem
3. **Testa ofta:** Upptäck problem tidigt
4. **Håll ordning:** Organisera filer och kod på ett logiskt sätt
5. **Kommentera koden:** Ditt framtida jag kommer att uppskatta det

---

*Den här felsökningsguiden underhålls av communityn. Om du hittar en lösning på ett problem som inte finns med här kan du gärna överväga att [bidra](CONTRIBUTING.md) för att hjälpa andra!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->