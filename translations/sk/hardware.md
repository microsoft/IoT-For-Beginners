# Hardvér

Písmeno **T** v IoT znamená **Things** a označuje zariadenia, ktoré interagujú s okolitým svetom. Každý projekt je založený na skutočnom hardvéri dostupnom študentom a nadšencom. Na používanie máme na výber dva typy hardvéru IoT, podľa osobných preferencií, znalosti alebo preferencií programovacích jazykov, vzdelávacích cieľov a dostupnosti. Poskytujeme aj verziu s „virtuálnym hardvérom“ pre tých, ktorí nemajú prístup k hardvéru alebo sa chcú dozvedieť viac predtým, ako sa rozhodnú pre jeho kúpu.

> 💁 Na dokončenie zadaní nemusíte kupovať žiadny hardvér IoT. Všetko môžete robiť pomocou virtuálneho hardvéru IoT.

Na výber máte fyzický hardvér Arduino alebo Raspberry Pi. Každá platforma má svoje výhody a nevýhody, ktoré sú podrobne rozobraté v jednej z úvodných lekcií. Ak ste sa ešte nerozhodli pre hardvérovú platformu, môžete si prečítať [druhú lekciu prvého projektu](./1-getting-started/lessons/2-deeper-dive/README.md) a rozhodnúť sa, ktorú hardvérovú platformu sa chcete naučiť používať.

Konkrétny hardvér sme vybrali s cieľom znížiť zložitosť lekcií a zadaní. Hoci môže fungovať aj iný hardvér, nemôžeme zaručiť, že vaše zariadenie zvládne všetky zadania bez ďalšieho hardvéru. Mnohé zariadenia Arduino napríklad nemajú Wi-Fi, ktoré je potrebné na pripojenie ku cloudu. Dosku Wio Terminal sme vybrali preto, lebo má Wi-Fi zabudované.

Budete potrebovať aj niekoľko bežných vecí, napríklad zeminu alebo črepníkovú rastlinu a ovocie alebo zeleninu.

## Kúpiť súpravy

![Logo spoločnosti Seeed Studios](../../translated_images/sk/seeed-logo.74732b6b482b6e8e.webp)

Spoločnosť Seeed Studios láskavo pripravila všetok hardvér na jednoduchý nákup vo forme súprav:

### Arduino – Wio Terminal

**[IoT pre začiatočníkov so spoločnosťami Seeed a Microsoft – štartovacia súprava Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Hardvérová súprava Wio Terminal](../../translated_images/sk/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT pre začiatočníkov so spoločnosťami Seeed a Microsoft – štartovacia súprava Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Hardvérová súprava Raspberry Pi Terminal](../../translated_images/sk/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Všetok kód zariadení Arduino je napísaný v jazyku C++. Na dokončenie všetkých zadaní budete potrebovať:

### Hardvér Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Voliteľné* – Kábel USB-C alebo adaptér USB-A na USB-C. Wio Terminal má port USB-C a dodáva sa s káblom USB-C na USB-A. Ak má váš počítač PC alebo Mac iba porty USB-C, budete potrebovať kábel USB-C alebo adaptér USB-A na USB-C.

### Špecifické snímače a akčné členy pre Arduino

Sú určené na používanie so zariadením Arduino Wio Terminal a nie sú potrebné pri používaní Raspberry Pi.

* [ArduCam Mini 2MP Plus – OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Prepojovacie vodiče pre kontaktné pole](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Slúchadlá alebo iný reproduktor s 3,5 mm konektorom, prípadne reproduktor JST, napríklad:
  * [Uzavretý monofónny reproduktor – 2 W, 6 ohmov](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Karta microSD s kapacitou 16 GB alebo menej a čítačka na pripojenie karty SD k počítaču, ak nemáte zabudovanú čítačku. **POZNÁMKA** – Wio Terminal podporuje iba karty SD s kapacitou do 16 GB, väčšie karty nepodporuje.

## Raspberry Pi

Všetok kód zariadení Raspberry Pi je napísaný v jazyku Python. Na dokončenie všetkých zadaní budete potrebovať:

### Hardvér Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 So zadaniami v týchto lekciách by mali fungovať verzie od Pi 2B vyššie. Ak plánujete spúšťať VS Code priamo na Pi, potrebujete Pi 4 s aspoň 2 GB pamäte RAM. Ak budete k Pi pristupovať na diaľku, bude fungovať akékoľvek Pi 2B alebo novšie.
* Karta microSD (Môžete si kúpiť súpravy Raspberry Pi, ktoré obsahujú kartu microSD), a tiež čítačku na pripojenie karty SD k počítaču, ak nemáte zabudovanú čítačku.
* Napájací zdroj USB (Môžete si kúpiť súpravy Raspberry Pi 4, ktoré obsahujú napájací zdroj). Ak používate Raspberry Pi 4, potrebujete napájací zdroj USB-C; staršie zariadenia potrebujú napájací zdroj micro-USB.

### Špecifické snímače a akčné členy pre Raspberry Pi

Sú určené na používanie s Raspberry Pi a nie sú potrebné pri používaní zariadenia Arduino.

* [Základná doska Grove Pi](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Kamerový modul Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofón a reproduktor:

  Použite jednu z nasledujúcich možností (alebo ekvivalent):
  * Ľubovoľný mikrofón USB spolu s ľubovoľným reproduktorom USB, reproduktorom s káblom s 3,5 mm konektorom alebo zvukovým výstupom HDMI, ak je Raspberry Pi pripojené k monitoru alebo televízoru s reproduktormi
  * Ľubovoľná náhlavná súprava USB so zabudovaným mikrofónom
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) spolu s
    * slúchadlami alebo iným reproduktorom s 3,5 mm konektorom, prípadne reproduktorom JST, napríklad:
    * [Uzavretý monofónny reproduktor – 2 W, 6 ohmov](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Reproduktor s mikrofónom USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Snímač svetla Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Tlačidlo Grove](https://www.seeedstudio.com/Grove-Button.html)

## Snímače a akčné členy

Väčšina potrebných snímačov a akčných členov sa používa v učebných osnovách pre Arduino aj Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Snímač vlhkosti a teploty Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Kapacitný snímač vlhkosti pôdy Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relé Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Snímač vzdialenosti Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Voliteľný hardvér

Lekcie o automatickom zavlažovaní využívajú relé. Ak chcete, môžete toto relé pripojiť k vodnému čerpadlu napájanému cez USB pomocou hardvéru uvedeného nižšie.

* [Vodné čerpadlo 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB terminál](https://www.adafruit.com/product/3628)
* Silikónové hadičky
* Červené a čierne vodiče
* Malý plochý skrutkovač

## Virtuálny hardvér

Pri použití virtuálneho hardvéru budete mať k dispozícii simulátory snímačov a akčných členov implementované v jazyku Python. V závislosti od dostupného hardvéru ich môžete spúšťať na svojom bežnom vývojovom zariadení, napríklad na počítači Mac alebo PC, alebo na Raspberry Pi a simulovať iba hardvér, ktorý nemáte. Ak máte napríklad kameru Raspberry Pi, ale nemáte snímače Grove, môžete na svojom Pi spúšťať kód virtuálneho zariadenia a simulovať snímače Grove, no používať fyzickú kameru.

Virtuálny hardvér bude využívať projekt [CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Na dokončenie týchto lekcií budete potrebovať webovú kameru, mikrofón a zvukový výstup, napríklad reproduktory alebo slúchadlá. Môžu byť zabudované alebo externé a musia byť nakonfigurované tak, aby fungovali s vaším operačným systémom a boli dostupné vo všetkých aplikáciách.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->