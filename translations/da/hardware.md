# Hardware

Bogstavet **T** i IoT står for **ting** og henviser til enheder, der interagerer med verden omkring os. Hvert projekt er baseret på fysisk hardware, som er tilgængelig for elever og hobbybrugere. Vi tilbyder to typer IoT-hardware, som du kan vælge imellem afhængigt af personlige præferencer, kendskab til eller præferencer for programmeringssprog, læringsmål og tilgængelighed. Vi har også stillet en version med "virtuel hardware" til rådighed for dem, der ikke har adgang til hardware, eller som gerne vil lære mere, før de beslutter sig for et køb.

> 💁 Du behøver ikke købe IoT-hardware for at gennemføre opgaverne. Du kan gøre alt ved hjælp af virtuel IoT-hardware.

De fysiske hardwaremuligheder er Arduino eller Raspberry Pi. Hver platform har sine fordele og ulemper, og disse gennemgås i en af de første lektioner. Hvis du endnu ikke har besluttet dig for en hardwareplatform, kan du læse [lektion to i det første projekt](./1-getting-started/lessons/2-deeper-dive/README.md) for at beslutte, hvilken hardwareplatform du helst vil lære om.

Den specifikke hardware blev valgt for at gøre lektionerne og opgaverne mindre komplekse. Selvom anden hardware muligvis også fungerer, kan vi ikke garantere, at alle opgaver kan udføres på din enhed uden ekstra hardware. Mange Arduino-enheder har for eksempel ikke Wi-Fi, som er nødvendigt for at oprette forbindelse til skyen – Wio Terminal blev valgt, fordi den har indbygget Wi-Fi.

Du skal også bruge nogle få ikke-tekniske ting, f.eks. jord eller en potteplante samt frugt eller grøntsager.

## Køb sættene

![Seeed Studios' logo](../../translated_images/da/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios har været så venlige at gøre al hardwaren tilgængelig som sæt, der er nemme at købe:

### Arduino – Wio Terminal

**[IoT for begyndere med Seeed og Microsoft – Wio Terminal-startsæt](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal-hardwarepakken](../../translated_images/da/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT for begyndere med Seeed og Microsoft – Raspberry Pi 4-startsæt](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal-hardwarepakken](../../translated_images/da/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Al enhedskoden til Arduino er skrevet i C++. For at gennemføre alle opgaverne skal du bruge følgende:

### Arduino-hardware

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Valgfrit* – USB-C-kabel eller USB-A til USB-C-adapter. Wio Terminal har en USB-C-port og leveres med et USB-C til USB-A-kabel. Hvis din pc eller Mac kun har USB-C-porte, skal du bruge et USB-C-kabel eller en USB-A til USB-C-adapter.

### Arduino-specifikke sensorer og aktuatorer

Disse er specifikke for brug af Arduino-enheden Wio Terminal og er ikke relevante, når du bruger Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Breadboard-jumperledninger](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Hovedtelefoner eller en anden højttaler med et 3,5 mm-stik, eller en JST-højttaler, f.eks.:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD-kort på højst 16 GB samt en kortlæser til at bruge SD-kortet med din computer, hvis den ikke har en indbygget. **BEMÆRK** – Wio Terminal understøtter kun SD-kort på op til 16 GB, ikke større kapaciteter.

## Raspberry Pi

Al enhedskoden til Raspberry Pi er skrevet i Python. For at gennemføre alle opgaverne skal du bruge følgende:

### Raspberry Pi-hardware

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Versioner fra Pi 2B og nyere bør fungere med opgaverne i disse lektioner. Hvis du planlægger at køre VS Code direkte på Pi'en, skal du bruge en Pi 4 med mindst 2 GB RAM. Hvis du får fjernadgang til Pi'en, fungerer enhver Pi 2B eller nyere.
* microSD-kort (Du kan få Raspberry Pi-sæt, der leveres med et microSD-kort), samt en kortlæser til at bruge SD-kortet med din computer, hvis den ikke har en indbygget.
* USB-strømforsyning (Du kan få Raspberry Pi 4-sæt, der leveres med en strømforsyning). Hvis du bruger en Raspberry Pi 4, skal du bruge en USB-C-strømforsyning; ældre enheder kræver en micro-USB-strømforsyning.

### Raspberry Pi-specifikke sensorer og aktuatorer

Disse er specifikke for brug af Raspberry Pi og er ikke relevante, når du bruger Arduino-enheden.

* [Grove Pi Base Hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi-kameramodul](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon og højttaler:

  Brug en af følgende (eller tilsvarende):
  * En hvilken som helst USB-mikrofon sammen med en USB-højttaler, en højttaler med et 3,5 mm-kabel eller HDMI-lydudgang, hvis din Raspberry Pi er tilsluttet en skærm eller et tv med højttalere
  * Et hvilket som helst USB-headset med indbygget mikrofon
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) sammen med
    * Hovedtelefoner eller en anden højttaler med et 3,5 mm-stik, eller en JST-højttaler, f.eks.:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-højttalertelefon](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove-lyssensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove-knap](https://www.seeedstudio.com/Grove-Button.html)

## Sensorer og aktuatorer

De fleste af de nødvendige sensorer og aktuatorer bruges i både læringsforløbene til Arduino og Raspberry Pi:

* [Grove-LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove-fugtigheds- og temperatursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove-kapacitiv jordfugtighedssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove-relæ](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove-GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove-afstandssensor med time-of-flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Valgfri hardware

Lektionerne om automatisk vanding bruger et relæ. Som en mulighed kan du slutte relæet til en USB-drevet vandpumpe ved hjælp af hardwaren nedenfor.

* [6 V-vandpumpe](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-terminal](https://www.adafruit.com/product/3628)
* Silikoneslanger
* Røde og sorte ledninger
* Lille flad skruetrækker

## Virtuel hardware

Forløbet med virtuel hardware omfatter simulatorer til sensorer og aktuatorer, implementeret i Python. Afhængigt af hvilken hardware du har til rådighed, kan du køre dette på din sædvanlige udviklingsenhed, f.eks. en Mac eller pc, eller på en Raspberry Pi og simulere kun den hardware, du ikke har. Hvis du f.eks. har Raspberry Pi-kameraet, men ikke Grove-sensorerne, kan du køre den virtuelle enhedskode på din Pi og simulere Grove-sensorerne, men bruge et fysisk kamera.

Den virtuelle hardware bruger [CounterFit-projektet](https://github.com/CounterFit-IoT/CounterFit).

For at gennemføre disse lektioner skal du have et webkamera, en mikrofon og lydudgang, f.eks. højttalere eller hovedtelefoner. De kan være indbyggede eller eksterne og skal være konfigureret til at fungere med dit operativsystem og være tilgængelige for alle programmer.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->