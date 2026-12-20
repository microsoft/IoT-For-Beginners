# Guide to solve problem

Dis guide go help you solve common problems wey you fit meet when you dey work with IoT for Beginners curriculum. We arrange the issues by category so you fit find dem easy.

## List of Contents

- [Installation Problems](#installation-issues)
  - [Python Installation](#python-installation)
  - [VS Code and Extensions](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Grove Libraries](#grove-libraries)
- [Hardware Problems](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Virtual Device (CounterFit)](#virtual-device-counterfit)
- [Connection Problems](#connectivity-issues)
  - [WiFi Connection](#wifi-connection)
  - [Cloud Services](#cloud-services)
  - [MQTT](#mqtt)
- [Sensor and Actuator Problems](#sensor-and-actuator-issues)
  - [Grove Sensors](#grove-sensors)
  - [Camera](#camera)
  - [Microphone and Speaker](#microphone-and-speaker)
- [Development Environment Problems](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Python Virtual Environments](#python-virtual-environments)
  - [Dependencies](#dependencies)
- [Performance Problems](#performance-issues)
- [Common Error Messages](#common-error-messages)
- [How to Get Help](#getting-help)

---

## Installation Problems

### Python Installation

#### Problem: Python version don old too much
**Error:** `Python 3.6 or higher is required`

**How to solve am:**
1. Download the latest Python 3 from [python.org](https://www.python.org/downloads/)
2. As you dey install am for Windows, tick "Add Python to PATH"
3. Confirm say installation don work:
   ```bash
   python3 --version
   ```

#### Problem: Different Python versions dey cause wahala
**Signs:** Wrong Python version dey run, and packages dey install for wrong place

**How to solve am:**
- **Windows:** Use `py -3` instead of `python` so you go call Python 3 directly
- **macOS/Linux:** Use `python3` instead of `python`
- Always create and use virtual environments for your projects

#### Problem: pip command no dey found
**Error:** `'pip' is not recognized as an internal or external command`

**How to solve am:**
1. Try `pip3` instead of `pip`
2. Or use `python -m pip` or `python3 -m pip`
3. Make sure say Python don add to PATH (install Python again and tick the option)

### VS Code and Extensions

#### Problem: Pylance extension no dey work
**Signs:** No Python IntelliSense, code completion, or type checking

**How to solve am:**
1. Open VS Code Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`)
2. Run "Python: Select Interpreter"
3. Choose the correct Python interpreter (virtual environment if you dey use one)
4. Reload VS Code window

#### Problem: VS Code no dey detect virtual environment
**Signs:** Wrong Python interpreter don select

**How to solve am:**
1. Make sure say you don activate the virtual environment for terminal
2. Open Command Palette and run "Python: Select Interpreter"
3. Select the interpreter from `.venv` folder
4. Check the status bar (bottom left) show the correct Python version

### PlatformIO (Wio Terminal)

#### Problem: PlatformIO installation fail
**Error:** Different errors dey happen as you dey install PlatformIO

**How to solve am:**
1. Make sure say VS Code dey up to date
2. Install the C/C++ extension first
3. Restart VS Code after you install PlatformIO
4. Check your internet connection (PlatformIO dey download big files)

#### Problem: PlatformIO no dey detect board
**Signs:** You no fit upload code to Wio Terminal

**How to solve am:**
1. Try another USB cable (some cables na for charging only)
2. Check Device Manager (Windows) or `ls /dev/tty*` (macOS/Linux)
3. Install or update USB drivers
4. Try another USB port
5. Slide Wio Terminal power switch down and up quickly two times to enter bootloader mode

#### Problem: Compilation errors dey happen for PlatformIO
**Error:** `fatal error: Arduino.h: No such file or directory`

**How to solve am:**
1. Delete `.pio` folder inside your project
2. Run "PlatformIO: Rebuild" from Command Palette
3. Make sure say `platformio.ini` get the correct board configuration:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Grove Libraries

#### Problem: Grove library import fail for Raspberry Pi
**Error:** `ModuleNotFoundError: No module named 'grove'`

**How to solve am:**
1. Install Grove libraries again:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. If you dey use virtual environment, you fit need to install am globally or copy the libraries
3. Confirm say I2C don enable: `sudo raspi-config nonint do_i2c 0`

#### Problem: Grove sensor no dey detect
**Error:** `IOError: [Errno 121] Remote I/O error`

**How to solve am:**
1. Check the physical connections (make sure say Grove cable enter finish)
2. Confirm say sensor connect to the correct port (analog, digital, I2C, UART)
3. Run `i2cdetect -y 1` to check whether device dey show for I2C bus
4. Try another Grove cable
5. Make sure say Grove Base Hat sit well on Raspberry Pi GPIO pins

---

## Hardware Problems

### Raspberry Pi

#### Problem: Raspberry Pi no dey start
**Signs:** No display, no LED activity, or rainbow screen

**How to solve am:**
1. **Check power supply:** Use official 5V 3A USB-C power supply for Pi 4
2. **SD card problems:** 
   - Format SD card again and install Raspberry Pi OS again
   - Try another SD card (use brands wey dem recommend)
   - Make sure say SD card enter well
3. **Check HDMI connection:** Try both HDMI ports for Pi 4; use the HDMI port wey dey near power

#### Problem: You no fit SSH to Raspberry Pi
**Signs:** Connection refused or timeout

**How to solve am:**
1. Enable SSH:
   - When you dey write SD card with Raspberry Pi Imager, set up SSH for advanced options
   - Or create empty file wey dem name `ssh` (with no extension) inside boot partition
2. Find Pi IP address:
   - Check the devices wey connect to your router
   - Use `ping raspberrypi.local` (if mDNS dey work)
   - Use network scanning tools like `nmap` or Angry IP Scanner
3. Check network:
   - Make sure say Pi dey on the same network with your computer
   - Try ethernet connection instead of WiFi
4. Confirm username/password (default: username `pi`, password `raspberry`)

#### Problem: E no recognize Grove Base Hat
**Signs:** Sensors no dey work, I2C errors dey happen

**How to solve am:**
1. Make sure say Base Hat sit well on all GPIO pins
2. Check whether Pi or Base Hat get bent pins
3. Enable I2C interface:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Confirm say I2C dey work: `i2cdetect -y 1`

#### Problem: Raspberry Pi dey run slow
**Signs:** UI dey lag, response dey slow

**How to solve am:**
1. Check SD card speed (use Class 10 or better, or SSD through USB)
2. Free up disk space: `df -h` to check, delete files wey you no need
3. Reduce GPU memory for `raspi-config` if you no dey use camera/display plenty
4. Close apps wey you no need
5. If you dey use Pi 3 or older, think about upgrading to Pi 4 wey get more RAM

### Wio Terminal

#### Problem: Wio Terminal screen dey blank
**Signs:** No display output after you upload code

**How to solve am:**
1. Check whether code initialize the display (TFT_eSPI library)
2. Update Wio Terminal firmware from [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Add display initialization code:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Try to upload example sketch from PlatformIO to test the hardware

#### Problem: WiFi no dey work for Wio Terminal
**Signs:** You no fit connect to WiFi, network errors dey happen

**How to solve am:**
1. **Update WiFi firmware:** Follow [Wio Terminal WiFi firmware update guide](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Check WiFi login details:** Make sure say SSID and password correct
3. **WiFi band:** Wio Terminal dey support 2.4GHz WiFi only (no be 5GHz)
4. **Signal strength:** Move nearer to router
5. **Router settings:** Some enterprise/WPA-Enterprise networks fit no work

#### Problem: Computer no dey recognize Wio Terminal
**Signs:** USB device no dey detect

**How to solve am:**
1. **Try another USB cable:** Use data cable, no be cable wey dey charge only
2. **Enter bootloader mode:** Slide power switch down and up quickly two times
   - Blue LED suppose dey pulse, and device go show as "Arduino" for Device Manager
3. **Install drivers (Windows):**
   - Download and install [Seeed USB driver](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Try another USB port:** No use USB hubs; connect am directly
5. **Update system USB drivers**

#### Problem: Sensors no dey work for Wio Terminal
**Signs:** Grove sensors no dey read data

**How to solve am:**
1. Check Grove cable connections
2. Confirm say you dey use the correct Grove port (left or right)
3. Add the correct libraries for sensor
4. Check sensor power requirements
5. Test sensor with example code from library

### Virtual Device (CounterFit)

#### Problem: CounterFit app no dey start
**Error:** Different Python errors dey happen as you dey start CounterFit

**How to solve am:**
1. Make sure say virtual environment don activate
2. Install/install CounterFit again:
   ```bash
   pip install CounterFit
   ```
3. Check say port 5000 no dey use already:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Stop the process wey dey use port 5000 or use another port:
   ```bash
   counterfit --port 5001
   ```

#### Problem: You no fit connect to CounterFit from code
**Error:** Connection refused or timeout

**How to solve am:**
1. Confirm say CounterFit dey run: Open browser go `http://127.0.0.1:5000`
2. Check say connection URL for code match CounterFit address
3. Make sure say firewall no dey block connection
4. Try to restart CounterFit app and your code

#### Problem: Sensors no dey show for CounterFit
**Signs:** Sensors wey you create no dey show for CounterFit UI

**How to solve am:**
1. Create sensors for CounterFit UI before you run code
2. Refresh browser page
3. Check say sensor type match wetin code dey expect
4. Clear browser cache

---

## Connection Problems

### WiFi Connection

#### Problem: Device no fit connect to WiFi
**Signs:** Connection timeout, authentication fail

**How to solve am:**
1. **Check SSID and password:** Confirm say login details correct
2. **WiFi band:** Most IoT devices dey support 2.4GHz only (no be 5GHz)
3. **Router settings:**
   - Disable AP isolation if e don enable
   - Use WPA2-PSK security (no use WPA3, WEP, or open networks)
   - Make sure say DHCP don enable
4. **Hidden networks:** If SSID hide, you fit need to set am directly
5. **Signal strength:** Move device nearer to router
6. **Interference:** Other devices, microwaves, or walls fit disturb signal

#### Problem: WiFi connection dey cut often
**Signs:** Connection dey come and go

**How to solve am:**
1. Check whether router dey stable and think about restarting am
2. Update device firmware
3. Use static IP instead of DHCP
4. Move nearer to router or add WiFi extender
5. Check whether other devices dey cause interference
6. Confirm say power supply get enough power (especially for Raspberry Pi)

### Cloud Services

#### Problem: You no fit connect to Azure IoT Hub
**Error:** Authentication fail, connection refuse

**How to solve am:**
1. **Confirm login details:**
   - Check say connection string correct
   - Make sure say extra spaces or line breaks no dey inside connection string
2. **Check device registration:** You must register device for IoT Hub
3. **Firewall/proxy:** Make sure say outbound MQTT (port 8883) or HTTPS (port 443) dey allowed
4. **IoT Hub region:** Make sure say IoT Hub dey run and e no dey another region wey fit cause delay
5. **Quota limits:** Check whether you don pass free tier limits
6. **Test connection:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Problem: Azure Functions no dey trigger
**Signs:** Messages don send but function no dey run

**How to solve am:**
1. Check say Function App dey run (no be say e don stop)
2. Confirm connection string for Function App settings
3. Check function logs for Azure Portal
4. Make sure say Event Hub compatible endpoint don configure well
5. Check say message format match wetin function dey expect
6. Check Function App service plan (consumption vs. dedicated)

### MQTT

#### Problem: MQTT connection no dey work
**Error:** Connection dey refused, authentication fail

**Solution:**
1. **Broker address:** Check say broker URL/and IP correct
2. **Port:** Check port number (1883 for unencrypted, 8883 for TLS)
3. **Authentication:** Check username/and password if e need am
4. **TLS/SSL:** Make sure say certificates valid and dem dey trusted
5. **Firewall:** Check say dem no block port
6. **Test am wit MQTT client:** Use MQTT Explorer or mosquitto_pub/sub to test am

#### Problem: MQTT messages no dey arrive
**Symptoms:** Dem publish messages but subscribers no dey receive dem

**Solution:**
1. **Topic names:** Check say subscriber topic match publisher topic exactly
2. **QoS level:** Try QoS 1 or 2 instead of 0
3. **Wildcards:** Check say dem dey use topic wildcards correctly (`+` for one level, `#` for plenty levels)
4. **Retained messages:** Publisher fit set retain flag make e keep di last message
5. **Connection timing:** Make sure say subscriber connect before dem publish messages

---

## Sensor and Actuator Problems

### Grove Sensors

#### Problem: Sensor dey return wrong values
**Symptoms:** Readings na 0, -1, or values wey no make sense

**Solution:**
1. **Check connections:** Make sure say dem connect sensor well
2. **Correct port:** Check say sensor dey correct type of port:
   - Analog sensors → Analog ports (A0, A2, A4)
   - Digital sensors → Digital ports (D5, D16, D18, etc.)
   - I2C sensors → I2C ports
3. **Calibration:** Some sensors need calibration (soil moisture, light)
4. **Power cycle:** Disconnect and connect sensor again
5. **Sensor datasheet:** Check sensor specifications and wetin e need

#### Problem: Capacitive soil moisture sensor dey always read say e wet
**Symptoms:** Sensor dey read high moisture even when ground dry

**Solution:**
1. **E need calibration:** Soil sensors need calibration:
   - Read value for air (dry baseline)
   - Read value for water (wet baseline)
   - Map readings between these values
2. **Check sensor coating:** Moisture sensors fit spoil if coating damage
3. **Placement:** Make sure say sensor enter soil finish

#### Problem: Temperature/and humidity sensor readings no correct
**Symptoms:** DHT11/DHT22 dey show wrong temperature or humidity

**Solution:**
1. **Sensor placement:** No put am for direct sunlight, near heat source, or where air dey flow
2. **Warm-up time:** Make sensor wait 2 seconds after power-on before you read am
3. **Read frequency:** DHT sensors need time between readings (at least 2 seconds)
4. **Check for condensation:** E fit affect readings
5. **Sensor quality:** DHT11 no accurate reach DHT22

### Camera

#### Problem: Raspberry Pi no detect camera
**Error:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Solution:**
1. **Enable camera interface:**
   ```bash
   sudo raspi-config
   ```
   Go Interface Options → Camera → Enable
2. **Check ribbon cable:** Make sure say dem insert camera cable well
   - Blue side dey face USB ports for Pi Zero
   - Blue side dey face away from USB ports for Pi 4
3. **Update firmware:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Test camera:**
   ```bash
   raspistill -o test.jpg
   ```

#### Problem: Camera images no get good quality
**Symptoms:** Images dey blur, dark, or faded

**Solution:**
1. **Focus:** Comot protective film from lens, adjust focus if e dey adjustable
2. **Lighting:** Make sure say light dey enough
3. **Camera settings:** Adjust exposure, ISO, white balance for code
4. **Stability:** Keep camera steady, use tripod if e need am
5. **Resolution:** No pass camera maximum resolution

### Microphone and Speaker

#### Problem: Audio input no dey/or output
**Symptoms:** Microphone no dey record, speaker no dey play

**Solution:**
1. **Check connections:** Check say dem connect audio devices well
2. **Test hardware:**
   - Speaker: `speaker-test -t wav -c 2`
   - Microphone: `arecord -l` to list am, `arecord test.wav` to record
3. **Volume settings:** Check and adjust volume:
   ```bash
   alsamixer
   ```
4. **Select audio device:** Specify correct audio device for code
5. **Driver problems:** Update ALSA or install audio drivers again

#### Problem: ReSpeaker hat no dey work
**Symptoms:** E no detect audio device

**Solution:**
1. **Install drivers:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Check installation:** `arecord -l` suppose list ReSpeaker
3. **Update firmware:** Some Pi OS versions need driver updates
4. **Check how e sit:** Make sure say dem connect hat well to GPIO pins

---

## Development Environment Problems

### VS Code

#### Problem: Terminal no dey activate virtual environment by itself
**Symptoms:** Terminal open but e no activate venv

**Solution:**
1. **Set Python interpreter:** Command Palette → "Python: Select Interpreter" → Choose venv
2. **Restart VS Code** after you select interpreter
3. **Check settings:** For `settings.json`, add:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Problem: Code no dey run for device
**Symptoms:** Code dey run but nothing dey happen for device

**Solution:**
1. **Check say you save code** (check dot for file tab)
2. **Check which Python dey run:** `which python` or `where python`
3. **For Wio Terminal:** Make sure say you upload code through PlatformIO (click upload button)
4. **For Raspberry Pi:** SSH enter Pi and run code there
5. **Check output window** for errors

#### Problem: IntelliSense no dey show library functions
**Symptoms:** No autocomplete for imported modules

**Solution:**
1. Make sure say you install library for current environment
2. Reload VS Code window
3. Check say Python interpreter correct
4. Install type stubs if dem dey available: `pip install types-<library-name>`

### Python Virtual Environments

#### Problem: You no fit create virtual environment
**Error:** `The virtual environment was not created successfully`

**Solution:**
1. **Install venv module:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: E suppose dey inside Python
   - Windows: Install Python again wit all components
2. **Check Python installation:** Check say you install Python well
3. **Use full path:** Try `python3 -m venv .venv` wit explicit python3 call

#### Problem: Packages install for wrong place
**Symptoms:** Import error after you install package

**Solution:**
1. **Check say venv dey active:** Command prompt suppose show `(.venv)`
2. **Check pip location:** `which pip` suppose point to `.venv/bin/pip`
3. **Install am again inside venv:** Activate venv, then `pip install <package>`
4. **No use sudo wit pip** inside virtual environment

#### Problem: Virtual environment no dey portable
**Symptoms:** Venv no dey work after you move am or use am for another computer

**Solution:**
1. **No move venvs:** Delete am and create am again for new place
2. **Use requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Create venv again:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Dependencies

#### Problem: Package installation no dey work
**Error:** Different pip errors dey happen during installation

**Solution:**
1. **Update pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Install build tools:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Install Visual Studio Build Tools
3. **Check internet connection**
4. **Try another package index:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Install particular version:** `pip install <package>==<version>`

#### Problem: Dependency conflicts dey happen
**Error:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Solution:**
1. **Use fresh virtual environment** for every project
2. **Update packages:** `pip install --upgrade <package>`
3. **Check requirements:** Use `pip check` to find conflicts
4. **Install versions wey go work together:** Specify version ranges for requirements.txt

---

## Performance Problems

### Problem: Code dey run slowly
**Symptoms:** Delay, timeout, or e no dey respond

**Solution:**
1. **Reduce how often you dey read sensor:** No read sensors too often
2. **Make loops work better:** No use busy-waiting, use sleep() or delays
3. **Memory problems:**
   - Close applications wey you no need
   - Free up storage space
   - Monitor with `top` or `htop` for Pi
4. **SD card speed:** Use faster SD card or SSD for Raspberry Pi
5. **Network delays:** Use async operations for network calls

### Problem: Out of memory errors dey happen
**Error:** `MemoryError` or system dey freeze

**Solution:**
1. **For Raspberry Pi:**
   - Close applications wey you no need
   - Increase swap space
   - Use OS wey no heavy (Lite version)
   - Upgrade RAM (Pi 4 get 2/4/and 8GB options)
2. **For Wio Terminal:**
   - Reduce buffer sizes
   - Use smaller images
   - Make string usage more efficient
   - Check for memory leaks (memory wey dem no release)

### Problem: Data loss or corruption
**Symptoms:** Messages dey miss, files don spoil

**Solution:**
1. **SD card problems:**
   - Use SD cards wey get good quality (no use cheap/fake ones)
   - Do backups regularly
   - Shut down well (no pull power)
2. **Buffer overflow:** Increase buffer sizes for code
3. **Network reliability:** Add retry logic and error handling
4. **Quality of Service:** Use MQTT QoS 1 or 2 for important messages

---

## Common Error Messages

### `ModuleNotFoundError: No module named 'X'`
**Cause:** You no install package or virtual environment no dey active

**Solution:**
```bash
pip install X
```
Make sure say virtual environment dey active first.

### `Permission denied` for Linux/macOS
**Cause:** You need higher permissions or file permissions get problem

**Solution:**
- For system operations: Use `sudo`
- For pip: NO use sudo wit venv, activate venv first
- For serial port: Add user to dialout group: `sudo usermod -a -G dialout $USER`, then log out/and log in

### `OSError: [Errno 98] Address already in use`
**Cause:** Another process dey use port already

**Solution:**
1. Find process wey dey use port: `lsof -i :<port>` or `netstat -ano | findstr :<port>`
2. Kill process or use another port for your code

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Cause:** SSL certificate validation dey fail

**Solution:**
1. Update certificates: `pip install --upgrade certifi`
2. Check say system time correct: `date`
3. Na for development only (no be production): Disable verification for code

### `IndentationError: unexpected indent`
**Cause:** Python indentation problems (mixing tabs/and spaces)

**Solution:**
1. Use same indentation style every time (4 spaces na Python standard)
2. Set editor make e use spaces instead of tabs
3. VS Code: Set `"editor.insertSpaces": true` and `"editor.tabSize": 4`

### `UnicodeDecodeError` or `UnicodeEncodeError`
**Cause:** Character encoding problems

**Solution:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## How to Get Help

If you don try these troubleshooting steps but the problem still dey:

### 1. Check Resources Wey Already Dey
- **Documentation:** Check the [README](README.md) and lesson instructions
- **Hardware guides:** Check [hardware.md](hardware.md) for information about particular hardware
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) for Grove components

### 2. Search for Similar Problems
- **GitHub Issues:** Search [issues wey don already dey](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Search for error messages
- **Device forums:** Check Raspberry Pi forums or Arduino forums

### 3. Create GitHub Issue
If you no fit find solution:
1. Go to [GitHub Issues](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Click "New Issue"
3. Provide:
   - Clear explanation of the problem
   - Steps to make am happen again
   - Error messages (full text)
   - Hardware/and software versions
   - Wetin you don already try
   - Screenshots if e concern am

### 4. Join the Community
- **Discord:** [Microsoft Foundry Discord](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Write Good Bug Reports
Good bug report get:
- **Environment:** OS, Python version, hardware wey you use
- **Steps to make am happen again:** Exact steps wey cause the problem
- **Wetin you expect make happen:** Wetin suppose happen
- **Wetin really happen:** Wetin actually happen
- **Error messages:** Complete error text, no be screenshots
- **Code:** Small code example wey fit reproduce di problem

---

## Tips to Prevent Problems

### General Best Practices
1. **Keep backups:** Make regular backups of SD cards wey dey work/code
2. **Document changes:** Write down wetin dey work for comments
3. **Use version control:** Use git to track code changes
4. **Test small-small:** Test small changes before you combine dem
5. **Read error messages:** Dem often tell you exactly wetin no dey work
6. **Update regularly:** Keep software/firmware up to date
7. **Use quality components:** No use cheap cables/power supplies
8. **Stable power:** Use correct power supply (especially for Pi)

### Development Workflow
1. **Start simple:** Start with example code wey dey work
2. **Make one change at a time:** E go easier to find wetin cause problem
3. **Test often:** Catch problems early
4. **Keep am tidy:** Arrange files and code well
5. **Add comments to code:** Your future self go appreciate am

---

*Di community dey maintain dis troubleshooting guide. If you find solution to problem wey no dey listed here, abeg consider [contribute](CONTRIBUTING.md) to help oda people!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->