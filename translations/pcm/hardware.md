# Laitwei

Di **T** wey dey inside IoT na **Things** we dey talk about device dem wey dey interact wit di world around us. Each project dey based on real-life hardware wey students and hobbyists fit get. We get two IoT hardware options to use, depending on wetin person prefer, knowledge or preference for programming language, wetin dem wan learn, and wetin dem fit get. We don also provide one ‘virtual hardware’ version for people wey no get hardware, or wey wan learn more before dem buy am.

> 💁 You no need buy any IoT hardware to do di assignments. You fit do everything wit virtual IoT hardware.

Di physical hardware options na Arduino or Raspberry Pi. Each platform get im own advantages and disadvantages, and one of di first lessons cover all of dem. If you never decide on hardware platform, you fit check [lesson two of di first project](./1-getting-started/lessons/2-deeper-dive/README.md) to decide which hardware platform you dey most interested to learn.

Dem choose di specific hardware to make di lessons and assignments less complicated. Other hardware fit work, but we no fit promise say your device go support all di assignments without extra hardware. For example, plenty Arduino devices no get WiFi, wey you need to connect to di cloud — dem choose Wio terminal because e get WiFi inside.

You go also need some non-technical things, like soil or potted plant, and fruit or vegetables.

## Buy di kits

![Di Seeed studios logo](../../translated_images/pcm/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios kindly make all di hardware available as kits wey easy to buy:

### Arduino - Wio Terminal

**[IoT for beginners with Seeed and Microsoft - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Di Wio Terminal hardware kit](../../translated_images/pcm/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT for beginners with Seeed and Microsoft - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Di Raspberry Pi Terminal hardware kit](../../translated_images/pcm/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

All di device code for Arduino dey for C++. To complete all di assignments, you go need di following:

### Arduino hardware

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Optional* - USB-C cable or USB-A to USB-C adapter. Wio terminal get USB-C port and e come wit USB-C to USB-A cable. If your PC or Mac get only USB-C ports, you go need USB-C cable or USB-A to USB-C adapter.

### Sensors and actuators wey dey specific to Arduino

Dem na for using di Wio terminal Arduino device, and dem no apply to Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Breadboard Jumper Wires](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Headphones or another speaker wit 3.5mm jack, or JST speaker like:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD Card wey get 16GB or less, plus connector to use di SD card wit your computer if e no get one built in. **NOTE** - Wio Terminal fit only use SD cards up to 16GB; e no support higher capacity.

## Raspberry Pi

All di device code for Raspberry Pi dey for Python. To complete all di assignments, you go need di following:

### Raspberry Pi hardware

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Versions from Pi 2B go up suppose work wit di assignments for these lessons. If you plan to run VS Code directly on di Pi, you go need Pi 4 wit 2GB RAM or more. If you go access di Pi remotely, any Pi 2B or newer go work.
* microSD Card (You fit get Raspberry Pi kits wey come wit microSD Card), plus connector to use di SD card wit your computer if e no get one built in.
* USB power supply (You fit get Raspberry Pi 4 kits wey come wit power supply). If you dey use Raspberry Pi 4, you need USB-C power supply; older devices need micro-USB power supply.

### Sensors and actuators wey dey specific to Raspberry Pi

Dem na for using Raspberry Pi, and dem no apply to Arduino device.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* Microphone and speaker:

  Use one of these (or one wey dey similar):
  * Any USB Microphone wit any USB speaker, or speaker wey get 3.5mm jack cable, or HDMI audio output if your Raspberry Pi connect to monitor or TV wey get speakers
  * Any USB headset wey get microphone inside
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) wit
    * Headphones or another speaker wit 3.5mm jack, or JST speaker like:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove Light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove button](https://www.seeedstudio.com/Grove-Button.html)

## Sensors and actuators

Dem dey use most of di sensors and actuators wey you need for both Arduino and Raspberry Pi learning paths:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove humidity and temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove capacitive soil moisture sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove Time of flight Distance Sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Optional hardware

Di lessons about automatic watering dey work wit relay. If you like, you fit connect dis relay to water pump wey USB dey power, using di hardware wey dey listed below.

* [6V water pump](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB terminal](https://www.adafruit.com/product/3628)
* Silicone pipes
* Red and black wires
* Small flat-head screwdriver

## Virtual hardware

Di virtual hardware option go provide simulators for sensors and actuators, wey dem implement for Python. Depending on di hardware wey you get, you fit run dis on your normal development device, like Mac or PC, or run am on Raspberry Pi and simulate only di hardware wey you no get. For example, if you get Raspberry Pi camera but no Grove sensors, you fit run di virtual device code for your Pi and simulate di Grove sensors, but use real camera.

Di virtual hardware go use di [CounterFit project](https://github.com/CounterFit-IoT/CounterFit).

To complete these lessons, you go need webcam, microphone and audio output like speakers or headphones. Dem fit dey built in or external, and you need configure dem to work wit your operating system and make dem available for all applications.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->