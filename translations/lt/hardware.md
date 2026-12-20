# Aparatinė įranga

IoT raidė **T** reiškia **Things** ir nurodo įrenginius, kurie sąveikauja su mus supančiu pasauliu. Kiekvienas projektas pagrįstas tikra aparatine įranga, prieinama mokiniams ir mėgėjams. Galite rinktis vieną iš dviejų IoT aparatinės įrangos variantų, atsižvelgdami į asmeninius pageidavimus, programavimo kalbų žinias ar pomėgius, mokymosi tikslus ir prieinamumą. Taip pat parengėme „virtualios aparatinės įrangos“ versiją tiems, kurie neturi prieigos prie aparatinės įrangos arba prieš ją įsigydami nori sužinoti daugiau.

> 💁 Norint atlikti užduotis, IoT aparatinės įrangos pirkti nereikia. Viską galite atlikti naudodami virtualiąją IoT aparatinę įrangą.

Galite rinktis fizinę aparatinę įrangą „Arduino“ arba „Raspberry Pi“. Kiekviena platforma turi savų privalumų ir trūkumų, kurie aptariami vienoje iš pradinių pamokų. Jei dar nenusprendėte, kurią aparatinės įrangos platformą rinktis, galite peržiūrėti [pirmojo projekto antrąją pamoką](./1-getting-started/lessons/2-deeper-dive/README.md) ir nuspręsti, kurią aparatinės įrangos platformą labiausiai norėtumėte išmokti naudoti.

Konkreti aparatinė įranga pasirinkta siekiant sumažinti pamokų ir užduočių sudėtingumą. Nors gali tikti ir kita aparatinė įranga, negalime garantuoti, kad visas užduotis galėsite atlikti savo įrenginyje be papildomos aparatinės įrangos. Pavyzdžiui, daugelis „Arduino“ įrenginių neturi „Wi-Fi“, kurio reikia norint prisijungti prie debesijos. „Wio Terminal“ pasirinktas todėl, kad jame yra integruotas „Wi-Fi“.

Taip pat reikės kelių ne techninių priemonių, pavyzdžiui, dirvožemio arba augalo vazone, taip pat vaisių ar daržovių.

## Įsigykite rinkinius

![„Seeed Studios“ logotipas](../../translated_images/lt/seeed-logo.74732b6b482b6e8e.webp)

„Seeed Studios“ maloniai pasirūpino, kad visą aparatinę įrangą būtų galima lengvai įsigyti rinkiniais:

### „Arduino“ – „Wio Terminal“

**[IoT pradedantiesiems su „Seeed“ ir „Microsoft“ – „Wio Terminal“ pradinis rinkinys](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![„Wio Terminal“ aparatinės įrangos rinkinys](../../translated_images/lt/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### „Raspberry Pi“

**[IoT pradedantiesiems su „Seeed“ ir „Microsoft“ – „Raspberry Pi 4“ pradinis rinkinys](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![„Raspberry Pi“ aparatinės įrangos rinkinys](../../translated_images/lt/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## „Arduino“

Visas „Arduino“ įrenginio kodas parašytas C++. Norint atlikti visas užduotis, reikės šių priemonių:

### „Arduino“ aparatinė įranga

* [„Wio Terminal“](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Pasirinktinai* – USB-C kabelis arba USB-A–USB-C adapteris. „Wio Terminal“ turi USB-C prievadą ir komplektuojamas su USB-C–USB-A kabeliu. Jei jūsų kompiuteryje arba „Mac“ kompiuteryje yra tik USB-C prievadai, reikės USB-C kabelio arba USB-A–USB-C adapterio.

### „Arduino“ skirti jutikliai ir vykdikliai

Šios priemonės skirtos naudoti su „Wio Terminal“ „Arduino“ įrenginiu ir netinka naudoti su „Raspberry Pi“.

* [„ArduCam Mini 2MP Plus - OV2640“](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [„ReSpeaker 2-Mics Pi HAT“](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Jungiamieji laidai maketinėms plokštėms](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Ausinės arba kitas garsiakalbis su 3,5 mm lizdu, arba JST garsiakalbis, pavyzdžiui:
  * [„Mono Enclosed Speaker - 2W 6 Ohm“](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Ne didesnė nei 16 GB „microSD“ kortelė ir jungtis, skirta prijungti SD kortelę prie kompiuterio, jei jame nėra integruotos kortelių skaityklės. **PASTABA** – „Wio Terminal“ palaiko tik iki 16 GB talpos SD korteles, didesnės talpos kortelės nepalaikomos.

## „Raspberry Pi“

Visas „Raspberry Pi“ įrenginio kodas parašytas „Python“. Norint atlikti visas užduotis, reikės šių priemonių:

### „Raspberry Pi“ aparatinė įranga

* [„Raspberry Pi“](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Su šiose pamokose pateiktomis užduotimis turėtų veikti „Pi 2B“ ir naujesnės versijos. Jei planuojate VS Code paleisti tiesiogiai „Pi“ įrenginyje, reikės „Pi 4“ su bent 2 GB RAM. Jei prie „Pi“ jungsite nuotoliniu būdu, tiks bet kuris „Pi 2B“ ar naujesnis modelis.
* „microSD“ kortelė (Galite įsigyti „Raspberry Pi“ rinkinių, kuriuose yra „microSD“ kortelė), taip pat jungtis, skirta prijungti SD kortelę prie kompiuterio, jei jame nėra integruotos kortelių skaityklės.
* USB maitinimo šaltinis (Galite įsigyti „Raspberry Pi 4“ rinkinių su maitinimo šaltiniu). Jei naudojate „Raspberry Pi 4“, reikės USB-C maitinimo šaltinio, o senesniems įrenginiams – „micro-USB“ maitinimo šaltinio.

### „Raspberry Pi“ skirti jutikliai ir vykdikliai

Šios priemonės skirtos naudoti su „Raspberry Pi“ ir netinka naudoti su „Arduino“ įrenginiu.

* [„Grove Pi“ pagrindo plokštė](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [„Raspberry Pi“ kameros modulis](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofonas ir garsiakalbis:

  Naudokite vieną iš šių įrenginių (arba lygiavertį įrenginį):
  * Bet kokį USB mikrofoną kartu su bet kokiu USB garsiakalbiu arba garsiakalbiu su 3,5 mm lizdo kabeliu; taip pat galite naudoti HDMI garso išvestį, jei „Raspberry Pi“ prijungtas prie monitoriaus arba televizoriaus su garsiakalbiais
  * Bet kokias USB ausines su integruotu mikrofonu
  * [„ReSpeaker 2-Mics Pi HAT“](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) kartu su
    * ausinėmis arba kitu garsiakalbiu su 3,5 mm lizdu, arba JST garsiakalbiu, pavyzdžiui:
    * [„Mono Enclosed Speaker - 2W 6 Ohm“](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB garsiakalbis-telefonas](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [„Grove“ šviesos jutiklis](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [„Grove“ mygtukas](https://www.seeedstudio.com/Grove-Button.html)

## Jutikliai ir vykdikliai

Dauguma reikiamų jutiklių ir vykdiklių naudojami tiek „Arduino“, tiek „Raspberry Pi“ mokymosi keliuose:

* [„Grove“ šviesos diodas](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [„Grove“ drėgmės ir temperatūros jutiklis](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [„Grove“ talpinis dirvožemio drėgmės jutiklis](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [„Grove“ relė](https://www.seeedstudio.com/Grove-Relay.html)
* [„Grove“ GPS („Air530“)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [„Grove“ skrydžio trukmės atstumo jutiklis](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Pasirenkama aparatinė įranga

Automatinio laistymo pamokose naudojama relė. Pasirinktinai šią relę galite prijungti prie USB maitinamo vandens siurblio, naudodami toliau išvardytą aparatinę įrangą.

* [6 V vandens siurblys](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB gnybtas](https://www.adafruit.com/product/3628)
* Silikoninės žarnelės
* Raudoni ir juodi laidai
* Mažas plokščias atsuktuvas

## Virtualioji aparatinė įranga

Pasirinkus virtualiąją aparatinę įrangą, bus pateikti jutiklių ir vykdiklių simuliatoriai, sukurti naudojant „Python“. Atsižvelgdami į tai, kokią aparatinę įrangą turite, galite juos paleisti įprastame kūrimo įrenginyje, pavyzdžiui, „Mac“ ar asmeniniame kompiuteryje, arba „Raspberry Pi“ įrenginyje ir imituoti tik tą aparatinę įrangą, kurios neturite. Pavyzdžiui, jei turite „Raspberry Pi“ kamerą, bet neturite „Grove“ jutiklių, virtualiojo įrenginio kodą galėsite paleisti savo „Pi“ įrenginyje ir imituoti „Grove“ jutiklius, o naudoti fizinę kamerą.

Virtualiojoje aparatinėje įrangoje bus naudojamas [„CounterFit“ projektas](https://github.com/CounterFit-IoT/CounterFit).

Norint atlikti šias pamokas, reikės internetinės kameros, mikrofono ir garso išvesties įrenginio, pavyzdžiui, garsiakalbių arba ausinių. Jie gali būti integruoti arba išoriniai; juos reikia sukonfigūruoti, kad veiktų su jūsų operacine sistema ir būtų pasiekiami visoms programoms.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->