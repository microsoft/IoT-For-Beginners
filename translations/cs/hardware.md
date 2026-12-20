# Hardware

Písmeno **T** v IoT znamená **Things** a označuje zařízení, která interagují s okolním světem. Každý projekt je založen na skutečném hardwaru, který mají k dispozici studenti a nadšenci. V závislosti na osobních preferencích, znalosti či preferencích programovacích jazyků, vzdělávacích cílech a dostupnosti si můžeme vybrat ze dvou možností hardwaru pro IoT. Poskytli jsme také verzi s „virtuálním hardwarem“ pro ty, kteří nemají přístup k hardwaru nebo se chtějí dozvědět více, než se rozhodnou pro jeho nákup.

> 💁 K dokončení úkolů nemusíte kupovat žádný hardware pro IoT. Všechno můžete dělat pomocí virtuálního hardwaru pro IoT.

Fyzické možnosti hardwaru jsou Arduino nebo Raspberry Pi. Každá platforma má své výhody a nevýhody, které jsou podrobně probrány v jedné z úvodních lekcí. Pokud jste se ještě nerozhodli, kterou hardwarovou platformu zvolit, můžete si projít [druhou lekci prvního projektu](./1-getting-started/lessons/2-deeper-dive/README.md) a rozhodnout se, kterou hardwarovou platformu se chcete naučit používat.

Konkrétní hardware byl vybrán tak, aby se snížila složitost lekcí a úkolů. Ačkoli mohou fungovat i jiná zařízení, nemůžeme zaručit, že na nich půjde splnit všechny úkoly bez dalšího hardwaru. Mnoho zařízení Arduino například nemá Wi-Fi, které je potřeba pro připojení ke cloudu – proto byl vybrán terminál Wio, který má Wi-Fi vestavěnou.

Budete také potřebovat několik dalších věcí, například zeminu nebo rostlinu v květináči a ovoce či zeleninu.

## Zakoupení sad

![Logo Seeed Studios](../../translated_images/cs/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios nám laskavě připravili veškerý hardware v sadách, které lze snadno zakoupit:

### Arduino – Wio Terminal

**[IoT pro začátečníky se společnostmi Seeed a Microsoft – startovací sada Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Hardwarová sada Wio Terminal](../../translated_images/cs/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT pro začátečníky se společnostmi Seeed a Microsoft – startovací sada Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Hardwarová sada Raspberry Pi Terminal](../../translated_images/cs/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Veškerý kód zařízení pro Arduino je napsaný v jazyce C++. K dokončení všech úkolů budete potřebovat následující:

### Hardware Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Volitelné* – kabel USB-C nebo adaptér USB-A na USB-C. Wio Terminal má port USB-C a dodává se s kabelem USB-C na USB-A. Pokud má váš počítač PC nebo Mac pouze porty USB-C, budete potřebovat kabel USB-C nebo adaptér USB-A na USB-C.

### Senzory a akční členy specifické pro Arduino

Tyto součásti jsou určeny pro použití se zařízením Arduino Wio Terminal a nejsou potřebné pro použití Raspberry Pi.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Propojovací vodiče pro nepájivé kontaktní pole](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Sluchátka nebo jiný reproduktor s konektorem 3,5 mm, případně reproduktor JST, například:
  * [Uzavřený monofonní reproduktor – 2 W, 6 Ohmů](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Karta microSD s kapacitou maximálně 16 GB a čtečka pro připojení karty SD k počítači, pokud ji nemáte vestavěnou. **POZNÁMKA** – Wio Terminal podporuje pouze karty SD s kapacitou do 16 GB, vyšší kapacity nepodporuje.

## Raspberry Pi

Veškerý kód zařízení pro Raspberry Pi je napsaný v jazyce Python. K dokončení všech úkolů budete potřebovat následující:

### Hardware Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Verze od Pi 2B výše by měly s úkoly v těchto lekcích fungovat. Pokud plánujete spouštět VS Code přímo na Pi, potřebujete Pi 4 s alespoň 2 GB RAM. Pokud budete k Pi přistupovat vzdáleně, bude fungovat jakékoli Pi 2B nebo novější.
* Karta microSD (Můžete si koupit sady Raspberry Pi, které obsahují kartu microSD)a čtečku pro připojení karty SD k počítači, pokud ji nemáte vestavěnou.
* Napájecí zdroj USB (Můžete si koupit sady Raspberry Pi 4, které obsahují napájecí zdroj). Pro Raspberry Pi 4 potřebujete napájecí zdroj USB-C, starší zařízení vyžadují napájecí zdroj micro-USB.

### Senzory a akční členy specifické pro Raspberry Pi

Tyto součásti jsou určeny pro použití s Raspberry Pi a nejsou potřebné pro použití zařízení Arduino.

* [Základní deska Grove Pi](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Kamerový modul Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon a reproduktor:

  Použijte jednu z následujících možností (nebo ekvivalentní zařízení):
  * Libovolný mikrofon USB a libovolný reproduktor USB, reproduktor s kabelem s konektorem 3,5 mm nebo zvukový výstup HDMI, pokud je Raspberry Pi připojené k monitoru či televizoru s reproduktory
  * Libovolná náhlavní souprava USB s vestavěným mikrofonem
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) spolu s
    * sluchátky nebo jiným reproduktorem s konektorem 3,5 mm, případně reproduktorem JST, například:
    * [Uzavřený monofonní reproduktor – 2 W, 6 Ohmů](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB konferenční reproduktor](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Světelný senzor Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Tlačítko Grove](https://www.seeedstudio.com/Grove-Button.html)

## Senzory a akční členy

Většina potřebných senzorů a akčních členů se používá v učebních lekcích pro Arduino i Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Senzor vlhkosti a teploty Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Kapacitní senzor vlhkosti půdy Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relé Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Senzor vzdálenosti Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Volitelný hardware

Lekce o automatickém zalévání využívají relé. Volitelně můžete toto relé připojit k vodnímu čerpadlu napájenému přes USB pomocí hardwaru uvedeného níže.

* [Vodní čerpadlo 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB svorkovnice](https://www.adafruit.com/product/3628)
* Silikonové hadičky
* Červené a černé vodiče
* Malý plochý šroubovák

## Virtuální hardware

Varianta s virtuálním hardwarem poskytuje simulátory senzorů a akčních členů implementované v jazyce Python. V závislosti na dostupnosti hardwaru je můžete spustit na běžném vývojovém zařízení, například Macu nebo PC, případně na Raspberry Pi a simulovat pouze hardware, který nemáte. Pokud máte například kameru Raspberry Pi, ale nemáte senzory Grove, můžete na svém Pi spustit kód virtuálního zařízení a simulovat senzory Grove, přičemž budete používat skutečnou kameru.

Virtuální hardware bude používat projekt [CounterFit](https://github.com/CounterFit-IoT/CounterFit).

K dokončení těchto lekcí budete potřebovat webovou kameru, mikrofon a zvukový výstup, například reproduktory nebo sluchátka. Mohou být vestavěné nebo externí a musí být nakonfigurované pro váš operační systém a dostupné všem aplikacím.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->