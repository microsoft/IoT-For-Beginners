# Vodič za rješavanje problema

Ovaj vam vodič pomaže riješiti uobičajene probleme pri radu s nastavnim programom IoT for Beginners. Problemi su organizirani po kategorijama radi lakšeg snalaženja.

## Sadržaj

- [Problemi s instalacijom](#installation-issues)
  - [Instalacija Pythona](#python-installation)
  - [VS Code i proširenja](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove biblioteke](#grove-libraries)
- [Problemi s hardverom](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtualni uređaj (CounterFit)](#virtual-device-counterfit)
- [Problemi s povezivanjem](#connectivity-issues)
  - [Wi-Fi veza](#wifi-connection)
  - [Usluge u oblaku](#cloud-services)
  - [MQTT](#mqtt)
- [Problemi sa senzorima i aktuatorima](#sensor-and-actuator-issues)
  - [Grove senzori](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon i zvučnik](#microphone-and-speaker)
- [Problemi s razvojnim okruženjem](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Python virtualna okruženja](#python-virtual-environments)
  - [Ovisnosti](#dependencies)
- [Problemi s performansama](#performance-issues)
- [Uobičajene poruke o pogreškama](#common-error-messages)
- [Zatražite pomoć](#getting-help)

---

## Problemi s instalacijom

### Instalacija Pythona

#### Problem: Verzija Pythona je prestara
**Pogreška:** `Python 3.6 or higher is required`

**Rješenje:**
1. Preuzmite najnoviju verziju Pythona 3 s [python.org](https://www.python.org/downloads/)
2. Tijekom instalacije u sustavu Windows označite „Add Python to PATH”
3. Provjerite instalaciju:
   ```bash
   python3 --version
   ```

#### Problem: Više verzija Pythona uzrokuje sukobe
**Simptomi:** Pokreće se pogrešna verzija Pythona, paketi se instaliraju na pogrešno mjesto

**Rješenje:**
- **Windows:** Upotrijebite `py -3` umjesto `python` kako biste izričito pozvali Python 3
- **macOS/Linux:** Upotrijebite `python3` umjesto `python`
- Za projekte uvijek stvarajte i koristite virtualna okruženja

#### Problem: Naredba pip nije pronađena
**Pogreška:** `'pip' is not recognized as an internal or external command`

**Rješenje:**
1. Pokušajte upotrijebiti `pip3` umjesto `pip`
2. Ili upotrijebite `python -m pip` ili `python3 -m pip`
3. Provjerite je li Python dodan u PATH (ponovno instalirajte Python i označite tu mogućnost)

### VS Code i proširenja

#### Problem: Proširenje Pylance ne radi
**Simptomi:** Nema Python IntelliSensea, dovršavanja koda ni provjere tipova

**Rješenje:**
1. Otvorite paletu naredbi u VS Codeu (`Ctrl+Shift+P` ili `Cmd+Shift+P`)
2. Pokrenite „Python: Select Interpreter”
3. Odaberite odgovarajući interpreter za Python (virtualno okruženje ako ga koristite)
4. Ponovno učitajte prozor VS Codea

#### Problem: VS Code ne prepoznaje virtualno okruženje
**Simptomi:** Odabran je pogrešan interpreter za Python

**Rješenje:**
1. Provjerite jeste li aktivirali virtualno okruženje u terminalu
2. Otvorite paletu naredbi i pokrenite „Python: Select Interpreter”
3. Odaberite interpreter iz mape `.venv` mapa
4. Provjerite traku stanja (dolje lijevo) prikazuje li ispravnu verziju Pythona

### PlatformIO (Wio Terminal)

#### Problem: Instalacija PlatformIOa ne uspijeva
**Pogreška:** Razne pogreške tijekom instalacije PlatformIOa

**Rješenje:**
1. Provjerite je li VS Code ažuriran
2. Najprije instalirajte proširenje C/C++
3. Nakon instalacije PlatformIOa ponovno pokrenite VS Code
4. Provjerite internetsku vezu (PlatformIO preuzima velike datoteke)

#### Problem: PlatformIO ne prepoznaje pločicu
**Simptomi:** Nije moguće učitati kod na Wio Terminal

**Rješenje:**
1. Pokušajte upotrijebiti drugi USB kabel (neki kabeli služe samo za punjenje)
2. Provjerite Upravitelj uređaja (Windows) ili `ls /dev/tty*` (macOS/Linux)
3. Instalirajte ili ažurirajte USB upravljačke programe
4. Pokušajte s drugim USB priključkom
5. Brzo dvaput pomaknite prekidač napajanja na Wio Terminalu kako biste ušli u način rada bootloadera

#### Problem: Pogreške pri prevođenju u PlatformIOu
**Pogreška:** `fatal error: Arduino.h: No such file or directory`

**Rješenje:**
1. Izbrišite mapu `.pio` u svojem projektu
2. Pokrenite „PlatformIO: Rebuild” iz palete naredbi
3. Provjerite ima li datoteka `platformio.ini` ispravnu konfiguraciju pločice:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove biblioteke

#### Problem: Uvoz Grove biblioteke ne uspijeva na Raspberry Piju
**Pogreška:** `ModuleNotFoundError: No module named 'grove'`

**Rješenje:**
1. Ponovno instalirajte Grove biblioteke:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Ako koristite virtualno okruženje, možda ćete biblioteke morati instalirati globalno ili ih kopirati
3. Provjerite je li I2C omogućen: `sudo raspi-config nonint do_i2c 0`

#### Problem: Grove senzor nije prepoznat
**Pogreška:** `IOError: [Errno 121] Remote I/O error`

**Rješenje:**
1. Provjerite fizičke spojeve (provjerite je li Grove kabel do kraja utaknut)
2. Provjerite je li senzor spojen na odgovarajući priključak (analogni, digitalni, I2C, UART)
3. Pokrenite `i2cdetect -y 1` kako biste provjerili pojavljuje li se uređaj na sabirnici I2C
4. Pokušajte s drugim Grove kabelom
5. Provjerite je li Grove Base Hat pravilno postavljen na GPIO pinove Raspberry Pija

---

## Problemi s hardverom

### Raspberry Pi

#### Problem: Raspberry Pi se ne pokreće
**Simptomi:** Nema prikaza ni aktivnosti LED-a ili se prikazuje zaslon duginih boja

**Rješenje:**
1. **Provjerite napajanje:** Za Pi 4 upotrijebite službeno USB-C napajanje od 5 V i 3 A
2. **Problemi sa SD karticom:** 
   - Ponovno formatirajte SD karticu i ponovno instalirajte Raspberry Pi OS
   - Pokušajte s drugom SD karticom (koristite preporučene marke)
   - Provjerite je li SD kartica pravilno umetnuta
3. **Provjerite HDMI vezu:** Pokušajte s oba HDMI priključka na Pi 4; koristite HDMI priključak najbliži napajanju

#### Problem: Nije moguće povezati se s Raspberry Pijem putem SSH-a
**Simptomi:** Veza je odbijena ili je isteklo vrijeme čekanja

**Rješenje:**
1. Omogućite SSH:
   - Prilikom zapisivanja slike na SD karticu pomoću Raspberry Pi Imagera konfigurirajte SSH u naprednim postavkama
   - Ili izradite praznu datoteku naziva `ssh` (bez nastavka) na particiji za pokretanje
2. Pronađite IP adresu Pi uređaja:
   - Provjerite povezane uređaje na usmjerivaču
   - Upotrijebite `ping raspberrypi.local` (ako mDNS radi)
   - Upotrijebite alate za skeniranje mreže kao što je `nmap` ili Angry IP Scanner
3. Provjerite mrežu:
   - Provjerite je li Pi na istoj mreži kao i vaše računalo
   - Umjesto Wi-Fi veze pokušajte s Ethernet vezom
4. Provjerite korisničko ime/lozinku (zadano: korisničko ime `pi`, lozinka `raspberry`)

#### Problem: Grove Base Hat nije prepoznat
**Simptomi:** Senzori ne rade, pojavljuju se pogreške I2C

**Rješenje:**
1. Provjerite je li Base Hat pravilno postavljen na sve GPIO pinove
2. Provjerite jesu li pinovi na Pi uređaju ili Base Hatu savijeni
3. Omogućite sučelje I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Provjerite radi li I2C: `i2cdetect -y 1`

#### Problem: Raspberry Pi radi sporo
**Simptomi:** Sučelje je tromo, odziv je spor

**Rješenje:**
1. Provjerite brzinu SD kartice (koristite karticu klase 10 ili bolju, ili SSD putem USB-a)
2. Oslobodite prostor na disku: `df -h` kako biste provjerili; izbrišite nepotrebne datoteke
3. Smanjite memoriju GPU-a u `raspi-config` ako ne koristite kameru/intenzivno koristite zaslon
4. Zatvorite nepotrebne aplikacije
5. Ako koristite Pi 3 ili stariji model, razmislite o nadogradnji na Pi 4 s više RAM-a

### Wio Terminal

#### Problem: Zaslon Wio Terminala ostaje prazan
**Simptomi:** Nema prikaza nakon učitavanja koda

**Rješenje:**
1. Provjerite inicijalizira li kod zaslon (TFT_eSPI biblioteka)
2. Ažurirajte firmver Wio Terminala s [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Dodajte kod za inicijalizaciju zaslona:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Pokušajte učitati primjer skice iz PlatformIOa kako biste testirali hardver

#### Problem: Wi-Fi ne radi na Wio Terminalu
**Simptomi:** Nije moguće povezati se s Wi-Fi mrežom, mrežne pogreške

**Rješenje:**
1. **Ažurirajte Wi-Fi firmver:** Slijedite upute u vodiču za ažuriranje Wi-Fi firmvera za [Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Provjerite vjerodajnice za Wi-Fi:** Provjerite jesu li SSID i lozinka točni
3. **Wi-Fi frekvencijski pojas:** Wio Terminal podržava samo Wi-Fi od 2,4 GHz (ne 5 GHz)
4. **Jačina signala:** Približite se usmjerivaču
5. **Postavke usmjerivača:** Neke poslovne/mreže WPA-Enterprise možda neće raditi

#### Problem: Računalo ne prepoznaje Wio Terminal
**Simptomi:** USB uređaj nije prepoznat

**Rješenje:**
1. **Pokušajte s drugim USB kabelom:** Upotrijebite podatkovni kabel, a ne kabel namijenjen samo punjenju
2. **Uđite u način rada bootloadera:** Brzo dvaput pomaknite prekidač napajanja prema dolje
   - Plava LED lampica trebala bi pulsirati, a uređaj bi se u Upravitelju uređaja trebao pojaviti kao „Arduino”
3. **Instalirajte upravljačke programe (Windows):**
   - Preuzmite i instalirajte [Seeed USB driver](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Pokušajte s drugim USB priključkom:** Izbjegavajte USB čvorišta, spojite uređaj izravno
5. **Ažurirajte USB upravljačke programe sustava**

#### Problem: Senzori ne rade na Wio Terminalu
**Simptomi:** Grove senzori ne očitavaju podatke

**Rješenje:**
1. Provjerite spojeve Grove kabela
2. Provjerite koristite li odgovarajući Grove priključak (lijevi ili desni)
3. Uključite odgovarajuće biblioteke za senzor
4. Provjerite zahtjeve senzora za napajanje
5. Testirajte senzor pomoću primjera koda iz biblioteke

### Virtualni uređaj (CounterFit)

#### Problem: Aplikacija CounterFit se ne pokreće
**Pogreška:** Razne Python pogreške pri pokretanju aplikacije CounterFit

**Rješenje:**
1. Provjerite je li virtualno okruženje aktivirano
2. Instalirajte/ponovno instalirajte CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Provjerite nije li priključak 5000 već zauzet:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Zaustavite proces koji koristi priključak 5000 ili upotrijebite drugi priključak:
   ```bash
   counterfit --port 5001
   ```

#### Problem: Nije moguće povezati se s CounterFitom iz koda
**Pogreška:** Veza je odbijena ili je isteklo vrijeme čekanja

**Rješenje:**
1. Provjerite radi li CounterFit: otvorite u pregledniku `http://127.0.0.1:5000`
2. Provjerite podudara li se URL veze u kodu s adresom CounterFita
3. Provjerite ne blokira li vatrozid vezu
4. Pokušajte ponovno pokrenuti aplikaciju CounterFit i svoj kod

#### Problem: Senzori se ne prikazuju u CounterFitu
**Simptomi:** Stvoreni senzori ne prikazuju se u sučelju CounterFita

**Rješenje:**
1. Stvorite senzore u sučelju CounterFita prije pokretanja koda
2. Osvježite stranicu preglednika
3. Provjerite podudara li se vrsta senzora s onom koju kod očekuje
4. Očistite predmemoriju preglednika

---

## Problemi s povezivanjem

### Wi-Fi veza

#### Problem: Uređaj se ne može povezati s Wi-Fi mrežom
**Simptomi:** Isteklo je vrijeme čekanja na vezu, provjera autentičnosti nije uspjela

**Rješenje:**
1. **Provjerite SSID i lozinku:** Provjerite jesu li vjerodajnice točne
2. **Wi-Fi frekvencijski pojas:** Većina IoT uređaja podržava samo 2,4 GHz (ne 5 GHz)
3. **Postavke usmjerivača:**
   - Onemogućite izolaciju pristupne točke ako je uključena
   - Koristite sigurnost WPA2-PSK (izbjegavajte WPA3, WEP ili otvorene mreže)
   - Provjerite je li DHCP omogućen
4. **Skrivene mreže:** Ako je SSID skriven, možda ćete ga morati izričito konfigurirati
5. **Jačina signala:** Približite uređaj usmjerivaču
6. **Smetnje:** Drugi uređaji, mikrovalne pećnice ili zidovi mogu uzrokovati smetnje

#### Problem: Wi-Fi veza često se prekida
**Simptomi:** Povremeni prekidi veze

**Rješenje:**
1. Provjerite stabilnost usmjerivača i razmislite o ponovnom pokretanju
2. Ažurirajte firmver uređaja
3. Umjesto DHCP-a koristite statičku IP adresu
4. Smanjite udaljenost od usmjerivača ili dodajte Wi-Fi pojačivač signala
5. Provjerite ometaju li vezu drugi uređaji
6. Provjerite je li napajanje dovoljno snažno (osobito za Raspberry Pi)

### Usluge u oblaku

#### Problem: Nije moguće povezati se s Azure IoT Hubom
**Pogreška:** Provjera autentičnosti nije uspjela, veza je odbijena

**Rješenje:**
1. **Provjerite vjerodajnice:**
   - Provjerite je li niz veze točan
   - Provjerite da u nizu veze nema dodatnih razmaka ni prijeloma redaka
2. **Provjerite registraciju uređaja:** Uređaj mora biti registriran u IoT Hubu
3. **Vatrozid/proxy:** Provjerite jesu li odlazne MQTT veze (priključak 8883) ili HTTPS veze (priključak 443) dopuštene
4. **Regija IoT Huba:** Provjerite radi li IoT Hub i nije li u drugoj regiji koja uzrokuje kašnjenje
5. **Ograničenja kvote:** Provjerite jesu li prekoračena ograničenja besplatne tarife
6. **Testirajte vezu:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problem: Azure Functions se ne pokreću
**Simptomi:** Poruke su poslane, ali funkcija se ne izvršava

**Rješenje:**
1. Provjerite radi li Function App (nije zaustavljen)
2. Provjerite niz veze u postavkama aplikacije Function App
3. Provjerite zapisnike funkcije na portalu Azure
4. Provjerite je li krajnja točka kompatibilna s Event Hubom pravilno konfigurirana
5. Provjerite odgovara li format poruke očekivanjima funkcije
6. Provjerite plan usluge Function Appa (potrošni ili namjenski)

### MQTT

#### Problem: MQTT veza ne uspijeva
**Pogreška:** Veza je odbijena, provjera autentičnosti nije uspjela

**Rješenje:**
1. **Adresa posrednika:** Provjerite URL posrednika/IP adresa je točna
2. **Priključak:** Provjerite broj priključka (1883 za nešifriranu vezu, 8883 za TLS)
3. **Provjera autentičnosti:** Provjerite korisničko ime/lozinku ako je potrebna
4. **TLS/SSL:** Provjerite jesu li certifikati valjani i pouzdani
5. **Vatrozid:** Provjerite da priključak nije blokiran
6. **Testirajte MQTT klijentom:** Upotrijebite MQTT Explorer ili mosquitto_pub/sub za testiranje

#### Problem: MQTT poruke se ne primaju
**Simptomi:** Poruke su objavljene, ali ih pretplatnici ne primaju

**Rješenje:**
1. **Nazivi tema:** Provjerite podudara li se tema pretplatnika točno s temom izdavača
2. **Razina QoS-a:** Pokušajte s QoS-om 1 ili 2 umjesto 0
3. **Zamjenski znakovi:** Provjerite upotrebljavaju li se zamjenski znakovi tema ispravno (`+` za jednu razinu, `#` za više razina)
4. **Zadržane poruke:** Izdavač može postaviti zastavicu retain kako bi se zadržala zadnja poruka
5. **Vrijeme povezivanja:** Provjerite je li se pretplatnik povezao prije objavljivanja poruka

---

## Problemi sa senzorima i aktuatorima

### Grove senzori

#### Problem: Senzor vraća netočne vrijednosti
**Simptomi:** Očitavanja su 0, -1 ili besmislene vrijednosti

**Rješenje:**
1. **Provjerite spojeve:** Provjerite je li senzor pravilno spojen
2. **Odgovarajući priključak:** Provjerite je li senzor u odgovarajućoj vrsti priključka:
   - Analogni senzori → analogni priključci (A0, A2, A4)
   - Digitalni senzori → digitalni priključci (D5, D16, D18 itd.)
   - I2C senzori → I2C priključci
3. **Kalibracija:** Neke senzore treba kalibrirati (vlažnost tla, svjetlost)
4. **Isključivanje i ponovno uključivanje napajanja:** Odspojite i ponovno spojite senzor
5. **Podatkovna tablica senzora:** Provjerite specifikacije i zahtjeve senzora

#### Problem: Kapacitivni senzor vlažnosti tla stalno očitava mokro tlo
**Simptomi:** Senzor očitava visoku vlažnost čak i kad je tlo suho

**Rješenje:**
1. **Potrebna je kalibracija:** Senzore tla potrebno je kalibrirati:
   - Očitajte vrijednost na zraku (suha referentna vrijednost)
   - Očitajte vrijednost u vodi (mokra referentna vrijednost)
   - Mapirajte očitanja između tih vrijednosti
2. **Provjerite premaz senzora:** Senzori vlažnosti mogu se oštetiti ako je premaz oštećen
3. **Položaj:** Provjerite je li senzor u cijelosti umetnut u tlo

#### Problem: Netočna očitanja/senzora temperature i vlažnosti
**Simptomi:** DHT11/DHT22 prikazuje pogrešnu temperaturu ili vlažnost

**Rješenje:**
1. **Položaj senzora:** Izbjegavajte izravnu sunčevu svjetlost, izvore topline i strujanje zraka
2. **Vrijeme zagrijavanja:** Pričekajte 2 sekunde nakon uključivanja napajanja senzora prije očitavanja
3. **Učestalost očitavanja:** Senzorima DHT potrebno je vrijeme između očitavanja (najmanje 2 sekunde)
4. **Provjerite ima li kondenzacije:** Može utjecati na očitanja
5. **Kvaliteta senzora:** DHT11 je manje precizan od DHT22

### Kamera

#### Problem: Kamera nije prepoznata na Raspberry Piju
**Pogreška:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Rješenje:**
1. **Omogućite sučelje kamere:**
   ```bash
   sudo raspi-config
   ```
   Idite na Interface Options → Camera → Enable
2. **Provjerite trakasti kabel:** Provjerite je li kabel kamere pravilno umetnut
   - Plava strana okrenuta je prema USB priključcima na Pi Zero
   - Plava strana okrenuta je od USB priključaka na Pi 4
3. **Ažurirajte firmver:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Testirajte kameru:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problem: Slike s kamere loše su kvalitete
**Simptomi:** Mutne, tamne ili isprane slike

**Rješenje:**
1. **Fokus:** Uklonite zaštitnu foliju s leće i prilagodite fokus ako je podesiv
2. **Osvjetljenje:** Provjerite je li osvjetljenje dovoljno
3. **Postavke kamere:** U kodu prilagodite ekspoziciju, ISO i ravnotežu bijele boje
4. **Stabilnost:** Držite kameru mirno; po potrebi upotrijebite stativ
5. **Razlučivost:** Nemojte premašiti najveću razlučivost kamere

### Mikrofon i zvučnik

#### Problem: Nema audio ulaza/ni izlaza
**Simptomi:** Mikrofon ne snima, zvučnik ne reproducira zvuk

**Rješenje:**
1. **Provjerite spojeve:** Provjerite jesu li audiouređaji pravilno spojeni
2. **Testirajte hardver:**
   - Zvučnik: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` za prikaz popisa, `arecord test.wav` za snimanje
3. **Postavke glasnoće:** Provjerite i prilagodite glasnoću:
   ```bash
   alsamixer
   ```
4. **Odaberite audiouređaj:** U kodu navedite točan audiouređaj
5. **Problemi s upravljačkim programima:** Ažurirajte ALSA-u ili ponovno instalirajte audioupravljačke programe

#### Problem: ReSpeaker HAT ne radi
**Simptomi:** Audiouređaj nije prepoznat

**Rješenje:**
1. **Instalirajte upravljačke programe:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Provjerite instalaciju:** `arecord -l` trebao bi prikazati ReSpeaker
3. **Ažurirajte firmver:** Neke verzije Pi OS-a zahtijevaju ažuriranja upravljačkih programa
4. **Provjerite je li pravilno postavljen:** Provjerite je li HAT pravilno spojen na GPIO priključke

---

## Problemi s razvojnim okruženjem

### VS Code

#### Problem: Terminal ne aktivira automatski virtualno okruženje
**Simptomi:** Terminal se otvara, ali venv nije aktiviran

**Rješenje:**
1. **Postavite interpreter za Python:** Command Palette → „Python: Select Interpreter” → Odaberite venv
2. **Ponovno pokrenite VS Code** nakon odabira interpretera
3. **Provjerite postavke:** U `settings.json`dodajte:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problem: Kod se ne pokreće na uređaju
**Simptomi:** Kod se pokreće, ali na uređaju se ništa ne događa

**Rješenje:**
1. **Provjerite je li kod spremljen** (provjerite točku na kartici datoteke)
2. **Provjerite koja se verzija Pythona pokreće:** `which python` ili `where python`
3. **Za Wio Terminal:** Provjerite je li kod prenesen putem PlatformIO-a (kliknite gumb za prijenos)
4. **Za Raspberry Pi:** Povežite se s Pi-jem putem SSH-a i ondje pokrenite kod
5. **Provjerite izlazni prozor** ima li pogrešaka

#### Problem: IntelliSense ne prikazuje funkcije biblioteke
**Simptomi:** Nema automatskog dovršavanja za uvezene module

**Rješenje:**
1. Provjerite je li biblioteka instalirana u trenutačnom okruženju
2. Ponovno učitajte prozor VS Codea
3. Provjerite je li odabran točan interpreter za Python
4. Instalirajte datoteke sa stubovima tipova ako su dostupne: `pip install types-<library-name>`

### Virtualna okruženja za Python

#### Problem: Nije moguće stvoriti virtualno okruženje
**Pogreška:** `The virtual environment was not created successfully`

**Rješenje:**
1. **Instalirajte modul venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: trebao bi biti uključen uz Python
   - Windows: Ponovno instalirajte Python sa svim komponentama
2. **Provjerite instalaciju Pythona:** Provjerite je li Python pravilno instaliran
3. **Upotrijebite punu putanju:** Pokušajte s `python3 -m venv .venv` uz izričit poziv python3

#### Problem: Paketi su instalirani na pogrešno mjesto
**Simptomi:** Pogreška pri uvozu nakon instalacije paketa

**Rješenje:**
1. **Provjerite je li venv aktiviran:** U naredbenom retku trebao bi se prikazivati `(.venv)`
2. **Provjerite lokaciju pip-a:** `which pip` trebao bi upućivati na `.venv/bin/pip`
3. **Ponovno instalirajte u venv:** Aktivirajte venv, a zatim `pip install <package>`
4. **Nemojte upotrebljavati sudo s pip-om** u virtualnom okruženju

#### Problem: Virtualno okruženje nije prenosivo
**Simptomi:** Venv ne radi nakon premještanja ili na drugom računalu

**Rješenje:**
1. **Nemojte premještati venv-ove:** Izbrišite i ponovno izradite na novoj lokaciji
2. **Upotrijebite requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Ponovno izradite venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Ovisnosti

#### Problem: Instalacija paketa ne uspijeva
**Pogreška:** Razne pogreške pip-a tijekom instalacije

**Rješenje:**
1. **Ažurirajte pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Instalirajte alate za izgradnju:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Instalirajte Visual Studio Build Tools
3. **Provjerite internetsku vezu**
4. **Pokušajte s drugim indeksom paketa:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Instalirajte određenu verziju:** `pip install <package>==<version>`

#### Problem: Sukobi među ovisnostima
**Pogreška:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Rješenje:**
1. **Upotrijebite novo virtualno okruženje** za svaki projekt
2. **Ažurirajte pakete:** `pip install --upgrade <package>`
3. **Provjerite zahtjeve:** Upotrijebite `pip check` za pronalaženje sukoba
4. **Instalirajte kompatibilne verzije:** Navedite raspone verzija u datoteci requirements.txt

---

## Problemi s performansama

### Problem: Kod se sporo izvršava
**Simptomi:** Kašnjenja, vremenska ograničenja, nereagiranje

**Rješenje:**
1. **Smanjite učestalost očitavanja senzora:** Nemojte prečesto očitavati senzore
2. **Optimizirajte petlje:** Izbjegavajte aktivno čekanje, upotrijebite sleep() ili odgode
3. **Problemi s memorijom:**
   - Zatvorite nepotrebne aplikacije
   - Oslobodite prostor za pohranu
   - Pratite stanje pomoću `top` ili `htop` na Pi-ju
4. **Brzina SD kartice:** Za Raspberry Pi upotrijebite bržu SD karticu ili SSD
5. **Mrežna kašnjenja:** Za mrežne pozive upotrijebite asinkrone operacije

### Problem: Pogreške zbog nedostatka memorije
**Pogreška:** `MemoryError` ili zamrzavanje sustava

**Rješenje:**
1. **Za Raspberry Pi:**
   - Zatvorite nepotrebne aplikacije
   - Povećajte prostor za swap
   - Upotrijebite lakši OS (verzija Lite)
   - Nadogradite RAM (Pi 4 ima mogućnosti od 2/4/do 8 GB)
2. **Za Wio Terminal:**
   - Smanjite veličine međuspremnika
   - Upotrijebite manje slike
   - Optimizirajte upotrebu nizova znakova
   - Provjerite curenje memorije (neoslobođena memorija)

### Problem: Gubitak ili oštećenje podataka
**Simptomi:** Nedostajuće poruke, oštećene datoteke

**Rješenje:**
1. **Problemi sa SD karticom:**
   - Upotrijebite kvalitetne SD kartice (izbjegavajte jeftine/krivotvorene kartice)
   - Redovito izrađujte sigurnosne kopije
   - Ispravno isključivanje (nemojte iskopčavati napajanje)
2. **Preljev međuspremnika:** Povećajte veličine međuspremnika u kodu
3. **Pouzdanost mreže:** Uvedite logiku ponovnih pokušaja i obradu pogrešaka
4. **Kvaliteta usluge:** Za važne poruke upotrijebite MQTT QoS 1 ili 2

---

## Uobičajene poruke o pogreškama

### `ModuleNotFoundError: No module named 'X'`
**Uzrok:** Paket nije instaliran ili virtualno okruženje nije aktivirano

**Rješenje:**
```bash
pip install X
```
Najprije provjerite je li aktivirano virtualno okruženje.

### `Permission denied` na Linuxu/macOS
**Uzrok:** Potrebne su povišene ovlasti ili postoji problem s dozvolama datoteke

**Rješenje:**
- Za operacije sustava: upotrijebite `sudo`
- Za pip: NEMOJTE upotrebljavati sudo s venv-om; najprije aktivirajte venv
- Za serijski priključak: dodajte korisnika u grupu dialout: `sudo usermod -a -G dialout $USER`, zatim se odjavite/i prijavite

### `OSError: [Errno 98] Address already in use`
**Uzrok:** Drugi proces već upotrebljava priključak

**Rješenje:**
1. Pronađite proces koji upotrebljava priključak: `lsof -i :<port>` ili `netstat -ano | findstr :<port>`
2. Ukinite proces ili u kodu upotrijebite drugi priključak

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Uzrok:** Provjera SSL certifikata ne uspijeva

**Rješenje:**
1. Ažurirajte certifikate: `pip install --upgrade certifi`
2. Provjerite je li vrijeme sustava točno: `date`
3. Samo za razvoj (ne za produkciju): Onemogućite provjeru u kodu

### `IndentationError: unexpected indent`
**Uzrok:** Problemi s uvlačenjem u Pythonu (miješanje tabulatora/i razmaka)

**Rješenje:**
1. Dosljedno uvlačite tekst (4 razmaka standard su za Python)
2. Konfigurirajte uređivač da upotrebljava razmake umjesto tabulatora
3. VS Code: Postavite `"editor.insertSpaces": true` i `"editor.tabSize": 4`

### `UnicodeDecodeError` ili `UnicodeEncodeError`
**Uzrok:** Problemi s kodiranjem znakova

**Rješenje:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Zatražite pomoć

Ako ste isprobali ove korake za otklanjanje poteškoća, a problemi i dalje postoje:

### 1. Provjerite postojeće resurse
- **Dokumentacija:** Pogledajte [README](README.md) i upute za lekciju
- **Vodiči za hardver:** Pogledajte [hardware.md](hardware.md) za informacije o određenom hardveru
- **Wiki Seeed Studija:** [Wiki Seeed Studija](https://wiki.seeedstudio.com/) za komponente Grove

### 2. Potražite slične probleme
- **GitHub Issues:** Pretražite [postojeće probleme](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Potražite poruke o pogreškama
- **Forumi za uređaje:** Pogledajte forume Raspberry Pi ili Arduino

### 3. Otvorite problem na GitHubu
Ako ne možete pronaći rješenje:
1. Idite na [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Kliknite „New Issue”
3. Navedite:
   - Jasan opis problema
   - Korake za ponavljanje problema
   - Poruke o pogreškama (cijeli tekst)
   - verzije hardvera/i softvera
   - Što ste već pokušali
   - Snimi zaslona ako su relevantne

### 4. Pridružite se zajednici
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Prijavite pogreške na kvalitetan način
Kvalitetna prijava pogreške uključuje:
- **Okruženje:** OS, verziju Pythona i upotrijebljeni hardver
- **Korake za ponavljanje problema:** Točne korake koji uzrokuju problem
- **Očekivano ponašanje:** Što bi se trebalo dogoditi
- **Stvarno ponašanje:** Što se zapravo događa
- **Poruke o pogreškama:** Cijeli tekst pogreške, a ne snimke zaslona
- **Kod:** Minimalni primjer koda koji reproducira problem

---

## Savjeti za prevenciju

### Opće najbolje prakse
1. **Izrađujte sigurnosne kopije:** Redovite sigurnosne kopije ispravnih SD kartica/koda
2. **Dokumentirajte promjene:** Zabilježite u komentarima što funkcionira
3. **Kontrola verzija:** Upotrijebite git za praćenje promjena koda
4. **Testirajte postupno:** Testirajte male promjene prije njihova objedinjavanja
5. **Pročitajte poruke o pogreškama:** Često vam točno govore što nije u redu
6. **Redovito ažurirajte:** softver/firmver
7. **Upotrebljavajte kvalitetne komponente:** Izbjegavajte jeftine kabele/napajanja
8. **Stabilno napajanje:** Upotrijebite odgovarajuće napajanje (osobito za Pi)

### Tijek rada pri razvoju
1. **Počnite jednostavno:** Počnite s primjerom koda koji funkcionira
2. **Mijenjajte jednu stvar odjednom:** Lakše je otkriti što uzrokuje problem
3. **Često testirajte:** Rano uočite probleme
4. **Održavajte urednost:** Logično organizirajte datoteke i kod
5. **Komentirajte kod:** Vaše buduće ja bit će vam zahvalno

---

*Ovaj vodič za rješavanje problema održava zajednica. Ako pronađete rješenje problema koji ovdje nije naveden, razmislite o tome da [doprinesete](CONTRIBUTING.md) kako biste pomogli drugima!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->