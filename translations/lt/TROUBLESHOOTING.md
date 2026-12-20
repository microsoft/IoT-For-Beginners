# Trikčių šalinimo vadovas

Šis vadovas padės išspręsti dažniausias problemas, kylančias naudojantis „IoT for Beginners“ mokymo programa. Problemos suskirstytos pagal kategorijas, kad jas būtų lengva rasti.

## Turinys

- [Diegimo problemos](#installation-issues)
  - [Python diegimas](#python-installation)
  - [VS Code ir plėtiniai](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove bibliotekos](#grove-libraries)
- [Aparatinės įrangos problemos](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtualusis įrenginys (CounterFit)](#virtual-device-counterfit)
- [Ryšio problemos](#connectivity-issues)
  - [„WiFi“ ryšys](#wifi-connection)
  - [Debesijos paslaugos](#cloud-services)
  - [MQTT](#mqtt)
- [Jutiklių ir vykdiklių problemos](#sensor-and-actuator-issues)
  - [Grove jutikliai](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofonas ir garsiakalbis](#microphone-and-speaker)
- [Kūrimo aplinkos problemos](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Python virtualiosios aplinkos](#python-virtual-environments)
  - [Priklausomybės](#dependencies)
- [Našumo problemos](#performance-issues)
- [Dažniausi klaidų pranešimai](#common-error-messages)
- [Pagalbos gavimas](#getting-help)

---

## Diegimo problemos

### Python diegimas

#### Problema: Python versija per sena
**Klaida:** `Python 3.6 or higher is required`

**Sprendimas:**
1. Atsisiųskite naujausią Python 3 versiją iš [python.org](https://www.python.org/downloads/)
2. Diegdami sistemoje „Windows“, pažymėkite parinktį „Add Python to PATH“
3. Patikrinkite, ar įdiegta:
   ```bash
   python3 --version
   ```

#### Problema: kelios Python versijos sukelia konfliktų
**Požymiai:** Paleidžiama netinkama Python versija, paketai įdiegiami netinkamoje vietoje

**Sprendimas:**
- **„Windows“:** Naudokite `py -3` vietoj `python` kad aiškiai nurodytumėte Python 3
- **„macOS“/„Linux“:** Naudokite `python3` vietoj `python`
- Projektams visada kurkite ir naudokite virtualiąsias aplinkas

#### Problema: komanda pip nerasta
**Klaida:** `'pip' is not recognized as an internal or external command`

**Sprendimas:**
1. Pabandykite naudoti `pip3` vietoj `pip`
2. Arba naudokite `python -m pip` arba `python3 -m pip`
3. Įsitikinkite, kad Python įtrauktas į PATH (iš naujo įdiekite Python ir pažymėkite šią parinktį)

### VS Code ir plėtiniai

#### Problema: neveikia Pylance plėtinys
**Požymiai:** Nėra Python „IntelliSense“, kodo užbaigimo ar tipų tikrinimo

**Sprendimas:**
1. Atidarykite VS Code komandų paletę (`Ctrl+Shift+P` arba `Cmd+Shift+P`)
2. Paleiskite „Python: Select Interpreter“
3. Pasirinkite tinkamą Python interpretatorių (virtualiąją aplinką, jei ją naudojate)
4. Iš naujo įkelkite VS Code langą

#### Problema: VS Code neaptinka virtualiosios aplinkos
**Požymiai:** Pasirinktas netinkamas Python interpretatorius

**Sprendimas:**
1. Įsitikinkite, kad terminale suaktyvinote virtualiąją aplinką
2. Atidarykite komandų paletę ir paleiskite „Python: Select Interpreter“
3. Pasirinkite interpretatorių iš aplanko `.venv` aplanko
4. Patikrinkite būsenos juostą (apatiniame kairiajame kampe) rodoma tinkama Python versija

### PlatformIO (Wio Terminal)

#### Problema: nepavyksta įdiegti PlatformIO
**Klaida:** Įvairios klaidos diegiant PlatformIO

**Sprendimas:**
1. Įsitikinkite, kad naudojate naujausią VS Code versiją
2. Pirmiausia įdiekite plėtinį/C++
3. Įdiegę PlatformIO, iš naujo paleiskite VS Code
4. Patikrinkite interneto ryšį (PlatformIO atsisiunčia didelius failus)

#### Problema: PlatformIO neaptinka plokštės
**Požymiai:** Nepavyksta įkelti kodo į Wio Terminal

**Sprendimas:**
1. Pabandykite kitą USB kabelį (kai kurie kabeliai skirti tik įkrovimui)
2. Patikrinkite įrenginių tvarkytuvę („Windows“) arba `ls /dev/tty*` („macOS“/„Linux“)
3. Įdiekite arba atnaujinkite USB tvarkykles
4. Pabandykite kitą USB prievadą
5. Du kartus greitai pastumkite Wio Terminal maitinimo jungiklį, kad įjungtumėte įkrovos įkėlimo režimą

#### Problema: PlatformIO kompiliavimo klaidos
**Klaida:** `fatal error: Arduino.h: No such file or directory`

**Sprendimas:**
1. Ištrinkite `.pio` aplanką savo projekte
2. Komandų paletėje paleiskite „PlatformIO: Rebuild“
3. Įsitikinkite, kad `platformio.ini` tinkamai sukonfigūruota plokštė:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove bibliotekos

#### Problema: nepavyksta importuoti Grove bibliotekos į Raspberry Pi
**Klaida:** `ModuleNotFoundError: No module named 'grove'`

**Sprendimas:**
1. Iš naujo įdiekite Grove bibliotekas:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Jei naudojate virtualiąją aplinką, gali reikėti įdiegti bibliotekas visuotinai arba jas nukopijuoti
3. Patikrinkite, ar įjungta I2C: `sudo raspi-config nonint do_i2c 0`

#### Problema: neaptinkamas Grove jutiklis
**Klaida:** `IOError: [Errno 121] Remote I/O error`

**Sprendimas:**
1. Patikrinkite fizines jungtis (įsitikinkite, kad Grove kabelis įkištas iki galo)
2. Patikrinkite, ar jutiklis prijungtas prie tinkamo prievado (analoginio, skaitmeninio, I2C, UART)
3. Paleiskite `i2cdetect -y 1` ir patikrinkite, ar įrenginys rodomas I2C magistralėje
4. Pabandykite kitą Grove kabelį
5. Įsitikinkite, kad Grove Base Hat tinkamai uždėta ant Raspberry Pi GPIO kontaktų

---

## Aparatinės įrangos problemos

### Raspberry Pi

#### Problema: Raspberry Pi nepasileidžia
**Požymiai:** Nėra vaizdo, šviesos diodai nešviečia arba rodomas vaivorykštės ekranas

**Sprendimas:**
1. **Patikrinkite maitinimo šaltinį:** Su Pi 4 naudokite oficialų 5 V, 3 A USB-C maitinimo šaltinį
2. **SD kortelės problemos:** 
   - Suformatuokite SD kortelę iš naujo ir iš naujo įdiekite Raspberry Pi OS
   - Pabandykite kitą SD kortelę (naudokite rekomenduojamų gamintojų korteles)
   - Įsitikinkite, kad SD kortelė tinkamai įdėta
3. **Patikrinkite HDMI jungtį:** Išbandykite abu Pi 4 HDMI prievadus; naudokite arčiau maitinimo šaltinio esantį HDMI prievadą

#### Problema: nepavyksta prisijungti prie Raspberry Pi per SSH
**Požymiai:** Ryšys atmetamas arba baigiasi skirtojo laiko limitas

**Sprendimas:**
1. Įjunkite SSH:
   - Įrašydami atvaizdą į SD kortelę naudodami Raspberry Pi Imager, išplėstinėse parinktyse sukonfigūruokite SSH
   - Arba sukurkite tuščią failą pavadinimu `ssh` (be plėtinio) įkrovos skaidinyje
2. Raskite Pi IP adresą:
   - Patikrinkite prie maršruto parinktuvo prijungtus įrenginius
   - Naudokite `ping raspberrypi.local` (jei veikia mDNS)
   - Naudokite tinklo skenavimo įrankius, pavyzdžiui, `nmap` arba Angry IP Scanner
3. Patikrinkite tinklą:
   - Įsitikinkite, kad Pi yra tame pačiame tinkle kaip ir kompiuteris
   - Pabandykite prisijungti eternetu, o ne per „WiFi“
4. Patikrinkite naudotojo vardą/slaptažodį (numatytoji reikšmė: naudotojo vardas `pi`, slaptažodis `raspberry`)

#### Problema: neatpažįstama Grove Base Hat
**Požymiai:** Jutikliai neveikia, I2C klaidos

**Sprendimas:**
1. Įsitikinkite, kad Base Hat tinkamai uždėta ant visų GPIO kontaktų
2. Patikrinkite, ar nėra sulenktų Pi arba Base Hat kontaktų
3. Įjunkite I2C sąsają:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Patikrinkite, ar I2C veikia: `i2cdetect -y 1`

#### Problema: Raspberry Pi veikia lėtai
**Požymiai:** Lėtai veikianti sąsaja, lėta reakcija

**Sprendimas:**
1. Patikrinkite SD kortelės spartą (naudokite 10 klasės ar spartesnę kortelę arba per USB prijungtą SSD)
2. Atlaisvinkite vietos diske: `df -h` patikrinkite ir ištrinkite nereikalingus failus
3. Sumažinkite GPU atminties kiekį faile `raspi-config` jei nenaudojate kameros/intensyviai naudojamo ekrano
4. Uždarykite nereikalingas programas
5. Jei naudojate Pi 3 ar senesnį modelį, apsvarstykite galimybę atnaujinti į Pi 4 su daugiau RAM

### Wio Terminal

#### Problema: Wio Terminal ekranas lieka tuščias
**Požymiai:** Įkėlus kodą ekrane nieko nerodoma

**Sprendimas:**
1. Patikrinkite, ar kode inicijuojamas ekranas (TFT_eSPI biblioteka)
2. Atnaujinkite Wio Terminal programinę-aparatinę įrangą iš [„Seeed Wiki“](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Pridėkite ekrano inicijavimo kodą:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Norėdami patikrinti aparatinę įrangą, įkelkite PlatformIO pavyzdinį eskizą

#### Problema: neveikia Wio Terminal „WiFi“
**Požymiai:** Nepavyksta prisijungti prie „WiFi“, tinklo klaidos

**Sprendimas:**
1. **Atnaujinkite „WiFi“ programinę-aparatinę įrangą:** Vadovaukitės [Wio Terminal „WiFi“ programinės-aparatinės įrangos atnaujinimo vadovu](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Patikrinkite „WiFi“ prisijungimo duomenis:** Įsitikinkite, kad SSID ir slaptažodis teisingi
3. **„WiFi“ dažnių juosta:** Wio Terminal palaiko tik 2,4 GHz „WiFi“ (ne 5 GHz)
4. **Signalo stiprumas:** Priartėkite prie maršruto parinktuvo
5. **Maršruto parinktuvo nustatymai:** Kai kurie įmonių/WPA-Enterprise tinklai gali neveikti

#### Problema: kompiuteris neatpažįsta Wio Terminal
**Požymiai:** USB įrenginys neaptinkamas

**Sprendimas:**
1. **Pabandykite kitą USB kabelį:** Naudokite duomenų kabelį, o ne tik įkrovimui skirtą kabelį
2. **Įjunkite įkrovos įkėlimo režimą:** Du kartus greitai pastumkite maitinimo jungiklį žemyn
   - Mėlynas šviesos diodas turėtų pulsuoti, o įrenginys įrenginių tvarkytuvėje turi būti rodomas kaip „Arduino“
3. **Įdiekite tvarkykles („Windows“):**
   - Atsisiųskite ir įdiekite [„Seeed“ USB tvarkyklę](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Pabandykite kitą USB prievadą:** Nenaudokite USB šakotuvų, junkite tiesiogiai
5. **Atnaujinkite sistemos USB tvarkykles**

#### Problema: Wio Terminal neveikia jutikliai
**Požymiai:** Grove jutikliai nepateikia duomenų

**Sprendimas:**
1. Patikrinkite Grove kabelių jungtis
2. Patikrinkite, ar naudojate tinkamą Grove prievadą (kairįjį arba dešinįjį)
3. Įtraukite tinkamas jutiklio bibliotekas
4. Patikrinkite jutiklio maitinimo reikalavimus
5. Išbandykite jutiklį naudodami bibliotekos pavyzdinį kodą

### Virtualusis įrenginys (CounterFit)

#### Problema: nepavyksta paleisti CounterFit programos
**Klaida:** Paleidžiant CounterFit pasitaiko įvairių Python klaidų

**Sprendimas:**
1. Įsitikinkite, kad virtualioji aplinka suaktyvinta
2. Įdiekite/iš naujo įdiekite CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Patikrinkite, ar 5000 prievadas dar nenaudojamas:
   - „Windows“: `netstat -ano | findstr :5000`
   - „macOS“/„Linux“: `lsof -i :5000`
4. Nutraukite 5000 prievadą naudojantį procesą arba naudokite kitą prievadą:
   ```bash
   counterfit --port 5001
   ```

#### Problema: iš kodo nepavyksta prisijungti prie CounterFit
**Klaida:** Ryšys atmetamas arba baigiasi skirtojo laiko limitas

**Sprendimas:**
1. Patikrinkite, ar CounterFit veikia: naršyklėje atidarykite `http://127.0.0.1:5000`
2. Patikrinkite, ar kode nurodytas ryšio URL sutampa su CounterFit adresu
3. Įsitikinkite, kad ugniasienė neblokuoja ryšio
4. Pabandykite iš naujo paleisti CounterFit programą ir savo kodą

#### Problema: CounterFit nerodomi jutikliai
**Požymiai:** Sukurti jutikliai nerodomi CounterFit sąsajoje

**Sprendimas:**
1. Prieš paleisdami kodą, sukurkite jutiklius CounterFit sąsajoje
2. Atnaujinkite naršyklės puslapį
3. Patikrinkite, ar jutiklio tipas atitinka tai, ko tikisi kodas
4. Išvalykite naršyklės talpyklą

---

## Ryšio problemos

### „WiFi“ ryšys

#### Problema: įrenginys negali prisijungti prie „WiFi“
**Požymiai:** Baigiasi prisijungimo laiko limitas, autentifikavimas nepavyko

**Sprendimas:**
1. **Patikrinkite SSID ir slaptažodį:** Įsitikinkite, kad prisijungimo duomenys teisingi
2. **„WiFi“ dažnių juosta:** Dauguma daiktų interneto įrenginių palaiko tik 2,4 GHz (ne 5 GHz)
3. **Maršruto parinktuvo nustatymai:**
   - Jei įjungta, išjunkite AP izoliavimą
   - Naudokite WPA2-PSK saugą (venkite WPA3, WEP arba atvirųjų tinklų)
   - Įsitikinkite, kad DHCP įjungtas
4. **Paslėpti tinklai:** Jei SSID paslėptas, gali reikėti jį sukonfigūruoti aiškiai
5. **Signalo stiprumas:** Priartinkite įrenginį prie maršruto parinktuvo
6. **Trikdžiai:** Kiti įrenginiai, mikrobangų krosnelės ar sienos gali kelti trikdžių

#### Problema: „WiFi“ ryšys dažnai nutrūksta
**Požymiai:** Nutrūkstantis ryšys

**Sprendimas:**
1. Patikrinkite maršruto parinktuvo stabilumą ir apsvarstykite galimybę jį paleisti iš naujo
2. Atnaujinkite įrenginio programinę-aparatinę įrangą
3. Naudokite statinį IP, o ne DHCP
4. Sumažinkite atstumą iki maršruto parinktuvo arba pridėkite „WiFi“ kartotuvą
5. Patikrinkite, ar nėra kitų įrenginių keliamų trikdžių
6. Įsitikinkite, kad maitinimo šaltinis yra pakankamos galios (ypač Raspberry Pi atveju)

### Debesijos paslaugos

#### Problema: nepavyksta prisijungti prie Azure IoT Hub
**Klaida:** Autentifikavimas nepavyko, ryšys atmestas

**Sprendimas:**
1. **Patikrinkite prisijungimo duomenis:**
   - Patikrinkite, ar teisinga ryšio eilutė
   - Įsitikinkite, kad ryšio eilutėje nėra papildomų tarpų ar eilučių lūžių
2. **Patikrinkite įrenginio registraciją:** Įrenginys turi būti užregistruotas IoT Hub
3. **Ugniasienė/tarpinis serveris:** Įsitikinkite, kad leidžiamas išeinantis MQTT ryšys per (prievadą 8883) arba HTTPS ryšys per (prievadą 443) yra leidžiamas
4. **IoT Hub regionas:** Įsitikinkite, kad IoT Hub veikia ir nėra kitame regione, dėl kurio didėtų delsa
5. **Kvotos ribos:** Patikrinkite, ar neviršytos nemokamo plano ribos
6. **Patikrinkite ryšį:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problema: nesuaktyvinamos Azure Functions
**Požymiai:** Pranešimai išsiunčiami, bet funkcija nevykdoma

**Sprendimas:**
1. Patikrinkite, ar Function App veikia (nėra sustabdyta)
2. Patikrinkite Function App parametruose nurodytą ryšio eilutę
3. Patikrinkite funkcijos žurnalus Azure portale
4. Įsitikinkite, kad su Event Hub suderinamas galinis punktas sukonfigūruotas tinkamai
5. Patikrinkite, ar pranešimo formatas atitinka funkcijos lūkesčius
6. Patikrinkite Function App paslaugos planą (naudojimo arba dedikuotas)

### MQTT

#### Problema: nepavyksta užmegzti MQTT ryšio
**Klaida:** Ryšys atmestas, autentifikavimas nepavyko

**Sprendimas:**
1. **Tarpinio serverio adresas:** Patikrinkite, ar tarpinio serverio URL/ir IP adresas teisingi
2. **Prievadas:** Patikrinkite prievado numerį (1883 – nešifruotam ryšiui, 8883 – TLS)
3. **Autentifikavimas:** Patikrinkite naudotojo vardą/ir slaptažodį, jei reikia
4. **TLS/SSL:** Įsitikinkite, kad sertifikatai galioja ir yra patikimi
5. **Ugniasienė:** Patikrinkite, ar prievadas neužblokuotas
6. **Išbandykite su MQTT klientu:** Bandymui naudokite MQTT Explorer arba mosquitto_pub/sub

#### Problema: MQTT pranešimai negaunami
**Požymiai:** Pranešimai publikuojami, bet prenumeratoriai jų negauna

**Sprendimas:**
1. **Temų pavadinimai:** Patikrinkite, ar prenumeratoriaus tema tiksliai sutampa su publikuotojo tema
2. **QoS lygis:** Pabandykite naudoti QoS 1 arba 2, o ne 0
3. **Pakaitos simboliai:** Patikrinkite, ar temų pakaitos simboliai naudojami teisingai (`+` vienam lygiui, `#` keliems lygiams)
4. **Išsaugomi pranešimai:** Publikuotojas gali nustatyti retain vėliavėlę, kad būtų išsaugotas paskutinis pranešimas
5. **Ryšio užmezgimo laikas:** Įsitikinkite, kad prenumeratorius prisijungia prieš publikuojant pranešimus

---

## Jutiklių ir vykdiklių problemos

### Grove jutikliai

#### Problema: jutiklis pateikia neteisingas reikšmes
**Požymiai:** Rodmenys yra 0, -1 arba beprasmės reikšmės

**Sprendimas:**
1. **Patikrinkite jungtis:** Įsitikinkite, kad jutiklis tinkamai prijungtas
2. **Tinkamas prievadas:** Patikrinkite, ar jutiklis prijungtas prie tinkamo tipo prievado:
   - Analoginiai jutikliai → analoginiai prievadai (A0, A2, A4)
   - Skaitmeniniai jutikliai → skaitmeniniai prievadai (D5, D16, D18 ir kt.)
   - I2C jutikliai → I2C prievadai
3. **Kalibravimas:** Kai kuriuos jutiklius reikia kalibruoti (dirvožemio drėgmė, šviesa)
4. **Išjunkite ir vėl įjunkite maitinimą:** Atjunkite ir vėl prijunkite jutiklį
5. **Jutiklio duomenų lapas:** Patikrinkite jutiklio specifikacijas ir reikalavimus

#### Problema: talpinis dirvožemio drėgmės jutiklis visada rodo drėgmę
**Požymiai:** Jutiklis rodo didelę drėgmę net tada, kai dirvožemis sausas

**Sprendimas:**
1. **Reikia kalibruoti:** Dirvožemio jutiklius reikia kalibruoti:
   - Nuskaitykite reikšmę ore (sausas atskaitos taškas)
   - Nuskaitykite reikšmę vandenyje (drėgnas atskaitos taškas)
   - Suskirstykite rodmenis tarp šių reikšmių
2. **Patikrinkite jutiklio dangą:** Drėgmės jutikliai gali sugesti, jei pažeista danga
3. **Vieta:** Įsitikinkite, kad jutiklis iki galo įkištas į dirvožemį

#### Problema: temperatūros/ir drėgmės jutiklio rodmenys neteisingi
**Požymiai:** DHT11/DHT22 rodo neteisingą temperatūrą arba drėgmę

**Sprendimas:**
1. **Jutiklio vieta:** Saugokite nuo tiesioginių saulės spindulių, šilumos šaltinių ir oro srauto
2. **Įšilimo laikas:** Nuskaitant duomenis, po įjungimo palaukite 2 sekundes
3. **Nuskaitymo dažnis:** Tarp DHT jutiklio nuskaitymų reikia palaukti (bent 2 sekundes)
4. **Patikrinkite, ar nesusidaro kondensatas:** Jis gali paveikti rodmenis
5. **Jutiklio kokybė:** DHT11 yra mažiau tikslus nei DHT22

### Kamera

#### Problema: Raspberry Pi neaptinka kameros
**Klaida:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Sprendimas:**
1. **Įjunkite kameros sąsają:**
   ```bash
   sudo raspi-config
   ```
   Eikite į Interface Options → Camera → Enable
2. **Patikrinkite plokščiąjį kabelį:** Įsitikinkite, kad kameros kabelis tinkamai įkištas
   - Pi Zero įrenginyje mėlyna pusė turi būti nukreipta į USB prievadus
   - Pi 4 įrenginyje mėlyna pusė turi būti nukreipta nuo USB prievadų
3. **Atnaujinkite programinę-aparatinę įrangą:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Išbandykite kamerą:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problema: prasta kameros vaizdų kokybė
**Požymiai:** Vaizdai neryškūs, tamsūs arba išblukę

**Sprendimas:**
1. **Fokusavimas:** Nuimkite nuo objektyvo apsauginę plėvelę ir, jei galima, sureguliuokite fokusavimą
2. **Apšvietimas:** Pasirūpinkite tinkamu apšvietimu
3. **Kameros nustatymai:** Kode sureguliuokite ekspoziciją, ISO ir baltos spalvos balansą
4. **Stabilumas:** Stabiliai laikykite kamerą, prireikus naudokite trikojį
5. **Skiriamoji geba:** Neviršykite didžiausios kameros skiriamosios gebos

### Mikrofonas ir garsiakalbis

#### Problema: nėra garso įvesties/arba išvesties
**Požymiai:** Mikrofonas neįrašo, garsiakalbis negroja

**Sprendimas:**
1. **Patikrinkite jungtis:** Patikrinkite, ar garso įrenginiai tinkamai prijungti
2. **Patikrinkite aparatinę įrangą:**
   - Garsiakalbis: `speaker-test -t wav -c 2`
   - Mikrofonas: `arecord -l` įrenginiams išvardyti, `arecord test.wav` įrašyti
3. **Garsumo nustatymai:** Patikrinkite ir sureguliuokite garsumą:
   ```bash
   alsamixer
   ```
4. **Pasirinkite garso įrenginį:** Kode nurodykite tinkamą garso įrenginį
5. **Tvarkyklės problemos:** Atnaujinkite ALSA arba iš naujo įdiekite garso tvarkykles

#### Problema: neveikia ReSpeaker hat
**Požymiai:** Garso įrenginys neaptinkamas

**Sprendimas:**
1. **Įdiekite tvarkykles:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Patikrinkite diegimą:** `arecord -l` turėtų būti nurodytas ReSpeaker
3. **Atnaujinkite programinę-aparatinę įrangą:** Kai kurioms Pi OS versijoms reikia atnaujinti tvarkykles
4. **Patikrinkite, ar tinkamai įstatyta:** Įsitikinkite, kad hat tinkamai prijungtas prie GPIO kontaktų

---

## Kūrimo aplinkos problemos

### VS Code

#### Problema: terminalas automatiškai neaktyvuoja virtualiosios aplinkos
**Požymiai:** Terminalas atidaromas, bet venv neaktyvuojama

**Sprendimas:**
1. **Nustatykite Python interpretatorių:** Command Palette → „Python: Select Interpreter“ → pasirinkite venv
2. **Paleiskite VS Code iš naujo** pasirinkę interpretatorių
3. **Patikrinkite nustatymus:** Į `settings.json`įtraukite:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problema: kodas įrenginyje neveikia
**Požymiai:** Kodas vykdomas, bet įrenginyje nieko nevyksta

**Sprendimas:**
1. **Patikrinkite, ar kodas įrašytas** (patikrinkite tašką failo skirtuke)
2. **Patikrinkite, kuri Python versija vykdoma:** `which python` arba `where python`
3. **Jei naudojate Wio Terminal:** Įsitikinkite, kad kodas įkeltas naudojant PlatformIO (spustelėkite įkėlimo mygtuką)
4. **Jei naudojate Raspberry Pi:** Prisijunkite prie Pi per SSH ir vykdykite kodą ten
5. **Patikrinkite išvesties langą** ar nėra klaidų

#### Problema: IntelliSense nerodo bibliotekos funkcijų
**Požymiai:** Nėra importuotų modulių automatinio užbaigimo

**Sprendimas:**
1. Įsitikinkite, kad biblioteka įdiegta dabartinėje aplinkoje
2. Iš naujo įkelkite VS Code langą
3. Patikrinkite, ar pasirinktas tinkamas Python interpretatorius
4. Jei yra, įdiekite tipų aprašus: `pip install types-<library-name>`

### Python virtualiosios aplinkos

#### Problema: nepavyksta sukurti virtualiosios aplinkos
**Klaida:** `The virtual environment was not created successfully`

**Sprendimas:**
1. **Įdiekite venv modulį:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: turėtų būti įtraukta į Python
   - Windows: iš naujo įdiekite Python su visais komponentais
2. **Patikrinkite Python diegimą:** Įsitikinkite, kad Python tinkamai įdiegtas
3. **Naudokite visą kelią:** Pabandykite naudoti `python3 -m venv .venv` su aiškiai nurodyta python3 komanda

#### Problema: paketai įdiegti ne į tą vietą
**Požymiai:** Importavimo klaida įdiegus paketą

**Sprendimas:**
1. **Patikrinkite, ar venv aktyvuota:** Komandų eilutėje turėtų būti rodoma `(.venv)`
2. **Patikrinkite pip vietą:** `which pip` ji turėtų rodyti į `.venv/bin/pip`
3. **Įdiekite iš naujo venv aplinkoje:** Aktyvuokite venv, tada vykdykite `pip install <package>`
4. **Nenaudokite sudo su pip** virtualiojoje aplinkoje

#### Problema: virtualioji aplinka nėra perkeliama
**Požymiai:** Perkėlus arba naudojant kitame kompiuteryje venv neveikia

**Sprendimas:**
1. **Neperkelkite venv aplinkų:** Ištrinkite ir sukurkite iš naujo naujoje vietoje
2. **Naudokite requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Sukurkite venv iš naujo:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Priklausomybės

#### Problema: nepavyksta įdiegti paketo
**Klaida:** Diegiant gaunamos įvairios pip klaidos

**Sprendimas:**
1. **Atnaujinkite pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Įdiekite kūrimo įrankius:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: įdiekite Visual Studio Build Tools
3. **Patikrinkite interneto ryšį**
4. **Pabandykite naudoti kitą paketų indeksą:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Įdiekite konkrečią versiją:** `pip install <package>==<version>`

#### Problema: priklausomybių konfliktai
**Klaida:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Sprendimas:**
1. **Kiekvienam projektui naudokite naują virtualiąją aplinką** kiekvienam projektui
2. **Atnaujinkite paketus:** `pip install --upgrade <package>`
3. **Patikrinkite reikalavimus:** Naudokite `pip check` konfliktams rasti
4. **Įdiekite suderinamas versijas:** Nurodykite versijų intervalus faile requirements.txt

---

## Našumo problemos

### Problema: kodas veikia lėtai
**Požymiai:** Delsa, skirtasis laikas baigiasi, programa nereaguoja

**Sprendimas:**
1. **Sumažinkite jutiklių nuskaitymo dažnį:** Nenuskaitykite jutiklių pernelyg dažnai
2. **Optimizuokite ciklus:** Venkite aktyvaus laukimo, naudokite sleep() arba delsas
3. **Atminties problemos:**
   - Uždarykite nereikalingas programas
   - Atlaisvinkite saugyklos vietos
   - Stebėkite naudodami `top` arba `htop` Pi įrenginyje
4. **SD kortelės sparta:** Naudokite spartesnę SD kortelę arba SSD, skirtą Raspberry Pi
5. **Tinklo delsa:** Tinklo užklausoms naudokite asinchronines operacijas

### Problema: trūksta atminties
**Klaida:** `MemoryError` arba sistema užstringa

**Sprendimas:**
1. **Jei naudojate Raspberry Pi:**
   - Uždarykite nereikalingas programas
   - Padidinkite swap vietą
   - Naudokite lengvesnę OS (Lite versija)
   - Padidinkite RAM (Pi 4 turi 2/4/ir 8 GB parinktis)
2. **Jei naudojate Wio Terminal:**
   - Sumažinkite buferių dydžius
   - Naudokite mažesnius vaizdus
   - Optimizuokite eilučių naudojimą
   - Patikrinkite, ar nėra atminties nuotėkių (neatlaisvintos atminties)

### Problema: duomenys prarasti arba sugadinti
**Požymiai:** Trūksta pranešimų, failai sugadinti

**Sprendimas:**
1. **SD kortelės problemos:**
   - Naudokite kokybiškas SD korteles (venkite pigių/klastočių)
   - Reguliariai kurkite atsargines kopijas
   - Tinkamai išjunkite įrenginį (neištraukite maitinimo laido)
2. **Buferio perpildymas:** Kode padidinkite buferių dydžius
3. **Tinklo patikimumas:** Įdiekite pakartotinio bandymo logiką ir klaidų apdorojimą
4. **Paslaugos kokybė:** Svarbiems pranešimams naudokite MQTT QoS 1 arba 2

---

## Dažniausi klaidų pranešimai

### `ModuleNotFoundError: No module named 'X'`
**Priežastis:** Paketas neįdiegtas arba neaktyvuota virtualioji aplinka

**Sprendimas:**
```bash
pip install X
```
Pirmiausia įsitikinkite, kad virtualioji aplinka aktyvuota.

### `Permission denied` Linux sistemoje/macOS
**Priežastis:** Reikia didesnių teisių arba kilo failų teisių problema

**Sprendimas:**
- Sistemos operacijoms: naudokite `sudo`
- pip: NENAUDOKITE sudo su venv, pirmiausia aktyvuokite venv
- Nuosekliajam prievadui: įtraukite naudotoją į dialout grupę: `sudo usermod -a -G dialout $USER`, tada atsijunkite/ir prisijunkite

### `OSError: [Errno 98] Address already in use`
**Priežastis:** Prievadą jau naudoja kitas procesas

**Sprendimas:**
1. Raskite prievadą naudojantį procesą: `lsof -i :<port>` arba `netstat -ano | findstr :<port>`
2. Nutraukite procesą arba kode naudokite kitą prievadą

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Priežastis:** Nepavyksta patvirtinti SSL sertifikato

**Sprendimas:**
1. Atnaujinkite sertifikatus: `pip install --upgrade certifi`
2. Patikrinkite, ar teisingai nustatytas sistemos laikas: `date`
3. Tik kūrimui (ne gamybai): kode išjunkite tikrinimą

### `IndentationError: unexpected indent`
**Priežastis:** Python įtraukų problemos (maišomi tabuliavimo ženklai/ir tarpai)

**Sprendimas:**
1. Naudokite nuoseklias įtraukas (Python standarte naudojami 4 tarpai)
2. Sukonfigūruokite redaktorių, kad vietoj tabuliavimo ženklų naudotų tarpus
3. VS Code: nustatykite `"editor.insertSpaces": true` ir `"editor.tabSize": 4`

### `UnicodeDecodeError` arba `UnicodeEncodeError`
**Priežastis:** Simbolių koduotės problemos

**Sprendimas:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Kaip gauti pagalbos

Jei išbandėte šiuos trikčių šalinimo veiksmus, bet problemų vis dar kyla:

### 1. Peržiūrėkite esamus išteklius
- **Dokumentacija:** Peržiūrėkite [README](README.md) ir pamokų instrukcijas
- **Aparatinės įrangos vadovai:** Peržiūrėkite [hardware.md](hardware.md) informacijos apie konkrečią aparatinę įrangą
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) informacijos apie Grove komponentus

### 2. Ieškokite panašių problemų
- **GitHub Issues:** Ieškokite [esamų problemų](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Ieškokite klaidų pranešimų
- **Įrenginių forumai:** Peržiūrėkite Raspberry Pi arba Arduino forumus

### 3. Sukurkite GitHub problemą
Jei nerandate sprendimo:
1. Eikite į [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Spustelėkite „New Issue“
3. Nurodykite:
   - Aiškų problemos aprašymą
   - Atkūrimo veiksmus
   - Klaidų pranešimus (visą tekstą)
   - Aparatinės įrangos/ir programinės įrangos versijas
   - Ką jau bandėte
   - Jei reikia, ekrano kopijas

### 4. Prisijunkite prie bendruomenės
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Pateikite geras klaidų ataskaitas
Geroje klaidos ataskaitoje pateikiama:
- **Aplinka:** OS, Python versija, naudota aparatinė įranga
- **Atkūrimo veiksmai:** Tikslūs problemą sukeliančių veiksmų aprašai
- **Numatytas veikimas:** Kas turėtų įvykti
- **Faktinis veikimas:** Kas iš tikrųjų įvyksta
- **Klaidų pranešimai:** Visas klaidos tekstas, ne ekrano kopijos
- **Kodas:** Minimalus kodo pavyzdys, kuriuo atkuriama problema

---

## Prevencijos patarimai

### Bendrosios gerosios praktikos
1. **Darykite atsargines kopijas:** Reguliariai kurkite veikiančių SD kortelių atsargines kopijas/kodo
2. **Dokumentuokite pakeitimus:** Komentaruose užsirašykite, kas veikia
3. **Versijų kontrolė:** Naudokite „git“ kodo pakeitimams sekti
4. **Testuokite palaipsniui:** Prieš sujungdami pakeitimus, išbandykite juos po vieną
5. **Skaitykite klaidų pranešimus:** Juose dažnai tiksliai nurodoma, kas negerai
6. **Reguliariai atnaujinkite:** programinę įrangą/programinę-aparatinę įrangą
7. **Naudokite kokybiškus komponentus:** Venkite pigių kabelių/maitinimo šaltinių
8. **Stabilus maitinimas:** Naudokite tinkamą maitinimo šaltinį (ypač „Pi“)

### Kūrimo darbo eiga
1. **Pradėkite nuo paprastų dalykų:** Pradėkite nuo veikiančio pavyzdinio kodo
2. **Keiskite po vieną dalyką:** Lengviau rasti, kas sukelia problemą
3. **Testuokite dažnai:** Problemas pastebėsite anksti
4. **Palaikykite tvarką:** Logiškai tvarkykite failus ir kodą
5. **Komentuokite kodą:** Ateityje sau už tai padėkosite

---

*Šį trikčių šalinimo vadovą prižiūri bendruomenė. Jei radote čia nepaminėtos problemos sprendimą, apsvarstykite galimybę [prisidėti](CONTRIBUTING.md) ir padėti kitiems!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->