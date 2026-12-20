# Hårdvara

Bokstaven **T** i IoT står för **Things** och syftar på enheter som samverkar med världen omkring oss. Varje projekt utgår från verklig hårdvara som är tillgänglig för studenter och hobbyister. Vi har två alternativ för IoT-hårdvara, beroende på personliga preferenser, kunskaper eller önskemål om programmeringsspråk, lärandemål och tillgänglighet. Vi har även tillhandahållit en version med virtuell hårdvara för dig som inte har tillgång till hårdvara eller vill lära dig mer innan du bestämmer dig för ett köp.

> 💁 Du behöver inte köpa någon IoT-hårdvara för att genomföra uppgifterna. Du kan göra allt med virtuell IoT-hårdvara.

De fysiska hårdvarualternativen är Arduino och Raspberry Pi. Varje plattform har sina fördelar och nackdelar, och allt detta behandlas i en av de första lektionerna. Om du inte redan har bestämt dig för en hårdvaruplattform kan du läsa [lektion två i det första projektet](./1-getting-started/lessons/2-deeper-dive/README.md) för att avgöra vilken hårdvaruplattform du helst vill lära dig mer om.

Den specifika hårdvaran valdes för att minska lektionernas och uppgifternas komplexitet. Även om annan hårdvara kan fungera kan vi inte garantera att alla uppgifter stöds på din enhet utan ytterligare hårdvara. Många Arduino-enheter har till exempel inte Wi-Fi, vilket behövs för att ansluta till molnet – Wio Terminal valdes eftersom den har inbyggt Wi-Fi.

Du behöver också några saker som inte är tekniska, till exempel jord eller en krukväxt samt frukt eller grönsaker.

## Köp kiten

![Seeed Studios logotyp](../../translated_images/sv/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios har vänligen gjort all hårdvara tillgänglig som kit som är enkla att köpa:

### Arduino – Wio Terminal

**[IoT för nybörjare med Seeed och Microsoft – startpaket för Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal-hårdvarukitet](../../translated_images/sv/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT för nybörjare med Seeed och Microsoft – startpaket för Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal-hårdvarukitet](../../translated_images/sv/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

All enhetskod för Arduino är skriven i C++. För att genomföra alla uppgifter behöver du följande:

### Arduino-hårdvara

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Valfritt* – USB-C-kabel eller USB-A-till-USB-C-adapter. Wio Terminal har en USB-C-port och levereras med en USB-C-till-USB-A-kabel. Om din PC eller Mac bara har USB-C-portar behöver du en USB-C-kabel eller en USB-A-till-USB-C-adapter.

### Arduino-specifika sensorer och ställdon

Dessa är specifika för användning med Arduino-enheten Wio Terminal och är inte relevanta för Raspberry Pi.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Kopplingskablar för kopplingsdäck](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Hörlurar eller annan högtalare med 3,5 mm-kontakt, eller en JST-högtalare som till exempel:
  * [Mono Enclosed Speaker – 2 W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD-kort på högst 16 GB samt en kortläsare för att ansluta SD-kortet till datorn, om datorn inte har en inbyggd sådan. **OBS** – Wio Terminal har bara stöd för SD-kort på upp till 16 GB och stöder inte större kapacitet.

## Raspberry Pi

All enhetskod för Raspberry Pi är skriven i Python. För att genomföra alla uppgifter behöver du följande:

### Raspberry Pi-hårdvara

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Versioner från Pi 2B och senare bör fungera med uppgifterna i de här lektionerna. Om du planerar att köra VS Code direkt på Pi behöver du en Pi 4 med minst 2 GB RAM. Om du ska fjärransluta till Pi fungerar alla modeller från Pi 2B och senare.
* microSD-kort (Du kan köpa Raspberry Pi-kit som levereras med ett microSD-kort), samt en kortläsare för att ansluta SD-kortet till datorn, om datorn inte har en inbyggd sådan.
* USB-strömförsörjning (Du kan köpa Raspberry Pi 4-kit som levereras med en strömförsörjning). Om du använder en Raspberry Pi 4 behöver du en USB-C-strömförsörjning. Äldre enheter behöver en micro-USB-strömförsörjning.

### Raspberry Pi-specifika sensorer och ställdon

Dessa är specifika för användning med Raspberry Pi och är inte relevanta för Arduino-enheten.

* [Grove Pi-baskort](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi-kameramodul](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon och högtalare:

  Använd något av följande (eller motsvarande):
  * Valfri USB-mikrofon tillsammans med en USB-högtalare, en högtalare med 3,5 mm-kabel eller HDMI-ljudutgång om din Raspberry Pi är ansluten till en bildskärm eller TV med högtalare
  * Valfritt USB-headset med inbyggd mikrofon
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) med
    * hörlurar eller annan högtalare med 3,5 mm-kontakt, eller en JST-högtalare som till exempel:
    * [Mono Enclosed Speaker – 2 W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-högtalartelefon](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove-ljussensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove-knapp](https://www.seeedstudio.com/Grove-Button.html)

## Sensorer och ställdon

De flesta sensorer och ställdon som behövs används både i lärspåren för Arduino och Raspberry Pi:

* [Grove-LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove-sensor för luftfuktighet och temperatur](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove-kapacitiv fuktsensor för jord](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove-relä](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove-avståndssensor med Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Valfri hårdvara

Lektionerna om automatisk bevattning använder ett relä. Som tillval kan du ansluta reläet till en USB-driven vattenpump med hjälp av hårdvaran nedan.

* [6 V-vattenpump](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-terminal](https://www.adafruit.com/product/3628)
* Silikonslangar
* Röda och svarta kablar
* Liten spårskruvmejsel

## Virtuell hårdvara

Alternativet med virtuell hårdvara innehåller simulatorer för sensorer och ställdon, implementerade i Python. Beroende på vilken hårdvara du har tillgång till kan du köra detta på din vanliga utvecklingsenhet, till exempel en Mac eller PC, eller köra det på en Raspberry Pi och simulera endast den hårdvara du saknar. Om du till exempel har Raspberry Pi-kameran men inte Grove-sensorerna kan du köra den virtuella enhetskoden på din Pi och simulera Grove-sensorerna, men använda en fysisk kamera.

Den virtuella hårdvaran använder [CounterFit-projektet](https://github.com/CounterFit-IoT/CounterFit).

För att genomföra de här lektionerna behöver du en webbkamera, en mikrofon och ljudutgång, till exempel högtalare eller hörlurar. Dessa kan vara inbyggda eller externa och måste vara konfigurerade för att fungera med ditt operativsystem och vara tillgängliga för alla program.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->