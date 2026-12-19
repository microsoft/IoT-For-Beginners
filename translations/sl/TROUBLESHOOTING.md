# Vodnik za odpravljanje težav

Ta vodnik vam pomaga odpraviti pogoste težave pri delu z učnim načrtom IoT za začetnike. Težave so zaradi lažje navigacije razvrščene po kategorijah.

## Kazalo vsebine

- [Težave pri namestitvi](#installation-issues)
  - [Namestitev Pythona](#python-installation)
  - [VS Code in razširitve](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Knjižnice Grove](#grove-libraries)
- [Težave s strojno opremo](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Navidezna naprava (CounterFit)](#virtual-device-counterfit)
- [Težave s povezljivostjo](#connectivity-issues)
  - [Povezava Wi-Fi](#wifi-connection)
  - [Storitve v oblaku](#cloud-services)
  - [MQTT](#mqtt)
- [Težave s senzorji in aktuatorji](#sensor-and-actuator-issues)
  - [Senzorji Grove](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon in zvočnik](#microphone-and-speaker)
- [Težave z razvojnim okoljem](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Navidezna okolja Pythona](#python-virtual-environments)
  - [Odvisnosti](#dependencies)
- [Težave z zmogljivostjo](#performance-issues)
- [Pogosta sporočila o napakah](#common-error-messages)
- [Iskanje pomoči](#getting-help)

---

## Težave pri namestitvi

### Namestitev Pythona

#### Težava: različica Pythona je prestara
**Napaka:** `Python 3.6 or higher is required`

**Rešitev:**
1. Prenesite najnovejšo različico Python 3 s spletnega mesta [python.org](https://www.python.org/downloads/)
2. Med namestitvijo v sistemu Windows označite možnost »Add Python to PATH«
3. Preverite namestitev:
   ```bash
   python3 --version
   ```

#### Težava: več različic Pythona povzroča konflikte
**Simptomi:** Zažene se napačna različica Pythona, paketi pa se namestijo na napačno mesto

**Rešitev:**
- **Windows:** Uporabite `py -3` namesto `python` za izrecni zagon Pythona 3
- **macOS/Linux:** Uporabite `python3` namesto `python`
- Za projekte vedno ustvarite in uporabljajte navidezna okolja

#### Težava: ukaz pip ni najden
**Napaka:** `'pip' is not recognized as an internal or external command`

**Rešitev:**
1. Poskusite `pip3` namesto `pip`
2. Ali uporabite `python -m pip` ali `python3 -m pip`
3. Prepričajte se, da je Python dodan v PATH (znova namestite Python in označite to možnost)

### VS Code in razširitve

#### Težava: razširitev Pylance ne deluje
**Simptomi:** Ni funkcij IntelliSense za Python, dopolnjevanja kode ali preverjanja tipov

**Rešitev:**
1. Odprite ukazno paleto VS Code (`Ctrl+Shift+P` ali `Cmd+Shift+P`)
2. Zaženite »Python: Select Interpreter«
3. Izberite ustrezen tolmač Pythona (navidezno okolje, če ga uporabljate)
4. Znova naložite okno VS Code

#### Težava: VS Code ne zazna navideznega okolja
**Simptomi:** Izbran je napačen tolmač Pythona

**Rešitev:**
1. Prepričajte se, da ste v terminalu aktivirali navidezno okolje
2. Odprite ukazno paleto in zaženite »Python: Select Interpreter«
3. Izberite tolmač iz mape `.venv` mapa
4. Preverite vrstico stanja (spodaj levo) prikazuje pravilno različico Pythona

### PlatformIO (Wio Terminal)

#### Težava: namestitev PlatformIO ne uspe
**Napaka:** Različne napake med namestitvijo PlatformIO

**Rešitev:**
1. Prepričajte se, da je VS Code posodobljen
2. Najprej namestite razširitev C/C++
3. Po namestitvi PlatformIO znova zaženite VS Code
4. Preverite internetno povezavo (PlatformIO prenaša velike datoteke)

#### Težava: PlatformIO ne zazna plošče
**Simptomi:** Kode ni mogoče naložiti v Wio Terminal

**Rešitev:**
1. Poskusite z drugim kablom USB (nekateri kabli omogočajo samo polnjenje)
2. Preverite Upravitelja naprav (Windows) ali `ls /dev/tty*` (macOS/Linux)
3. Namestite ali posodobite gonilnike USB
4. Poskusite z drugimi vrati USB
5. Hitro dvakrat premaknite stikalo za vklop na napravi Wio Terminal, da vstopite v način zagonskega nalagalnika

#### Težava: napake pri prevajanju v PlatformIO
**Napaka:** `fatal error: Arduino.h: No such file or directory`

**Rešitev:**
1. Izbrišite mapo `.pio` v projektu
2. V ukazni paleti zaženite »PlatformIO: Rebuild«
3. Prepričajte se, da ima `platformio.ini` pravilno konfiguracijo plošče:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Knjižnice Grove

#### Težava: uvoz knjižnice Grove v Raspberry Pi ne uspe
**Napaka:** `ModuleNotFoundError: No module named 'grove'`

**Rešitev:**
1. Znova namestite knjižnice Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Če uporabljate navidezno okolje, boste morda morali knjižnice namestiti globalno ali jih kopirati
3. Preverite, ali je I2C omogočen: `sudo raspi-config nonint do_i2c 0`

#### Težava: senzor Grove ni zaznan
**Napaka:** `IOError: [Errno 121] Remote I/O error`

**Rešitev:**
1. Preverite fizične povezave (preverite, ali je kabel Grove povsem vstavljen)
2. Preverite, ali je senzor priključen na prava vrata (analogna, digitalna, I2C, UART)
3. Zaženite `i2cdetect -y 1` in preverite, ali se naprava prikaže na vodilu I2C
4. Poskusite z drugim kablom Grove
5. Prepričajte se, da je razširitvena ploščica Grove Base Hat pravilno nameščena na nožice GPIO naprave Raspberry Pi

---

## Težave s strojno opremo

### Raspberry Pi

#### Težava: Raspberry Pi se ne zažene
**Simptomi:** Ni prikaza, lučke LED ne svetijo ali pa je prikazan mavrični zaslon

**Rešitev:**
1. **Preverite napajalnik:** Za Pi 4 uporabite uradni napajalnik USB-C z izhodom 5 V in 3 A
2. **Težave s kartico SD:** 
   - Znova formatirajte kartico SD in ponovno namestite Raspberry Pi OS
   - Poskusite z drugo kartico SD (uporabite priporočene znamke)
   - Prepričajte se, da je kartica SD pravilno vstavljena
3. **Preverite povezavo HDMI:** Poskusite z obema priključkoma HDMI na Pi 4; uporabite priključek HDMI, ki je najbližje napajanju

#### Težava: z napravo Raspberry Pi se ni mogoče povezati prek SSH
**Simptomi:** Povezava je zavrnjena ali je potekla

**Rešitev:**
1. Omogočite SSH:
   - Pri zapisovanju slike na kartico SD z orodjem Raspberry Pi Imager konfigurirajte SSH v dodatnih možnostih
   - Ali ustvarite prazno datoteko z imenom `ssh` (brez končnice) na zagonski particiji
2. Poiščite naslov IP naprave Pi:
   - Preverite povezane naprave v usmerjevalniku
   - Uporabite `ping raspberrypi.local` (če mDNS deluje)
   - Uporabite orodja za pregledovanje omrežja, kot je `nmap` ali Angry IP Scanner
3. Preverite omrežje:
   - Prepričajte se, da sta Pi in računalnik v istem omrežju
   - Namesto povezave Wi-Fi poskusite z ethernetno povezavo
4. Preverite uporabniško ime/geslo (privzeto: uporabniško ime `pi`, geslo `raspberry`)

#### Težava: naprava ne prepozna razširitvene ploščice Grove Base Hat
**Simptomi:** Senzorji ne delujejo, napake I2C

**Rešitev:**
1. Prepričajte se, da je razširitvena ploščica Base Hat pravilno nameščena na vse nožice GPIO
2. Preverite, ali so nožice na napravi Pi ali ploščici Base Hat ukrivljene
3. Omogočite vmesnik I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Preverite, ali I2C deluje: `i2cdetect -y 1`

#### Težava: Raspberry Pi deluje počasi
**Simptomi:** Počasen uporabniški vmesnik, počasen odziv

**Rešitev:**
1. Preverite hitrost kartice SD (uporabite kartico razreda 10 ali višjega oziroma SSD prek USB)
2. Sprostite prostor na disku: `df -h` za preverjanje; izbrišite nepotrebne datoteke
3. Zmanjšajte pomnilnik GPU v `raspi-config` če kamere ne uporabljate/intenzivno uporablja zaslon
4. Zaprite nepotrebne aplikacije
5. Če uporabljate Pi 3 ali starejši model, razmislite o nadgradnji na Pi 4 z več pomnilnika RAM

### Wio Terminal

#### Težava: zaslon naprave Wio Terminal ostane prazen
**Simptomi:** Po nalaganju kode ni prikaza

**Rešitev:**
1. Preverite, ali koda inicializira zaslon (TFT_eSPI knjižnica)
2. Posodobite vdelano programsko opremo naprave Wio Terminal iz vira [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Dodajte kodo za inicializacijo zaslona:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Poskusite naložiti primer programa iz PlatformIO, da preverite strojno opremo

#### Težava: Wi-Fi na napravi Wio Terminal ne deluje
**Simptomi:** Povezava z omrežjem Wi-Fi ni mogoča, napake omrežja

**Rešitev:**
1. **Posodobite vdelano programsko opremo za Wi-Fi:** Upoštevajte navodila v vodniku [za posodobitev vdelane programske opreme Wi-Fi naprave Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Preverite poverilnice za Wi-Fi:** Prepričajte se, da sta SSID in geslo pravilna
3. **Pas Wi-Fi:** Wio Terminal podpira samo Wi-Fi 2,4 GHz (ne pa 5 GHz)
4. **Moč signala:** Približajte se usmerjevalniku
5. **Nastavitve usmerjevalnika:** Nekatera omrežja podjetij/WPA-Enterprise morda ne bodo delovala

#### Težava: računalnik ne prepozna naprave Wio Terminal
**Simptomi:** Naprava USB ni zaznana

**Rešitev:**
1. **Poskusite z drugim kablom USB:** Uporabite kabel za prenos podatkov, ne kabla, ki omogoča samo polnjenje
2. **Vstopite v način zagonskega nalagalnika:** Hitro dvakrat premaknite stikalo za vklop navzdol
   - Modra lučka LED bi morala utripati, naprava pa bi se morala v Upravitelju naprav prikazati kot »Arduino«
3. **Namestite gonilnike (Windows):**
   - Prenesite in namestite [gonilnik USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Poskusite z drugimi vrati USB:** Ne uporabljajte zvezdišč USB; napravo povežite neposredno
5. **Posodobite sistemske gonilnike USB**

#### Težava: senzorji na napravi Wio Terminal ne delujejo
**Simptomi:** Senzorji Grove ne odčitavajo podatkov

**Rešitev:**
1. Preverite povezave kablov Grove
2. Preverite, ali uporabljate prava vrata Grove (leva ali desna)
3. Vključite ustrezne knjižnice za senzor
4. Preverite zahteve senzorja glede napajanja
5. Preizkusite senzor s primerom kode iz knjižnice

### Navidezna naprava (CounterFit)

#### Težava: aplikacija CounterFit se ne zažene
**Napaka:** Različne napake Pythona ob zagonu CounterFit

**Rešitev:**
1. Prepričajte se, da je navidezno okolje aktivirano
2. Namestite/znova namestite CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Preverite, ali so vrata 5000 že v uporabi:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Ustavite proces, ki uporablja vrata 5000, ali uporabite druga vrata:
   ```bash
   counterfit --port 5001
   ```

#### Težava: iz kode se ni mogoče povezati s CounterFit
**Napaka:** Povezava je zavrnjena ali je potekla

**Rešitev:**
1. Preverite, ali CounterFit deluje: v brskalniku odprite `http://127.0.0.1:5000`
2. Preverite, ali se URL povezave v kodi ujema z naslovom CounterFit
3. Prepričajte se, da požarni zid ne blokira povezave
4. Poskusite znova zagnati aplikacijo CounterFit in svojo kodo

#### Težava: senzorji niso prikazani v CounterFit
**Simptomi:** Ustvarjeni senzorji niso prikazani v uporabniškem vmesniku CounterFit

**Rešitev:**
1. Pred zagonom kode ustvarite senzorje v uporabniškem vmesniku CounterFit
2. Osvežite stran brskalnika
3. Preverite, ali se vrsta senzorja ujema s pričakovanji kode
4. Počistite predpomnilnik brskalnika

---

## Težave s povezljivostjo

### Povezava Wi-Fi

#### Težava: naprava se ne more povezati z omrežjem Wi-Fi
**Simptomi:** Časovna omejitev povezave, preverjanje pristnosti ni uspelo

**Rešitev:**
1. **Preverite SSID in geslo:** Preverite, ali so poverilnice pravilne
2. **Pas Wi-Fi:** Večina naprav IoT podpira samo 2,4 GHz (ne pa 5 GHz)
3. **Nastavitve usmerjevalnika:**
   - Če je omogočena, izklopite izolacijo dostopne točke
   - Uporabite varnost WPA2-PSK (izogibajte se WPA3, WEP ali odprtim omrežjem)
   - Prepričajte se, da je DHCP omogočen
4. **Skrita omrežja:** Če je SSID skrit, ga boste morda morali izrecno konfigurirati
5. **Moč signala:** Približajte napravo usmerjevalniku
6. **Motnje:** Druge naprave, mikrovalovne pečice ali stene lahko povzročajo motnje

#### Težava: povezava Wi-Fi se pogosto prekine
**Simptomi:** Občasne prekinitve povezave

**Rešitev:**
1. Preverite stabilnost usmerjevalnika in razmislite o ponovnem zagonu
2. Posodobite vdelano programsko opremo naprave
3. Namesto DHCP uporabite statični naslov IP
4. Zmanjšajte razdaljo do usmerjevalnika ali dodajte ojačevalnik signala Wi-Fi
5. Preverite, ali druge naprave povzročajo motnje
6. Preverite, ali napajalnik zagotavlja dovolj energije (zlasti za Raspberry Pi)

### Storitve v oblaku

#### Težava: povezava z Azure IoT Hub ni mogoča
**Napaka:** Preverjanje pristnosti ni uspelo, povezava je zavrnjena

**Rešitev:**
1. **Preverite poverilnice:**
   - Preverite, ali je povezovalni niz pravilen
   - Prepričajte se, da v povezovalnem nizu ni dodatnih presledkov ali prelomov vrstic
2. **Preverite registracijo naprave:** Naprava mora biti registrirana v IoT Hub
3. **požarni zid/posredniški strežnik:** Prepričajte se, da je izhodni promet MQTT na (vratih 8883) ali HTTPS na (vratih 443) dovoljen
4. **Regija IoT Hub:** Prepričajte se, da IoT Hub deluje in ni v drugi regiji, kar bi povzročalo zakasnitve
5. **Omejitve kvote:** Preverite, ali so bile presežene omejitve brezplačne ravni
6. **Preizkusite povezavo:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Težava: Azure Functions se ne sprožijo
**Simptomi:** Sporočila so poslana, vendar se funkcija ne izvede

**Rešitev:**
1. Preverite, ali aplikacija Function App deluje (ni ustavljena)
2. Preverite povezovalni niz v nastavitvah aplikacije Function App
3. Preverite dnevnike funkcije v portalu Azure
4. Prepričajte se, da je končna točka, združljiva z Event Hub, pravilno konfigurirana
5. Preverite, ali se oblika sporočila ujema s pričakovanji funkcije
6. Preverite paket storitve Function App (poraba ali namenski paket)

### MQTT

#### Težava: povezava MQTT ne uspe
**Napaka:** Povezava zavrnjena, preverjanje pristnosti ni uspelo

**Rešitev:**
1. **Naslov posrednika:** Preverite URL posrednika/IP-naslov je pravilen
2. **Vrata:** Preverite številko vrat (1883 za nešifrirano povezavo, 8883 za TLS)
3. **Preverjanje pristnosti:** Preverite uporabniško ime/geslo, če je potrebno
4. **TLS/SSL:** Prepričajte se, da so potrdila veljavna in zaupanja vredna
5. **Požarni zid:** Preverite, da vrata niso blokirana
6. **Preizkusite z odjemalcem MQTT:** Za preizkus uporabite MQTT Explorer ali mosquitto_pub/sub

#### Težava: sporočila MQTT niso prejeta
**Simptomi:** Sporočila so objavljena, vendar jih naročniki ne prejmejo

**Rešitev:**
1. **Imena tem:** Preverite, ali se tema naročnika natančno ujema s temo izdajatelja
2. **Raven QoS:** Namesto 0 poskusite QoS 1 ali 2
3. **Nadomestni znaki:** Preverite, ali so nadomestni znaki v temah uporabljeni pravilno (`+` za eno raven, `#` za več ravni)
4. **Zadržana sporočila:** Izdajatelj lahko nastavi zastavico retain, da ohrani zadnje sporočilo
5. **Čas povezave:** Prepričajte se, da se naročnik poveže, preden so sporočila objavljena

---

## Težave s senzorji in aktuatorji

### Senzorji Grove

#### Težava: senzor vrača napačne vrednosti
**Simptomi:** Odčitki so 0, -1 ali nesmiselne vrednosti

**Rešitev:**
1. **Preverite povezave:** Prepričajte se, da je senzor pravilno priključen
2. **Pravilna vrata:** Preverite, ali je senzor priključen na pravilno vrsto vrat:
   - Analogni senzorji → analogna vrata (A0, A2, A4)
   - Digitalni senzorji → digitalna vrata (D5, D16, D18 itd.)
   - Senzorji I2C → vrata I2C
3. **Umerjanje:** Nekatere senzorje je treba umeriti (vlažnost tal, svetloba)
4. **Izklop in ponovni vklop:** Odklopite in znova priklopite senzor
5. **Podatkovni list senzorja:** Preverite specifikacije in zahteve senzorja

#### Težava: kapacitivni senzor vlažnosti tal vedno zaznava mokro zemljo
**Simptomi:** Senzor zaznava visoko vlažnost tudi, ko so tla suha

**Rešitev:**
1. **Potrebno je umerjanje:** Senzorje tal je treba umeriti:
   - Odčitajte vrednost na zraku (suha referenčna vrednost)
   - Odčitajte vrednost v vodi (mokra referenčna vrednost)
   - Preslikajte odčitke med tema vrednostma
2. **Preverite prevleko senzorja:** Senzorji vlažnosti se lahko poslabšajo, če je prevleka poškodovana
3. **Namestitev:** Prepričajte se, da je senzor v celoti vstavljen v zemljo

#### Težava: odčitki temperature/in vlažnosti so napačni
**Simptomi:** DHT11/DHT22 prikazuje napačno temperaturo ali vlažnost

**Rešitev:**
1. **Namestitev senzorja:** Izogibajte se neposredni sončni svetlobi, virom toplote in prepihu
2. **Čas ogrevanja:** Po vklopu počakajte 2 sekundi, preden odčitate vrednost senzorja
3. **Pogostost odčitavanja:** Senzorji DHT potrebujejo čas med odčitki (vsaj 2 sekundi)
4. **Preverite, ali je prišlo do kondenzacije:** Lahko vpliva na odčitke
5. **Kakovost senzorja:** DHT11 je manj natančen kot DHT22

### Kamera

#### Težava: kamera na Raspberry Pi ni zaznana
**Napaka:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Rešitev:**
1. **Omogočite vmesnik kamere:**
   ```bash
   sudo raspi-config
   ```
   Pojdite na Interface Options → Camera → Enable
2. **Preverite trakasti kabel:** Prepričajte se, da je kabel kamere pravilno vstavljen
   - Modra stran naj bo obrnjena proti vratom USB na Pi Zero
   - Modra stran naj bo obrnjena stran od vrat USB na Pi 4
3. **Posodobite vdelano programsko opremo:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Preizkusite kamero:**
   ```bash
   raspistill -o test.jpg
   ```

#### Težava: slike kamere so slabe kakovosti
**Simptomi:** Neostre, temne ali preveč svetle slike

**Rešitev:**
1. **Izostritev:** Odstranite zaščitno folijo z leče in po potrebi prilagodite izostritev
2. **Osvetlitev:** Zagotovite ustrezno osvetlitev
3. **Nastavitve kamere:** V kodi prilagodite osvetlitev, ISO in ravnovesje beline
4. **Stabilnost:** Kamero držite pri miru; po potrebi uporabite stojalo
5. **Ločljivost:** Ne prekoračite največje ločljivosti kamere

### Mikrofon in zvočnik

#### Težava: ni zvočnega vhoda/izhoda
**Simptomi:** Mikrofon ne snema, zvočnik ne predvaja

**Rešitev:**
1. **Preverite povezave:** Preverite, ali so zvočne naprave pravilno priključene
2. **Preizkusite strojno opremo:**
   - Zvočnik: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` za prikaz seznama, `arecord test.wav` za snemanje
3. **Nastavitve glasnosti:** Preverite in prilagodite glasnost:
   ```bash
   alsamixer
   ```
4. **Izberite zvočno napravo:** V kodi določite pravilno zvočno napravo
5. **Težave z gonilniki:** Posodobite ALSA ali znova namestite zvočne gonilnike

#### Težava: ReSpeaker hat ne deluje
**Simptomi:** Zvočna naprava ni zaznana

**Rešitev:**
1. **Namestite gonilnike:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Preverite namestitev:** `arecord -l` bi moral prikazati ReSpeaker
3. **Posodobite vdelano programsko opremo:** Nekatere različice Pi OS potrebujejo posodobitve gonilnikov
4. **Preverite namestitev:** Prepričajte se, da je hat pravilno priključen na nožice GPIO

---

## Težave z razvojnim okoljem

### VS Code

#### Težava: terminal samodejno ne aktivira navideznega okolja
**Simptomi:** Terminal se odpre, vendar venv ni aktiviran

**Rešitev:**
1. **Nastavite tolmač Python:** Command Palette → "Python: Select Interpreter" → Izberite venv
2. **Znova zaženite VS Code** po izbiri tolmača
3. **Preverite nastavitve:** V `settings.json`dodajte:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Težava: koda se ne izvaja v napravi
**Simptomi:** Koda se zažene, vendar se v napravi nič ne zgodi

**Rešitev:**
1. **Preverite, ali je koda shranjena** (preverite piko na zavihku datoteke)
2. **Preverite, kateri Python se izvaja:** `which python` ali `where python`
3. **Za Wio Terminal:** Prepričajte se, da je koda naložena prek PlatformIO (kliknite gumb za nalaganje)
4. **Za Raspberry Pi:** Povežite se s Pi prek SSH in tam zaženite kodo
5. **Preverite izhodno okno** za morebitne napake

#### Težava: IntelliSense ne prikazuje funkcij knjižnice
**Simptomi:** Ni samodokončanja za uvožene module

**Rešitev:**
1. Prepričajte se, da je knjižnica nameščena v trenutnem okolju
2. Znova naložite okno VS Code
3. Preverite, ali je izbran pravi tolmač Python
4. Če so na voljo, namestite datoteke s tipskimi namigi: `pip install types-<library-name>`

### Navidezna okolja Python

#### Težava: navideznega okolja ni mogoče ustvariti
**Napaka:** `The virtual environment was not created successfully`

**Rešitev:**
1. **Namestite modul venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Vključen bi moral biti v Python
   - Windows: Znova namestite Python z vsemi komponentami
2. **Preverite namestitev Pythona:** Preverite, ali je Python pravilno nameščen
3. **Uporabite celotno pot:** Poskusite `python3 -m venv .venv` z izrecnim klicem python3

#### Težava: paketi so nameščeni na napačno mesto
**Simptomi:** Napaka pri uvozu po namestitvi paketa

**Rešitev:**
1. **Preverite, ali je venv aktiviran:** V ukaznem pozivu bi moralo biti prikazano `(.venv)`
2. **Preverite mesto namestitve pip:** `which pip` bi moralo kazati na `.venv/bin/pip`
3. **Znova namestite v venv:** Aktivirajte venv, nato `pip install <package>`
4. **S pip ne uporabljajte sudo** v navideznem okolju

#### Težava: navidezno okolje ni prenosljivo
**Simptomi:** Venv ne deluje po premiku ali na drugem računalniku

**Rešitev:**
1. **Ne premikajte venv:** Izbrišite in znova ustvarite na novem mestu
2. **Uporabite requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Znova ustvarite venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Odvisnosti

#### Težava: namestitev paketa ne uspe
**Napaka:** Različne napake pip med namestitvijo

**Rešitev:**
1. **Posodobite pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Namestite orodja za gradnjo:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Namestite Visual Studio Build Tools
3. **Preverite internetno povezavo**
4. **Poskusite z drugim indeksom paketov:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Namestite določeno različico:** `pip install <package>==<version>`

#### Težava: konflikti odvisnosti
**Napaka:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Rešitev:**
1. **Uporabite sveže navidezno okolje** za vsak projekt
2. **Posodobite pakete:** `pip install --upgrade <package>`
3. **Preverite zahteve:** Uporabite `pip check` za iskanje konfliktov
4. **Namestite združljive različice:** V requirements.txt določite razpone različic

---

## Težave z zmogljivostjo

### Težava: koda se izvaja počasi
**Simptomi:** Zakasnitve, časovne omejitve, neodzivno delovanje

**Rešitev:**
1. **Zmanjšajte pogostost odčitavanja senzorjev:** Senzorjev ne odčitavajte prepogosto
2. **Optimizirajte zanke:** Izogibajte se čakanju v zanki, uporabite sleep() ali zakasnitve
3. **Težave s pomnilnikom:**
   - Zaprite nepotrebne aplikacije
   - Sprostite prostor za shranjevanje
   - Spremljajte z `top` ali `htop` na Pi
4. **Hitrost kartice SD:** Za Raspberry Pi uporabite hitrejšo kartico SD ali SSD
5. **Omrežne zakasnitve:** Za omrežne klice uporabite asinhrona opravila

### Težava: napake zaradi pomanjkanja pomnilnika
**Napaka:** `MemoryError` ali zamrznitev sistema

**Rešitev:**
1. **Za Raspberry Pi:**
   - Zaprite nepotrebne aplikacije
   - Povečajte izmenjalni prostor
   - Uporabite lažji OS (Različica Lite)
   - Nadgradite pomnilnik RAM (Pi 4 ima možnosti z 2/4/in 8 GB)
2. **Za Wio Terminal:**
   - Zmanjšajte velikosti medpomnilnikov
   - Uporabite manjše slike
   - Optimizirajte uporabo nizov
   - Preverite puščanje pomnilnika (ne sproščeni pomnilnik)

### Težava: izguba ali poškodba podatkov
**Simptomi:** Manjkajoča sporočila, poškodovane datoteke

**Rešitev:**
1. **Težave s kartico SD:**
   - Uporabljajte kakovostne kartice SD (izogibajte se poceni/ponaredkom)
   - Redno varnostno kopirajte
   - Pravilno zaustavite sistem (ne odklopite napajanja)
2. **Preliv medpomnilnika:** V kodi povečajte velikosti medpomnilnikov
3. **Zanesljivost omrežja:** Dodajte logiko ponovnih poskusov in obravnavo napak
4. **Kakovost storitve:** Za pomembna sporočila uporabite MQTT QoS 1 ali 2

---

## Pogosta sporočila o napakah

### `ModuleNotFoundError: No module named 'X'`
**Vzrok:** Paket ni nameščen ali navidezno okolje ni aktivirano

**Rešitev:**
```bash
pip install X
```
Najprej se prepričajte, da je navidezno okolje aktivirano.

### `Permission denied` v Linuxu/macOS
**Vzrok:** Potrebujete povišana dovoljenja ali pa gre za težavo z dovoljenji za datoteke

**Rešitev:**
- Za sistemska opravila: uporabite `sudo`
- Za pip: S sudo ne uporabljajte venv; najprej aktivirajte venv
- Za serijska vrata: dodajte uporabnika v skupino dialout: `sudo usermod -a -G dialout $USER`, nato se odjavite/in prijavite

### `OSError: [Errno 98] Address already in use`
**Vzrok:** Vrata že uporablja drug proces

**Rešitev:**
1. Poiščite proces, ki uporablja vrata: `lsof -i :<port>` ali `netstat -ano | findstr :<port>`
2. Ustavite proces ali v kodi uporabite druga vrata

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Vzrok:** Preverjanje potrdila SSL ne uspe

**Rešitev:**
1. Posodobite potrdila: `pip install --upgrade certifi`
2. Preverite, ali je sistemska ura pravilna: `date`
3. Samo za razvoj (ne za produkcijo): v kodi onemogočite preverjanje

### `IndentationError: unexpected indent`
**Vzrok:** Težave z zamiki v Pythonu (mešanje tabulatorjev/presledki)

**Rešitev:**
1. Uporabljajte dosledne zamike (Standard v Pythonu so 4 presledki)
2. Urednik nastavite tako, da uporablja presledke namesto tabulatorjev
3. VS Code: nastavite `"editor.insertSpaces": true` in `"editor.tabSize": 4`

### `UnicodeDecodeError` ali `UnicodeEncodeError`
**Vzrok:** Težave s kodiranjem znakov

**Rešitev:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Poiščite pomoč

Če ste poskusili te korake za odpravljanje težav, vendar težave še vedno ne morete rešiti:

### 1. Preverite obstoječe vire
- **Dokumentacija:** Preglejte [README](README.md) in navodila za lekcijo
- **Priročniki za strojno opremo:** Oglejte si [hardware.md](hardware.md) za informacije o določeni strojni opremi
- **Wiki Seeed Studio:** [Wiki Seeed Studio](https://wiki.seeedstudio.com/) za komponente Grove

### 2. Poiščite podobne težave
- **Težave na GitHubu:** Poiščite [obstoječe težave](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Poiščite sporočila o napakah
- **Forumi za naprave:** Oglejte si forume Raspberry Pi ali Arduino

### 3. Ustvarite težavo na GitHubu
Če rešitve ne najdete:
1. Pojdite na [Težave na GitHubu](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Kliknite »New Issue«
3. Navedite:
   - Jasen opis težave
   - Korake za ponovitev težave
   - Sporočila o napakah (celotno besedilo)
   - Različice strojne/in programske opreme
   - Kaj ste že poskusili
   - Posnetke zaslona, če so pomembni

### 4. Pridružite se skupnosti
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Pripravite kakovostna poročila o napakah
Dobro poročilo o napaki vključuje:
- **Okolje:** OS, različico Pythona in uporabljeno strojno opremo
- **Korake za ponovitev težave:** Natančne korake, ki povzročijo težavo
- **Pričakovano delovanje:** Kaj bi se moralo zgoditi
- **Dejansko delovanje:** Kaj se dejansko zgodi
- **Sporočila o napakah:** Celotno besedilo napake, ne posnetkov zaslona
- **Koda:** Najmanjši primer kode, ki ponovi težavo

---

## Nasveti za preprečevanje

### Splošne najboljše prakse
1. **Ustvarjajte varnostne kopije:** Redno varnostno kopirajte delujoče kartice SD/kodo
2. **Dokumentirajte spremembe:** V komentarjih zapišite, kaj deluje
3. **Nadzor različic:** Za sledenje spremembam kode uporabljajte git
4. **Preizkušajte postopoma:** Pred združevanjem preizkusite manjše spremembe
5. **Preberite sporočila o napakah:** Pogosto natančno povedo, kaj je narobe
6. **Redno posodabljajte:** Poskrbite, da bo programska oprema/in vdelana programska oprema posodobljena
7. **Uporabljajte kakovostne komponente:** Izogibajte se poceni kablom/napajalnikom
8. **Stabilno napajanje:** Uporabljajte ustrezen napajalnik (zlasti za Pi)

### Potek razvojnega dela
1. **Začnite preprosto:** Začnite z delujočo vzorčno kodo
2. **Naenkrat spremenite samo eno stvar:** Tako boste lažje ugotovili, kaj povzroča težave
3. **Pogosto preizkušajte:** Težave odkrijte zgodaj
4. **Poskrbite za urejenost:** Datoteke in kodo organizirajte logično
5. **Komentirajte kodo:** V prihodnosti si boste za to hvaležni

---

*Ta vodnik za odpravljanje težav vzdržuje skupnost. Če najdete rešitev za težavo, ki tukaj ni navedena, razmislite o tem, da bi [prispevali](CONTRIBUTING.md) in tako pomagali drugim!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->