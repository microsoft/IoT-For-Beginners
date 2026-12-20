# Хардуер

Буквата **T** в IoT означава **Things** и се отнася до устройства, които взаимодействат със света около нас. Всеки проект се основава на хардуер от реалния свят, достъпен за ученици и любители. Имаме два варианта за IoT хардуер, които можете да използвате според личните си предпочитания, познанията или предпочитанията си за език за програмиране, учебните си цели и наличността. Предоставили сме и версия с „виртуален хардуер“ за тези, които нямат достъп до хардуер или искат да научат повече, преди да се ангажират с покупка.

> 💁 Не е необходимо да купувате IoT хардуер, за да изпълните заданията. Можете да направите всичко с помощта на виртуален IoT хардуер.

Физическите варианти на хардуер са Arduino или Raspberry Pi. Всяка платформа има своите предимства и недостатъци, които са разгледани в един от първите уроци. Ако все още не сте избрали хардуерна платформа, можете да прегледате [втория урок от първия проект](./1-getting-started/lessons/2-deeper-dive/README.md) и да решите коя хардуерна платформа ви интересува най-много.

Конкретният хардуер е избран с цел да се намали сложността на уроците и заданията. Макар че други устройства може да работят, не можем да гарантираме, че всички задания ще се поддържат на вашето устройство без допълнителен хардуер. Например много устройства Arduino нямат WiFi, необходимо за свързване с облака — избран е Wio Terminal, защото има вграден WiFi.

Ще ви трябват и няколко нетехнически неща, като например почва или саксийно растение, както и плодове или зеленчуци.

## Купете комплектите

![Логото на Seeed Studios](../../translated_images/bg/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios любезно предостави целия хардуер под формата на комплекти, които лесно можете да закупите:

### Arduino — Wio Terminal

**[IoT за начинаещи със Seeed и Microsoft — стартов комплект Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Хардуерният комплект Wio Terminal](../../translated_images/bg/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT за начинаещи със Seeed и Microsoft — стартов комплект Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Хардуерният комплект Raspberry Pi Terminal](../../translated_images/bg/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Целият код за устройствата Arduino е на C++. За да изпълните всички задания, ще ви трябва следното:

### Хардуер за Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *По избор* — USB-C кабел или адаптер от USB-A към USB-C. Wio Terminal има USB-C порт и се предлага с кабел от USB-C към USB-A. Ако компютърът ви PC или Mac има само USB-C портове, ще ви трябва USB-C кабел или адаптер от USB-A към USB-C.

### Специфични за Arduino сензори и изпълнителни механизми

Те са предназначени за използване с устройството Arduino Wio Terminal и не са необходими при използване на Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Свързващи проводници за макетна платка](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Слушалки или друга тонколона с 3,5-милиметров жак, или JST тонколона, например:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* microSD карта с капацитет до 16 GB, както и четец за свързване на картата към компютъра, ако в него няма вграден такъв. **ЗАБЕЛЕЖКА** — Wio Terminal поддържа само SD карти с капацитет до 16 GB, а карти с по-голям капацитет не се поддържат.

## Raspberry Pi

Целият код за устройствата Raspberry Pi е на Python. За да изпълните всички задания, ще ви трябва следното:

### Хардуер за Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Версиите от Pi 2B нагоре би трябвало да работят със заданията в тези уроци. Ако планирате да стартирате VS Code директно на Pi, ще ви трябва Pi 4 с поне 2 GB RAM. Ако ще осъществявате отдалечен достъп до Pi, ще работи всяка версия от Pi 2B нагоре.
* microSD карта (Можете да получите комплекти Raspberry Pi, които се предлагат с microSD карта), както и четец за свързване на картата към компютъра, ако в него няма вграден такъв.
* USB захранване (Можете да получите комплекти Raspberry Pi 4, които се предлагат със захранване). Ако използвате Raspberry Pi 4, ви трябва USB-C захранване; за по-старите устройства е необходимо micro-USB захранване.

### Специфични за Raspberry Pi сензори и изпълнителни механизми

Те са предназначени за използване с Raspberry Pi и не са необходими при използване на устройството Arduino.

* [Grove Pi Base Hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Модул за камера Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Микрофон и тонколона:

  Използвайте едно от следните устройства (или еквивалентно устройство):
  * Всеки USB микрофон с USB тонколона, тонколона с кабел с 3,5-милиметров жак или аудиоизход HDMI, ако Raspberry Pi е свързан към монитор или телевизор с тонколони
  * Всякакви USB слушалки с вграден микрофон
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) заедно със
    * слушалки или друга тонколона с 3,5-милиметров жак, или JST тонколона, например:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB високоговорител с микрофон](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Сензор за светлина Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Бутон Grove](https://www.seeedstudio.com/Grove-Button.html)

## Сензори и изпълнителни механизми

Повечето от необходимите сензори и изпълнителни механизми се използват както в учебния път за Arduino, така и в този за Raspberry Pi:

* [Светодиод Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Сензор Grove за влажност и температура](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Капацитивен сензор Grove за влажност на почвата](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Реле Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Сензор Grove за измерване на разстояние чрез време на полет](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Допълнителен хардуер

Уроците за автоматизирано поливане работят с помощта на реле. По желание можете да свържете това реле към захранвана чрез USB водна помпа, като използвате хардуера, посочен по-долу.

* [Водна помпа 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB терминал](https://www.adafruit.com/product/3628)
* Силиконови тръбички
* Червени и черни проводници
* Малка плоска отвертка

## Виртуален хардуер

Вариантът с виртуален хардуер предоставя симулатори за сензорите и изпълнителните механизми, реализирани на Python. В зависимост от наличния ви хардуер можете да го стартирате на обичайното си устройство за разработка, например Mac или PC, или на Raspberry Pi, като симулирате само липсващия хардуер. Например, ако имате камерата Raspberry Pi, но не и сензорите Grove, ще можете да стартирате кода за виртуалното устройство на Pi и да симулирате сензорите Grove, като същевременно използвате физическата камера.

Виртуалният хардуер ще използва [проекта CounterFit](https://github.com/CounterFit-IoT/CounterFit).

За да изпълните тези уроци, ще ви трябват уеб камера, микрофон и аудиоизход, например тонколони или слушалки. Те може да са вградени или външни и трябва да бъдат конфигурирани за работа с операционната ви система и да са достъпни за използване от всички приложения.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->