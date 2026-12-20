# Sprievodca riešením problémov

Táto príručka vám pomôže vyriešiť bežné problémy pri práci s učebnými osnovami IoT for Beginners. Problémy sú usporiadané podľa kategórií, aby sa v nich dalo ľahko orientovať.

## Obsah

- [Problémy s inštaláciou](#installation-issues)
  - [Inštalácia Pythonu](#python-installation)
  - [VS Code a rozšírenia](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Knižnice Grove](#grove-libraries)
- [Problémy s hardvérom](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtuálne zariadenie (CounterFit)](#virtual-device-counterfit)
- [Problémy s pripojením](#connectivity-issues)
  - [Pripojenie k Wi-Fi](#wifi-connection)
  - [Cloudové služby](#cloud-services)
  - [MQTT](#mqtt)
- [Problémy so snímačmi a akčnými členmi](#sensor-and-actuator-issues)
  - [Snímače Grove](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofón a reproduktor](#microphone-and-speaker)
- [Problémy s vývojovým prostredím](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Virtuálne prostredia Pythonu](#python-virtual-environments)
  - [Závislosti](#dependencies)
- [Problémy s výkonom](#performance-issues)
- [Bežné chybové hlásenia](#common-error-messages)
- [Získanie pomoci](#getting-help)

---

## Problémy s inštaláciou

### Inštalácia Pythonu

#### Problém: Verzia Pythonu je príliš stará
**Chyba:** `Python 3.6 or higher is required`

**Riešenie:**
1. Stiahnite si najnovšiu verziu Pythonu 3 zo stránky [python.org](https://www.python.org/downloads/)
2. Počas inštalácie v systéme Windows začiarknite možnosť „Add Python to PATH“
3. Overte inštaláciu:
   ```bash
   python3 --version
   ```

#### Problém: Viaceré verzie Pythonu spôsobujú konflikty
**Príznaky:** Spúšťa sa nesprávna verzia Pythonu, balíky sa inštalujú na nesprávne miesto

**Riešenie:**
- **Windows:** Použite `py -3` namiesto `python` na explicitné spustenie Pythonu 3
- **macOS/Linux:** Použite `python3` namiesto `python`
- Pre projekty vždy vytvárajte a používajte virtuálne prostredia

#### Problém: Príkaz pip sa nenašiel
**Chyba:** `'pip' is not recognized as an internal or external command`

**Riešenie:**
1. Skúste použiť `pip3` namiesto `pip`
2. Alebo použite `python -m pip` alebo `python3 -m pip`
3. Skontrolujte, či je Python pridaný do PATH (preinštalujte Python a začiarknite túto možnosť)

### VS Code a rozšírenia

#### Problém: Rozšírenie Pylance nefunguje
**Príznaky:** Žiadne dopĺňanie kódu Python IntelliSense, návrhy kódu ani kontrola typov

**Riešenie:**
1. Otvorte paletu príkazov VS Code (`Ctrl+Shift+P` alebo `Cmd+Shift+P`)
2. Spustite príkaz „Python: Select Interpreter“
3. Vyberte správny interpret Pythonu (virtuálne prostredie, ak ho používate)
4. Znova načítajte okno VS Code

#### Problém: VS Code nerozpoznáva virtuálne prostredie
**Príznaky:** Je vybratý nesprávny interpret Pythonu

**Riešenie:**
1. Uistite sa, že ste v termináli aktivovali virtuálne prostredie
2. Otvorte paletu príkazov a spustite príkaz „Python: Select Interpreter“
3. Vyberte interpret z priečinka `.venv` priečinok
4. Skontrolujte stavový riadok (vľavo dole) zobrazuje správnu verziu Pythonu

### PlatformIO (Wio Terminal)

#### Problém: Inštalácia PlatformIO zlyhá
**Chyba:** Rôzne chyby počas inštalácie PlatformIO

**Riešenie:**
1. Uistite sa, že VS Code je aktuálny
2. Najskôr nainštalujte rozšírenie C/C++
3. Po nainštalovaní PlatformIO reštartujte VS Code
4. Skontrolujte internetové pripojenie (PlatformIO sťahuje veľké súbory)

#### Problém: PlatformIO nerozpoznáva dosku
**Príznaky:** Kód sa nedá nahrať do zariadenia Wio Terminal

**Riešenie:**
1. Skúste iný kábel USB (niektoré káble slúžia iba na nabíjanie)
2. Skontrolujte Správcu zariadení (Windows) alebo `ls /dev/tty*` (macOS/Linux)
3. Nainštalujte alebo aktualizujte ovládače USB
4. Skúste iný port USB
5. Dvakrát rýchlo posuňte vypínač napájania na zariadení Wio Terminal, aby ste prešli do režimu zavádzača

#### Problém: Chyby kompilácie v PlatformIO
**Chyba:** `fatal error: Arduino.h: No such file or directory`

**Riešenie:**
1. Odstráňte priečinok `.pio` vo svojom projekte
2. V palete príkazov spustite príkaz „PlatformIO: Rebuild“
3. Uistite sa, že `platformio.ini` má správnu konfiguráciu dosky:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Knižnice Grove

#### Problém: Import knižnice Grove zlyhá v zariadení Raspberry Pi
**Chyba:** `ModuleNotFoundError: No module named 'grove'`

**Riešenie:**
1. Znova nainštalujte knižnice Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Ak používate virtuálne prostredie, možno bude potrebné nainštalovať knižnice globálne alebo ich skopírovať
3. Overte, či je povolené I2C: `sudo raspi-config nonint do_i2c 0`

#### Problém: Snímač Grove sa nerozpoznal
**Chyba:** `IOError: [Errno 121] Remote I/O error`

**Riešenie:**
1. Skontrolujte fyzické pripojenia (uistite sa, že je kábel Grove úplne zasunutý)
2. Overte, či je snímač pripojený k správnemu portu (analógový, digitálny, I2C, UART)
3. Spustite `i2cdetect -y 1` a skontrolujte, či sa zariadenie zobrazuje na zbernici I2C
4. Skúste iný kábel Grove
5. Uistite sa, že je základná doska Grove správne nasadená na pinoch GPIO zariadenia Raspberry Pi

---

## Problémy s hardvérom

### Raspberry Pi

#### Problém: Raspberry Pi sa nedá spustiť
**Príznaky:** Žiadny obraz, žiadna aktivita LED alebo dúhová obrazovka

**Riešenie:**
1. **Skontrolujte napájací zdroj:** Pre Pi 4 použite oficiálny napájací zdroj USB-C 5 V, 3 A
2. **Problémy s kartou SD:** 
   - Preformátujte kartu SD a znova nainštalujte Raspberry Pi OS
   - Skúste inú kartu SD (používajte odporúčané značky)
   - Uistite sa, že je karta SD správne zasunutá
3. **Skontrolujte pripojenie HDMI:** Vyskúšajte oba porty HDMI na Pi 4; použite port HDMI najbližšie k napájaniu

#### Problém: Nedá sa pripojiť k Raspberry Pi cez SSH
**Príznaky:** Pripojenie odmietnuté alebo vypršal časový limit

**Riešenie:**
1. Povoľte SSH:
   - Pri zapisovaní obrazu na kartu SD pomocou Raspberry Pi Imager nakonfigurujte SSH v rozšírených možnostiach
   - Alebo vytvorte prázdny súbor s názvom `ssh` (bez prípony) v zavádzacom oddiele
2. Zistite IP adresu zariadenia Pi:
   - Skontrolujte pripojené zariadenia v smerovači
   - Použite `ping raspberrypi.local` (ak funguje mDNS)
   - Použite nástroje na skenovanie siete, napríklad `nmap` alebo Angry IP Scanner
3. Skontrolujte sieť:
   - Uistite sa, že je Pi v rovnakej sieti ako váš počítač
   - Skúste namiesto Wi-Fi použiť ethernetové pripojenie
4. Overte používateľské meno/heslo (predvolené: používateľské meno `pi`, heslo `raspberry`)

#### Problém: Základná doska Grove sa nerozpoznala
**Príznaky:** Snímače nefungujú, chyby I2C

**Riešenie:**
1. Uistite sa, že je základná doska správne nasadená na všetkých pinoch GPIO
2. Skontrolujte, či nie sú ohnuté piny na zariadení Pi alebo základnej doske
3. Povoľte rozhranie I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Overte, či I2C funguje: `i2cdetect -y 1`

#### Problém: Raspberry Pi pracuje pomaly
**Príznaky:** Pomalé používateľské rozhranie, pomalá odozva

**Riešenie:**
1. Skontrolujte rýchlosť karty SD (použite kartu triedy 10 alebo lepšiu, prípadne SSD pripojené cez USB)
2. Uvoľnite miesto na disku: `df -h` na kontrolu; odstráňte nepotrebné súbory
3. Znížte pamäť GPU v `raspi-config` ak nepoužívate kameru/náročnú na zobrazenie
4. Zatvorte nepotrebné aplikácie
5. Ak používate Pi 3 alebo starší model, zvážte prechod na Pi 4 s väčšou pamäťou RAM

### Wio Terminal

#### Problém: Obrazovka zariadenia Wio Terminal zostáva prázdna
**Príznaky:** Po nahratí kódu sa nič nezobrazuje

**Riešenie:**
1. Skontrolujte, či kód inicializuje displej (TFT_eSPI knižnica)
2. Aktualizujte firmvér zariadenia Wio Terminal zo stránky [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Pridajte kód na inicializáciu displeja:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Nahrajte ukážkový program z PlatformIO a otestujte hardvér

#### Problém: Wi-Fi na zariadení Wio Terminal nefunguje
**Príznaky:** Nedá sa pripojiť k Wi-Fi, chyby siete

**Riešenie:**
1. **Aktualizujte firmvér Wi-Fi:** Postupujte podľa pokynov v príručke [na aktualizáciu firmvéru Wi-Fi zariadenia Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Skontrolujte prihlasovacie údaje k Wi-Fi:** Uistite sa, že názov siete SSID a heslo sú správne
3. **Pásmo Wi-Fi:** Zariadenie Wio Terminal podporuje iba Wi-Fi 2,4 GHz (nie 5 GHz)
4. **Sila signálu:** Priblížte sa k smerovaču
5. **Nastavenia smerovača:** Niektoré podnikové siete/WPA-Enterprise nemusia fungovať

#### Problém: Počítač nerozpoznáva zariadenie Wio Terminal
**Príznaky:** Zariadenie USB sa nerozpoznalo

**Riešenie:**
1. **Skúste iný kábel USB:** Použite dátový kábel, nie kábel určený iba na nabíjanie
2. **Prejdite do režimu zavádzača:** Dvakrát rýchlo posuňte vypínač napájania nadol
   - Modrá LED by mala pulzovať a zariadenie by sa malo v Správcovi zariadení zobraziť ako „Arduino“
3. **Nainštalujte ovládače (Windows):**
   - Stiahnite a nainštalujte [ovládač USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Skúste iný port USB:** Nepoužívajte rozbočovače USB; pripojte zariadenie priamo
5. **Aktualizujte systémové ovládače USB**

#### Problém: Snímače na zariadení Wio Terminal nefungujú
**Príznaky:** Snímače Grove neodosielajú údaje

**Riešenie:**
1. Skontrolujte pripojenie káblov Grove
2. Overte, či používate správny port Grove (ľavý alebo pravý)
3. Zahrňte správne knižnice pre snímač
4. Skontrolujte požiadavky snímača na napájanie
5. Otestujte snímač pomocou ukážkového kódu z knižnice

### Virtuálne zariadenie (CounterFit)

#### Problém: Aplikácia CounterFit sa nespustí
**Chyba:** Rôzne chyby Pythonu pri spúšťaní aplikácie CounterFit

**Riešenie:**
1. Uistite sa, že je virtuálne prostredie aktivované
2. Nainštalujte/znova nainštalujte CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Skontrolujte, či port 5000 už nepoužíva iný proces:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Ukončite proces, ktorý používa port 5000, alebo použite iný port:
   ```bash
   counterfit --port 5001
   ```

#### Problém: Nedá sa pripojiť k CounterFit z kódu
**Chyba:** Pripojenie odmietnuté alebo vypršal časový limit

**Riešenie:**
1. Overte, či je CounterFit spustený: Otvorte v prehliadači adresu `http://127.0.0.1:5000`
2. Skontrolujte, či sa adresa pripojenia v kóde zhoduje s adresou CounterFit
3. Uistite sa, že pripojenie neblokuje brána firewall
4. Skúste reštartovať aplikáciu CounterFit aj svoj kód

#### Problém: Snímače sa v CounterFit nezobrazujú
**Príznaky:** Vytvorené snímače sa nezobrazujú v používateľskom rozhraní CounterFit

**Riešenie:**
1. Vytvorte snímače v používateľskom rozhraní CounterFit ešte pred spustením kódu
2. Obnovte stránku v prehliadači
3. Skontrolujte, či sa typ snímača zhoduje s tým, ktorý očakáva kód
4. Vymažte vyrovnávaciu pamäť prehliadača

---

## Problémy s pripojením

### Pripojenie k Wi-Fi

#### Problém: Zariadenie sa nedá pripojiť k Wi-Fi
**Príznaky:** Vypršal časový limit pripojenia, overenie zlyhalo

**Riešenie:**
1. **Skontrolujte názov siete SSID a heslo:** Overte, či sú prihlasovacie údaje správne
2. **Pásmo Wi-Fi:** Väčšina zariadení IoT podporuje iba pásmo 2,4 GHz (nie 5 GHz)
3. **Nastavenia smerovača:**
   - Ak je povolená izolácia prístupových bodov, vypnite ju
   - Používajte zabezpečenie WPA2-PSK (vyhnite sa sieťam WPA3, WEP alebo otvoreným sieťam)
   - Uistite sa, že je povolené DHCP
4. **Skryté siete:** Ak je názov siete SSID skrytý, možno ho bude potrebné nakonfigurovať explicitne
5. **Sila signálu:** Presuňte zariadenie bližšie k smerovaču
6. **Rušenie:** Rušenie môžu spôsobovať iné zariadenia, mikrovlnné rúry alebo steny

#### Problém: Pripojenie Wi-Fi sa často prerušuje
**Príznaky:** Prerušované pripojenie

**Riešenie:**
1. Skontrolujte stabilitu smerovača a zvážte jeho reštart
2. Aktualizujte firmvér zariadenia
3. Použite statickú IP adresu namiesto DHCP
4. Zmenšite vzdialenosť od smerovača alebo pridajte zosilňovač signálu Wi-Fi
5. Skontrolujte, či nedochádza k rušeniu od iných zariadení
6. Overte, či je napájací zdroj dostatočne výkonný (najmä v prípade zariadenia Raspberry Pi)

### Cloudové služby

#### Problém: Nedá sa pripojiť k Azure IoT Hub
**Chyba:** Overenie zlyhalo, pripojenie odmietnuté

**Riešenie:**
1. **Overte prihlasovacie údaje:**
   - Skontrolujte, či je pripájací reťazec správny
   - Uistite sa, že v pripájacom reťazci nie sú nadbytočné medzery ani zalomenia riadka
2. **Skontrolujte registráciu zariadenia:** Zariadenie musí byť zaregistrované v službe IoT Hub
3. **Brána firewall/proxy:** Uistite sa, že odchádzajúca komunikácia MQTT cez (port 8883) alebo HTTPS cez (port 443) je povolená
4. **Oblasť IoT Hub:** Uistite sa, že služba IoT Hub je spustená a nenachádza sa v inej oblasti, ktorá by spôsobovala oneskorenie
5. **Limity kvóty:** Skontrolujte, či neboli prekročené limity bezplatnej úrovne
6. **Otestujte pripojenie:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problém: Azure Functions sa nespúšťajú
**Príznaky:** Správy sa odosielajú, ale funkcia sa nevykoná

**Riešenie:**
1. Skontrolujte, či je aplikácia Function App spustená (nie je zastavená)
2. Overte pripájací reťazec v nastaveniach aplikácie Function App
3. Skontrolujte protokoly funkcie na portáli Azure
4. Uistite sa, že je koncový bod kompatibilný s Event Hub nakonfigurovaný správne
5. Overte, či formát správy zodpovedá očakávaniam funkcie
6. Skontrolujte plán služby Function App (spotrebný vs. vyhradený)

### MQTT

#### Problém: Pripojenie MQTT zlyháva
**Chyba:** Pripojenie odmietnuté, overenie zlyhalo

**Riešenie:**
1. **Adresa sprostredkovateľa:** Overte, či je URL sprostredkovateľa/a IP adresa správna
2. **Port:** Skontrolujte číslo portu (1883 pre nezašifrované pripojenie, 8883 pre TLS)
3. **Overenie:** Overte používateľské meno/heslo, ak je potrebné
4. **TLS/SSL:** Uistite sa, že certifikáty sú platné a dôveryhodné
5. **Brána firewall:** Skontrolujte, či port nie je blokovaný
6. **Otestujte pomocou klienta MQTT:** Na testovanie použite MQTT Explorer alebo mosquitto_pub/sub

#### Problém: Správy MQTT sa neprijímajú
**Príznaky:** Správy sa publikujú, ale odberatelia ich neprijímajú

**Riešenie:**
1. **Názvy tém:** Overte, či sa téma odberateľa presne zhoduje s témou vydavateľa
2. **Úroveň QoS:** Skúste QoS 1 alebo 2 namiesto 0
3. **Zástupné znaky:** Skontrolujte, či sa zástupné znaky v témach používajú správne (`+` pre jednu úroveň, `#` pre viacero úrovní)
4. **Uchovávané správy:** Vydavateľ môže nastaviť príznak retain, aby sa uchovávala posledná správa
5. **Načasovanie pripojenia:** Uistite sa, že sa odberateľ pripojí pred publikovaním správ

---

## Problémy so senzormi a akčnými členmi

### Senzory Grove

#### Problém: Senzor vracia nesprávne hodnoty
**Príznaky:** Hodnoty sú 0, -1 alebo nezmyselné

**Riešenie:**
1. **Skontrolujte pripojenia:** Uistite sa, že je senzor správne pripojený
2. **Správny port:** Overte, či je senzor pripojený k správnemu typu portu:
   - Analógové senzory → analógové porty (A0, A2, A4)
   - Digitálne senzory → digitálne porty (D5, D16, D18 atď.)
   - Senzory I2C → porty I2C
3. **Kalibrácia:** Niektoré senzory vyžadujú kalibráciu (vlhkosť pôdy, svetlo)
4. **Reštartovanie napájania:** Odpojte a znova pripojte senzor
5. **Technický list senzora:** Skontrolujte parametre a požiadavky senzora

#### Problém: Kapacitný senzor vlhkosti pôdy stále ukazuje mokrú pôdu
**Príznaky:** Senzor ukazuje vysokú vlhkosť, aj keď je pôda suchá

**Riešenie:**
1. **Je potrebná kalibrácia:** Senzory pôdy vyžadujú kalibráciu:
   - Odčítajte hodnotu na vzduchu (suchá referenčná hodnota)
   - Odčítajte hodnotu vo vode (mokrá referenčná hodnota)
   - Namapujte hodnoty medzi týmito hodnotami
2. **Skontrolujte povrchovú vrstvu senzora:** Senzory vlhkosti sa môžu znehodnotiť, ak sa poškodí povrchová vrstva
3. **Umiestnenie:** Uistite sa, že je senzor úplne zasunutý do pôdy

#### Problém: Senzor teploty/a vlhkosti vykazuje nesprávne hodnoty
**Príznaky:** DHT11/DHT22 zobrazuje nesprávnu teplotu alebo vlhkosť

**Riešenie:**
1. **Umiestnenie senzora:** Chráňte ho pred priamym slnečným žiarením, zdrojmi tepla a prúdením vzduchu
2. **Čas zahrievania:** Po zapnutí počkajte 2 sekundy, než začnete odčítavať hodnoty
3. **Frekvencia odčítania:** Senzory DHT potrebujú medzi odčítaniami určitý čas (aspoň 2 sekundy)
4. **Skontrolujte kondenzáciu:** Môže ovplyvniť hodnoty
5. **Kvalita senzora:** DHT11 je menej presný než DHT22

### Kamera

#### Problém: Kamera sa v Raspberry Pi nezistila
**Chyba:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Riešenie:**
1. **Zapnite rozhranie kamery:**
   ```bash
   sudo raspi-config
   ```
   Prejdite na Interface Options → Camera → Enable
2. **Skontrolujte plochý kábel:** Uistite sa, že je kábel kamery správne zasunutý
   - Modrá strana smeruje k portom USB na Pi Zero
   - Modrá strana smeruje od portov USB na Pi 4
3. **Aktualizujte firmvér:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Otestujte kameru:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problém: Obrázky z kamery majú nízku kvalitu
**Príznaky:** Rozmazané, tmavé alebo prepálené obrázky

**Riešenie:**
1. **Zaostrenie:** Odstráňte ochrannú fóliu z objektívu a podľa potreby upravte zaostrenie
2. **Osvetlenie:** Zabezpečte dostatočné osvetlenie
3. **Nastavenia kamery:** V kóde upravte expozíciu, ISO a vyváženie bielej
4. **Stabilita:** Udržujte kameru v stabilnej polohe a v prípade potreby použite statív
5. **Rozlíšenie:** Neprekračujte maximálne rozlíšenie kamery

### Mikrofón a reproduktor

#### Problém: Žiadny zvukový vstup/ani výstup
**Príznaky:** Mikrofón nenahráva, reproduktor neprehráva

**Riešenie:**
1. **Skontrolujte pripojenia:** Overte, či sú zvukové zariadenia správne pripojené
2. **Otestujte hardvér:**
   - Reproduktor: `speaker-test -t wav -c 2`
   - Mikrofón: `arecord -l` na zobrazenie zoznamu, `arecord test.wav` na nahrávanie
3. **Nastavenia hlasitosti:** Skontrolujte a upravte hlasitosť:
   ```bash
   alsamixer
   ```
4. **Vyberte zvukové zariadenie:** V kóde zadajte správne zvukové zariadenie
5. **Problémy s ovládačmi:** Aktualizujte ALSA alebo znova nainštalujte zvukové ovládače

#### Problém: Klobúk ReSpeaker nefunguje
**Príznaky:** Zvukové zariadenie sa nezistilo

**Riešenie:**
1. **Nainštalujte ovládače:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Skontrolujte inštaláciu:** `arecord -l` mal by sa zobraziť ReSpeaker
3. **Aktualizujte firmvér:** Niektoré verzie systému Pi OS vyžadujú aktualizáciu ovládačov
4. **Skontrolujte osadenie:** Uistite sa, že je klobúk správne pripojený ku kolíkom GPIO

---

## Problémy s vývojovým prostredím

### VS Code

#### Problém: Terminál automaticky neaktivuje virtuálne prostredie
**Príznaky:** Terminál sa otvorí, ale venv sa neaktivuje

**Riešenie:**
1. **Nastavte interpret Pythonu:** Command Palette → „Python: Select Interpreter“ → Vyberte venv
2. **Reštartujte VS Code** po výbere interpretra
3. **Skontrolujte nastavenia:** V `settings.json`, pridajte:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problém: Kód sa na zariadení nespúšťa
**Príznaky:** Kód sa spustí, ale na zariadení sa nič nedeje

**Riešenie:**
1. **Overte, či je kód uložený** (skontrolujte bodku na karte súboru)
2. **Skontrolujte, ktorý Python sa spúšťa:** `which python` alebo `where python`
3. **V prípade zariadenia Wio Terminal:** Uistite sa, že sa kód nahráva prostredníctvom PlatformIO (kliknite na tlačidlo nahrávania)
4. **V prípade Raspberry Pi:** Pripojte sa k Pi cez SSH a spustite tam kód
5. **Skontrolujte výstupné okno** či neobsahuje chyby

#### Problém: IntelliSense nezobrazuje funkcie knižnice
**Príznaky:** Pre importované moduly sa nezobrazujú automatické návrhy

**Riešenie:**
1. Uistite sa, že je knižnica nainštalovaná v aktuálnom prostredí
2. Znova načítajte okno VS Code
3. Skontrolujte, či je vybratý správny interpret Pythonu
4. Ak sú k dispozícii, nainštalujte typové definície: `pip install types-<library-name>`

### Virtuálne prostredia Pythonu

#### Problém: Nedá sa vytvoriť virtuálne prostredie
**Chyba:** `The virtual environment was not created successfully`

**Riešenie:**
1. **Nainštalujte modul venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Mal by byť súčasťou Pythonu
   - Windows: Znova nainštalujte Python so všetkými súčasťami
2. **Skontrolujte inštaláciu Pythonu:** Overte, či je Python správne nainštalovaný
3. **Použite úplnú cestu:** Skúste použiť `python3 -m venv .venv` s explicitným volaním python3

#### Problém: Balíky sa nainštalovali na nesprávne miesto
**Príznaky:** Chyba importu po nainštalovaní balíka

**Riešenie:**
1. **Overte, či je venv aktivované:** V príkazovom riadku by sa malo zobrazovať `(.venv)`
2. **Skontrolujte umiestnenie pip:** `which pip` by malo ukazovať na `.venv/bin/pip`
3. **Znova nainštalujte vo venv:** Aktivujte venv a potom `pip install <package>`
4. **Nepoužívajte sudo s pip** vo virtuálnom prostredí

#### Problém: Virtuálne prostredie nie je prenosné
**Príznaky:** Venv po presunutí alebo na inom počítači nefunguje

**Riešenie:**
1. **Nepresúvajte venv:** Odstráňte ho a vytvorte znova na novom mieste
2. **Použite requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Znova vytvorte venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Závislosti

#### Problém: Inštalácia balíka zlyhá
**Chyba:** Počas inštalácie sa vyskytujú rôzne chyby pip

**Riešenie:**
1. **Aktualizujte pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Nainštalujte nástroje na zostavovanie:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Nainštalujte Visual Studio Build Tools
3. **Skontrolujte internetové pripojenie**
4. **Skúste iný register balíkov:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Nainštalujte konkrétnu verziu:** `pip install <package>==<version>`

#### Problém: Konflikty závislostí
**Chyba:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Riešenie:**
1. **Použite nové virtuálne prostredie** pre každý projekt
2. **Aktualizujte balíky:** `pip install --upgrade <package>`
3. **Skontrolujte požiadavky:** Použite `pip check` na vyhľadanie konfliktov
4. **Nainštalujte kompatibilné verzie:** V súbore requirements.txt zadajte rozsahy verzií

---

## Problémy s výkonom

### Problém: Kód sa spúšťa pomaly
**Príznaky:** Oneskorenia, vypršanie časového limitu, nereagovanie

**Riešenie:**
1. **Znížte frekvenciu odčítania senzorov:** Neodčítavajte údaje zo senzorov príliš často
2. **Optimalizujte slučky:** Vyhnite sa aktívnemu čakaniu, použite funkciu sleep() alebo časové oneskorenia
3. **Problémy s pamäťou:**
   - Zatvorte nepotrebné aplikácie
   - Uvoľnite miesto v úložisku
   - Monitorujte pomocou `top` alebo `htop` v zariadení Pi
4. **Rýchlosť karty SD:** Pre Raspberry Pi použite rýchlejšiu kartu SD alebo SSD
5. **Oneskorenia siete:** Pri sieťových volaniach používajte asynchrónne operácie

### Problém: Chyby nedostatku pamäte
**Chyba:** `MemoryError` alebo zamŕzanie systému

**Riešenie:**
1. **V prípade Raspberry Pi:**
   - Zatvorte nepotrebné aplikácie
   - Zväčšite odkladací priestor
   - Použite ľahší operačný systém (verziu Lite)
   - Rozšírte pamäť RAM (Pi 4 má možnosti s kapacitou 2/4/až 8 GB)
2. **V prípade zariadenia Wio Terminal:**
   - Zmenšite veľkosť vyrovnávacích pamätí
   - Používajte menšie obrázky
   - Optimalizujte používanie reťazcov
   - Skontrolujte, či nedochádza k únikom pamäte (neuvoľnená pamäť)

### Problém: Strata alebo poškodenie údajov
**Príznaky:** Chýbajúce správy, poškodené súbory

**Riešenie:**
1. **Problémy s kartou SD:**
   - Používajte kvalitné karty SD (vyhýbajte sa lacným/falzifikátom)
   - Pravidelne zálohujte
   - Bezpečné vypnutie (neodpájajte napájanie)
2. **Pretečenie vyrovnávacej pamäte:** Zväčšite vyrovnávacie pamäte v kóde
3. **Spoľahlivosť siete:** Implementujte opakovanie pokusov a spracovanie chýb
4. **Kvalita služby:** Pre dôležité správy použite MQTT QoS 1 alebo 2

---

## Bežné chybové hlásenia

### `ModuleNotFoundError: No module named 'X'`
**Príčina:** Balík nie je nainštalovaný alebo virtuálne prostredie nie je aktivované

**Riešenie:**
```bash
pip install X
```
Najprv sa uistite, že je virtuálne prostredie aktivované.

### `Permission denied` v systéme Linux/macOS
**Príčina:** Sú potrebné zvýšené oprávnenia alebo je problém s oprávneniami k súboru

**Riešenie:**
- Pri systémových operáciách: Použite `sudo`
- Pri použití pip: NEPOUŽÍVAJTE sudo s venv; najprv aktivujte venv
- Pri použití sériového portu: Pridajte používateľa do skupiny dialout: `sudo usermod -a -G dialout $USER`, potom sa odhláste/a prihláste

### `OSError: [Errno 98] Address already in use`
**Príčina:** Port už používa iný proces

**Riešenie:**
1. Nájdite proces, ktorý používa port: `lsof -i :<port>` alebo `netstat -ano | findstr :<port>`
2. Ukončite proces alebo v kóde použite iný port

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Príčina:** Overenie certifikátu SSL zlyháva

**Riešenie:**
1. Aktualizujte certifikáty: `pip install --upgrade certifi`
2. Skontrolujte, či je systémový čas správny: `date`
3. Len na vývoj (nie na produkčné použitie): Vypnite overovanie v kóde

### `IndentationError: unexpected indent`
**Príčina:** Problémy s odsadením v Pythone (miešanie tabulátorov/a medzier)

**Riešenie:**
1. Používajte jednotné odsadenie (Štyri medzery sú štandardom v Pythone)
2. Nastavte editor tak, aby namiesto tabulátorov používal medzery
3. Vo VS Code nastavte `"editor.insertSpaces": true` a `"editor.tabSize": 4`

### `UnicodeDecodeError` alebo `UnicodeEncodeError`
**Príčina:** Problémy s kódovaním znakov

**Riešenie:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Získanie pomoci

Ak ste vyskúšali tieto kroky na riešenie problémov, no problémy pretrvávajú:

### 1. Skontrolujte existujúce zdroje
- **Dokumentácia:** Pozrite si [README](README.md) a pokyny k lekcii
- **Hardvérové príručky:** Pozrite si [hardware.md](hardware.md) kde nájdete informácie o konkrétnom hardvéri
- **Wiki Seeed Studio:** [Wiki Seeed Studio](https://wiki.seeedstudio.com/) kde nájdete informácie o komponentoch Grove

### 2. Vyhľadajte podobné problémy
- **Problémy na GitHube:** Vyhľadajte [existujúce problémy](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Vyhľadajte chybové hlásenia
- **Fóra zariadení:** Pozrite si fóra Raspberry Pi alebo Arduino

### 3. Vytvorte problém na GitHube
Ak nenájdete riešenie:
1. Prejdite na [Problémy na GitHube](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Kliknite na „New Issue“
3. Uveďte:
   - Jasný opis problému
   - Postup na zopakovanie problému
   - Chybové hlásenia (úplné znenie)
   - verzie hardvéru/a softvéru
   - Čo ste už vyskúšali
   - Snímky obrazovky, ak sú relevantné

### 4. Pridajte sa ku komunite
- **Discord:** [Discord Microsoft Foundry](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Poskytnite kvalitné hlásenia o chybách
Kvalitné hlásenie o chybe obsahuje:
- **Prostredie:** Operačný systém, verzia Pythonu, použitý hardvér
- **Postup na zopakovanie problému:** Presné kroky, ktoré spôsobujú problém
- **Očakávané správanie:** Čo by sa malo stať
- **Skutočné správanie:** Čo sa skutočne deje
- **Chybové hlásenia:** Úplné znenie chyby, nie snímky obrazovky
- **Kód:** Minimálna ukážka kódu, ktorá reprodukuje problém

---

## Tipy na predchádzanie problémom

### Všeobecné osvedčené postupy
1. **Vytvárajte zálohy:** Pravidelné zálohy funkčných SD kariet/kódu
2. **Dokumentujte zmeny:** Do komentárov si zapisujte, čo funguje
3. **Správa verzií:** Na sledovanie zmien v kóde používajte git
4. **Testujte postupne:** Pred spojením otestujte malé zmeny
5. **Čítajte chybové hlásenia:** Často presne napovedia, čo je zle
6. **Pravidelne aktualizujte:** Udržiavajte softvér/firmvér aktuálny
7. **Používajte kvalitné komponenty:** Vyhýbajte sa lacným káblom/napájacím zdrojom
8. **Stabilné napájanie:** Používajte vhodný napájací zdroj (najmä pre Pi)

### Pracovný postup pri vývoji
1. **Začnite jednoducho:** Začnite funkčným ukážkovým kódom
2. **Vykonávajte vždy len jednu zmenu:** Ľahšie zistíte, čo spôsobuje problémy
3. **Testujte často:** Problémy odhalíte včas
4. **Udržujte poriadok:** Logicky organizujte súbory a kód
5. **Komentujte kód:** Vaše budúce ja to ocení

---

*Tento sprievodca riešením problémov je udržiavaný komunitou. Ak nájdete riešenie problému, ktorý tu nie je uvedený, zvážte, prosím, [prispenie](CONTRIBUTING.md) na pomoc ostatným!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->