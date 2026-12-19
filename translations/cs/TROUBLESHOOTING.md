# Průvodce řešením problémů

Tento průvodce vám pomůže řešit běžné problémy při práci s učební osnovou IoT pro začátečníky. Pro snadnější orientaci jsou problémy rozděleny do kategorií.

## Obsah

- [Problémy s instalací](#installation-issues)
  - [Instalace Pythonu](#python-installation)
  - [VS Code a rozšíření](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Knihovny Grove](#grove-libraries)
- [Problémy s hardwarem](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtuální zařízení (CounterFit)](#virtual-device-counterfit)
- [Problémy s připojením](#connectivity-issues)
  - [Připojení k Wi-Fi](#wifi-connection)
  - [Cloudové služby](#cloud-services)
  - [MQTT](#mqtt)
- [Problémy se senzory a akčními členy](#sensor-and-actuator-issues)
  - [Senzory Grove](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon a reproduktor](#microphone-and-speaker)
- [Problémy s vývojovým prostředím](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Virtuální prostředí Pythonu](#python-virtual-environments)
  - [Závislosti](#dependencies)
- [Problémy s výkonem](#performance-issues)
- [Běžné chybové zprávy](#common-error-messages)
- [Kde hledat pomoc](#getting-help)

---

## Problémy s instalací

### Instalace Pythonu

#### Problém: Verze Pythonu je příliš stará
**Chyba:** `Python 3.6 or higher is required`

**Řešení:**
1. Stáhněte si nejnovější verzi Pythonu 3 ze stránky [python.org](https://www.python.org/downloads/)
2. Při instalaci ve Windows zaškrtněte „Add Python to PATH“
3. Ověřte instalaci:
   ```bash
   python3 --version
   ```

#### Problém: Konflikty způsobené více verzemi Pythonu
**Příznaky:** Spustí se nesprávná verze Pythonu, balíčky se instalují do nesprávného umístění

**Řešení:**
- **Windows:** Používejte `py -3` místo `python` pro explicitní spuštění Pythonu 3
- **macOS/Linux:** Používejte `python3` místo `python`
- Pro projekty vždy vytvářejte a používejte virtuální prostředí

#### Problém: Příkaz pip nebyl nalezen
**Chyba:** `'pip' is not recognized as an internal or external command`

**Řešení:**
1. Zkuste použít `pip3` místo `pip`
2. Nebo použijte `python -m pip` nebo `python3 -m pip`
3. Ujistěte se, že je Python přidán do PATH (přeinstalujte Python a zaškrtněte příslušnou možnost)

### VS Code a rozšíření

#### Problém: Rozšíření Pylance nefunguje
**Příznaky:** Nefunguje IntelliSense pro Python, doplňování kódu ani kontrola typů

**Řešení:**
1. Otevřete paletu příkazů VS Code (`Ctrl+Shift+P` nebo `Cmd+Shift+P`)
2. Spusťte příkaz „Python: Select Interpreter“
3. Vyberte správný interpret Pythonu (virtuální prostředí, pokud nějaké používáte)
4. Znovu načtěte okno VS Code

#### Problém: VS Code nerozpozná virtuální prostředí
**Příznaky:** Je vybrán nesprávný interpret Pythonu

**Řešení:**
1. Ujistěte se, že jste v terminálu aktivovali virtuální prostředí
2. Otevřete paletu příkazů a spusťte příkaz „Python: Select Interpreter“
3. Vyberte interpret ze složky `.venv` složky
4. Zkontrolujte stavový řádek (vlevo dole) a ujistěte se, že zobrazuje správnou verzi Pythonu

### PlatformIO (Wio Terminal)

#### Problém: Instalace PlatformIO se nezdaří
**Chyba:** Při instalaci PlatformIO dochází k různým chybám

**Řešení:**
1. Ujistěte se, že je VS Code aktuální
2. Nejprve nainstalujte rozšíření C/C++
3. Po instalaci PlatformIO restartujte VS Code
4. Zkontrolujte připojení k internetu (PlatformIO stahuje velké soubory)

#### Problém: PlatformIO nerozpozná desku
**Příznaky:** Nelze nahrát kód do Wio Terminal

**Řešení:**
1. Zkuste jiný kabel USB (Některé kabely slouží pouze k nabíjení)
2. Zkontrolujte Správce zařízení (Windows) nebo `ls /dev/tty*` (macOS/Linux)
3. Nainstalujte nebo aktualizujte ovladače USB
4. Zkuste jiný port USB
5. Rychlým dvojitým posunutím vypínače na Wio Terminal přejděte do režimu zavaděče

#### Problém: Chyby při kompilaci v PlatformIO
**Chyba:** `fatal error: Arduino.h: No such file or directory`

**Řešení:**
1. Odstraňte složku `.pio` ve svém projektu
2. V paletě příkazů spusťte příkaz „PlatformIO: Rebuild“
3. Ujistěte se, že `platformio.ini` má správnou konfiguraci desky:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Knihovny Grove

#### Problém: Import knihovny Grove na Raspberry Pi se nezdaří
**Chyba:** `ModuleNotFoundError: No module named 'grove'`

**Řešení:**
1. Znovu nainstalujte knihovny Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Pokud používáte virtuální prostředí, možná bude nutné nainstalovat knihovny globálně nebo je zkopírovat
3. Ověřte, že je povoleno rozhraní I2C: `sudo raspi-config nonint do_i2c 0`

#### Problém: Senzor Grove nebyl rozpoznán
**Chyba:** `IOError: [Errno 121] Remote I/O error`

**Řešení:**
1. Zkontrolujte fyzické připojení (ujistěte se, že je kabel Grove zcela zasunutý)
2. Ověřte, zda je senzor připojen ke správnému portu (analogový, digitální, I2C, UART)
3. Spusťte `i2cdetect -y 1` a ověřte, zda se zařízení objeví na sběrnici I2C
4. Zkuste jiný kabel Grove
5. Ujistěte se, že je Grove Base Hat správně nasazen na pinech GPIO Raspberry Pi

---

## Problémy s hardwarem

### Raspberry Pi

#### Problém: Raspberry Pi se nespustí
**Příznaky:** Žádný obraz, žádná aktivita LED ani duhová obrazovka

**Řešení:**
1. **Zkontrolujte napájecí zdroj:** Pro Pi 4 použijte oficiální napájecí zdroj USB-C 5 V, 3 A
2. **Problémy s kartou SD:** 
   - Naformátujte kartu SD a znovu nainstalujte Raspberry Pi OS
   - Zkuste jinou kartu SD (používejte doporučené značky)
   - Ujistěte se, že je karta SD správně vložená
3. **Zkontrolujte připojení HDMI:** Vyzkoušejte oba porty HDMI na Pi 4; použijte port HDMI nejblíže napájení

#### Problém: Nelze se připojit k Raspberry Pi přes SSH
**Příznaky:** Připojení odmítnuto nebo vypršel časový limit

**Řešení:**
1. Povolte SSH:
   - Při zápisu obrazu na kartu SD pomocí Raspberry Pi Imager nakonfigurujte SSH v pokročilých možnostech
   - Nebo vytvořte prázdný soubor s názvem `ssh` (bez přípony) v zaváděcím oddílu
2. Zjistěte IP adresu Pi:
   - Zkontrolujte připojená zařízení ve směrovači
   - Použijte `ping raspberrypi.local` (pokud funguje mDNS)
   - Použijte nástroje pro skenování sítě, například `nmap` nebo Angry IP Scanner
3. Zkontrolujte síť:
   - Ujistěte se, že je Pi ve stejné síti jako váš počítač
   - Zkuste místo Wi-Fi připojení přes Ethernet
4. Ověřte uživatelské jméno/heslo (výchozí: uživatelské jméno `pi`, heslo `raspberry`)

#### Problém: Grove Base Hat nebyl rozpoznán
**Příznaky:** Senzory nefungují, chyby I2C

**Řešení:**
1. Ujistěte se, že je Base Hat správně nasazen na všech pinech GPIO
2. Zkontrolujte, zda nejsou ohnuté piny na Pi nebo Base Hat
3. Povolte rozhraní I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Ověřte, že I2C funguje: `i2cdetect -y 1`

#### Problém: Raspberry Pi běží pomalu
**Příznaky:** Pomalé uživatelské rozhraní, pomalá odezva

**Řešení:**
1. Zkontrolujte rychlost karty SD (použijte kartu třídy 10 nebo vyšší, případně SSD připojené přes USB)
2. Uvolněte místo na disku: `df -h` pro kontrolu odstraňte nepotřebné soubory
3. Snižte velikost paměti GPU v `raspi-config` pokud nepoužíváte kameru/ani náročně nezobrazujete obraz
4. Zavřete nepotřebné aplikace
5. Pokud používáte Pi 3 nebo starší model, zvažte upgrade na Pi 4 s větší pamětí RAM

### Wio Terminal

#### Problém: Obrazovka Wio Terminal zůstává prázdná
**Příznaky:** Po nahrání kódu se nezobrazuje žádný obraz

**Řešení:**
1. Zkontrolujte, zda kód inicializuje displej (TFT_eSPI knihovna)
2. Aktualizujte firmware Wio Terminal ze stránky [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Přidejte kód pro inicializaci displeje:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Nahrajte ukázkový program z PlatformIO a otestujte hardware

#### Problém: Wi-Fi na Wio Terminal nefunguje
**Příznaky:** Nelze se připojit k Wi-Fi, chyby sítě

**Řešení:**
1. **Aktualizujte firmware Wi-Fi:** Postupujte podle pokynů v [průvodci aktualizací firmwaru Wi-Fi pro Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Zkontrolujte přihlašovací údaje k Wi-Fi:** Ujistěte se, že jsou SSID a heslo správné
3. **Pásmo Wi-Fi:** Wio Terminal podporuje pouze Wi-Fi 2,4 GHz (nikoli 5 GHz)
4. **Síla signálu:** Přesuňte se blíže ke směrovači
5. **Nastavení směrovače:** Některé podnikové sítě/WPA-Enterprise nemusí fungovat

#### Problém: Počítač nerozpozná Wio Terminal
**Příznaky:** Zařízení USB nebylo rozpoznáno

**Řešení:**
1. **Zkuste jiný kabel USB:** Použijte datový kabel, nikoli kabel určený pouze k nabíjení
2. **Přejděte do režimu zavaděče:** Rychle dvakrát posuňte vypínač dolů
   - Modrá LED by měla pulzovat a zařízení by se mělo ve Správci zařízení zobrazit jako „Arduino“
3. **Nainstalujte ovladače (Windows):**
   - Stáhněte a nainstalujte [ovladač USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Zkuste jiný port USB:** Nepoužívejte rozbočovače USB, připojte zařízení přímo
5. **Aktualizujte systémové ovladače USB**

#### Problém: Senzory na Wio Terminal nefungují
**Příznaky:** Senzory Grove nečtou data

**Řešení:**
1. Zkontrolujte připojení kabelů Grove
2. Ověřte, zda používáte správný port Grove (levý nebo pravý)
3. Přidejte správné knihovny pro senzor
4. Zkontrolujte požadavky senzoru na napájení
5. Otestujte senzor pomocí ukázkového kódu z knihovny

### Virtuální zařízení (CounterFit)

#### Problém: Aplikace CounterFit se nespustí
**Chyba:** Při spouštění CounterFit dochází k různým chybám Pythonu

**Řešení:**
1. Ujistěte se, že je aktivováno virtuální prostředí
2. Nainstalujte/nebo znovu nainstalujte CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Zkontrolujte, zda port 5000 již není používán:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Ukončete proces používající port 5000 nebo použijte jiný port:
   ```bash
   counterfit --port 5001
   ```

#### Problém: Nelze se připojit ke CounterFit z kódu
**Chyba:** Připojení odmítnuto nebo vypršel časový limit

**Řešení:**
1. Ověřte, že CounterFit běží: Otevřete v prohlížeči adresu `http://127.0.0.1:5000`
2. Zkontrolujte, zda adresa připojení v kódu odpovídá adrese CounterFit
3. Ujistěte se, že připojení neblokuje firewall
4. Zkuste restartovat aplikaci CounterFit i svůj kód

#### Problém: Senzory se v CounterFit nezobrazují
**Příznaky:** Vytvořené senzory se nezobrazují v uživatelském rozhraní CounterFit

**Řešení:**
1. Před spuštěním kódu vytvořte senzory v uživatelském rozhraní CounterFit
2. Obnovte stránku v prohlížeči
3. Zkontrolujte, zda typ senzoru odpovídá tomu, co očekává kód
4. Vymažte mezipaměť prohlížeče

---

## Problémy s připojením

### Připojení k Wi-Fi

#### Problém: Zařízení se nemůže připojit k Wi-Fi
**Příznaky:** Vypršel časový limit připojení, ověření se nezdařilo

**Řešení:**
1. **Zkontrolujte SSID a heslo:** Ověřte, že jsou přihlašovací údaje správné
2. **Pásmo Wi-Fi:** Většina zařízení IoT podporuje pouze pásmo 2,4 GHz (nikoli 5 GHz)
3. **Nastavení směrovače:**
   - Pokud je povolena izolace přístupových bodů, vypněte ji
   - Použijte zabezpečení WPA2-PSK (vyhněte se WPA3, WEP a otevřeným sítím)
   - Ujistěte se, že je povoleno DHCP
4. **Skryté sítě:** Pokud je SSID skryté, bude možná nutné nakonfigurovat ho ručně
5. **Síla signálu:** Přesuňte zařízení blíže ke směrovači
6. **Rušení:** Jiná zařízení, mikrovlnné trouby nebo zdi mohou způsobovat rušení

#### Problém: Připojení k Wi-Fi často vypadává
**Příznaky:** Připojení je přerušované

**Řešení:**
1. Zkontrolujte stabilitu směrovače a zvažte jeho restartování
2. Aktualizujte firmware zařízení
3. Použijte statickou IP adresu místo DHCP
4. Zkraťte vzdálenost od směrovače nebo přidejte opakovač Wi-Fi
5. Zkontrolujte rušení od jiných zařízení
6. Ověřte, zda je napájecí zdroj dostatečně výkonný (zejména u Raspberry Pi)

### Cloudové služby

#### Problém: Nelze se připojit k Azure IoT Hub
**Chyba:** Ověření se nezdařilo, připojení bylo odmítnuto

**Řešení:**
1. **Ověřte přihlašovací údaje:**
   - Zkontrolujte, zda je připojovací řetězec správný
   - Ujistěte se, že připojovací řetězec neobsahuje žádné nadbytečné mezery ani zalomení řádků
2. **Zkontrolujte registraci zařízení:** Zařízení musí být zaregistrováno v IoT Hub
3. **Firewall/proxy:** Ujistěte se, že je povolen odchozí provoz MQTT (port 8883) nebo HTTPS (port 443) je povolen
4. **Oblast IoT Hub:** Ujistěte se, že IoT Hub běží a není v jiné oblasti, která by způsobovala zpoždění
5. **Limity kvóty:** Zkontrolujte, zda nebyly překročeny limity bezplatné úrovně
6. **Otestujte připojení:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problém: Azure Functions se nespouštějí
**Příznaky:** Zprávy byly odeslány, ale funkce se nespustí

**Řešení:**
1. Zkontrolujte, zda aplikace Function App běží (není zastavená)
2. Ověřte připojovací řetězec v nastavení aplikace Function App
3. Zkontrolujte protokoly funkcí na webu Azure Portal
4. Ujistěte se, že je správně nakonfigurován koncový bod kompatibilní s Event Hub
5. Ověřte, zda formát zprávy odpovídá očekáváním funkce
6. Zkontrolujte plán služby Function App (spotřební vs. vyhrazený)

### MQTT

#### Problém: Připojení MQTT se nezdaří
**Chyba:** Připojení odmítnuto, ověření se nezdařilo

**Řešení:**
1. **Adresa brokeru:** Ověřte adresu URL brokeru/IP adresa je správná
2. **Port:** Zkontrolujte číslo portu (1883 pro nešifrované připojení, 8883 pro TLS)
3. **Ověřování:** Ověřte uživatelské jméno/heslo, pokud je vyžadováno
4. **TLS/SSL:** Zajistěte, aby byly certifikáty platné a důvěryhodné
5. **Brána firewall:** Zkontrolujte, zda port není blokován
6. **Testování pomocí klienta MQTT:** K testování použijte MQTT Explorer nebo mosquitto_pub/sub

#### Problém: Zprávy MQTT se nepřijímají
**Příznaky:** Zprávy jsou publikovány, ale odběratelé je nepřijímají

**Řešení:**
1. **Názvy témat:** Ověřte, zda téma odběratele přesně odpovídá tématu vydavatele
2. **Úroveň QoS:** Zkuste QoS 1 nebo 2 místo 0
3. **Zástupné znaky:** Zkontrolujte, zda se zástupné znaky v tématech používají správně (`+` pro jednu úroveň, `#` pro více úrovní)
4. **Uchovávané zprávy:** Vydavatel může nastavit příznak retain, aby se uchovávala poslední zpráva
5. **Načasování připojení:** Zajistěte, aby se odběratel připojil před publikováním zpráv

---

## Problémy se senzory a akčními členy

### Senzory Grove

#### Problém: Senzor vrací nesprávné hodnoty
**Příznaky:** Naměřené hodnoty jsou 0, -1 nebo nedávají smysl

**Řešení:**
1. **Zkontrolujte připojení:** Zajistěte, aby byl senzor správně připojen
2. **Správný port:** Ověřte, že je senzor připojen ke správnému typu portu:
   - Analogové senzory → analogové porty (A0, A2, A4)
   - Digitální senzory → digitální porty (D5, D16, D18 atd.)
   - Senzory I2C → porty I2C
3. **Kalibrace:** Některé senzory je třeba kalibrovat (vlhkost půdy, světlo)
4. **Vypnutí a zapnutí napájení:** Odpojte a znovu připojte senzor
5. **Datový list senzoru:** Zkontrolujte specifikace a požadavky senzoru

#### Problém: Kapacitní senzor vlhkosti půdy stále ukazuje mokrou půdu
**Příznaky:** Senzor ukazuje vysokou vlhkost, i když je půda suchá

**Řešení:**
1. **Je nutná kalibrace:** Senzory půdy je třeba kalibrovat:
   - Naměřte hodnotu na vzduchu (suchá referenční hodnota)
   - Naměřte hodnotu ve vodě (mokrá referenční hodnota)
   - Naměřené hodnoty v tomto rozsahu převádějte
2. **Zkontrolujte povrchovou vrstvu senzoru:** Senzory vlhkosti se mohou poškodit, pokud se naruší jejich povrchová vrstva
3. **Umístění:** Zajistěte, aby byl senzor zcela zasunutý do půdy

#### Problém: Nesprávné hodnoty/senzoru teploty a vlhkosti
**Příznaky:** DHT11/DHT22 ukazuje nesprávnou teplotu nebo vlhkost

**Řešení:**
1. **Umístění senzoru:** Chraňte senzor před přímým slunečním světlem, zdroji tepla a prouděním vzduchu
2. **Doba zahřívání:** Po zapnutí napájení počkejte před odečtem 2 sekundy
3. **Četnost odečtů:** Senzory DHT potřebují mezi odečty čas (alespoň 2 sekundy)
4. **Zkontrolujte, zda nedochází ke kondenzaci:** Může ovlivnit naměřené hodnoty
5. **Kvalita senzoru:** DHT11 je méně přesný než DHT22

### Kamera

#### Problém: Kamera není na Raspberry Pi rozpoznána
**Chyba:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Řešení:**
1. **Povolte rozhraní kamery:**
   ```bash
   sudo raspi-config
   ```
   Přejděte do Interface Options → Camera → Enable
2. **Zkontrolujte plochý kabel:** Zajistěte, aby byl kabel kamery správně zasunutý
   - Modrá strana směřuje k portům USB u Pi Zero
   - Modrá strana směřuje od portů USB u Pi 4
3. **Aktualizujte firmware:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Otestujte kameru:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problém: Kvalita snímků z kamery je nízká
**Příznaky:** Rozmazané, tmavé nebo přeexponované snímky

**Řešení:**
1. **Zaostření:** Odstraňte ochrannou fólii z objektivu a případně upravte zaostření
2. **Osvětlení:** Zajistěte dostatečné osvětlení
3. **Nastavení kamery:** V kódu upravte expozici, ISO a vyvážení bílé
4. **Stabilita:** Udržujte kameru v klidu, v případě potřeby použijte stativ
5. **Rozlišení:** Nepřekračujte maximální rozlišení kamery

### Mikrofon a reproduktor

#### Problém: Žádný zvukový vstup/ani výstup
**Příznaky:** Mikrofon nenahrává, reproduktor nepřehrává zvuk

**Řešení:**
1. **Zkontrolujte připojení:** Ověřte, zda jsou zvuková zařízení správně připojena
2. **Otestujte hardware:**
   - Reproduktor: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` pro vypsání, `arecord test.wav` pro nahrávání
3. **Nastavení hlasitosti:** Zkontrolujte a upravte hlasitost:
   ```bash
   alsamixer
   ```
4. **Vyberte zvukové zařízení:** V kódu zadejte správné zvukové zařízení
5. **Problémy s ovladači:** Aktualizujte ALSA nebo znovu nainstalujte zvukové ovladače

#### Problém: HAT ReSpeaker nefunguje
**Příznaky:** Zvukové zařízení nebylo rozpoznáno

**Řešení:**
1. **Nainstalujte ovladače:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Zkontrolujte instalaci:** `arecord -l` by měl být uveden ReSpeaker
3. **Aktualizujte firmware:** Některé verze operačního systému Pi vyžadují aktualizaci ovladačů
4. **Zkontrolujte usazení:** Zajistěte, aby byl HAT správně připojen ke kolíkům GPIO

---

## Problémy s vývojovým prostředím

### VS Code

#### Problém: Terminál automaticky neaktivuje virtuální prostředí
**Příznaky:** Terminál se otevře, ale venv není aktivní

**Řešení:**
1. **Nastavte interpret Pythonu:** Command Palette → „Python: Select Interpreter“ → Vyberte venv
2. **Restartujte VS Code** po výběru interpretu
3. **Zkontrolujte nastavení:** Do `settings.json`přidejte:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problém: Kód se v zařízení nespouští
**Příznaky:** Kód se spustí, ale v zařízení se nic neděje

**Řešení:**
1. **Ověřte, že je kód uložen** (zkontrolujte tečku na kartě souboru)
2. **Zkontrolujte, který Python se spouští:** `which python` nebo `where python`
3. **Pro Wio Terminal:** Zajistěte, aby byl kód nahrán prostřednictvím PlatformIO (klikněte na tlačítko nahrávání)
4. **Pro Raspberry Pi:** Připojte se k Pi přes SSH a spusťte kód přímo tam
5. **Zkontrolujte výstupní okno** a ověřte, zda neobsahuje chyby

#### Problém: IntelliSense nezobrazuje funkce knihovny
**Příznaky:** Žádné automatické doplňování importovaných modulů

**Řešení:**
1. Zajistěte, aby byla knihovna nainstalována v aktuálním prostředí
2. Znovu načtěte okno VS Code
3. Zkontrolujte, zda je vybrán správný interpret Pythonu
4. Pokud jsou dostupné, nainstalujte soubory se stuby typů: `pip install types-<library-name>`

### Virtuální prostředí Pythonu

#### Problém: Nelze vytvořit virtuální prostředí
**Chyba:** `The virtual environment was not created successfully`

**Řešení:**
1. **Nainstalujte modul venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Měl by být součástí Pythonu
   - Windows: Znovu nainstalujte Python se všemi komponentami
2. **Zkontrolujte instalaci Pythonu:** Ověřte, zda je Python správně nainstalován
3. **Použijte úplnou cestu:** Zkuste `python3 -m venv .venv` s explicitním voláním python3

#### Problém: Balíčky jsou nainstalovány na nesprávném místě
**Příznaky:** Po instalaci balíčku se zobrazí chyba importu

**Řešení:**
1. **Ověřte, zda je aktivováno venv:** V příkazovém řádku by se mělo zobrazit `(.venv)`
2. **Zkontrolujte umístění pip:** `which pip` by měl odkazovat na `.venv/bin/pip`
3. **Znovu nainstalujte do venv:** Aktivujte venv a potom `pip install <package>`
4. **Nepoužívejte sudo s pip** ve virtuálním prostředí

#### Problém: Virtuální prostředí nelze přenášet
**Příznaky:** Venv po přesunutí nebo na jiném počítači nefunguje

**Řešení:**
1. **Nepřesouvejte venv:** Odstraňte ho a vytvořte znovu v novém umístění
2. **Použijte requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Znovu vytvořte venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Závislosti

#### Problém: Instalace balíčku se nezdaří
**Chyba:** Různé chyby pip během instalace

**Řešení:**
1. **Aktualizujte pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Nainstalujte nástroje pro sestavení:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Nainstalujte Visual Studio Build Tools
3. **Zkontrolujte připojení k internetu**
4. **Zkuste jiný index balíčků:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Nainstalujte konkrétní verzi:** `pip install <package>==<version>`

#### Problém: Konflikty závislostí
**Chyba:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Řešení:**
1. **Použijte nové virtuální prostředí** pro každý projekt
2. **Aktualizujte balíčky:** `pip install --upgrade <package>`
3. **Zkontrolujte požadavky:** Použijte `pip check` k vyhledání konfliktů
4. **Nainstalujte kompatibilní verze:** V souboru requirements.txt zadejte rozsahy verzí

---

## Problémy s výkonem

### Problém: Kód se spouští pomalu
**Příznaky:** Zpoždění, vypršení časového limitu, nereagující chování

**Řešení:**
1. **Snižte četnost odečtů ze senzorů:** Neodečítejte hodnoty ze senzorů příliš často
2. **Optimalizujte smyčky:** Vyhněte se aktivnímu čekání, použijte sleep() nebo prodlevy
3. **Problémy s pamětí:**
   - Ukončete nepotřebné aplikace
   - Uvolněte místo v úložišti
   - Sledujte pomocí `top` nebo `htop` na Pi
4. **Rychlost karty SD:** Pro Raspberry Pi použijte rychlejší kartu SD nebo SSD
5. **Síťová zpoždění:** Pro síťová volání použijte asynchronní operace

### Problém: Chyby z nedostatku paměti
**Chyba:** `MemoryError` nebo zamrznutí systému

**Řešení:**
1. **Pro Raspberry Pi:**
   - Ukončete nepotřebné aplikace
   - Zvětšete odkládací prostor
   - Použijte odlehčený operační systém (verze Lite)
   - Rozšiřte RAM (Pi 4 má varianty s 2/4/a 8 GB)
2. **Pro Wio Terminal:**
   - Zmenšete velikost vyrovnávacích pamětí
   - Používejte menší obrázky
   - Optimalizujte používání řetězců
   - Zkontrolujte úniky paměti (paměť, která se neuvolňuje)

### Problém: Ztráta nebo poškození dat
**Příznaky:** Chybějící zprávy, poškozené soubory

**Řešení:**
1. **Problémy s kartou SD:**
   - Používejte kvalitní karty SD (vyhýbejte se levným/padělkům)
   - Pravidelně zálohujte
   - Bezpečné vypnutí (neodpojujte napájení)
2. **Přetečení vyrovnávací paměti:** Zvětšete velikost vyrovnávacích pamětí v kódu
3. **Spolehlivost sítě:** Implementujte logiku opakování pokusů a ošetření chyb
4. **Kvalita služby:** Pro důležité zprávy použijte MQTT QoS 1 nebo 2

---

## Běžné chybové zprávy

### `ModuleNotFoundError: No module named 'X'`
**Příčina:** Balíček není nainstalován nebo není aktivováno virtuální prostředí

**Řešení:**
```bash
pip install X
```
Nejprve ověřte, že je aktivováno virtuální prostředí.

### `Permission denied` v Linuxu/macOS
**Příčina:** Jsou vyžadována zvýšená oprávnění nebo jde o problém s oprávněními k souboru

**Řešení:**
- Pro systémové operace: Použijte `sudo`
- Pro pip: NEPOUŽÍVEJTE sudo s venv, nejprve aktivujte venv
- Pro sériový port: Přidejte uživatele do skupiny dialout: `sudo usermod -a -G dialout $USER`, pak se odhlaste/a přihlaste

### `OSError: [Errno 98] Address already in use`
**Příčina:** Port již používá jiný proces

**Řešení:**
1. Najděte proces, který používá port: `lsof -i :<port>` nebo `netstat -ano | findstr :<port>`
2. Ukončete proces nebo v kódu použijte jiný port

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Příčina:** Ověření certifikátu SSL se nezdařilo

**Řešení:**
1. Aktualizujte certifikáty: `pip install --upgrade certifi`
2. Zkontrolujte, zda je systémový čas správný: `date`
3. Pouze pro vývoj (ne pro produkční prostředí): Vypněte ověřování v kódu

### `IndentationError: unexpected indent`
**Příčina:** Problémy s odsazením v Pythonu (kombinace tabulátorů/a mezer)

**Řešení:**
1. Používejte jednotné odsazení (4 mezery jsou standardem Pythonu)
2. Nastavte editor tak, aby místo tabulátorů používal mezery
3. VS Code: Nastavte `"editor.insertSpaces": true` a `"editor.tabSize": 4`

### `UnicodeDecodeError` nebo `UnicodeEncodeError`
**Příčina:** Problémy s kódováním znaků

**Řešení:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Získání pomoci

Pokud jste vyzkoušeli tyto kroky při řešení problémů a potíže přetrvávají:

### 1. Zkontrolujte dostupné zdroje
- **Dokumentace:** Projděte si [README](README.md) a pokyny k lekci
- **Hardwarové příručky:** Podívejte se do souboru [hardware.md](hardware.md) s informacemi ke konkrétnímu hardwaru
- **Wiki Seeed Studio:** [Wiki Seeed Studio](https://wiki.seeedstudio.com/) s informacemi o komponentách Grove

### 2. Vyhledejte podobné problémy
- **Problémy na GitHubu:** Vyhledejte [existující problémy](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Vyhledejte chybové zprávy
- **Fóra zařízení:** Podívejte se na fóra Raspberry Pi nebo Arduino

### 3. Vytvořte problém na GitHubu
Pokud řešení nenajdete:
1. Přejděte na [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Klikněte na „New Issue“
3. Uveďte:
   - Jasný popis problému
   - Postup pro reprodukci
   - Chybové zprávy (úplné znění)
   - verze hardwaru/a softwaru
   - Co jste už vyzkoušeli
   - Snímky obrazovky, pokud jsou relevantní

### 4. Připojte se ke komunitě
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Poskytujte kvalitní hlášení chyb
Kvalitní hlášení chyby obsahuje:
- **Prostředí:** Operační systém, verzi Pythonu, použitý hardware
- **Postup pro reprodukci:** Přesné kroky, které problém způsobí
- **Očekávané chování:** Co by se mělo stát
- **Skutečné chování:** Co se skutečně stane
- **Chybové zprávy:** Úplné znění chyby, nikoli snímky obrazovky
- **Kód:** Minimální ukázka kódu, která reprodukuje problém

---

## Tipy, jak problémům předcházet

### Obecné osvědčené postupy
1. **Vytvářejte zálohy:** Pravidelně zálohujte funkční SD karty/kód
2. **Dokumentujte změny:** Poznamenejte si v komentářích, co funguje
3. **Správa verzí:** Ke sledování změn v kódu používejte git
4. **Testujte postupně:** Než změny zkombinujete, otestujte je po malých částech
5. **Čtěte chybová hlášení:** Často přesně napoví, co je špatně
6. **Pravidelně aktualizujte:** Udržujte software/a firmware aktuální
7. **Používejte kvalitní součástky:** Vyhněte se levným kabelům/napájecím zdrojům
8. **Zajistěte stabilní napájení:** Používejte vhodný napájecí zdroj (zejména pro Pi)

### Pracovní postup při vývoji
1. **Začněte jednoduše:** Začněte funkčním ukázkovým kódem
2. **Provádějte vždy jen jednu změnu:** Snáze zjistíte, co způsobilo problém
3. **Testujte často:** Včas odhalíte problémy
4. **Udržujte pořádek:** Logicky uspořádejte soubory a kód
5. **Komentujte kód:** Vaše budoucí já to ocení

---

*Tento průvodce řešením problémů spravuje komunita. Pokud najdete řešení problému, který zde není uveden, zvažte prosím možnost [přispět](CONTRIBUTING.md) a pomoci tak ostatním!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->