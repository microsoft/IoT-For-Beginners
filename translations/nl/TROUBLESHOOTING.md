# Handleiding voor probleemoplossing

Deze handleiding helpt je veelvoorkomende problemen op te lossen bij het werken met het lesprogramma IoT for Beginners. Problemen zijn per categorie ingedeeld, zodat je gemakkelijk kunt navigeren.

## Inhoudsopgave

- [Installatieproblemen](#installation-issues)
  - [Python installeren](#python-installation)
  - [VS Code en extensies](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove-bibliotheken](#grove-libraries)
- [Hardwareproblemen](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtueel apparaat (CounterFit)](#virtual-device-counterfit)
- [Verbindingsproblemen](#connectivity-issues)
  - [WiFi-verbinding](#wifi-connection)
  - [Cloudservices](#cloud-services)
  - [MQTT](#mqtt)
- [Problemen met sensoren en actuatoren](#sensor-and-actuator-issues)
  - [Grove-sensoren](#grove-sensors)
  - [Camera](#camera)
  - [Microfoon en luidspreker](#microphone-and-speaker)
- [Problemen met de ontwikkelomgeving](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Python-virtuele omgevingen](#python-virtual-environments)
  - [Afhankelijkheden](#dependencies)
- [Prestatieproblemen](#performance-issues)
- [Veelvoorkomende foutmeldingen](#common-error-messages)
- [Hulp krijgen](#getting-help)

---

## Installatieproblemen

### Python installeren

#### Probleem: Python-versie is te oud
**Foutmelding:** `Python 3.6 or higher is required`

**Oplossing:**
1. Download de nieuwste versie van Python 3 via [python.org](https://www.python.org/downloads/)
2. Vink tijdens de installatie in Windows de optie "Add Python to PATH" aan
3. Controleer de installatie:
   ```bash
   python3 --version
   ```

#### Probleem: conflicten door meerdere Python-versies
**Symptomen:** Er wordt een verkeerde Python-versie gestart of pakketten worden op de verkeerde locatie geïnstalleerd

**Oplossing:**
- **Windows:** Gebruik `py -3` in plaats van `python` om expliciet Python 3 aan te roepen
- **macOS/Linux:** Gebruik `python3` in plaats van `python`
- Maak voor projecten altijd virtuele omgevingen en gebruik deze

#### Probleem: opdracht pip niet gevonden
**Foutmelding:** `'pip' is not recognized as an internal or external command`

**Oplossing:**
1. Probeer `pip3` in plaats van `pip`
2. Of gebruik `python -m pip` of `python3 -m pip`
3. Zorg ervoor dat Python aan PATH is toegevoegd (installeer Python opnieuw en vink de optie aan)

### VS Code en extensies

#### Probleem: Pylance-extensie werkt niet
**Symptomen:** Geen Python IntelliSense, codeaanvulling of typecontrole

**Oplossing:**
1. Open het opdrachtpalet van VS Code (`Ctrl+Shift+P` of `Cmd+Shift+P`)
2. Voer "Python: Select Interpreter" uit
3. Kies de juiste Python-interpreter (virtuele omgeving als je er een gebruikt)
4. Laad het VS Code-venster opnieuw

#### Probleem: VS Code detecteert de virtuele omgeving niet
**Symptomen:** Verkeerde Python-interpreter geselecteerd

**Oplossing:**
1. Zorg ervoor dat je de virtuele omgeving in de terminal hebt geactiveerd
2. Open het opdrachtpalet en voer "Python: Select Interpreter" uit
3. Selecteer de interpreter uit de map `.venv` map
4. Controleer de statusbalk (linksonder) geeft de juiste Python-versie weer

### PlatformIO (Wio Terminal)

#### Probleem: installatie van PlatformIO mislukt
**Foutmelding:** Diverse fouten tijdens de installatie van PlatformIO

**Oplossing:**
1. Zorg ervoor dat VS Code up-to-date is
2. Installeer eerst de C/C++-extensie
3. Start VS Code opnieuw nadat je PlatformIO hebt geïnstalleerd
4. Controleer je internetverbinding (PlatformIO downloadt grote bestanden)

#### Probleem: PlatformIO detecteert het board niet
**Symptomen:** Kan geen code uploaden naar de Wio Terminal

**Oplossing:**
1. Probeer een andere USB-kabel (sommige kabels zijn alleen geschikt om op te laden)
2. Controleer Apparaatbeheer (Windows) of `ls /dev/tty*` (macOS/Linux)
3. Installeer of werk USB-stuurprogramma's bij
4. Probeer een andere USB-poort
5. Schuif de aan/uit-schakelaar op de Wio Terminal snel twee keer om de bootloader-modus te openen

#### Probleem: compilatiefouten in PlatformIO
**Foutmelding:** `fatal error: Arduino.h: No such file or directory`

**Oplossing:**
1. Verwijder de map `.pio` map in je project
2. Voer "PlatformIO: Rebuild" uit vanuit het opdrachtpalet
3. Zorg ervoor dat `platformio.ini` de juiste boardconfiguratie heeft:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove-bibliotheken

#### Probleem: Grove-bibliotheek kan niet worden geïmporteerd op Raspberry Pi
**Foutmelding:** `ModuleNotFoundError: No module named 'grove'`

**Oplossing:**
1. Installeer de Grove-bibliotheken opnieuw:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Als je een virtuele omgeving gebruikt, moet je de bibliotheken mogelijk globaal installeren of kopiëren
3. Controleer of I2C is ingeschakeld: `sudo raspi-config nonint do_i2c 0`

#### Probleem: Grove-sensor wordt niet gedetecteerd
**Foutmelding:** `IOError: [Errno 121] Remote I/O error`

**Oplossing:**
1. Controleer de fysieke aansluitingen (controleer of de Grove-kabel volledig is aangesloten)
2. Controleer of de sensor op de juiste poort is aangesloten (analoog, digitaal, I2C, UART)
3. Voer uit `i2cdetect -y 1` om te zien of het apparaat op de I2C-bus verschijnt
4. Probeer een andere Grove-kabel
5. Zorg ervoor dat de Grove Base Hat goed op de GPIO-pinnen van de Raspberry Pi is bevestigd

---

## Hardwareproblemen

### Raspberry Pi

#### Probleem: Raspberry Pi start niet op
**Symptomen:** Geen beeld, geen activiteit van de led of een regenboogscherm

**Oplossing:**
1. **Controleer de voeding:** Gebruik voor Pi 4 de officiële USB-C-voeding van 5 V en 3 A
2. **Problemen met de SD-kaart:** 
   - Formatteer de SD-kaart opnieuw en installeer Raspberry Pi OS opnieuw
   - Probeer een andere SD-kaart (gebruik aanbevolen merken)
   - Zorg ervoor dat de SD-kaart goed is geplaatst
3. **Controleer de HDMI-aansluiting:** Probeer beide HDMI-poorten op Pi 4; gebruik de HDMI-poort die het dichtst bij de voeding zit

#### Probleem: Kan geen SSH-verbinding maken met Raspberry Pi
**Symptomen:** Verbinding geweigerd of time-out

**Oplossing:**
1. Schakel SSH in:
   - Configureer SSH in de geavanceerde opties wanneer je de SD-kaart met Raspberry Pi Imager flasht
   - Of maak een leeg bestand met de naam `ssh` (zonder extensie) op de bootpartitie
2. Zoek het IP-adres van de Pi:
   - Controleer de verbonden apparaten op je router
   - Gebruik `ping raspberrypi.local` (als mDNS werkt)
   - Gebruik netwerkdetectieprogramma's zoals `nmap` of Angry IP Scanner
3. Controleer het netwerk:
   - Zorg ervoor dat de Pi zich op hetzelfde netwerk bevindt als je computer
   - Probeer een ethernetverbinding in plaats van WiFi
4. Controleer de gebruikersnaam/wachtwoord (standaard: gebruikersnaam `pi`, wachtwoord `raspberry`)

#### Probleem: Grove Base Hat wordt niet herkend
**Symptomen:** Sensoren werken niet, I2C-fouten

**Oplossing:**
1. Zorg ervoor dat de Base Hat goed op alle GPIO-pinnen is bevestigd
2. Controleer of er verbogen pinnen op de Pi of Base Hat zitten
3. Schakel de I2C-interface in:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Controleer of I2C werkt: `i2cdetect -y 1`

#### Probleem: Raspberry Pi werkt traag
**Symptomen:** Trage gebruikersinterface, trage reacties

**Oplossing:**
1. Controleer de snelheid van de SD-kaart (gebruik Class 10 of hoger, of een SSD via USB)
2. Maak schijfruimte vrij: `df -h` om te controleren; verwijder onnodige bestanden
3. Verlaag het GPU-geheugen in `raspi-config` als je de camera niet gebruikt/intensief gebruik van het scherm
4. Sluit onnodige toepassingen
5. Overweeg een upgrade naar Pi 4 met meer RAM als je Pi 3 of ouder gebruikt

### Wio Terminal

#### Probleem: scherm van Wio Terminal blijft leeg
**Symptomen:** Geen beeld na het uploaden van code

**Oplossing:**
1. Controleer of de code het scherm initialiseert (TFT_eSPI bibliotheek)
2. Werk de firmware van de Wio Terminal bij via [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Voeg code voor de initialisatie van het scherm toe:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Probeer een voorbeeldprogramma vanuit PlatformIO te uploaden om de hardware te testen

#### Probleem: WiFi werkt niet op Wio Terminal
**Symptomen:** Kan geen verbinding maken met WiFi, netwerkfouten

**Oplossing:**
1. **Werk de WiFi-firmware bij:** Volg de [handleiding voor het bijwerken van de WiFi-firmware van de Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Controleer de WiFi-inloggegevens:** Zorg ervoor dat de SSID en het wachtwoord juist zijn
3. **WiFi-band:** Wio Terminal ondersteunt alleen 2,4GHz-WiFi (geen 5GHz)
4. **Signaalsterkte:** Ga dichter bij de router staan
5. **Routerinstellingen:** Sommige bedrijfsnetwerken/WPA-Enterprise-netwerken werken mogelijk niet

#### Probleem: Wio Terminal wordt niet herkend door de computer
**Symptomen:** USB-apparaat niet gedetecteerd

**Oplossing:**
1. **Probeer een andere USB-kabel:** Gebruik een datakabel, geen kabel die alleen geschikt is om op te laden
2. **Open de bootloader-modus:** Schuif de aan/uit-schakelaar snel twee keer omlaag
   - De blauwe led moet pulseren; het apparaat verschijnt als "Arduino" in Apparaatbeheer
3. **Installeer stuurprogramma's (Windows):**
   - Download en installeer [Seeed USB-stuurprogramma](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Probeer een andere USB-poort:** Vermijd USB-hubs en sluit het apparaat rechtstreeks aan
5. **Werk de USB-stuurprogramma's van het systeem bij**

#### Probleem: sensoren werken niet op Wio Terminal
**Symptomen:** Grove-sensoren leveren geen gegevens

**Oplossing:**
1. Controleer de aansluitingen van de Grove-kabel
2. Controleer of je de juiste Grove-poort gebruikt (links of rechts)
3. Voeg de juiste bibliotheken voor de sensor toe
4. Controleer de voedingsvereisten van de sensor
5. Test de sensor met voorbeeldcode uit de bibliotheek

### Virtueel apparaat (CounterFit)

#### Probleem: CounterFit-app start niet
**Foutmelding:** Diverse Python-fouten bij het starten van CounterFit

**Oplossing:**
1. Zorg ervoor dat de virtuele omgeving is geactiveerd
2. Installeer/installeer CounterFit opnieuw:
   ```bash
   pip install CounterFit
   ```
3. Controleer of poort 5000 niet al in gebruik is:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Beëindig het proces dat poort 5000 gebruikt of gebruik een andere poort:
   ```bash
   counterfit --port 5001
   ```

#### Probleem: Kan vanuit code geen verbinding maken met CounterFit
**Foutmelding:** Verbinding geweigerd of time-out

**Oplossing:**
1. Controleer of CounterFit actief is: open de browser op `http://127.0.0.1:5000`
2. Controleer of de verbindings-URL in de code overeenkomt met het CounterFit-adres
3. Zorg ervoor dat de firewall de verbinding niet blokkeert
4. Probeer zowel de CounterFit-app als je code opnieuw te starten

#### Probleem: sensoren verschijnen niet in CounterFit
**Symptomen:** Aangemaakte sensoren worden niet weergegeven in de CounterFit-gebruikersinterface

**Oplossing:**
1. Maak sensoren aan in de CounterFit-gebruikersinterface voordat je de code uitvoert
2. Vernieuw de browserpagina
3. Controleer of het sensortype overeenkomt met wat de code verwacht
4. Wis de browsercache

---

## Verbindingsproblemen

### WiFi-verbinding

#### Probleem: apparaat kan geen verbinding maken met WiFi
**Symptomen:** Time-out bij verbinding, verificatie mislukt

**Oplossing:**
1. **Controleer de SSID en het wachtwoord:** Controleer of de inloggegevens juist zijn
2. **WiFi-band:** De meeste IoT-apparaten ondersteunen alleen 2,4GHz (geen 5GHz)
3. **Routerinstellingen:**
   - Schakel AP-isolatie uit als deze is ingeschakeld
   - Gebruik WPA2-PSK-beveiliging (vermijd WPA3, WEP en onbeveiligde netwerken)
   - Zorg ervoor dat DHCP is ingeschakeld
4. **Verborgen netwerken:** Als de SSID verborgen is, moet je deze mogelijk expliciet configureren
5. **Signaalsterkte:** Plaats het apparaat dichter bij de router
6. **Interferentie:** Andere apparaten, magnetrons of muren kunnen interferentie veroorzaken

#### Probleem: WiFi-verbinding valt regelmatig weg
**Symptomen:** Intermitterende verbinding

**Oplossing:**
1. Controleer de stabiliteit van de router en overweeg deze opnieuw op te starten
2. Werk de firmware van het apparaat bij
3. Gebruik een statisch IP-adres in plaats van DHCP
4. Verklein de afstand tot de router of voeg een WiFi-versterker toe
5. Controleer op interferentie van andere apparaten
6. Controleer of de voeding voldoende vermogen levert (vooral voor Raspberry Pi)

### Cloudservices

#### Probleem: Kan geen verbinding maken met Azure IoT Hub
**Foutmelding:** Verificatie mislukt, verbinding geweigerd

**Oplossing:**
1. **Controleer de inloggegevens:**
   - Controleer of de verbindingsreeks juist is
   - Zorg ervoor dat er geen extra spaties of regeleinden in de verbindingsreeks staan
2. **Controleer de apparaatregistratie:** Het apparaat moet zijn geregistreerd in IoT Hub
3. **Firewall/proxy:** Zorg ervoor dat uitgaand MQTT-verkeer (poort 8883) of HTTPS-verkeer (poort 443) is toegestaan
4. **IoT Hub-regio:** Zorg ervoor dat IoT Hub actief is en zich niet in een andere regio bevindt die vertraging veroorzaakt
5. **Quotalimieten:** Controleer of de limieten van de gratis laag zijn overschreden
6. **Test de verbinding:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Probleem: Azure Functions worden niet geactiveerd
**Symptomen:** Berichten verzonden, maar de functie wordt niet uitgevoerd

**Oplossing:**
1. Controleer of de Function App actief is (niet gestopt)
2. Controleer de verbindingsreeks in de instellingen van de Function App
3. Controleer de functielogboeken in Azure Portal
4. Zorg ervoor dat het compatibele Event Hub-eindpunt correct is geconfigureerd
5. Controleer of de berichtindeling overeenkomt met de verwachtingen van de functie
6. Controleer het serviceplan van de Function App (verbruik of toegewezen)

### MQTT

#### Probleem: MQTT-verbinding mislukt
**Fout:** Verbinding geweigerd, verificatie mislukt

**Oplossing:**
1. **Brokeradres:** Controleer of de broker-URL/en het IP-adres correct zijn
2. **Poort:** Controleer het poortnummer (1883 voor niet-versleuteld, 8883 voor TLS)
3. **Verificatie:** Controleer de gebruikersnaam/het wachtwoord indien vereist
4. **TLS/SSL:** Zorg ervoor dat certificaten geldig en vertrouwd zijn
5. **Firewall:** Controleer of de poort niet geblokkeerd is
6. **Test met een MQTT-client:** Gebruik MQTT Explorer of mosquitto_pub/sub om te testen

#### Probleem: MQTT-berichten worden niet ontvangen
**Symptomen:** Berichten zijn gepubliceerd, maar worden niet ontvangen door abonnees

**Oplossing:**
1. **Topicnamen:** Controleer of het topic van de abonnee exact overeenkomt met dat van de uitgever
2. **QoS-niveau:** Probeer QoS 1 of 2 in plaats van 0
3. **Jokertekens:** Controleer of jokertekens in topics correct worden gebruikt (`+` voor één niveau, `#` voor meerdere niveaus)
4. **Bewaarde berichten:** De uitgever kan de retain-vlag instellen om het laatste bericht te bewaren
5. **Verbindingstiming:** Zorg ervoor dat de abonnee verbinding maakt voordat berichten worden gepubliceerd

---

## Problemen met sensoren en actuatoren

### Grove-sensoren

#### Probleem: Sensor geeft onjuiste waarden terug
**Symptomen:** Meetwaarden zijn 0, -1 of onzinnig

**Oplossing:**
1. **Controleer de aansluitingen:** Zorg ervoor dat de sensor goed is aangesloten
2. **Juiste poort:** Controleer of de sensor op het juiste poorttype is aangesloten:
   - Analoge sensoren → analoge poorten (A0, A2, A4)
   - Digitale sensoren → digitale poorten (D5, D16, D18, enz.)
   - I2C-sensoren → I2C-poorten
3. **Kalibratie:** Sommige sensoren moeten worden gekalibreerd (bodemvocht, licht)
4. **Schakel de stroom uit en weer in:** Koppel de sensor los en sluit deze opnieuw aan
5. **Sensordatasheet:** Controleer de specificaties en vereisten van de sensor

#### Probleem: Capacitieve bodemvochtsensor geeft altijd nat aan
**Symptomen:** De sensor geeft een hoog vochtgehalte aan, zelfs als de grond droog is

**Oplossing:**
1. **Kalibratie vereist:** Bodemvochtsensoren moeten worden gekalibreerd:
   - Meet de waarde in de lucht (droge basiswaarde)
   - Meet de waarde in water (natte basiswaarde)
   - Breng meetwaarden tussen deze waarden in kaart
2. **Controleer de coating van de sensor:** Vochtigheidssensoren kunnen verslechteren als de coating beschadigd is
3. **Plaatsing:** Zorg ervoor dat de sensor volledig in de grond is gestoken

#### Probleem: Temperatuur-/en vochtigheidssensormetingen zijn onjuist
**Symptomen:** DHT11/DHT22 geeft een onjuiste temperatuur of vochtigheid aan

**Oplossing:**
1. **Plaatsing van de sensor:** Vermijd direct zonlicht, warmtebronnen en luchtstromen
2. **Opwarmtijd:** Wacht na het inschakelen 2 seconden voordat u meet
3. **Meetfrequentie:** DHT-sensoren hebben tijd nodig tussen metingen (minimaal 2 seconden)
4. **Controleer op condensatie:** Dit kan de metingen beïnvloeden
5. **Sensor kwaliteit:** DHT11 is minder nauwkeurig dan DHT22

### Camera

#### Probleem: Camera wordt niet gedetecteerd op Raspberry Pi
**Fout:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Oplossing:**
1. **Camerainterface inschakelen:**
   ```bash
   sudo raspi-config
   ```
   Ga naar Interface Options → Camera → Enable
2. **Controleer de lintkabel:** Zorg ervoor dat de camerakabel goed is aangesloten
   - De blauwe kant is gericht naar de USB-poorten op Pi Zero
   - De blauwe kant is van de USB-poorten af gericht op Pi 4
3. **Firmware bijwerken:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Camera testen:**
   ```bash
   raspistill -o test.jpg
   ```

#### Probleem: Camerabeelden zijn van slechte kwaliteit
**Symptomen:** Wazige, donkere of overbelichte beelden

**Oplossing:**
1. **Scherpstelling:** Verwijder de beschermfolie van de lens en pas de scherpstelling aan als dat mogelijk is
2. **Belichting:** Zorg voor voldoende belichting
3. **Camera-instellingen:** Pas belichting, ISO en witbalans aan in de code
4. **Stabiliteit:** Houd de camera stil en gebruik indien nodig een statief
5. **Resolutie:** Overschrijd de maximale resolutie van de camera niet

### Microfoon en luidspreker

#### Probleem: Geen audio-invoer/of -uitvoer
**Symptomen:** Microfoon neemt niet op, luidspreker speelt niets af

**Oplossing:**
1. **Controleer de aansluitingen:** Controleer of audioapparaten goed zijn aangesloten
2. **Hardware testen:**
   - Luidspreker: `speaker-test -t wav -c 2`
   - Microfoon: `arecord -l` om de lijst weer te geven, `arecord test.wav` om op te nemen
3. **Volume-instellingen:** Controleer en pas het volume aan:
   ```bash
   alsamixer
   ```
4. **Audioapparaat selecteren:** Geef het juiste audioapparaat op in de code
5. **Problemen met stuurprogramma's:** Werk ALSA bij of installeer de audiostuurprogramma's opnieuw

#### Probleem: ReSpeaker-hat werkt niet
**Symptomen:** Audioapparaat niet gedetecteerd

**Oplossing:**
1. **Stuurprogramma's installeren:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Controleer de installatie:** `arecord -l` moet ReSpeaker weergeven
3. **Firmware bijwerken:** Sommige versies van Pi OS vereisen updates van stuurprogramma's
4. **Controleer de aansluiting:** Zorg ervoor dat de hat goed is aangesloten op de GPIO-pinnen

---

## Problemen met de ontwikkelomgeving

### VS Code

#### Probleem: Terminal activeert virtuele omgeving niet automatisch
**Symptomen:** Terminal wordt geopend, maar venv is niet geactiveerd

**Oplossing:**
1. **Python-interpreter instellen:** Command Palette → "Python: Select Interpreter" → Kies venv
2. **VS Code opnieuw starten** na het selecteren van de interpreter
3. **Instellingen controleren:** Voeg in `settings.json`, toe:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Probleem: Code wordt niet uitgevoerd op het apparaat
**Symptomen:** Code wordt uitgevoerd, maar er gebeurt niets op het apparaat

**Oplossing:**
1. **Controleer of de code is opgeslagen** (controleer het puntje op het bestandstabblad)
2. **Controleer welke Python wordt uitgevoerd:** `which python` of `where python`
3. **Voor Wio Terminal:** Zorg ervoor dat de code via PlatformIO is geüpload (klik op de uploadknop)
4. **Voor Raspberry Pi:** Maak via SSH verbinding met de Pi en voer de code daar uit
5. **Controleer het uitvoervenster** op fouten

#### Probleem: IntelliSense geeft geen bibliotheekfuncties weer
**Symptomen:** Geen automatisch aanvullen voor geïmporteerde modules

**Oplossing:**
1. Controleer of de bibliotheek in de huidige omgeving is geïnstalleerd
2. VS Code-venster opnieuw laden
3. Controleer of de juiste Python-interpreter is geselecteerd
4. Installeer type-stubs indien beschikbaar: `pip install types-<library-name>`

### Virtuele Python-omgevingen

#### Probleem: Virtuele omgeving kan niet worden gemaakt
**Fout:** `The virtual environment was not created successfully`

**Oplossing:**
1. **venv-module installeren:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: hoort bij Python te zijn inbegrepen
   - Windows: installeer Python opnieuw met alle onderdelen
2. **Python-installatie controleren:** Controleer of Python goed is geïnstalleerd
3. **Volledig pad gebruiken:** Probeer `python3 -m venv .venv` met een expliciete aanroep van python3

#### Probleem: Pakketten op de verkeerde locatie geïnstalleerd
**Symptomen:** Importfout na het installeren van een pakket

**Oplossing:**
1. **Controleer of venv is geactiveerd:** De opdrachtprompt moet `(.venv)`
2. **Pip-locatie controleren:** `which pip` moet verwijzen naar `.venv/bin/pip`
3. **Opnieuw installeren in venv:** Activeer venv en voer daarna `pip install <package>`
4. **Gebruik geen sudo met pip** in een virtuele omgeving

#### Probleem: Virtuele omgeving is niet overdraagbaar
**Symptomen:** Venv werkt niet meer na verplaatsing of op een andere computer

**Oplossing:**
1. **Verplaats venv-omgevingen niet:** Verwijder de omgeving en maak deze opnieuw aan op de nieuwe locatie
2. **requirements.txt gebruiken:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Venv opnieuw aanmaken:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Afhankelijkheden

#### Probleem: Installatie van pakket mislukt
**Fout:** Diverse pip-fouten tijdens de installatie

**Oplossing:**
1. **Pip bijwerken:**
   ```bash
   pip install --upgrade pip
   ```
2. **Buildhulpmiddelen installeren:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: installeer Visual Studio Build Tools
3. **Controleer de internetverbinding**
4. **Probeer een andere pakketindex:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Specifieke versie installeren:** `pip install <package>==<version>`

#### Probleem: Conflicten tussen afhankelijkheden
**Fout:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Oplossing:**
1. **Gebruik voor elk project een nieuwe virtuele omgeving** voor elk project
2. **Pakketten bijwerken:** `pip install --upgrade <package>`
3. **Vereisten controleren:** Gebruik `pip check` om conflicten op te sporen
4. **Compatibele versies installeren:** Geef versie-intervallen op in requirements.txt

---

## Prestatieproblemen

### Probleem: Code wordt langzaam uitgevoerd
**Symptomen:** Vertragingen, time-outs, niet-reagerend gedrag

**Oplossing:**
1. **Verlaag de frequentie van sensormetingen:** Lees sensoren niet te vaak uit
2. **Lussen optimaliseren:** Vermijd actief wachten en gebruik sleep() of vertragingen
3. **Geheugenproblemen:**
   - Sluit onnodige toepassingen
   - Maak opslagruimte vrij
   - Controleer met `top` of `htop` op Pi
4. **Snelheid van SD-kaart:** Gebruik een snellere SD-kaart of SSD voor Raspberry Pi
5. **Netwerkvertragingen:** Gebruik asynchrone bewerkingen voor netwerkoproepen

### Probleem: Fouten wegens onvoldoende geheugen
**Fout:** `MemoryError` of systeem loopt vast

**Oplossing:**
1. **Voor Raspberry Pi:**
   - Sluit onnodige toepassingen
   - Vergroot de swapruimte
   - Gebruik een lichter besturingssysteem (Lite-versie)
   - Breid het RAM-geheugen uit (Pi 4 heeft opties van 2,/4/en 8 GB)
2. **Voor Wio Terminal:**
   - Verklein de buffergrootte
   - Gebruik kleinere afbeeldingen
   - Optimaliseer het gebruik van tekenreeksen
   - Controleer op geheugenlekken (niet vrijgegeven geheugen)

### Probleem: Gegevensverlies of beschadiging
**Symptomen:** Ontbrekende berichten, beschadigde bestanden

**Oplossing:**
1. **Problemen met SD-kaart:**
   - Gebruik SD-kaarten van goede kwaliteit (vermijd goedkope/nagemaakte kaarten)
   - Maak regelmatig back-ups
   - Sluit het systeem netjes af (trek de stekker er niet uit)
2. **Bufferoverloop:** Vergroot de buffergrootte in de code
3. **Netwerkbetrouwbaarheid:** Implementeer logica voor opnieuw proberen en foutafhandeling
4. **Quality of Service:** Gebruik MQTT QoS 1 of 2 voor belangrijke berichten

---

## Veelvoorkomende foutmeldingen

### `ModuleNotFoundError: No module named 'X'`
**Oorzaak:** Pakket is niet geïnstalleerd of virtuele omgeving is niet geactiveerd

**Oplossing:**
```bash
pip install X
```
Zorg ervoor dat de virtuele omgeving eerst is geactiveerd.

### `Permission denied` op Linux/macOS
**Oorzaak:** Verhoogde machtigingen vereist of probleem met bestandsmachtigingen

**Oplossing:**
- Voor systeembewerkingen: gebruik `sudo`
- Voor pip: gebruik GEEN sudo met venv; activeer eerst venv
- Voor de seriële poort: voeg de gebruiker toe aan de groep dialout: `sudo usermod -a -G dialout $USER`, meld u daarna af/en weer aan

### `OSError: [Errno 98] Address already in use`
**Oorzaak:** Poort wordt al gebruikt door een ander proces

**Oplossing:**
1. Zoek het proces dat de poort gebruikt: `lsof -i :<port>` of `netstat -ano | findstr :<port>`
2. Beëindig het proces of gebruik een andere poort in de code

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Oorzaak:** Validatie van SSL-certificaat mislukt

**Oplossing:**
1. Certificaten bijwerken: `pip install --upgrade certifi`
2. Controleer of de systeemtijd juist is: `date`
3. Alleen voor ontwikkeling (niet voor productie): Schakel verificatie uit in de code

### `IndentationError: unexpected indent`
**Oorzaak:** Problemen met Python-inspringing (tabs en/spaties door elkaar gebruiken)

**Oplossing:**
1. Gebruik overal dezelfde inspringing (4 spaties is de Python-standaard)
2. Configureer de editor om spaties in plaats van tabs te gebruiken
3. VS Code: stel `"editor.insertSpaces": true` en `"editor.tabSize": 4`

### `UnicodeDecodeError` in `UnicodeEncodeError`
**Oorzaak:** Problemen met tekencodering

**Oplossing:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Hulp krijgen

Als u deze stappen voor probleemoplossing hebt geprobeerd en nog steeds problemen ondervindt:

### 1. Raadpleeg bestaande bronnen
- **Documentatie:** Bekijk de [README](README.md) en de lesinstructies
- **Hardwarehandleidingen:** Raadpleeg [hardware.md](hardware.md) voor apparaatspecifieke informatie
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) voor Grove-onderdelen

### 2. Zoek naar vergelijkbare problemen
- **GitHub-problemen:** Zoek naar [bestaande problemen](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Zoek naar foutmeldingen
- **Apparaatforums:** Raadpleeg de Raspberry Pi-forums of Arduino-forums

### 3. Maak een GitHub-issue aan
Als u geen oplossing kunt vinden:
1. Ga naar [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Klik op "New Issue"
3. Geef het volgende op:
   - Een duidelijke beschrijving van het probleem
   - Stappen om het probleem te reproduceren
   - Foutmeldingen (volledige tekst)
   - Hardware- en/softwareversies
   - Wat u al hebt geprobeerd
   - Schermafbeeldingen indien relevant

### 4. Word lid van de community
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Dien goede bugrapporten in
Een goed bugrapport bevat:
- **Omgeving:** Besturingssysteem, Python-versie, gebruikte hardware
- **Stappen om het probleem te reproduceren:** Exacte stappen die het probleem veroorzaken
- **Verwacht gedrag:** Wat er zou moeten gebeuren
- **Werkelijk gedrag:** Wat er daadwerkelijk gebeurt
- **Foutmeldingen:** Volledige fouttekst, geen schermafbeeldingen
- **Code:** Minimaal codevoorbeeld waarmee het probleem wordt gereproduceerd

---

## Tips om problemen te voorkomen

### Algemene best practices
1. **Maak back-ups:** Maak regelmatig back-ups van werkende SD-kaarten/code
2. **Documenteer wijzigingen:** Noteer in opmerkingen wat werkt
3. **Versiebeheer:** Gebruik git om codewijzigingen bij te houden
4. **Test stapsgewijs:** Test kleine wijzigingen voordat je ze combineert
5. **Lees foutmeldingen:** Ze vertellen vaak precies wat er mis is
6. **Werk regelmatig bij:** Houd software/en firmware up-to-date
7. **Gebruik kwaliteitsonderdelen:** Vermijd goedkope kabels/en voedingen
8. **Zorg voor stabiele voeding:** Gebruik een geschikte voeding (vooral voor de Pi)

### Ontwikkelworkflow
1. **Begin eenvoudig:** Begin met voorbeeldcode die werkt
2. **Breng één wijziging tegelijk aan:** Zo vind je makkelijker wat er misgaat
3. **Test regelmatig:** Zo spoor je problemen vroeg op
4. **Houd het overzichtelijk:** Organiseer bestanden en code op een logische manier
5. **Voorzie code van opmerkingen:** Je toekomstige zelf zal je dankbaar zijn

---

*Deze gids voor probleemoplossing wordt onderhouden door de community. Als je een oplossing vindt voor een probleem dat hier niet wordt vermeld, overweeg dan [bij te dragen](CONTRIBUTING.md) om anderen te helpen!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->