# Оборудование

Буква **T** в IoT означает **вещи** и относится к устройствам, которые взаимодействуют с окружающим миром. Каждый проект основан на реальном оборудовании, доступном учащимся и любителям. В зависимости от личных предпочтений, знаний или предпочтений в программировании, целей обучения и доступности у нас есть два варианта оборудования для IoT. Мы также предоставили версию с «виртуальным оборудованием» для тех, у кого нет доступа к оборудованию или кто хочет узнать больше, прежде чем решиться на покупку.

> 💁 Для выполнения заданий покупать оборудование для IoT не нужно. Всё можно сделать с помощью виртуального оборудования для IoT.

В качестве физического оборудования можно использовать Arduino или Raspberry Pi. У каждой платформы есть свои преимущества и недостатки, которые рассматриваются в одном из первых уроков. Если вы ещё не выбрали аппаратную платформу, ознакомьтесь с [вторым уроком первого проекта](./1-getting-started/lessons/2-deeper-dive/README.md) чтобы решить, изучение какой платформы вас больше интересует.

Конкретное оборудование выбрано, чтобы снизить сложность уроков и заданий. Хотя другое оборудование может подойти, мы не можем гарантировать, что все задания будут работать на вашем устройстве без дополнительного оборудования. Например, многие устройства Arduino не оснащены Wi-Fi, необходимым для подключения к облаку. Мы выбрали Wio Terminal, потому что в него встроен Wi-Fi.

Вам также понадобятся некоторые нетехнические предметы, например почва или комнатное растение, а также фрукты или овощи.

## Купить наборы

![Логотип Seeed Studios](../../translated_images/ru/seeed-logo.74732b6b482b6e8e.webp)

Компания Seeed Studios любезно подготовила всё необходимое оборудование в виде наборов, которые легко приобрести:

### Arduino — Wio Terminal

**[IoT для начинающих от Seeed и Microsoft — стартовый набор Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Набор оборудования Wio Terminal](../../translated_images/ru/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT для начинающих от Seeed и Microsoft — стартовый набор Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Набор оборудования Raspberry Pi Terminal](../../translated_images/ru/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Весь код устройств для Arduino написан на C++. Для выполнения всех заданий вам понадобится следующее:

### Оборудование Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Необязательно* — кабель USB-C или адаптер USB-A — USB-C. У Wio Terminal есть порт USB-C, а в комплекте поставляется кабель USB-C — USB-A. Если на вашем ПК или Mac есть только порты USB-C, понадобится кабель USB-C или адаптер USB-A — USB-C.

### Датчики и исполнительные устройства для Arduino

Они предназначены для использования с устройством Arduino Wio Terminal и не нужны для работы с Raspberry Pi.

* [ArduCam Mini 2MP Plus — OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Соединительные провода для макетной платы](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Наушники или другая колонка с разъёмом 3,5 мм либо динамик JST, например:
  * [Монофонический закрытый динамик — 2 Вт, 6 Ом](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Карта microSD объёмом не более 16 ГБ, а также адаптер для подключения карты SD к компьютеру, если в нём нет встроенного разъёма для карт. **ПРИМЕЧАНИЕ** — Wio Terminal поддерживает карты SD объёмом не более 16 ГБ и не работает с картами большей ёмкости.

## Raspberry Pi

Весь код устройств для Raspberry Pi написан на Python. Для выполнения всех заданий вам понадобится следующее:

### Оборудование Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Для заданий в этих уроках подойдут версии Pi 2B и новее. Если вы собираетесь запускать VS Code непосредственно на Pi, понадобится Pi 4 с оперативной памятью не менее 2 ГБ. Если вы будете подключаться к Pi удалённо, подойдёт любая версия Pi 2B или новее.
* Карта microSD (Можно приобрести наборы Raspberry Pi с картой microSD), а также адаптер для подключения карты SD к компьютеру, если в нём нет встроенного разъёма для карт.
* Блок питания USB (Можно приобрести наборы Raspberry Pi 4 с блоком питания). Для Raspberry Pi 4 нужен блок питания USB-C, а для более ранних устройств — блок питания micro-USB.

### Датчики и исполнительные устройства для Raspberry Pi

Они предназначены для использования с Raspberry Pi и не нужны для работы с устройством Arduino.

* [Базовая плата Grove Pi](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Модуль камеры Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Микрофон и динамик:

  Используйте один из следующих вариантов (или аналогичный):
  * Любой USB-микрофон вместе с USB-колонкой, колонку с кабелем-разъёмом 3,5 мм или аудиовыход HDMI, если Raspberry Pi подключён к монитору или телевизору с динамиками
  * Любую USB-гарнитуру со встроенным микрофоном
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) вместе с
    * наушниками или другой колонкой с разъёмом 3,5 мм либо динамиком JST, например:
    * [Монофонический закрытый динамик — 2 Вт, 6 Ом](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-спикерфон](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Датчик освещённости Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Кнопка Grove](https://www.seeedstudio.com/Grove-Button.html)

## Датчики и исполнительные устройства

Большинство необходимых датчиков и исполнительных устройств используются как в учебном курсе Arduino, так и в учебном курсе Raspberry Pi:

* [Светодиод Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) 2 шт.
* [Датчик влажности и температуры Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Ёмкостный датчик влажности почвы Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Реле Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS-модуль Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Датчик расстояния Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Дополнительное оборудование

В уроках об автоматическом поливе используется реле. При желании можно подключить его к водяному насосу с питанием от USB, используя перечисленное ниже оборудование.

* [Водяной насос на 6 В](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-терминал](https://www.adafruit.com/product/3628)
* Силиконовые трубки
* Красный и чёрный провода
* Маленькая плоская отвёртка

## Виртуальное оборудование

Для работы с виртуальным оборудованием будут предоставлены симуляторы датчиков и исполнительных устройств, реализованные на Python. В зависимости от доступности оборудования их можно запускать на обычном устройстве для разработки, например Mac или ПК, либо на Raspberry Pi, имитируя только то оборудование, которого у вас нет. Например, если у вас есть камера Raspberry Pi, но нет датчиков Grove, можно запустить на Pi код виртуального устройства и симулировать датчики Grove, используя при этом физическую камеру.

В виртуальном оборудовании будет использоваться [проект CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Для выполнения этих уроков вам понадобятся веб-камера, микрофон и устройство вывода звука, например колонки или наушники. Они могут быть встроенными или внешними; их необходимо настроить для работы с вашей операционной системой и сделать доступными для всех приложений.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->