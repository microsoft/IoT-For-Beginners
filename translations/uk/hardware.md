# Обладнання

Літера **T** в IoT означає **Things (речі)** і стосується пристроїв, які взаємодіють із навколишнім світом. Кожен проєкт ґрунтується на реальному обладнанні, доступному учням і ентузіастам. Залежно від особистих уподобань, знання мов програмування або вподобань, навчальних цілей і доступності ми пропонуємо два варіанти обладнання для IoT. Ми також надали версію «віртуального обладнання» для тих, хто не має доступу до обладнання або хоче дізнатися більше, перш ніж купувати його.

> 💁 Для виконання завдань не потрібно купувати обладнання для IoT. Усе можна зробити за допомогою віртуального обладнання для IoT.

Фізичні варіанти обладнання — Arduino або Raspberry Pi. Кожна платформа має свої переваги й недоліки, які розглядаються в одному з початкових уроків. Якщо ви ще не визначилися з апаратною платформою, перегляньте [другий урок першого проєкту](./1-getting-started/lessons/2-deeper-dive/README.md) щоб вирішити, яку платформу вам найцікавіше вивчати.

Конкретне обладнання було вибрано, щоб зменшити складність уроків і завдань. Хоча інше обладнання може працювати, ми не можемо гарантувати, що всі завдання підтримуватимуться на вашому пристрої без додаткового обладнання. Наприклад, багато пристроїв Arduino не мають Wi-Fi, потрібного для підключення до хмари. Wio Terminal було вибрано, оскільки він має вбудований Wi-Fi.

Також вам знадобляться кілька нетехнічних речей, як-от ґрунт або кімнатна рослина, а також фрукти чи овочі.

## Придбання наборів

![Логотип Seeed Studios](../../translated_images/uk/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios люб’язно підготувала все обладнання у вигляді зручних наборів для придбання:

### Arduino — Wio Terminal

**[IoT для початківців від Seeed і Microsoft — стартовий набір Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Комплект обладнання Wio Terminal](../../translated_images/uk/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT для початківців від Seeed і Microsoft — стартовий набір Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Комплект обладнання Raspberry Pi Terminal](../../translated_images/uk/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Увесь код для пристроїв Arduino написано на C++. Для виконання всіх завдань вам знадобиться таке:

### Обладнання Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Необов’язково* — кабель USB-C або адаптер USB-A — USB-C. Wio Terminal має порт USB-C і постачається з кабелем USB-C — USB-A. Якщо на вашому ПК або Mac є лише порти USB-C, вам знадобиться кабель USB-C або адаптер USB-A — USB-C.

### Датчики й виконавчі пристрої для Arduino

Вони призначені для використання з пристроєм Arduino Wio Terminal і не потрібні для Raspberry Pi.

* [ArduCam Mini 2MP Plus — OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [З’єднувальні дроти для макетної плати](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Навушники або інший динамік із роз’ємом 3,5 мм чи динамік JST, наприклад:
  * [Монофонічний корпусний динамік — 2 Вт, 6 Ом](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Карта microSD обсягом не більше 16 ГБ, а також пристрій для підключення карти SD до комп’ютера, якщо в ньому немає вбудованого зчитувача. **ПРИМІТКА** — Wio Terminal підтримує лише карти SD обсягом до 16 ГБ і не підтримує карти більшої місткості.

## Raspberry Pi

Увесь код для пристроїв Raspberry Pi написано на Python. Для виконання всіх завдань вам знадобиться таке:

### Обладнання Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Для завдань у цих уроках мають підійти версії Pi 2B і новіші. Якщо ви плануєте запускати VS Code безпосередньо на Pi, потрібен Pi 4 із принаймні 2 ГБ оперативної пам’яті. Якщо ви підключатиметеся до Pi віддалено, підійде будь-яка версія Pi 2B або новіша.
* Карта microSD (Можна придбати набори Raspberry Pi з картою microSD), а також пристроєм для підключення карти SD до комп’ютера, якщо в ньому немає вбудованого зчитувача.
* Блок живлення USB (Можна придбати набори Raspberry Pi 4 із блоком живлення). Для Raspberry Pi 4 потрібен блок живлення USB-C, а для старіших пристроїв — блок живлення micro-USB.

### Датчики й виконавчі пристрої для Raspberry Pi

Вони призначені для використання з Raspberry Pi і не потрібні для пристрою Arduino.

* [Базова плата Grove Pi](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Модуль камери Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Мікрофон і динамік:

  Використовуйте один із наведених варіантів (або аналог):
  * Будь-який USB-мікрофон разом із USB-динаміком або динаміком із кабелем із роз’ємом 3,5 мм; також можна використовувати аудіовихід HDMI, якщо Raspberry Pi підключено до монітора чи телевізора з динаміками
  * Будь-яку USB-гарнітуру з вбудованим мікрофоном
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) разом із
    * навушниками або іншим динаміком із роз’ємом 3,5 мм чи динаміком JST, наприклад:
    * [Монофонічний корпусний динамік — 2 Вт, 6 Ом](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB-спікерфон](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Датчик освітленості Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Кнопка Grove](https://www.seeedstudio.com/Grove-Button.html)

## Датчики й виконавчі пристрої

Більшість потрібних датчиків і виконавчих пристроїв використовуються в обох навчальних програмах — для Arduino і Raspberry Pi:

* [Світлодіод Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Датчик вологості й температури Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Ємнісний датчик вологості ґрунту Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Реле Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Датчик відстані Grove на основі часу прольоту](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Додаткове обладнання

Уроки з автоматичного поливання працюють із реле. За бажанням до цього реле можна під’єднати водяний насос із живленням від USB, використовуючи перелічене нижче обладнання.

* [Водяний насос на 6 В](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB-роз’єм](https://www.adafruit.com/product/3628)
* Силіконові трубки
* Червоний і чорний дроти
* Мала плоска викрутка

## Віртуальне обладнання

У варіанті з віртуальним обладнанням використовуються симулятори датчиків і виконавчих пристроїв, реалізовані на Python. Залежно від доступності обладнання ви можете запускати їх на своєму звичайному пристрої для розробки, наприклад Mac або ПК, чи на Raspberry Pi, симулюючи лише те обладнання, якого у вас немає. Наприклад, якщо у вас є камера Raspberry Pi, але немає датчиків Grove, ви зможете запустити код віртуального пристрою на Pi і симулювати датчики Grove, використовуючи фізичну камеру.

Для віртуального обладнання використовується [проєкт CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Для виконання цих уроків вам знадобляться вебкамера, мікрофон і пристрій виведення звуку, наприклад динаміки або навушники. Вони можуть бути вбудованими або зовнішніми; їх потрібно налаштувати для роботи з вашою операційною системою та забезпечити доступність для всіх програм.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->