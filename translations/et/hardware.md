# Riistvara

IoT-s olev **T** tähendab **Things** ning viitab seadmetele, mis suhtlevad meid ümbritseva maailmaga. Iga projekt põhineb päris riistvaral, mis on õpilastele ja harrastajatele kättesaadav. Meil on kasutada kaks IoT-riistvara valikut, olenevalt isiklikest eelistustest, programmeerimiskeelte tundmisest või eelistustest, õpieesmärkidest ja saadavusest. Oleme loonud ka virtuaalse riistvara versiooni neile, kel pole riistvarale juurdepääsu või kes soovivad enne ostuotsuse tegemist rohkem teada saada.

> 💁 Ülesannete tegemiseks ei pea te IoT-riistvara ostma. Saate kõike teha virtuaalse IoT-riistvara abil.

Füüsilise riistvara valikud on Arduino ja Raspberry Pi. Mõlemal platvormil on omad eelised ja puudused ning neid käsitletakse ühes esimestest õppetundidest. Kui te pole veel riistvaraplatvormi kasuks otsustanud, võite tutvuda [esimese projekti teise õppetunniga](./1-getting-started/lessons/2-deeper-dive/README.md) et otsustada, millise riistvaraplatvormi kohta soovite kõige rohkem õppida.

Konkreetne riistvara valiti selleks, et vähendada õppetundide ja ülesannete keerukust. Kuigi muu riistvara võib töötada, ei saa me garanteerida, et kõiki ülesandeid saab teie seadmega ilma täiendava riistvarata teha. Näiteks puudub paljudel Arduino seadmetel WiFi, mida on vaja pilvega ühenduse loomiseks – Wio terminal valiti seetõttu, et sellel on WiFi sisse ehitatud.

Teil läheb vaja ka mõnda mittetehnilist asja, näiteks mulda või potitaime ning puu- või köögivilju.

## Ostke komplektid

![Seeed Studiosi logo](../../translated_images/et/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios on lahkelt teinud kogu riistvara hõlpsasti ostetavate komplektidena kättesaadavaks:

### Arduino – Wio Terminal

**[IoT algajatele koos Seeedi ja Microsoftiga – Wio Terminali stardikomplekt](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminali riistvarakomplekt](../../translated_images/et/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT algajatele koos Seeedi ja Microsoftiga – Raspberry Pi 4 stardikomplekt](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminali riistvarakomplekt](../../translated_images/et/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Kogu Arduino seadmete kood on kirjutatud C++-is. Kõigi ülesannete tegemiseks läheb teil vaja järgmist:

### Arduino riistvara

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Valikuline* – USB-C-kaabel või USB-A–USB-C-adapter. Wio terminalil on USB-C-port ja sellega on kaasas USB-C–USB-A-kaabel. Kui teie arvutil või Macil on ainult USB-C-pordid, läheb teil vaja USB-C-kaablit või USB-A–USB-C-adapterit.

### Arduino jaoks mõeldud andurid ja täiturid

Need on mõeldud kasutamiseks Wio Terminali Arduino-seadmega ega ole vajalikud Raspberry Pi kasutamisel.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Makettplaadi ühendusjuhtmed](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Kõrvaklapid või muu 3,5 mm pistikuga kõlar või JST-kõlar, näiteks:
  * [Mono Enclosed Speaker – 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD-kaart mahuga kuni 16 GB ning ühendus, mille abil kaart arvutiga ühendada, kui arvutil pole sisseehitatud kaardilugejat. **MÄRKUS** – Wio Terminal toetab ainult kuni 16 GB SD-kaarte, suurema mahuga kaarte see ei toeta.

## Raspberry Pi

Kogu Raspberry Pi seadmete kood on kirjutatud Pythonis. Kõigi ülesannete tegemiseks läheb teil vaja järgmist:

### Raspberry Pi riistvara

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Nendes õppetundides peaksid töötama Pi 2B ja sellest uuemad versioonid. Kui kavatsete VS Code'i otse Pi peal käitada, on vaja vähemalt 2 GB muutmäluga Pi 4 mudelit. Kui kasutate Pi-d kaugühenduse kaudu, sobib mis tahes Pi 2B või uuem mudel.
* microSD-kaart (Saadaval on Raspberry Pi komplekte, mille juurde kuulub microSD-kaart), ning ühendus, mille abil kaart arvutiga ühendada, kui arvutil pole sisseehitatud kaardilugejat.
* USB-toiteallikas (Saadaval on Raspberry Pi 4 komplekte, mille juurde kuulub toiteallikas). Raspberry Pi 4 kasutamisel läheb vaja USB-C-toiteallikat; varasemate seadmete jaoks on vaja micro-USB-toiteallikat.

### Raspberry Pi jaoks mõeldud andurid ja täiturid

Need on mõeldud Raspberry Pi kasutamiseks ega ole vajalikud Arduino seadme kasutamisel.

* [Grove Pi alusplaat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi kaameramoodul](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon ja kõlar:

  Kasutage üht järgmistest (või samaväärset seadet):
  * Mis tahes USB-mikrofoni koos mis tahes USB-kõlariga või 3,5 mm kaabliga kõlariga; samuti võite kasutada HDMI-heli väljundit, kui Raspberry Pi on ühendatud kõlaritega monitori või teleriga
  * Mis tahes sisseehitatud mikrofoniga USB-peakomplekt
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) koos
    * Kõrvaklapid või muu 3,5 mm pistikuga kõlar või JST-kõlar, näiteks:
    * [Mono Enclosed Speaker – 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-kõlartelefon](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove'i valgusandur](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove'i nupp](https://www.seeedstudio.com/Grove-Button.html)

## Andurid ja täiturid

Enamik vajalikke andureid ja täitureid on kasutusel nii Arduino kui ka Raspberry Pi õpiteel:

* [Grove'i LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Grove'i niiskus- ja temperatuuriandur](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove'i mahtuvuslik mulla niiskusandur](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove'i relee](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove'i GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove'i lennuaja kaugusandur](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Valikuline riistvara

Automaatse kastmise õppetundides kasutatakse releed. Soovi korral saate selle relee ühendada allpool loetletud riistvara abil USB-toitega veepumbaga.

* [6 V veepump](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-klemm](https://www.adafruit.com/product/3628)
* Silikoonvoolikud
* Punased ja mustad juhtmed
* Väike lapik kruvikeeraja

## Virtuaalne riistvara

Virtuaalse riistvara kasutamisel on andurite ja täiturite jaoks simulaatorid, mis on kirjutatud Pythonis. Olenevalt sellest, millisele riistvarale teil juurdepääs on, saate seda käitada oma tavalisel arendusseadmel, näiteks Macil või PC-l, või Raspberry Pi peal ning simuleerida ainult seda riistvara, mida teil pole. Näiteks kui teil on Raspberry Pi kaamera, kuid mitte Grove'i andureid, saate virtuaalse seadme koodi käitada oma Pi peal ja simuleerida Grove'i andureid, kasutades samal ajal füüsilist kaamerat.

Virtuaalne riistvara kasutab [CounterFiti projekti](https://github.com/CounterFit-IoT/CounterFit).

Nende õppetundide läbimiseks on teil vaja veebikaamerat, mikrofoni ja heliväljundit, näiteks kõlareid või kõrvaklappe. Need võivad olla seadmesse sisse ehitatud või välised ning peavad olema konfigureeritud teie operatsioonisüsteemiga töötama ja kõigile rakendustele kasutamiseks saadaval olema.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->