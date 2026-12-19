# Хардвер

Слово **Т** у скраћеници IoT је **ствари** и односи се на уређаје који ступају у интеракцију са светом око нас. Сваки пројекат заснован је на стварном хардверу доступном ученицима и хобистима. У зависности од личних склоности, познавања или избора програмског језика, циљева учења и доступности, имамо два избора IoT хардвера. Обезбедили смо и верзију са „виртуелним хардвером“ за оне који немају приступ хардверу или желе да сазнају више пре него што се одлуче на куповину.

> 💁 Не морате да купујете IoT хардвер да бисте урадили задатке. Све можете да урадите помоћу виртуелног IoT хардвера.

Физички хардвер можете да изаберете између Arduino-а и Raspberry Pi-ја. Свака платформа има своје предности и недостатке, а све су обрађене у једној од почетних лекција. Ако још нисте изабрали хардверску платформу, можете да прегледате [другу лекцију првог пројекта](./1-getting-started/lessons/2-deeper-dive/README.md) како бисте одлучили која вас хардверска платформа највише занима.

Одабрали смо конкретан хардвер да бисмо смањили сложеност лекција и задатака. Иако би други хардвер могао да ради, не можемо да гарантујемо да ће сви задаци бити подржани на вашем уређају без додатног хардвера. На пример, многи Arduino уређаји немају Wi-Fi, који је потребан за повезивање са облаком — Wio Terminal је изабран јер има уграђен Wi-Fi.

Биће вам потребно и неколико предмета који нису техничке природе, као што су земља или биљка у саксији, као и воће или поврће.

## Купите комплете

![Лого Seeed Studios](../../translated_images/sr/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios су љубазно омогућили да сав хардвер буде лако доступан у облику комплета за куповину:

### Arduino — Wio Terminal

**[IoT за почетнике уз Seeed и Microsoft — почетни комплет Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Комплет хардвера Wio Terminal](../../translated_images/sr/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT за почетнике уз Seeed и Microsoft — почетни комплет Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Комплет хардвера Raspberry Pi Terminal](../../translated_images/sr/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Сав код за Arduino уређаје написан је у C++. Да бисте урадили све задатке, биће вам потребно следеће:

### Arduino хардвер

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Опционално* — USB-C кабл или адаптер USB-A на USB-C. Wio Terminal има USB-C прикључак и испоручује се са каблом USB-C на USB-A. Ако ваш PC или Mac има само USB-C прикључке, биће вам потребан USB-C кабл или адаптер USB-A на USB-C.

### Сензори и актуатори за Arduino

Ово је опрема намењена за коришћење са Arduino уређајем Wio Terminal и није потребна за Raspberry Pi.

* [ArduCam Mini 2MP Plus — OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Жице за повезивање са макетном плочом](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Слушалице или други звучник са прикључком од 3,5 mm, или JST звучник као што је:
  * [Затворени моно звучник — 2 W, 6 ома](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD картица капацитета 16 GB или мање, као и читач за повезивање картице са рачунаром ако га рачунар нема уграђеног. **НАПОМЕНА** — Wio Terminal подржава само SD картице капацитета до 16 GB, а не подржава картице већег капацитета.

## Raspberry Pi

Сав код за Raspberry Pi уређаје написан је у Python-у. Да бисте урадили све задатке, биће вам потребно следеће:

### Raspberry Pi хардвер

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Верзије Pi 2B и новије требало би да раде са задацима из ових лекција. Ако планирате да покрећете VS Code директно на Pi-ју, биће вам потребан Pi 4 са најмање 2 GB RAM-а. Ако ћете приступати Pi-ју на даљину, одговараће било који Pi 2B или новији.
* microSD картица (Можете да набавите комплете Raspberry Pi који садрже microSD картицу), као и читач за повезивање картице са рачунаром ако га рачунар нема уграђеног.
* USB напајање (Можете да набавите комплете Raspberry Pi 4 који садрже напајање). Ако користите Raspberry Pi 4, потребно вам је USB-C напајање; за старије уређаје потребно је micro-USB напајање.

### Сензори и актуатори за Raspberry Pi

Ово је опрема намењена за коришћење са Raspberry Pi-јем и није потребна за Arduino уређај.

* [Grove Pi основна плочица](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Модул камере за Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Микрофон и звучник:

  Користите једну од следећих опција (или еквивалентну опрему):
  * Било који USB микрофон са било којим USB звучником, звучник са каблом са прикључком од 3,5 mm или HDMI аудио излаз ако је Raspberry Pi повезан са монитором или телевизором са звучницима
  * Било које USB слушалице са уграђеним микрофоном
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) уз
    * слушалице или други звучник са прикључком од 3,5 mm, или JST звучник као што је:
    * [Затворени моно звучник — 2 W, 6 ома](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB спикерфон](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove сензор светлости](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove дугме](https://www.seeedstudio.com/Grove-Button.html)

## Сензори и актуатори

Већина потребних сензора и актуатора користи се и у наставним програмима за Arduino и за Raspberry Pi:

* [Grove LED диода](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Grove сензор влажности и температуре](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove капацитивни сензор влажности земљишта](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove релеј](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove сензор удаљености на основу времена лета](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Опционални хардвер

Лекције о аутоматском заливању користе релеј. По жељи можете да повежете овај релеј са пумпом за воду која се напаја преко USB-а, користећи доле наведен хардвер.

* [Пумпа за воду од 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB терминал](https://www.adafruit.com/product/3628)
* Силиконска црева
* Црвене и црне жице
* Мали равни одвијач

## Виртуелни хардвер

У оквиру рада са виртуелним хардвером биће вам доступни симулатори сензора и актуатора, направљени у Python-у. У зависности од тога који хардвер имате, можете да их покрећете на свом уобичајеном развојном уређају, као што су Mac или PC, или на Raspberry Pi-ју и симулирате само хардвер који немате. На пример, ако имате камеру за Raspberry Pi, али не и Grove сензоре, моћи ћете да покренете код виртуелног уређаја на Pi-ју и симулирате Grove сензоре, а да притом користите физичку камеру.

За виртуелни хардвер користиће се [пројекат CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Да бисте урадили ове лекције, биће вам потребни веб-камера, микрофон и аудио-излаз, као што су звучници или слушалице. Они могу бити уграђени или спољни и морају бити подешени за рад са вашим оперативним системом и доступни за коришћење у свим апликацијама.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->