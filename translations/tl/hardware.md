# Hardware

Ang **T** sa IoT ay **Things** at tumutukoy sa mga device na nakikipag-ugnayan sa mundong nasa paligid natin. Nakabatay ang bawat proyekto sa totoong hardware na magagamit ng mga mag-aaral at mahihilig gumawa. Mayroon tayong dalawang pagpipiliang IoT hardware, depende sa personal na kagustuhan, kaalaman o kagustuhan sa programming language, mga layunin sa pag-aaral, at kakayahang makakuha nito. Naglaan din kami ng bersyon na “virtual hardware” para sa mga walang access sa hardware o gustong matuto pa bago magpasya na bumili.

> 💁 Hindi mo kailangang bumili ng anumang IoT hardware para makumpleto ang mga takdang-aralin. Magagawa mo ang lahat gamit ang virtual na IoT hardware.

Ang mga pisikal na hardware na mapagpipilian ay Arduino o Raspberry Pi. May kani-kaniyang kalamangan at kahinaan ang bawat platform, at tinatalakay ang mga ito sa isa sa mga unang aralin. Kung hindi ka pa nakapagpapasya kung aling hardware platform ang gagamitin, maaari mong basahin ang [ikalawang aralin ng unang proyekto](./1-getting-started/lessons/2-deeper-dive/README.md) para magpasya kung aling hardware platform ang pinakagusto mong matutuhan.

Pinili ang partikular na hardware para mabawasan ang pagiging kumplikado ng mga aralin at takdang-aralin. Bagama't maaaring gumana ang iba pang hardware, hindi namin matitiyak na susuportahan nito ang lahat ng takdang-aralin nang walang karagdagang hardware. Halimbawa, walang WiFi ang maraming Arduino device, na kailangan para makakonekta sa cloud—pinili ang Wio terminal dahil may built-in itong WiFi.

Kakailanganin mo rin ng ilang bagay na hindi teknikal, gaya ng lupa o halamang nakatanim sa paso, at prutas o gulay.

## Bilhin ang mga kit

![Logo ng Seeed Studios](../../translated_images/tl/seeed-logo.74732b6b482b6e8e.webp)

Napakabait ng Seeed Studios at ginawa nilang madaling bilhin ang lahat ng hardware bilang mga kit:

### Arduino - Wio Terminal

**[IoT for beginners with Seeed and Microsoft - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal hardware kit](../../translated_images/tl/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT for beginners with Seeed and Microsoft - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal hardware kit](../../translated_images/tl/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Nasa C++ ang lahat ng code ng device para sa Arduino. Para makumpleto ang lahat ng takdang-aralin, kakailanganin mo ang sumusunod:

### Hardware ng Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opsyonal* - USB-C cable o USB-A to USB-C adapter. May USB-C port ang Wio terminal at may kasama itong USB-C to USB-A cable. Kung USB-C port lang ang mayroon sa PC o Mac mo, kakailanganin mo ng USB-C cable o USB-A to USB-C adapter.

### Mga partikular na sensor at actuator para sa Arduino

Partikular ang mga ito sa paggamit ng Wio terminal Arduino device, at hindi kailangan sa paggamit ng Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Breadboard Jumper Wires](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Headphone o ibang speaker na may 3.5mm jack, o JST speaker gaya ng:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD Card na 16GB o mas maliit, pati connector para magamit ang SD card sa computer mo kung wala itong built-in na SD card reader. **PAALALA** - Mga SD card na hanggang 16GB lang ang sinusuportahan ng Wio Terminal; hindi nito sinusuportahan ang mas malalaking kapasidad.

## Raspberry Pi

Nasa Python ang lahat ng code ng device para sa Raspberry Pi. Para makumpleto ang lahat ng takdang-aralin, kakailanganin mo ang sumusunod:

### Hardware ng Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Dapat gumana sa mga takdang-aralin sa mga araling ito ang mga bersyong Pi 2B pataas. Kung balak mong patakbuhin ang VS Code nang direkta sa Pi, kailangan mo ng Pi 4 na may 2GB RAM o higit pa. Kung malayuan mong ia-access ang Pi, gagana ang anumang Pi 2B pataas.
* microSD Card (Makakabili ka ng mga Raspberry Pi kit na may kasamang microSD Card), pati connector para magamit ang SD card sa computer mo kung wala itong built-in na SD card reader.
* USB power supply (Makakabili ka ng mga Raspberry Pi 4 kit na may kasamang power supply). Kung Raspberry Pi 4 ang gamit mo, kailangan mo ng USB-C power supply; kailangan naman ng mga naunang device ng micro-USB power supply.

### Mga partikular na sensor at actuator para sa Raspberry Pi

Partikular ang mga ito sa paggamit ng Raspberry Pi, at hindi kailangan sa paggamit ng Arduino device.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikropono at speaker:

  Gumamit ng isa sa mga sumusunod (o katumbas nito):
  * Anumang USB microphone kasama ng anumang USB speaker, o speaker na may 3.5mm jack cable; maaari ring gumamit ng HDMI audio output kung nakakonekta ang Raspberry Pi mo sa monitor o TV na may mga speaker
  * Anumang USB headset na may built-in na mikropono
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) kasama ang
    * Headphone o ibang speaker na may 3.5mm jack, o JST speaker gaya ng:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove Light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove button](https://www.seeedstudio.com/Grove-Button.html)

## Mga sensor at actuator

Karamihan sa mga sensor at actuator na kailangan ay ginagamit sa mga learning path para sa Arduino at Raspberry Pi:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove humidity and temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove capacitive soil moisture sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove Time of flight Distance Sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Opsyonal na hardware

Gumagamit ng relay ang mga aralin tungkol sa awtomatikong pagdidilig. Opsyonal mong maikokonekta ang relay na ito sa water pump na pinapagana ng USB gamit ang hardware na nakalista sa ibaba.

* [6V water pump](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB terminal](https://www.adafruit.com/product/3628)
* Mga tubong silicone
* Pula at itim na mga wire
* Maliit na flat-head screwdriver

## Virtual na hardware

Magbibigay ang virtual hardware option ng mga simulator para sa mga sensor at actuator na ipinatupad sa Python. Depende sa hardware na mayroon ka, maaari mo itong patakbuhin sa karaniwan mong development device, gaya ng Mac o PC, o sa Raspberry Pi at gayahin lang ang hardware na wala ka. Halimbawa, kung mayroon kang Raspberry Pi camera pero wala kang Grove sensors, maaari mong patakbuhin ang code ng virtual device sa Pi mo at gayahin ang Grove sensors habang gumagamit ng pisikal na camera.

Gagamit ang virtual hardware ng [proyektong CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Para makumpleto ang mga araling ito, kakailanganin mo ng webcam, mikropono, at audio output gaya ng mga speaker o headphone. Maaaring built-in o panlabas ang mga ito, at kailangang i-configure para gumana sa operating system mo at magamit ng lahat ng application.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->