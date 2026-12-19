# Hardware

De **T** in IoT is **Dingen** en verwijst naar apparaten die een wisselwerking hebben met de wereld om ons heen. Elk project is gebaseerd op echte hardware die beschikbaar is voor studenten en hobbyisten. We hebben twee opties voor IoT-hardware, afhankelijk van persoonlijke voorkeur, kennis van of voorkeur voor programmeertalen, leerdoelen en beschikbaarheid. We hebben ook een versie met 'virtuele hardware' aangeboden voor wie geen toegang heeft tot hardware of eerst meer wil leren voordat die iets aanschaft.

> 💁 Je hoeft geen IoT-hardware aan te schaffen om de opdrachten te voltooien. Je kunt alles doen met virtuele IoT-hardware.

De fysieke hardwareopties zijn Arduino en Raspberry Pi. Elk platform heeft voor- en nadelen; die komen allemaal aan bod in een van de eerste lessen. Als je nog geen hardwareplatform hebt gekozen, kun je [les twee van het eerste project](./1-getting-started/lessons/2-deeper-dive/README.md) bekijken om te bepalen welk hardwareplatform je het liefst wilt leren gebruiken.

De specifieke hardware is gekozen om de lessen en opdrachten minder complex te maken. Andere hardware werkt mogelijk ook, maar we kunnen niet garanderen dat alle opdrachten op jouw apparaat werken zonder aanvullende hardware. Veel Arduino-apparaten hebben bijvoorbeeld geen wifi, die nodig is om verbinding te maken met de cloud. De Wio Terminal is gekozen omdat deze wifi ingebouwd heeft.

Je hebt ook een paar niet-technische benodigdheden nodig, zoals aarde of een potplant, en fruit of groenten.

## Koop de kits

![Het logo van Seeed Studios](../../translated_images/nl/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios heeft alle hardware zeer vriendelijk beschikbaar gemaakt in eenvoudig aan te schaffen kits:

### Arduino - Wio Terminal

**[IoT voor beginners met Seeed en Microsoft - Wio Terminal-starterkit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![De Wio Terminal-hardwarekit](../../translated_images/nl/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT voor beginners met Seeed en Microsoft - Raspberry Pi 4-starterkit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![De Raspberry Pi Terminal-hardwarekit](../../translated_images/nl/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Alle apparaatcode voor Arduino is geschreven in C++. Om alle opdrachten te voltooien, heb je het volgende nodig:

### Arduino-hardware

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Optioneel* - USB-C-kabel of USB-A-naar-USB-C-adapter. De Wio Terminal heeft een USB-C-poort en wordt geleverd met een USB-C-naar-USB-A-kabel. Als je pc of Mac alleen USB-C-poorten heeft, heb je een USB-C-kabel of een USB-A-naar-USB-C-adapter nodig.

### Specifieke Arduino-sensoren en actuatoren

Deze zijn specifiek voor het gebruik van het Arduino-apparaat Wio Terminal en zijn niet relevant voor het gebruik van de Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Breadboard-jumperdraden](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Hoofdtelefoon of een andere luidspreker met een 3,5mm-aansluiting, of een JST-luidspreker zoals:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD-kaart van 16 GB of kleiner, samen met een adapter om de SD-kaart met je computer te gebruiken als die geen ingebouwde kaartlezer heeft. **LET OP** - de Wio Terminal ondersteunt alleen SD-kaarten tot 16 GB; grotere capaciteiten worden niet ondersteund.

## Raspberry Pi

Alle apparaatcode voor Raspberry Pi is geschreven in Python. Om alle opdrachten te voltooien, heb je het volgende nodig:

### Raspberry Pi-hardware

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Versies vanaf de Pi 2B zouden met de opdrachten in deze lessen moeten werken. Als je van plan bent VS Code rechtstreeks op de Pi uit te voeren, heb je een Pi 4 met 2 GB RAM of meer nodig. Als je op afstand toegang krijgt tot de Pi, werkt elke Pi 2B of nieuwer.
* microSD-kaart (Je kunt Raspberry Pi-kits krijgen die worden geleverd met een microSD-kaart), samen met een adapter om de SD-kaart met je computer te gebruiken als die geen ingebouwde kaartlezer heeft.
* USB-voeding (Je kunt Raspberry Pi 4-kits krijgen die met een voeding worden geleverd). Als je een Raspberry Pi 4 gebruikt, heb je een USB-C-voeding nodig; oudere apparaten hebben een micro-USB-voeding nodig.

### Specifieke Raspberry Pi-sensoren en actuatoren

Deze zijn specifiek voor het gebruik van de Raspberry Pi en zijn niet relevant voor het gebruik van het Arduino-apparaat.

* [Grove Pi Base Hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi-cameramodule](https://www.raspberrypi.org/products/camera-module-v2/)
* Microfoon en luidspreker:

  Gebruik een van de volgende opties (of een vergelijkbaar product):
  * Elke USB-microfoon met een USB-luidspreker, een luidspreker met een 3,5mm-kabel, of HDMI-audio-uitvoer als je Raspberry Pi is aangesloten op een monitor of tv met luidsprekers
  * Elke USB-headset met ingebouwde microfoon
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) met
    * Hoofdtelefoon of een andere luidspreker met een 3,5mm-aansluiting, of een JST-luidspreker zoals:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-luidsprekertelefoon](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove-lichtsensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove-knop](https://www.seeedstudio.com/Grove-Button.html)

## Sensoren en actuatoren

De meeste benodigde sensoren en actuatoren worden gebruikt in zowel de leertrajecten voor Arduino als voor Raspberry Pi:

* [Grove-led](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove-vochtigheids- en temperatuursensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove-capacitieve bodemvochtigheidssensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove-relais](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove-gps (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove-afstandssensor op basis van time-of-flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Optionele hardware

De lessen over automatisch water geven werken met een relais. Je kunt dit relais eventueel aansluiten op een USB-gevoede waterpomp met behulp van de onderstaande hardware.

* [6V-waterpomp](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-aansluitblok](https://www.adafruit.com/product/3628)
* Siliconenslangen
* Rode en zwarte draden
* Kleine platte schroevendraaier

## Virtuele hardware

Bij de route met virtuele hardware krijg je simulatoren voor de sensoren en actuatoren, geïmplementeerd in Python. Afhankelijk van de hardware die je beschikbaar hebt, kun je dit uitvoeren op je gewone ontwikkelapparaat, zoals een Mac of pc, of op een Raspberry Pi, waarbij je alleen de hardware simuleert die je niet hebt. Als je bijvoorbeeld de Raspberry Pi-camera hebt maar niet de Grove-sensoren, kun je de virtuele apparaatcode op je Pi uitvoeren en de Grove-sensoren simuleren, terwijl je een fysieke camera gebruikt.

Voor de virtuele hardware wordt gebruikgemaakt van het [CounterFit-project](https://github.com/CounterFit-IoT/CounterFit).

Om deze lessen te voltooien, heb je een webcam, microfoon en audio-uitvoer nodig, zoals luidsprekers of een hoofdtelefoon. Deze kunnen ingebouwd of extern zijn en moeten zijn geconfigureerd voor gebruik met je besturingssysteem en beschikbaar zijn voor alle toepassingen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->