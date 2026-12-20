# Gabay sa Pag-troubleshoot

Tinutulungan ka ng gabay na ito na lutasin ang mga karaniwang problema habang ginagamit ang kurikulum na IoT for Beginners. Nakaayos ayon sa kategorya ang mga isyu para madali mong mahanap ang kailangan mo.

## Talaan ng mga Nilalaman

- [Mga Isyu sa Pag-install](#installation-issues)
  - [Pag-install ng Python](#python-installation)
  - [VS Code at mga Extension](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Mga Grove Library](#grove-libraries)
- [Mga Isyu sa Hardware](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtual na Device (CounterFit)](#virtual-device-counterfit)
- [Mga Isyu sa Connectivity](#connectivity-issues)
  - [Koneksyon sa WiFi](#wifi-connection)
  - [Mga Serbisyo sa Cloud](#cloud-services)
  - [MQTT](#mqtt)
- [Mga Isyu sa Sensor at Actuator](#sensor-and-actuator-issues)
  - [Mga Grove Sensor](#grove-sensors)
  - [Camera](#camera)
  - [Mikropono at Speaker](#microphone-and-speaker)
- [Mga Isyu sa Kapaligiran ng Development](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Mga Python Virtual Environment](#python-virtual-environments)
  - [Mga Dependency](#dependencies)
- [Mga Isyu sa Performance](#performance-issues)
- [Mga Karaniwang Mensahe ng Error](#common-error-messages)
- [Humingi ng Tulong](#getting-help)

---

## Mga Isyu sa Pag-install

### Pag-install ng Python

#### Problema: Masyadong luma ang bersyon ng Python
**Error:** `Python 3.6 or higher is required`

**Solusyon:**
1. I-download ang pinakabagong Python 3 mula sa [python.org](https://www.python.org/downloads/)
2. Sa pag-install sa Windows, lagyan ng tsek ang “Add Python to PATH”
3. Tiyakin ang pag-install:
   ```bash
   python3 --version
   ```

#### Problema: Nagkakasalungatan ang maraming bersyon ng Python
**Mga Sintomas:** Gumagana ang maling bersyon ng Python, o sa maling lokasyon nai-install ang mga package

**Solusyon:**
- **Windows:** Gamitin ang `py -3` sa halip na `python` para tahasang tawagin ang Python 3
- **macOS/Linux:** Gamitin ang `python3` sa halip na `python`
- Palaging gumawa at gumamit ng mga virtual environment para sa mga proyekto

#### Problema: Hindi makita ang command na pip
**Error:** `'pip' is not recognized as an internal or external command`

**Solusyon:**
1. Subukan ang `pip3` sa halip na `pip`
2. O gamitin ang `python -m pip` o `python3 -m pip`
3. Tiyaking naidagdag ang Python sa PATH (muling i-install ang Python at piliin ang opsyong ito)

### VS Code at mga Extension

#### Problema: Hindi gumagana ang Pylance extension
**Mga Sintomas:** Walang Python IntelliSense, pagkumpleto ng code, o pagsusuri ng uri

**Solusyon:**
1. Buksan ang Command Palette ng VS Code (`Ctrl+Shift+P` o `Cmd+Shift+P`)
2. Patakbuhin ang “Python: Select Interpreter”
3. Piliin ang tamang Python interpreter (virtual environment kung gumagamit nito)
4. I-reload ang window ng VS Code

#### Problema: Hindi makita ng VS Code ang virtual environment
**Mga Sintomas:** Maling Python interpreter ang napili

**Solusyon:**
1. Tiyaking na-activate mo ang virtual environment sa terminal
2. Buksan ang Command Palette at patakbuhin ang “Python: Select Interpreter”
3. Piliin ang interpreter mula sa `.venv` folder
4. Tingnan ang status bar (sa ibabang kaliwa) at tiyaking ipinapakita nito ang tamang bersyon ng Python

### PlatformIO (Wio Terminal)

#### Problema: Nabibigo ang pag-install ng PlatformIO
**Error:** Iba't ibang error habang ini-install ang PlatformIO

**Solusyon:**
1. Tiyaking napapanahon ang VS Code
2. I-install muna ang extension na C/C++
3. I-restart ang VS Code pagkatapos i-install ang PlatformIO
4. Suriin ang iyong koneksyon sa internet (Nagda-download ang PlatformIO ng malalaking file)

#### Problema: Hindi makita ng PlatformIO ang board
**Mga Sintomas:** Hindi makapag-upload ng code sa Wio Terminal

**Solusyon:**
1. Sumubok ng ibang USB cable (pang-charge lang ang ilang cable)
2. Tingnan ang Device Manager (Windows) o `ls /dev/tty*` (macOS/Linux)
3. I-install o i-update ang mga USB driver
4. Sumubok ng ibang USB port
5. Mabilis na i-slide nang dalawang beses ang power switch sa Wio Terminal para pumasok sa bootloader mode

#### Problema: Mga error sa pag-compile sa PlatformIO
**Error:** `fatal error: Arduino.h: No such file or directory`

**Solusyon:**
1. Tanggalin ang `.pio` folder sa iyong proyekto
2. Patakbuhin ang “PlatformIO: Rebuild” mula sa Command Palette
3. Tiyaking `platformio.ini` may tamang configuration ng board:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Mga Grove Library

#### Problema: Nabibigo ang pag-import ng Grove library sa Raspberry Pi
**Error:** `ModuleNotFoundError: No module named 'grove'`

**Solusyon:**
1. Muling i-install ang mga Grove library:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Kung gumagamit ng virtual environment, maaaring kailanganing i-install ang mga ito sa buong system o kopyahin ang mga library
3. Tiyaking naka-enable ang I2C: `sudo raspi-config nonint do_i2c 0`

#### Problema: Hindi makita ang Grove sensor
**Error:** `IOError: [Errno 121] Remote I/O error`

**Solusyon:**
1. Suriin ang mga pisikal na koneksyon (tiyaking nakasaksak nang buo ang Grove cable)
2. Tiyaking nakakonekta ang sensor sa tamang port (analog, digital, I2C, UART)
3. Patakbuhin ang `i2cdetect -y 1` para makita kung lumalabas ang device sa I2C bus
4. Sumubok ng ibang Grove cable
5. Tiyaking nakalapat nang maayos ang Grove Base Hat sa mga GPIO pin ng Raspberry Pi

---

## Mga Isyu sa Hardware

### Raspberry Pi

#### Problema: Hindi nagbo-boot ang Raspberry Pi
**Mga Sintomas:** Walang display, walang aktibidad ng LED, o rainbow screen

**Solusyon:**
1. **Suriin ang power supply:** Gumamit ng opisyal na 5V 3A USB-C power supply para sa Pi 4
2. **Mga problema sa SD card:** 
   - I-format muli ang SD card at muling i-install ang Raspberry Pi OS
   - Sumubok ng ibang SD card (gumamit ng mga inirerekomendang brand)
   - Tiyaking naipasok nang maayos ang SD card
3. **Suriin ang koneksyon ng HDMI:** Subukan ang dalawang HDMI port sa Pi 4; gamitin ang HDMI port na pinakamalapit sa power

#### Problema: Hindi makapag-SSH sa Raspberry Pi
**Mga Sintomas:** Tinanggihan ang koneksyon o nag-time out

**Solusyon:**
1. I-enable ang SSH:
   - Kapag nag-flash ng SD card gamit ang Raspberry Pi Imager, i-configure ang SSH sa mga advanced na opsyon
   - O gumawa ng walang lamang file na pinangalanang `ssh` (na walang extension) sa boot partition
2. Hanapin ang IP address ng Pi:
   - Tingnan ang mga nakakonektang device sa iyong router
   - Gamitin ang `ping raspberrypi.local` (kung gumagana ang mDNS)
   - Gumamit ng mga tool sa pag-scan ng network gaya ng `nmap` o Angry IP Scanner
3. Suriin ang network:
   - Tiyaking nasa parehong network ng iyong computer ang Pi
   - Subukan ang ethernet sa halip na WiFi
4. Tiyakin ang username/at password (default: username `pi`, password `raspberry`)

#### Problema: Hindi nakikilala ang Grove Base Hat
**Mga Sintomas:** Hindi gumagana ang mga sensor, may mga error sa I2C

**Solusyon:**
1. Tiyaking nakalapat nang maayos ang Base Hat sa lahat ng GPIO pin
2. Suriin kung may baluktot na pin sa Pi o Base Hat
3. I-enable ang interface ng I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Tiyaking gumagana ang I2C: `i2cdetect -y 1`

#### Problema: Mabagal tumakbo ang Raspberry Pi
**Mga Sintomas:** Mabagal na UI at tugon

**Solusyon:**
1. Suriin ang bilis ng SD card (gumamit ng Class 10 o mas mataas, o SSD sa pamamagitan ng USB)
2. Magbakante ng espasyo sa disk: `df -h` para tingnan, magtanggal ng mga hindi kailangang file
3. Bawasan ang GPU memory sa `raspi-config` kung hindi ginagamit ang camera/nang husto para sa display
4. Isara ang mga hindi kailangang application
5. Pag-isipang mag-upgrade sa Pi 4 na may mas maraming RAM kung Pi 3 o mas luma ang gamit

### Wio Terminal

#### Problema: Blangkong-blangko ang screen ng Wio Terminal
**Mga Sintomas:** Walang ipinapakita matapos mag-upload ng code

**Solusyon:**
1. Tingnan kung ini-initialize ng code ang display (TFT_eSPI library)
2. I-update ang firmware ng Wio Terminal mula sa [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Idagdag ang code para sa pag-initialize ng display:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Subukang mag-upload ng halimbawang sketch mula sa PlatformIO para subukan ang hardware

#### Problema: Hindi gumagana ang WiFi sa Wio Terminal
**Mga Sintomas:** Hindi makakonekta sa WiFi, may mga error sa network

**Solusyon:**
1. **I-update ang firmware ng WiFi:** Sundin ang [gabay sa pag-update ng firmware ng WiFi ng Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Suriin ang mga kredensyal ng WiFi:** Tiyaking tama ang SSID at password
3. **WiFi band:** 2.4GHz WiFi lang ang sinusuportahan ng Wio Terminal (hindi ang 5GHz)
4. **Lakas ng signal:** Lumapit sa router
5. **Mga setting ng router:** Maaaring hindi gumana ang ilang enterprise/WPA-Enterprise network

#### Problema: Hindi nakikilala ng computer ang Wio Terminal
**Mga Sintomas:** Hindi makita ang USB device

**Solusyon:**
1. **Sumubok ng ibang USB cable:** Gumamit ng data cable, hindi cable na pang-charge lang
2. **Pumasok sa bootloader mode:** Mabilis na i-slide nang dalawang beses pababa ang power switch
   - Dapat pumintig ang asul na LED at lumabas ang device bilang “Arduino” sa Device Manager
3. **I-install ang mga driver (Windows):**
   - I-download at i-install ang [Seeed USB driver](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Sumubok ng ibang USB port:** Iwasan ang USB hub at direktang ikonekta
5. **I-update ang mga USB driver ng system**

#### Problema: Hindi gumagana ang mga sensor sa Wio Terminal
**Mga Sintomas:** Hindi nakakabasa ng data ang mga Grove sensor

**Solusyon:**
1. Suriin ang mga koneksyon ng Grove cable
2. Tiyaking ginagamit mo ang tamang Grove port (kaliwa o kanan)
3. Isama ang mga tamang library para sa sensor
4. Suriin ang mga kinakailangan sa power ng sensor
5. Subukan ang sensor gamit ang halimbawang code mula sa library

### Virtual na Device (CounterFit)

#### Problema: Hindi nagsisimula ang CounterFit app
**Error:** Iba't ibang Python error kapag sinisimulan ang CounterFit

**Solusyon:**
1. Tiyaking naka-activate ang virtual environment
2. I-install ang/muling i-install ang CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Tiyaking hindi ginagamit ang port 5000:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Itigil ang prosesong gumagamit ng port 5000 o gumamit ng ibang port:
   ```bash
   counterfit --port 5001
   ```

#### Problema: Hindi makakonekta ang code sa CounterFit
**Error:** Tinanggihan ang koneksyon o nag-time out

**Solusyon:**
1. Tiyaking tumatakbo ang CounterFit: Buksan sa browser ang `http://127.0.0.1:5000`
2. Tiyaking tugma ang URL ng koneksyon sa code sa address ng CounterFit
3. Tiyaking hindi hinaharangan ng firewall ang koneksyon
4. Subukang i-restart ang CounterFit app at ang iyong code

#### Problema: Hindi lumalabas ang mga sensor sa CounterFit
**Mga Sintomas:** Hindi lumalabas sa UI ng CounterFit ang mga ginawang sensor

**Solusyon:**
1. Gumawa ng mga sensor sa UI ng CounterFit bago patakbuhin ang code
2. I-refresh ang pahina sa browser
3. Tiyaking tugma ang uri ng sensor sa inaasahan ng code
4. I-clear ang cache ng browser

---

## Mga Isyu sa Connectivity

### Koneksyon sa WiFi

#### Problema: Hindi makakonekta sa WiFi ang device
**Mga Sintomas:** Nag-time out ang koneksyon, nabigo ang pagpapatotoo

**Solusyon:**
1. **Suriin ang SSID at password:** Tiyaking tama ang mga kredensyal
2. **WiFi band:** 2.4GHz lang ang sinusuportahan ng karamihan sa mga IoT device (hindi ang 5GHz)
3. **Mga setting ng router:**
   - I-disable ang AP isolation kung naka-enable ito
   - Gumamit ng seguridad na WPA2-PSK (iwasan ang WPA3, WEP, o mga bukas na network)
   - Tiyaking naka-enable ang DHCP
4. **Mga nakatagong network:** Kung nakatago ang SSID, maaaring kailangan mo itong i-configure nang tahasan
5. **Lakas ng signal:** Ilapit ang device sa router
6. **Interference:** Maaaring magdulot ng interference ang ibang device, microwave, o mga dingding

#### Problema: Madalas na napuputol ang koneksyon sa WiFi
**Mga Sintomas:** Pabagu-bagong connectivity

**Solusyon:**
1. Suriin ang katatagan ng router at pag-isipang i-reboot ito
2. I-update ang firmware ng device
3. Gumamit ng static IP sa halip na DHCP
4. Ilapit ang device sa router o magdagdag ng WiFi extender
5. Suriin kung may interference mula sa ibang device
6. Tiyaking sapat ang power supply (lalo na para sa Raspberry Pi)

### Mga Serbisyo sa Cloud

#### Problema: Hindi makakonekta sa Azure IoT Hub
**Error:** Nabigo ang pagpapatotoo, tinanggihan ang koneksyon

**Solusyon:**
1. **Tiyakin ang mga kredensyal:**
   - Tiyaking tama ang connection string
   - Tiyaking walang sobrang espasyo o line break sa connection string
2. **Suriin ang pagpaparehistro ng device:** Dapat nakarehistro ang device sa IoT Hub
3. **Firewall/proxy:** Tiyaking pinapayagan ang papalabas na MQTT sa (port 8883) o HTTPS sa (port 443) koneksyon
4. **Rehiyon ng IoT Hub:** Tiyaking tumatakbo ang IoT Hub at wala ito sa ibang rehiyong nagdudulot ng latency
5. **Mga limitasyon ng quota:** Tingnan kung nalampasan na ang mga limitasyon ng libreng tier
6. **Subukan ang koneksyon:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problema: Hindi nagti-trigger ang Azure Functions
**Mga Sintomas:** Naipadala ang mga mensahe pero hindi tumatakbo ang function

**Solusyon:**
1. Tiyaking tumatakbo ang Function App (hindi ito nakahinto)
2. Tiyakin ang connection string sa mga setting ng Function App
3. Tingnan ang mga log ng function sa Azure Portal
4. Tiyaking na-configure nang tama ang endpoint na tugma sa Event Hub
5. Tiyaking tumutugma ang format ng mensahe sa inaasahan ng function
6. Suriin ang service plan ng Function App (consumption kumpara sa dedicated)

### MQTT

#### Problema: Nabibigo ang koneksyon sa MQTT
**Error:** Tinanggihan ang koneksyon, nabigo ang pagpapatotoo

**Solusyon:**
1. **Address ng broker:** Tiyaking tama ang URL ng broker/at IP
2. **Port:** Suriin ang numero ng port (1883 para sa hindi naka-encrypt, 8883 para sa TLS)
3. **Pagpapatotoo:** Tiyaking tama ang username/at password kung kailangan
4. **TLS/SSL:** Tiyaking wasto at pinagkakatiwalaan ang mga certificate
5. **Firewall:** Tiyaking hindi naka-block ang port
6. **Subukan gamit ang MQTT client:** Gamitin ang MQTT Explorer o mosquitto_pub/sub para subukan

#### Problema: Hindi natatanggap ang mga mensahe ng MQTT
**Mga sintomas:** Nai-publish ang mga mensahe pero hindi natatanggap ng mga subscriber

**Solusyon:**
1. **Mga pangalan ng topic:** Tiyaking eksaktong tumutugma ang topic ng subscriber sa topic ng publisher
2. **Antas ng QoS:** Subukan ang QoS 1 o 2 sa halip na 0
3. **Mga wildcard:** Tiyaking tama ang paggamit ng mga wildcard sa topic (`+` para sa iisang antas, `#` para sa maraming antas)
4. **Mga retained na mensahe:** Maaaring itakda ng publisher ang retain flag para panatilihin ang pinakahuling mensahe
5. **Oras ng koneksyon:** Tiyaking kumonekta ang subscriber bago i-publish ang mga mensahe

---

## Mga Isyu sa Sensor at Actuator

### Mga Grove Sensor

#### Problema: Nagbabalik ng maling mga value ang sensor
**Mga sintomas:** Ang mga pagbasa ay 0, -1, o walang katuturan

**Solusyon:**
1. **Suriin ang mga koneksyon:** Tiyaking nakakonekta nang tama ang sensor
2. **Tamang port:** Tiyaking nasa tamang uri ng port ang sensor:
   - Mga analog sensor → Mga analog port (A0, A2, A4)
   - Mga digital sensor → Mga digital port (D5, D16, D18, atbp.)
   - Mga I2C sensor → Mga I2C port
3. **Pagkakalibrate:** Kailangang i-calibrate ang ilang sensor (halumigmig ng lupa, liwanag)
4. **I-power cycle:** Idiskonekta at muling ikonekta ang sensor
5. **Datasheet ng sensor:** Suriin ang mga espesipikasyon at kinakailangan ng sensor

#### Problema: Palaging basa ang nababasa ng capacitive soil moisture sensor
**Mga sintomas:** Mataas na halumigmig ang nababasa ng sensor kahit tuyo

**Solusyon:**
1. **Kailangan ng pagkakalibrate:** Kailangang i-calibrate ang mga soil sensor:
   - Basahin ang value sa hangin (batayang sukat kapag tuyo)
   - Basahin ang value sa tubig (batayang sukat kapag basa)
   - Itapat ang mga pagbasa sa pagitan ng mga value na ito
2. **Suriin ang patong ng sensor:** Maaaring masira ang mga moisture sensor kapag napinsala ang patong
3. **Pagkakalagay:** Tiyaking lubusang nakabaon sa lupa ang sensor

#### Problema: Temperatura/mali ang mga pagbasa ng humidity sensor
**Mga sintomas:** DHT11/mali ang ipinapakitang temperatura o humidity ng DHT22

**Solusyon:**
1. **Pagkakalagay ng sensor:** Iwasan ang direktang sikat ng araw, mga pinagmumulan ng init, o daloy ng hangin
2. **Oras ng pag-init:** Maghintay nang 2 segundo pagkatapos buksan ang kuryente bago bumasa
3. **Dalas ng pagbasa:** Kailangan ng mga DHT sensor ng pagitan ng bawat pagbasa (hindi bababa sa 2 segundo)
4. **Suriin kung may namuong kondensasyon:** Maaari itong makaapekto sa mga pagbasa
5. **Kalidad ng sensor:** Hindi kasing-tumpak ng DHT22 ang DHT11

### Kamera

#### Problema: Hindi natutukoy ang kamera sa Raspberry Pi
**Error:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Solusyon:**
1. **Paganahin ang interface ng kamera:**
   ```bash
   sudo raspi-config
   ```
   Pumunta sa Interface Options → Camera → Enable
2. **Suriin ang ribbon cable:** Tiyaking naipasok nang tama ang cable ng kamera
   - Nakaharap ang asul na bahagi sa mga USB port sa Pi Zero
   - Nakaharap palayo sa mga USB port ang asul na bahagi sa Pi 4
3. **I-update ang firmware:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Subukan ang kamera:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problema: Mahina ang kalidad ng mga larawan ng kamera
**Mga sintomas:** Malabo, madilim, o mapusyaw ang mga larawan

**Solusyon:**
1. **Pokus:** Alisin ang proteksiyon na pelikula sa lente at ayusin ang pokus kung maaari
2. **Ilaw:** Tiyaking sapat ang liwanag
3. **Mga setting ng kamera:** Isaayos sa code ang exposure, ISO, at white balance
4. **Katatagan:** Panatilihing hindi gumagalaw ang kamera; gumamit ng tripod kung kailangan
5. **Resolusyon:** Huwag lumampas sa pinakamataas na resolusyon ng kamera

### Mikropono at Speaker

#### Problema: Walang audio input/output
**Mga sintomas:** Hindi nagre-record ang mikropono, hindi nagpapatugtog ang speaker

**Solusyon:**
1. **Suriin ang mga koneksyon:** Tiyaking nakakonekta nang tama ang mga audio device
2. **Subukan ang hardware:**
   - Speaker: `speaker-test -t wav -c 2`
   - Mikropono: `arecord -l` para ilista, `arecord test.wav` para mag-record
3. **Mga setting ng volume:** Suriin at isaayos ang volume:
   ```bash
   alsamixer
   ```
4. **Pumili ng audio device:** Tukuyin sa code ang tamang audio device
5. **Mga isyu sa driver:** I-update ang ALSA o muling i-install ang mga audio driver

#### Problema: Hindi gumagana ang ReSpeaker hat
**Mga sintomas:** Hindi natutukoy ang audio device

**Solusyon:**
1. **I-install ang mga driver:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Suriin ang instalasyon:** `arecord -l` dapat nakalista ang ReSpeaker
3. **I-update ang firmware:** Kailangan ng mga update sa driver ng ilang bersyon ng Pi OS
4. **Suriin kung maayos ang pagkakakabit:** Tiyaking maayos na nakakonekta ang hat sa mga GPIO pin

---

## Mga Isyu sa Kapaligiran ng Pag-develop

### VS Code

#### Problema: Hindi awtomatikong naa-activate ang virtual environment sa terminal
**Mga sintomas:** Bumubukas ang terminal pero hindi naa-activate ang venv

**Solusyon:**
1. **Itakda ang Python interpreter:** Command Palette → "Python: Select Interpreter" → Piliin ang venv
2. **I-restart ang VS Code** pagkatapos pumili ng interpreter
3. **Suriin ang mga setting:** Sa `settings.json`, idagdag ang:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problema: Hindi tumatakbo ang code sa device
**Mga sintomas:** Tumatakbo ang code pero walang nangyayari sa device

**Solusyon:**
1. **Tiyaking nai-save ang code** (tingnan kung may tuldok sa tab ng file)
2. **Suriin kung aling Python ang tumatakbo:** `which python` o `where python`
3. **Para sa Wio Terminal:** Tiyaking na-upload ang code sa pamamagitan ng PlatformIO (i-click ang upload button)
4. **Para sa Raspberry Pi:** Mag-SSH sa Pi at patakbuhin doon ang code
5. **Suriin ang output window** kung may mga error

#### Problema: Hindi ipinapakita ng IntelliSense ang mga function ng library
**Mga sintomas:** Walang awtomatikong pagkumpleto para sa mga na-import na module

**Solusyon:**
1. Tiyaking naka-install ang library sa kasalukuyang environment
2. I-reload ang window ng VS Code
3. Tiyaking tama ang Python interpreter
4. I-install ang mga type stub kung mayroon: `pip install types-<library-name>`

### Mga Python Virtual Environment

#### Problema: Hindi makagawa ng virtual environment
**Error:** `The virtual environment was not created successfully`

**Solusyon:**
1. **I-install ang venv module:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Dapat kasama ito sa Python
   - Windows: I-install muli ang Python kasama ang lahat ng bahagi
2. **Suriin ang instalasyon ng Python:** Tiyaking naka-install nang tama ang Python
3. **Gamitin ang buong path:** Subukan ang `python3 -m venv .venv` na may tahasang pagtawag sa python3

#### Problema: Na-install ang mga package sa maling lokasyon
**Mga sintomas:** May import error pagkatapos mag-install ng package

**Solusyon:**
1. **Tiyaking naka-activate ang venv:** Dapat ipakita ng command prompt ang `(.venv)`
2. **Suriin ang lokasyon ng pip:** `which pip` dapat tumuro sa `.venv/bin/pip`
3. **Muling i-install sa venv:** I-activate ang venv, saka `pip install <package>`
4. **Huwag gumamit ng sudo sa pip** sa virtual environment

#### Problema: Hindi portable ang virtual environment
**Mga sintomas:** Hindi gumagana ang venv pagkatapos ilipat o gamitin sa ibang computer

**Solusyon:**
1. **Huwag ilipat ang mga venv:** Burahin at muling likhain sa bagong lokasyon
2. **Gamitin ang requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Muling likhain ang venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Mga Dependency

#### Problema: Nabibigo ang pag-install ng package
**Error:** Iba't ibang error ng pip habang nag-i-install

**Solusyon:**
1. **I-update ang pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **I-install ang mga build tool:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: I-install ang Visual Studio Build Tools
3. **Suriin ang koneksyon sa internet**
4. **Subukan ang ibang package index:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Mag-install ng partikular na bersyon:** `pip install <package>==<version>`

#### Problema: Nagkakasalungatan ang mga dependency
**Error:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Solusyon:**
1. **Gumamit ng bagong virtual environment** para sa bawat proyekto
2. **I-update ang mga package:** `pip install --upgrade <package>`
3. **Suriin ang mga kinakailangan:** Gamitin ang `pip check` para matukoy ang mga salungatan
4. **Mag-install ng mga katugmang bersyon:** Tumukoy ng mga hanay ng bersyon sa requirements.txt

---

## Mga Isyu sa Pagganap

### Problema: Mabagal tumakbo ang code
**Mga sintomas:** Mga pagkaantala, timeout, hindi tumutugon na kilos

**Solusyon:**
1. **Bawasan ang dalas ng pagbasa ng sensor:** Huwag masyadong madalas magbasa ng mga sensor
2. **I-optimize ang mga loop:** Iwasan ang busy-waiting, gumamit ng sleep() o mga pagkaantala
3. **Mga isyu sa memory:**
   - Isara ang mga hindi kailangang application
   - Magbakante ng espasyo sa storage
   - Subaybayan gamit ang `top` o `htop` sa Pi
4. **Bilis ng SD card:** Gumamit ng mas mabilis na SD card o SSD para sa Raspberry Pi
5. **Mga pagkaantala sa network:** Gumamit ng mga async operation para sa mga network call

### Problema: Mga error na ubos na ang memory
**Error:** `MemoryError` o nagyeyelo ang system

**Solusyon:**
1. **Para sa Raspberry Pi:**
   - Isara ang mga hindi kailangang application
   - Dagdagan ang swap space
   - Gumamit ng mas magaang OS (Lite na bersyon)
   - Dagdagan ang RAM (May 2/4/at 8GB na opsyon ang Pi 4)
2. **Para sa Wio Terminal:**
   - Bawasan ang laki ng buffer
   - Gumamit ng mas maliliit na larawan
   - I-optimize ang paggamit ng string
   - Suriin kung may memory leak (memory na hindi nailalabas)

### Problema: Nawawala o nasisira ang data
**Mga sintomas:** Nawawalang mga mensahe, sirang mga file

**Solusyon:**
1. **Mga isyu sa SD card:**
   - Gumamit ng de-kalidad na mga SD card (iwasan ang mumurang/peke)
   - Regular na mag-backup
   - Maayos na pag-shutdown (huwag bunutin ang power)
2. **Pag-apaw ng buffer:** Dagdagan ang laki ng buffer sa code
3. **Pagiging maaasahan ng network:** Magpatupad ng retry logic at paghawak ng error
4. **Kalidad ng Serbisyo:** Gamitin ang MQTT QoS 1 o 2 para sa mahahalagang mensahe

---

## Mga Karaniwang Mensahe ng Error

### `ModuleNotFoundError: No module named 'X'`
**Sanhi:** Hindi naka-install ang package o hindi naka-activate ang virtual environment

**Solusyon:**
```bash
pip install X
```
Tiyaking naka-activate muna ang virtual environment.

### `Permission denied` sa Linux/macOS
**Sanhi:** Kailangan ng mas mataas na pahintulot o may isyu sa pahintulot ng file

**Solusyon:**
- Para sa mga operasyon ng system: Gamitin ang `sudo`
- Para sa pip: HUWAG gumamit ng sudo sa venv; i-activate muna ang venv
- Para sa serial port: Idagdag ang user sa dialout group: `sudo usermod -a -G dialout $USER`, pagkatapos ay mag-logout/at mag-login

### `OSError: [Errno 98] Address already in use`
**Sanhi:** Ginagamit na ng ibang proseso ang port

**Solusyon:**
1. Hanapin ang prosesong gumagamit ng port: `lsof -i :<port>` o `netstat -ano | findstr :<port>`
2. Patayin ang proseso o gumamit ng ibang port sa code mo

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Sanhi:** Nabibigo ang pagpapatunay ng SSL certificate

**Solusyon:**
1. I-update ang mga certificate: `pip install --upgrade certifi`
2. Tiyaking tama ang oras ng system: `date`
3. Para lamang sa development (hindi para sa production): I-disable ang pag-verify sa code

### `IndentationError: unexpected indent`
**Sanhi:** Mga isyu sa indentation ng Python (paghahalo ng tab/at mga space)

**Solusyon:**
1. Gumamit ng pare-parehong indentation (Pamantayan sa Python ang 4 na space)
2. I-configure ang editor na gumamit ng mga space sa halip na tab
3. Sa VS Code: Itakda ang `"editor.insertSpaces": true` at `"editor.tabSize": 4`

### `UnicodeDecodeError` o `UnicodeEncodeError`
**Sanhi:** Mga isyu sa character encoding

**Solusyon:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Humingi ng Tulong

Kung sinubukan mo na ang mga hakbang na ito sa pag-troubleshoot pero may mga isyu pa rin:

### 1. Suriin ang mga Umiiral na Mapagkukunan
- **Dokumentasyon:** Suriin ang [README](README.md) at mga tagubilin sa aralin
- **Mga gabay sa hardware:** Tingnan ang [hardware.md](hardware.md) para sa impormasyong partikular sa hardware
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) para sa mga Grove component

### 2. Maghanap ng mga Katulad na Isyu
- **Mga Isyu sa GitHub:** Maghanap sa [mga umiiral na isyu](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Maghanap ng mga mensahe ng error
- **Mga forum ng device:** Tingnan ang mga forum ng Raspberry Pi o Arduino

### 3. Gumawa ng GitHub Issue
Kung hindi ka makahanap ng solusyon:
1. Pumunta sa [Mga Isyu sa GitHub](https://github.com/microsoft/IoT-For-Beginners/issues)
2. I-click ang "New Issue"
3. Ibigay ang:
   - Malinaw na paglalarawan ng problema
   - Mga hakbang para muling magawa ang isyu
   - Mga mensahe ng error (buong teksto)
   - Mga bersyon ng hardware/at software
   - Mga bagay na nasubukan mo na
   - Mga screenshot kung may kaugnayan

### 4. Sumali sa Komunidad
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Magbigay ng Mahusay na Ulat ng Bug
Kabilang sa mahusay na ulat ng bug ang:
- **Kapaligiran:** OS, bersyon ng Python, ginamit na hardware
- **Mga hakbang para muling magawa ang isyu:** Eksaktong mga hakbang na nagdudulot ng isyu
- **Inaasahang kilos:** Ano ang dapat mangyari
- **Aktuwal na kilos:** Ano talaga ang nangyayari
- **Mga mensahe ng error:** Buong teksto ng error, hindi mga screenshot
- **Code:** Kaunting code na halimbawa na muling lumilikha sa isyu

---

## Mga Tip para Maiwasan ang mga Problema

### Pangkalahatang Mabubuting Gawi
1. **Magpanatili ng mga backup:** Regular na mag-backup ng mga SD card na ginagamit sa code/code
2. **Idokumento ang mga pagbabago:** Itala sa mga komento kung ano ang gumagana
3. **Kontrol sa bersyon:** Gamitin ang git upang subaybayan ang mga pagbabago sa code
4. **Subukan nang paunti-unti:** Subukan ang maliliit na pagbabago bago pagsamahin ang mga ito
5. **Basahin ang mga mensahe ng error:** Madalas na eksaktong sinasabi ng mga ito kung ano ang mali
6. **Regular na mag-update:** Panatilihing napapanahon ang/software/firmware
7. **Gumamit ng mga de-kalidad na piyesa:** Iwasan ang murang mga kable/suplay ng kuryente
8. **Matatag na suplay ng kuryente:** Gumamit ng angkop na suplay ng kuryente (lalo na para sa Pi)

### Daloy ng Trabaho sa Pagbuo
1. **Magsimula sa simple:** Magsimula sa gumaganang halimbawang code
2. **Isang pagbabago sa bawat pagkakataon:** Mas madaling matukoy kung ano ang nagiging sanhi ng problema
3. **Madalas na subukan:** Maagang matukoy ang mga isyu
4. **Panatilihing maayos:** Ayusin nang lohikal ang mga file at code
5. **Lagyan ng komento ang code:** Magpapasalamat dito ang sarili mo sa hinaharap

---

*Pinananatili ng komunidad ang gabay na ito sa pag-troubleshoot. Kung makakita ka ng solusyon sa problemang hindi nakalista rito, pakikonsiderang [mag-ambag](CONTRIBUTING.md) upang makatulong sa iba!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->