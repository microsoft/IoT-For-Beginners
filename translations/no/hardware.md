# Maskinvare

Den **T** i IoT er **ting** og viser til enheter som samhandler med verden rundt oss. Hvert prosjekt er basert på maskinvare fra den virkelige verden som er tilgjengelig for elever og hobbybrukere. Vi har to alternativer for IoT-maskinvare, avhengig av personlige preferanser, kunnskap om eller preferanser for programmeringsspråk, læringsmål og tilgjengelighet. Vi har også laget en versjon med «virtuell maskinvare» for dem som ikke har tilgang til maskinvare, eller som vil lære mer før de bestemmer seg for et kjøp.

> 💁 Du trenger ikke å kjøpe IoT-maskinvare for å fullføre oppgavene. Du kan gjøre alt med virtuell IoT-maskinvare.

De fysiske maskinvarealternativene er Arduino eller Raspberry Pi. Hver plattform har sine fordeler og ulemper, og disse blir gjennomgått i en av de første leksjonene. Hvis du ikke allerede har bestemt deg for en maskinvareplattform, kan du lese [leksjon to i det første prosjektet](./1-getting-started/lessons/2-deeper-dive/README.md) for å finne ut hvilken maskinvareplattform du er mest interessert i å lære om.

Den spesifikke maskinvaren ble valgt for å redusere kompleksiteten i leksjonene og oppgavene. Selv om annen maskinvare kan fungere, kan vi ikke garantere at alle oppgavene støttes på enheten din uten ekstra maskinvare. For eksempel har mange Arduino-enheter ikke Wi-Fi, som er nødvendig for å koble til skyen – Wio Terminal ble valgt fordi den har innebygd Wi-Fi.

Du trenger også noen få ikke-tekniske ting, for eksempel jord eller en potteplante, og frukt eller grønnsaker.

## Kjøp settene

![Seeed Studios-logoen](../../translated_images/no/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios har vært så vennlige å gjøre all maskinvaren tilgjengelig i sett som er enkle å kjøpe:

### Arduino – Wio Terminal

**[IoT for nybegynnere med Seeed og Microsoft – Wio Terminal startsett](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Maskinvaresettet for Wio Terminal](../../translated_images/no/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT for nybegynnere med Seeed og Microsoft – Raspberry Pi 4 startsett](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Maskinvaresettet for Raspberry Pi Terminal](../../translated_images/no/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

All enhetskoden for Arduino er skrevet i C++. For å fullføre alle oppgavene trenger du følgende:

### Arduino-maskinvare

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Valgfritt* – USB-C-kabel eller USB-A-til-USB-C-adapter. Wio Terminal har en USB-C-port og leveres med en USB-C-til-USB-A-kabel. Hvis PC-en eller Mac-en din bare har USB-C-porter, trenger du en USB-C-kabel eller en USB-A-til-USB-C-adapter.

### Arduino-spesifikke sensorer og aktuatorer

Disse er spesifikke for bruk med Arduino-enheten Wio Terminal og er ikke relevante ved bruk av Raspberry Pi.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Koblingsledninger til breadboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Hodetelefoner eller en annen høyttaler med 3,5 mm-kontakt, eller en JST-høyttaler, for eksempel:
  * [Mono innelukket høyttaler – 2 W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD-kort på 16 GB eller mindre, samt en kortleser du kan bruke til å koble SD-kortet til datamaskinen hvis den ikke har en innebygd. **MERK** – Wio Terminal støtter bare SD-kort på opptil 16 GB, ikke kort med større kapasitet.

## Raspberry Pi

All enhetskoden for Raspberry Pi er skrevet i Python. For å fullføre alle oppgavene trenger du følgende:

### Raspberry Pi-maskinvare

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Versjoner fra Pi 2B og nyere skal fungere med oppgavene i disse leksjonene. Hvis du planlegger å kjøre VS Code direkte på Pi-en, trenger du en Pi 4 med minst 2 GB RAM. Hvis du skal få tilgang til Pi-en eksternt, fungerer alle versjoner fra Pi 2B og nyere.
* microSD-kort (Du kan få Raspberry Pi-sett som leveres med et microSD-kort), samt en kortleser du kan bruke til å koble SD-kortet til datamaskinen hvis den ikke har en innebygd.
* USB-strømforsyning (Du kan få Raspberry Pi 4-sett som leveres med en strømforsyning). Hvis du bruker en Raspberry Pi 4, trenger du en USB-C-strømforsyning. Eldre enheter trenger en micro-USB-strømforsyning.

### Raspberry Pi-spesifikke sensorer og aktuatorer

Disse er spesifikke for bruk med Raspberry Pi og er ikke relevante ved bruk av Arduino-enheten.

* [Grove Pi-basekort](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi-kameramodul](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon og høyttaler:

  Bruk ett av følgende (eller tilsvarende):
  * En hvilken som helst USB-mikrofon sammen med en USB-høyttaler, eller en høyttaler med 3,5 mm-kabel, eller HDMI-lydutgang hvis Raspberry Pi-en er koblet til en skjerm eller TV med høyttalere
  * Et hvilket som helst USB-headset med innebygd mikrofon
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) med
    * Hodetelefoner eller en annen høyttaler med 3,5 mm-kontakt, eller en JST-høyttaler, for eksempel:
    * [Mono innelukket høyttaler – 2 W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-konferansehøyttaler](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove-lyssensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove-knapp](https://www.seeedstudio.com/Grove-Button.html)

## Sensorer og aktuatorer

De fleste sensorene og aktuatorene som trengs, brukes i både læringsløpene for Arduino og Raspberry Pi:

* [Grove-LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove-fuktighets- og temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove kapasitiv jordfuktighetssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove-relé](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove avstandssensor med time-of-flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Valgfri maskinvare

Leksjonene om automatisk vanning bruker et relé. Du kan eventuelt koble dette reléet til en USB-drevet vannpumpe ved hjelp av maskinvaren nedenfor.

* [6 V vannpumpe](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-terminal](https://www.adafruit.com/product/3628)
* Silikonslanger
* Røde og svarte ledninger
* Liten flat skrutrekker

## Virtuell maskinvare

Løsningen med virtuell maskinvare gir simulatorer for sensorene og aktuatorene, implementert i Python. Avhengig av hvilken maskinvare du har tilgang til, kan du kjøre dette på den vanlige utviklingsenheten din, for eksempel en Mac eller PC, eller på en Raspberry Pi og simulere bare maskinvaren du ikke har. Hvis du for eksempel har Raspberry Pi-kameraet, men ikke Grove-sensorene, kan du kjøre den virtuelle enhetskoden på Pi-en og simulere Grove-sensorene, samtidig som du bruker et fysisk kamera.

Den virtuelle maskinvaren bruker [CounterFit-prosjektet](https://github.com/CounterFit-IoT/CounterFit).

For å fullføre disse leksjonene trenger du et webkamera, en mikrofon og lydutgang, for eksempel høyttalere eller hodetelefoner. Disse kan være innebygd eller eksterne, og må være konfigurert til å fungere med operativsystemet ditt og være tilgjengelige for bruk i alle applikasjoner.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->