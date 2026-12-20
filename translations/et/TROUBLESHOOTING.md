# Tõrkeotsingu juhend

See juhend aitab lahendada levinud probleeme, mis tekivad õppekava „IoT algajatele” kasutamisel. Probleemid on hõlpsamaks leidmiseks kategooriatesse jaotatud.

## Sisukord

- [Paigaldusprobleemid](#installation-issues)
  - [Pythoni paigaldamine](#python-installation)
  - [VS Code ja laiendused](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove'i teegid](#grove-libraries)
- [Riistvaraprobleemid](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtuaalseade (CounterFit)](#virtual-device-counterfit)
- [Ühenduvusprobleemid](#connectivity-issues)
  - [WiFi-ühendus](#wifi-connection)
  - [Pilveteenused](#cloud-services)
  - [MQTT](#mqtt)
- [Andurite ja täiturite probleemid](#sensor-and-actuator-issues)
  - [Grove'i andurid](#grove-sensors)
  - [Kaamera](#camera)
  - [Mikrofon ja kõlar](#microphone-and-speaker)
- [Arenduskeskkonna probleemid](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Pythoni virtuaalkeskkonnad](#python-virtual-environments)
  - [Sõltuvused](#dependencies)
- [Jõudlusprobleemid](#performance-issues)
- [Levinud veateated](#common-error-messages)
- [Abi saamine](#getting-help)

---

## Paigaldusprobleemid

### Pythoni paigaldamine

#### Probleem: Pythoni versioon on liiga vana
**Viga:** `Python 3.6 or higher is required`

**Lahendus:**
1. Laadige alla uusim Python 3 veebilehelt [python.org](https://www.python.org/downloads/)
2. Märkige Windowsi paigaldamise ajal ruut „Add Python to PATH”
3. Kontrollige paigaldust:
   ```bash
   python3 --version
   ```

#### Probleem: mitu Pythoni versiooni põhjustavad konflikte
**Sümptomid:** Käivitatakse vale Pythoni versioon või paketid paigaldatakse valesse asukohta

**Lahendus:**
- **Windows:** Kasutage käsku `py -3` asemel käsku `python` et kutsuda selgesõnaliselt välja Python 3
- **macOS/Linux:** Kasutage käsku `python3` asemel käsku `python`
- Looge projektide jaoks alati virtuaalkeskkonnad ja kasutage neid

#### Probleem: käsku pip ei leita
**Viga:** `'pip' is not recognized as an internal or external command`

**Lahendus:**
1. Proovige käsku `pip3` asemel käsku `pip`
2. Või kasutage käsku `python -m pip` või käsku `python3 -m pip`
3. Veenduge, et Python oleks PATH-i lisatud (paigaldage Python uuesti ja märkige see valik)

### VS Code ja laiendused

#### Probleem: Pylance'i laiendus ei tööta
**Sümptomid:** Pythoni IntelliSense, koodi lõpetamine või tüübikontroll puudub

**Lahendus:**
1. Avage VS Code'i käsupalett (`Ctrl+Shift+P` või `Cmd+Shift+P`)
2. käivitage „Python: Select Interpreter”
3. Valige õige Pythoni interpretaator (virtuaalkeskkond, kui kasutate seda)
4. Laadige VS Code'i aken uuesti

#### Probleem: VS Code ei tuvasta virtuaalkeskkonda
**Sümptomid:** Valitud on vale Pythoni interpretaator

**Lahendus:**
1. Veenduge, et oleksite terminalis virtuaalkeskkonna aktiveerinud
2. Avage käsupalett ja käivitage „Python: Select Interpreter”
3. Valige interpretaator kaustast `.venv` kaust
4. Kontrollige olekuriba (all vasakul) näitab õiget Pythoni versiooni

### PlatformIO (Wio Terminal)

#### Probleem: PlatformIO paigaldamine nurjub
**Viga:** PlatformIO paigaldamisel tekivad mitmesugused vead

**Lahendus:**
1. Veenduge, et VS Code oleks ajakohane
2. Paigaldage esmalt C/C++ laiendus
3. Taaskäivitage VS Code pärast PlatformIO paigaldamist
4. Kontrollige internetiühendust (PlatformIO laadib alla suuri faile)

#### Probleem: PlatformIO ei tuvasta arendusplaati
**Sümptomid:** Koodi ei saa Wio Terminali üles laadida

**Lahendus:**
1. Proovige teist USB-kaablit (mõned kaablid võimaldavad ainult laadimist)
2. Kontrollige seadmehaldurit (Windows) või `ls /dev/tty*` (macOS/Linux)
3. Paigaldage või värskendage USB-draivereid
4. Proovige teist USB-porti
5. Laadimisrežiimi sisenemiseks libistage Wio Terminali toitelülitit kiiresti kaks korda

#### Probleem: PlatformIO kompileerimisvead
**Viga:** `fatal error: Arduino.h: No such file or directory`

**Lahendus:**
1. Kustutage oma projektist kaust `.pio` kaust projektis
2. Käivitage käsupaletist „PlatformIO: Rebuild”
3. Veenduge, et `platformio.ini` sisaldab õiget arendusplaadi konfiguratsiooni:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove'i teegid

#### Probleem: Grove'i teegi importimine Raspberry Pi-s nurjub
**Viga:** `ModuleNotFoundError: No module named 'grove'`

**Lahendus:**
1. Paigaldage Grove'i teegid uuesti:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Virtuaalkeskkonna kasutamisel peate võib-olla teegid paigaldama globaalselt või need kopeerima
3. Kontrollige, kas I2C on lubatud: `sudo raspi-config nonint do_i2c 0`

#### Probleem: Grove'i andurit ei tuvastata
**Viga:** `IOError: [Errno 121] Remote I/O error`

**Lahendus:**
1. Kontrollige füüsilisi ühendusi (veenduge, et Grove'i kaabel oleks täielikult sisestatud)
2. Veenduge, et andur oleks ühendatud õigesse porti (analoog-, digitaal-, I2C- või UART-port)
3. Käivitage käsk `i2cdetect -y 1` et näha, kas seade ilmub I2C siinile
4. Proovige teist Grove'i kaablit
5. Veenduge, et Grove Base Hat oleks Raspberry Pi GPIO-viikudele korralikult paigaldatud

---

## Riistvaraprobleemid

### Raspberry Pi

#### Probleem: Raspberry Pi ei käivitu
**Sümptomid:** Ekraanipilt puudub, LED-id ei sütti või kuvatakse vikerkaarekuva

**Lahendus:**
1. **Kontrollige toiteallikat:** Kasutage Pi 4 jaoks ametlikku 5 V 3 A USB-C toiteallikat
2. **SD-kaardi probleemid:** 
   - Vormindage SD-kaart uuesti ja paigaldage Raspberry Pi OS uuesti
   - Proovige teist SD-kaarti (kasutage soovitatud tootjate kaarte)
   - Veenduge, et SD-kaart oleks korralikult sisestatud
3. **Kontrollige HDMI-ühendust:** Proovige Pi 4 mõlemat HDMI-porti; kasutage toitepistikule lähimat porti

#### Probleem: Raspberry Pi-ga ei saa SSH kaudu ühendust
**Sümptomid:** Ühendusest keeldutakse või ühendus aegub

**Lahendus:**
1. Lubage SSH:
   - SD-kaardi Raspberry Pi Imageriga kirjutamisel seadistage SSH lisavalikutes
   - Või looge tühi fail nimega `ssh` (ilma laiendita) alglaadimispartitsioonis
2. Leidke Pi IP-aadress:
   - Kontrollige ruuteriga ühendatud seadmeid
   - Kasutage käsku `ping raspberrypi.local` (kui mDNS töötab)
   - Kasutage võrguskannimise tööriistu, näiteks `nmap` või Angry IP Scannerit
3. Kontrollige võrku:
   - Veenduge, et Pi oleks arvutiga samas võrgus
   - Proovige WiFi asemel Etherneti-ühendust
4. Kontrollige kasutajanime/parooli (vaikimisi: kasutajanimi `pi`, parool `raspberry`)

#### Probleem: Grove Base Hati ei tuvastata
**Sümptomid:** Andurid ei tööta, I2C vead

**Lahendus:**
1. Veenduge, et Base Hat oleks kõigile GPIO-viikudele korralikult paigaldatud
2. Kontrollige, ega Pi või Base Hati viigud pole kõverad
3. Lubage I2C-liides:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Kontrollige, kas I2C töötab: `i2cdetect -y 1`

#### Probleem: Raspberry Pi töötab aeglaselt
**Sümptomid:** Kasutajaliides hangub, reageerimine on aeglane

**Lahendus:**
1. Kontrollige SD-kaardi kiirust (kasutage Class 10 või kiiremat kaarti või USB kaudu ühendatud SSD-d)
2. Vabastage kettaruumi: `df -h` kontrollimiseks kasutage käsku, kustutage mittevajalikud failid
3. Vähendage GPU mälu hulka failis `raspi-config` kui te kaamerat ei kasuta/intensiivselt kuva jaoks
4. Sulgege mittevajalikud rakendused
5. Kaaluge Pi 4-le üleminekut, kui kasutate Pi 3 või vanemat mudelit ja vajate rohkem RAM-i

### Wio Terminal

#### Probleem: Wio Terminali ekraan jääb tühjaks
**Sümptomid:** Pärast koodi üleslaadimist pilti ei kuvata

**Lahendus:**
1. Kontrollige, kas kood lähtestab ekraani (TFT_eSPI teek)
2. Värskendage Wio Terminali püsivara allikast [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Lisage ekraani lähtestamise kood:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Riistvara testimiseks proovige PlatformIO näidiskoodi üles laadida

#### Probleem: WiFi ei tööta Wio Terminalis
**Sümptomid:** WiFi-ga ei saa ühendust luua, võrgutõrked

**Lahendus:**
1. **Värskendage WiFi püsivara:** Järgige juhendit [Wio Terminali WiFi püsivara värskendamise juhend](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Kontrollige WiFi mandaate:** Veenduge, et SSID ja parool oleksid õiged
3. **WiFi sagedusriba:** Wio Terminal toetab ainult 2,4 GHz WiFi-t (mitte 5 GHz sagedust)
4. **Signaali tugevus:** Liikuge ruuterile lähemale
5. **Ruuteri seaded:** Mõned ettevõttevõrgud/WPA-Enterprise võrgud ei pruugi töötada

#### Probleem: arvuti ei tuvasta Wio Terminali
**Sümptomid:** USB-seadet ei tuvastata

**Lahendus:**
1. **Proovige teist USB-kaablit:** Kasutage andmesidekaablit, mitte ainult laadimiseks mõeldud kaablit
2. **Minge alglaadimisrežiimi:** Libistage toitelülitit kiiresti kaks korda alla
   - Sinine LED peaks pulseerima ja seade ilmuma seadmehalduris nimena „Arduino”
3. **Paigaldage draiverid (Windows):**
   - Laadige alla ja paigaldage [Seeedi USB-draiver](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Proovige teist USB-porti:** Vältige USB-jaotureid, ühendage otse
5. **Värskendage süsteemi USB-draivereid**

#### Probleem: andurid ei tööta Wio Terminaliga
**Sümptomid:** Grove'i andurid ei loe andmeid

**Lahendus:**
1. Kontrollige Grove'i kaabliühendusi
2. Veenduge, et kasutaksite õiget Grove'i porti (vasakut või paremat)
3. Kasutage anduri jaoks õigeid teeke
4. Kontrollige anduri toitenõudeid
5. Testige andurit teegi näidiskoodiga

### Virtuaalseade (CounterFit)

#### Probleem: CounterFit rakendus ei käivitu
**Viga:** CounterFiti käivitamisel tekivad mitmesugused Pythoni vead

**Lahendus:**
1. Veenduge, et virtuaalkeskkond oleks aktiveeritud
2. Paigaldage/paigaldage CounterFit uuesti:
   ```bash
   pip install CounterFit
   ```
3. Kontrollige, et port 5000 poleks juba kasutusel:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Peatage porti 5000 kasutav protsess või kasutage muud porti:
   ```bash
   counterfit --port 5001
   ```

#### Probleem: kood ei saa CounterFitiga ühendust
**Viga:** Ühendusest keeldutakse või ühendus aegub

**Lahendus:**
1. Kontrollige, kas CounterFit töötab: avage brauseris aadress `http://127.0.0.1:5000`
2. Kontrollige, kas koodis olev ühenduse URL vastab CounterFiti aadressile
3. Veenduge, et tulemüür ühendust ei blokeeriks
4. Proovige taaskäivitada nii CounterFit rakendus kui ka oma kood

#### Probleem: andureid ei kuvata CounterFitis
**Sümptomid:** Loodud andurid ei ilmu CounterFiti kasutajaliidesesse

**Lahendus:**
1. Looge andurid CounterFiti kasutajaliideses enne koodi käivitamist
2. Värskendage brauserilehte
3. Kontrollige, kas anduri tüüp vastab sellele, mida kood eeldab
4. Tühjendage brauseri vahemälu

---

## Ühenduvusprobleemid

### WiFi-ühendus

#### Probleem: seade ei saa WiFi-ga ühendust
**Sümptomid:** Ühenduse aegumine, autentimine nurjus

**Lahendus:**
1. **Kontrollige SSID-d ja parooli:** Veenduge, et mandaadid oleksid õiged
2. **WiFi sagedusriba:** Enamik IoT-seadmeid toetab ainult 2,4 GHz sagedust (mitte 5 GHz sagedust)
3. **Ruuteri seaded:**
   - Lülitage pääsupunktide eraldamine välja, kui see on sisse lülitatud
   - Kasutage WPA2-PSK turvet (vältige WPA3, WEP-i ja avatud võrke)
   - Veenduge, et DHCP oleks lubatud
4. **Peidetud võrgud:** Kui SSID on peidetud, peate võib-olla selle selgesõnaliselt seadistama
5. **Signaali tugevus:** Liigutage seade ruuterile lähemale
6. **Häired:** Teised seadmed, mikrolaineahjud või seinad võivad häireid põhjustada

#### Probleem: WiFi-ühendus katkeb sageli
**Sümptomid:** Katkendlik ühenduvus

**Lahendus:**
1. Kontrollige ruuteri stabiilsust ja kaaluge selle taaskäivitamist
2. Värskendage seadme püsivara
3. Kasutage DHCP asemel staatilist IP-aadressi
4. Vähendage kaugust ruuterist või lisage WiFi-laiendi
5. Kontrollige, kas teised seadmed põhjustavad häireid
6. Veenduge, et toiteallika võimsus oleks piisav (eriti Raspberry Pi puhul)

### Pilveteenused

#### Probleem: Azure IoT Hubiga ei saa ühendust
**Viga:** Autentimine nurjus, ühendusest keelduti

**Lahendus:**
1. **Kontrollige mandaate:**
   - Kontrollige, kas ühendusstring on õige
   - Veenduge, et ühendusstringis poleks tühikuid ega reavahetusi
2. **Kontrollige seadme registreerimist:** Seade peab olema IoT Hubis registreeritud
3. **Tulemüür/puhverserver:** Veenduge, et väljaminev MQTT (port 8883) või HTTPS (port 443) oleks lubatud
4. **IoT Hubi piirkond:** Veenduge, et IoT Hub töötaks ja poleks latentsust põhjustavas teises piirkonnas
5. **Kvoodipiirangud:** Kontrollige, kas tasuta paketi limiidid on ületatud
6. **Testige ühendust:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Probleem: Azure Functions ei käivitu
**Sümptomid:** Sõnumid saadetakse, kuid funktsioon ei käivitu

**Lahendus:**
1. Kontrollige, kas Function App töötab (pole peatatud)
2. Kontrollige Function Appi seadetes olevat ühendusstringi
3. Kontrollige funktsiooni logisid Azure Portalist
4. Veenduge, et Event Hubiga ühilduv lõpp-punkt oleks õigesti seadistatud
5. Kontrollige, kas sõnumi vorming vastab funktsiooni ootustele
6. Kontrollige Function Appi teenuseplaani (tarbimispõhine vs. spetsiaalne)

### MQTT

#### Probleem: MQTT-ühendus nurjub
**Viga:** Ühendusest keelduti, autentimine nurjus

**Lahendus:**
1. **Maakleri aadress:** Kontrollige, kas maakleri URL/ja IP-aadress on õiged
2. **Port:** Kontrollige pordi numbrit (1883 krüptimata ühenduse korral, 8883 TLS-i korral)
3. **Autentimine:** Kontrollige kasutajanime/vajaduse korral ka parooli
4. **TLS/SSL:** Veenduge, et sertifikaadid oleksid kehtivad ja usaldusväärsed
5. **Tulemüür:** Kontrollige, et port poleks blokeeritud
6. **Testige MQTT-kliendiga:** Testimiseks kasutage MQTT Explorerit või mosquitto_pub/sub-i

#### Probleem: MQTT-sõnumeid ei võeta vastu
**Tunnused:** Sõnumid avaldatakse, kuid tellijad ei saa neid kätte

**Lahendus:**
1. **Teemade nimed:** Kontrollige, et tellija teema vastaks täpselt avaldaja teemale
2. **QoS-tase:** Proovige taseme 0 asemel QoS 1 või 2
3. **Metamärgid:** Kontrollige, kas teema metamärke kasutatakse õigesti (`+` ühe taseme jaoks, `#` mitme taseme jaoks)
4. **Säilitatavad sõnumid:** Avaldaja saab viimase sõnumi säilitamiseks määrata retain-lipu
5. **Ühenduse ajastus:** Veenduge, et tellija ühenduks enne sõnumite avaldamist

---

## Andurite ja täiturite probleemid

### Grove'i andurid

#### Probleem: andur tagastab valesid väärtusi
**Tunnused:** Näidud on 0, -1 või mõttetud väärtused

**Lahendus:**
1. **Kontrollige ühendusi:** Veenduge, et andur oleks õigesti ühendatud
2. **Õige port:** Kontrollige, kas andur on õiget tüüpi pordis:
   - Analoogandurid → analoogpordid (A0, A2, A4)
   - Digitaalandurid → digitaalpordid (D5, D16, D18 jne)
   - I2C-andurid → I2C-pordid
3. **Kalibreerimine:** Mõned andurid vajavad kalibreerimist (mulla niiskus, valgus)
4. **Toitetsükkel:** Ühendage andur lahti ja uuesti tagasi
5. **Anduri andmeleht:** Kontrollige anduri spetsifikatsioone ja nõudeid

#### Probleem: mahtuvuslik mulla niiskusandur näitab alati märga
**Tunnused:** Andur näitab suurt niiskust ka kuivas pinnases

**Lahendus:**
1. **Vajalik kalibreerimine:** Mullaandurid tuleb kalibreerida:
   - Lugege väärtust õhus (kuiva pinnase algväärtus)
   - Lugege väärtust vees (märja pinnase algväärtus)
   - Seadke näidud nende väärtuste vahele
2. **Kontrollige anduri katet:** Niiskusandurid võivad katte kahjustumisel rikneda
3. **Paigutus:** Veenduge, et andur oleks täielikult pinnasesse sisestatud

#### Probleem: temperatuuri-/ja niiskusanduri näidud on valed
**Tunnused:** DHT11/DHT22 näitab valet temperatuuri või niiskust

**Lahendus:**
1. **Anduri paigutus:** Vältige otsest päikesevalgust, soojusallikaid ja õhuvoolu
2. **Soojenemisaeg:** Oodake pärast sisselülitamist enne näidu lugemist 2 sekundit
3. **Lugemissagedus:** DHT-andurite näitude lugemise vahel peab olema paus (vähemalt 2 sekundit)
4. **Kontrollige kondensaadi olemasolu:** See võib näite mõjutada
5. **Anduri kvaliteet:** DHT11 on vähem täpne kui DHT22

### Kaamera

#### Probleem: Raspberry Pi ei tuvasta kaamerat
**Viga:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Lahendus:**
1. **Lubage kaamera liides:**
   ```bash
   sudo raspi-config
   ```
   Avage Interface Options → Camera → Enable
2. **Kontrollige lintkaablit:** Veenduge, et kaamera kaabel oleks õigesti sisestatud
   - Pi Zero puhul peab sinine pool olema USB-portide poole
   - Pi 4 puhul peab sinine pool olema USB-portidest eemale
3. **Uuendage püsivara:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Testige kaamerat:**
   ```bash
   raspistill -o test.jpg
   ```

#### Probleem: kaamera pildikvaliteet on halb
**Tunnused:** Hägused, tumedad või ülesäritatud pildid

**Lahendus:**
1. **Fookus:** Eemaldage objektiivilt kaitsekile ja reguleerige fookust, kui see on reguleeritav
2. **Valgustus:** Veenduge, et valgust oleks piisavalt
3. **Kaamera seaded:** Reguleerige koodis säritust, ISO-t ja valge tasakaalu
4. **Stabiilsus:** Hoidke kaamera paigal ja kasutage vajaduse korral statiivi
5. **Eraldusvõime:** Ärge ületage kaamera maksimaalset eraldusvõimet

### Mikrofon ja kõlar

#### Probleem: helisisend puudub/või heliväljund
**Tunnused:** Mikrofon ei salvesta, kõlar ei esita heli

**Lahendus:**
1. **Kontrollige ühendusi:** Veenduge, et heliseadmed oleksid õigesti ühendatud
2. **Testige riistvara:**
   - Kõlar: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` loetlemiseks kasutage `arecord test.wav` salvestamiseks kasutage
3. **Helitugevuse seaded:** Kontrollige ja reguleerige helitugevust:
   ```bash
   alsamixer
   ```
4. **Valige heliseade:** Määrake koodis õige heliseade
5. **Draiveriprobleemid:** Uuendage ALSA-t või installige helidraiverid uuesti

#### Probleem: ReSpeakeri laiendusplaat ei tööta
**Tunnused:** Heliseadet ei tuvastata

**Lahendus:**
1. **Installige draiverid:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Kontrollige installimist:** `arecord -l` peaks loetlema ReSpeakeri
3. **Uuendage püsivara:** Mõned Pi OS-i versioonid vajavad draiveriuuendusi
4. **Kontrollige ühendust:** Veenduge, et laiendusplaat oleks GPIO-viikude külge õigesti ühendatud

---

## Arenduskeskkonna probleemid

### VS Code

#### Probleem: terminal ei aktiveeri virtuaalkeskkonda automaatselt
**Tunnused:** Terminal avaneb, kuid venv pole aktiveeritud

**Lahendus:**
1. **Määrake Pythoni interpretaator:** Command Palette → „Python: Select Interpreter” → valige venv
2. **Taaskäivitage VS Code** pärast interpretaatori valimist
3. **Kontrollige seadeid:** Lisage faili `settings.json`järgmine:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Probleem: kood ei tööta seadmes
**Tunnused:** Kood käivitub, kuid seadmes ei juhtu midagi

**Lahendus:**
1. **Veenduge, et kood oleks salvestatud** (kontrollige faili vahekaardil olevat punkti)
2. **Kontrollige, milline Python töötab:** `which python` või `where python`
3. **Wio Terminali korral:** Veenduge, et kood oleks PlatformIO kaudu üles laaditud (klõpsake üleslaadimisnuppu)
4. **Raspberry Pi korral:** Looge Pi-ga SSH-ühendus ja käivitage kood seal
5. **Kontrollige väljundakent** vigade suhtes

#### Probleem: IntelliSense ei kuva teegi funktsioone
**Tunnused:** Imporditud moodulite puhul automaattäide puudub

**Lahendus:**
1. Veenduge, et teek oleks praeguses keskkonnas installitud
2. Laadige VS Code'i aken uuesti
3. Kontrollige, kas valitud on õige Pythoni interpretaator
4. Installige tüübideklaratsioonid, kui need on saadaval: `pip install types-<library-name>`

### Pythoni virtuaalkeskkonnad

#### Probleem: virtuaalkeskkonda ei saa luua
**Viga:** `The virtual environment was not created successfully`

**Lahendus:**
1. **Installige venv-moodul:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: peaks olema Pythoniga kaasas
   - Windows: installige Python koos kõigi komponentidega uuesti
2. **Kontrollige Pythoni installimist:** Veenduge, et Python oleks õigesti installitud
3. **Kasutage täielikku teed:** Proovige käsuga `python3 -m venv .venv` ja kasutage selgesõnaliselt python3

#### Probleem: paketid installiti valesse asukohta
**Tunnused:** Pärast paketi installimist ilmneb impordiviga

**Lahendus:**
1. **Veenduge, et venv oleks aktiveeritud:** Käsuviibal peaks olema näha `(.venv)`
2. **Kontrollige pigi asukohta:** `which pip` peaks viitama asukohale `.venv/bin/pip`
3. **Installige venv-is uuesti:** Aktiveerige venv ja seejärel käivitage `pip install <package>`
4. **Ärge kasutage pip-iga sudo-t** virtuaalkeskkonnas

#### Probleem: virtuaalkeskkond pole teisaldatav
**Tunnused:** Venv ei tööta pärast teisaldamist või teises arvutis

**Lahendus:**
1. **Ärge teisaldage venv-keskkondi:** Kustutage ja looge uues asukohas uuesti
2. **Kasutage faili requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Looge venv uuesti:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Sõltuvused

#### Probleem: paketi installimine nurjub
**Viga:** Installimise ajal ilmneb mitmesuguseid pip-i vigu

**Lahendus:**
1. **Uuendage pip-i:**
   ```bash
   pip install --upgrade pip
   ```
2. **Installige ehitustööriistad:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: installige Visual Studio Build Tools
3. **Kontrollige internetiühendust**
4. **Proovige teist paketiregistrit:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Installige kindel versioon:** `pip install <package>==<version>`

#### Probleem: sõltuvuskonfliktid
**Viga:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Lahendus:**
1. **Kasutage iga projekti jaoks uut virtuaalkeskkonda** iga projekti puhul
2. **Uuendage pakette:** `pip install --upgrade <package>`
3. **Kontrollige nõudeid:** Kasutage käsku `pip check` konfliktide leidmiseks
4. **Installige ühilduvad versioonid:** Määrake failis requirements.txt versioonivahemikud

---

## Jõudlusprobleemid

### Probleem: kood töötab aeglaselt
**Tunnused:** Viivitused, ajalõpud ja reageerimatus

**Lahendus:**
1. **Vähendage andurite lugemissagedust:** Ärge lugege andureid liiga sageli
2. **Optimeerige tsükleid:** Vältige hõivatud ootamist ja kasutage sleep-i() või viivitusi
3. **Mäluprobleemid:**
   - Sulgege mittevajalikud rakendused
   - Vabastage salvestusruumi
   - Jälgige käsuga `top` või `htop` Pi-s
4. **SD-kaardi kiirus:** Kasutage Raspberry Pi jaoks kiiremat SD-kaarti või SSD-d
5. **Võrguviivitused:** Kasutage võrgupäringute jaoks asünkroonseid toiminguid

### Probleem: mälu otsasaamise vead
**Viga:** `MemoryError` või süsteemi hangumine

**Lahendus:**
1. **Raspberry Pi korral:**
   - Sulgege mittevajalikud rakendused
   - Suurendage saalemälu
   - Kasutage kergemat operatsioonisüsteemi (Lite-versioon)
   - Suurendage RAM-i (Pi 4-l on 2,/4/ja 8 GB valikud)
2. **Wio Terminali korral:**
   - Vähendage puhvrite suurust
   - Kasutage väiksemaid pilte
   - Optimeerige stringide kasutamist
   - Kontrollige mälulekkeid (vabastamata mälu)

### Probleem: andmekadu või andmete rikkumine
**Tunnused:** Puuduvad sõnumid, rikutud failid

**Lahendus:**
1. **SD-kaardi probleemid:**
   - Kasutage kvaliteetseid SD-kaarte (vältige odavaid/võltskaarte)
   - Tehke regulaarselt varukoopiaid
   - Lülitage seade korrektselt välja (ärge katkestage toidet)
2. **Puhvri ületäitumine:** Suurendage koodis puhvrite suurust
3. **Võrgu töökindlus:** Rakendage korduskatsete loogika ja veakäsitlus
4. **Teenuse kvaliteet:** Kasutage oluliste sõnumite jaoks MQTT QoS-i taset 1 või 2

---

## Levinud veateated

### `ModuleNotFoundError: No module named 'X'`
**Põhjus:** Pakett pole installitud või virtuaalkeskkond pole aktiveeritud

**Lahendus:**
```bash
pip install X
```
Veenduge kõigepealt, et virtuaalkeskkond oleks aktiveeritud.

### `Permission denied` Linuxis/macOS-is
**Põhjus:** Vajalikud on kõrgendatud õigused või probleem on failide õigustega

**Lahendus:**
- Süsteemitoimingute jaoks: kasutage `sudo`
- pip-i puhul: ÄRGE kasutage venv-is sudo-t, aktiveerige kõigepealt venv
- Jadapordi jaoks: lisage kasutaja dialout-rühma: `sudo usermod -a -G dialout $USER`, seejärel logige välja/ja sisse

### `OSError: [Errno 98] Address already in use`
**Põhjus:** Port on juba mõne teise protsessi kasutuses

**Lahendus:**
1. Leidke porti kasutav protsess: `lsof -i :<port>` või `netstat -ano | findstr :<port>`
2. Lõpetage protsess või kasutage koodis teist porti

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Põhjus:** SSL-sertifikaadi valideerimine nurjub

**Lahendus:**
1. Uuendage sertifikaate: `pip install --upgrade certifi`
2. Kontrollige, kas süsteemi kellaaeg on õige: `date`
3. Ainult arendamiseks (mitte tootmiskeskkonnas): keelake koodis valideerimine

### `IndentationError: unexpected indent`
**Põhjus:** Pythoni taandeprobleemid (tabulaatorite/ja tühikute segamine)

**Lahendus:**
1. Kasutage ühtset taanet (4 tühikut on Pythoni standard)
2. Seadistage redaktor kasutama tabulaatorite asemel tühikuid
3. VS Code: määrake `"editor.insertSpaces": true` ja `"editor.tabSize": 4`

### `UnicodeDecodeError` või `UnicodeEncodeError`
**Põhjus:** Märgikodeeringu probleemid

**Lahendus:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Abi saamine

Kui proovisite neid tõrkeotsingu samme, kuid probleemid püsivad:

### 1. Vaadake olemasolevaid abimaterjale
- **Dokumentatsioon:** Tutvuge failiga [README](README.md) ja õppetunni juhistega
- **Riistvarajuhendid:** Vaadake faili [hardware.md](hardware.md) riistvarapõhise teabe saamiseks
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) Grove'i komponentide kohta

### 2. Otsige sarnaseid probleeme
- **GitHubi probleemid:** Otsige [olemasolevate probleemide hulgast](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Otsige veateadete järgi
- **Seadmefoorumid:** Vaadake Raspberry Pi või Arduino foorumeid

### 3. Looge GitHubi probleem
Kui te lahendust ei leia:
1. Minge lehele [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Klõpsake „New Issue”
3. Esitage järgmine teave:
   - Probleemi selge kirjeldus
   - Probleemi taastekitamise sammud
   - Veateated (täielik tekst)
   - Riistvara/ja tarkvara versioonid
   - Mida olete juba proovinud
   - Vajaduse korral ekraanipildid

### 4. Liituge kogukonnaga
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Esitage head veateated
Hea veateade sisaldab järgmist:
- **Keskkond:** Operatsioonisüsteem, Pythoni versioon ja kasutatud riistvara
- **Probleemi taastekitamise sammud:** Täpsed sammud, mis probleemi põhjustavad
- **Oodatav käitumine:** Mis peaks juhtuma
- **Tegelik käitumine:** Mis tegelikult juhtub
- **Veateated:** Veateate täielik tekst, mitte ekraanipildid
- **Kood:** Minimaalne koodinäide, mis probleemi taasesitab

---

## Ennetamise näpunäited

### Üldised head tavad
1. **Hoia varukoopiaid:** Töötavate SD-kaartide regulaarne varundamine/kood
2. **Dokumenteeri muudatused:** Pane kommentaarides kirja, mis töötab
3. **Versioonihaldus:** Jälgi koodimuudatusi gitiga
4. **Testi järk-järgult:** Testi väikesi muudatusi enne nende ühendamist
5. **Loe veateateid:** Need ütlevad sageli täpselt, mis on valesti
6. **Uuenda regulaarselt:** Hoia tarkvara/ja püsivara ajakohasena
7. **Kasuta kvaliteetseid komponente:** Väldi odavaid kaableid/ja toiteplokke
8. **Stabiilne toide:** Kasuta sobivat toiteplokki (eriti Pi puhul)

### Arendustöövoog
1. **Alusta lihtsalt:** Alusta töötava näidiskoodiga
2. **Muuda korraga üht asja:** Nii on lihtsam leida, mis probleemi põhjustab
3. **Testi sageli:** Avastad probleemid varakult
4. **Hoia kõik korras:** Korralda failid ja kood loogiliselt
5. **Kommenteeri koodi:** Tuleviku sina on selle eest tänulik

---

*Seda tõrkeotsingu juhendit haldab kogukond. Kui leiad siin loetlemata probleemile lahenduse, kaalu palun [panustamist](CONTRIBUTING.md) teiste aitamiseks!!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->