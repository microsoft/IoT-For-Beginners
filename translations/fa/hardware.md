# سخت‌افزار

حرفِ **T** در IoT به معنای **اشیا** است و به دستگاه‌هایی اشاره دارد که با دنیای اطرافمان تعامل دارند. هر پروژه بر پایهٔ سخت‌افزار واقعی‌ای است که دانش‌آموزان و علاقه‌مندان می‌توانند به آن دسترسی داشته باشند. بسته به ترجیحات شخصی، آشنایی یا علاقه به زبان‌های برنامه‌نویسی، اهداف یادگیری و دسترس‌پذیری، دو گزینهٔ سخت‌افزاری برای IoT داریم. همچنین نسخه‌ای از سخت‌افزار مجازی ارائه کرده‌ایم تا کسانی که به سخت‌افزار دسترسی ندارند یا می‌خواهند پیش از خرید اطلاعات بیشتری کسب کنند، بتوانند از آن استفاده کنند.

> 💁 برای تکمیل تمرین‌ها نیازی به خرید سخت‌افزار IoT ندارید. می‌توانید همه‌چیز را با استفاده از سخت‌افزار مجازی IoT انجام دهید.

گزینه‌های سخت‌افزاری فیزیکی Arduino و Raspberry Pi هستند. هر پلتفرم مزایا و معایب خاص خود را دارد و همهٔ آن‌ها در یکی از درس‌های آغازین بررسی شده‌اند. اگر هنوز دربارهٔ انتخاب پلتفرم سخت‌افزاری تصمیم نگرفته‌اید، می‌توانید برای تصمیم‌گیری دربارهٔ اینکه یادگیری کدام پلتفرم برایتان جالب‌تر است، [درس دومِ پروژهٔ نخست](./1-getting-started/lessons/2-deeper-dive/README.md) را مرور کنید.

سخت‌افزارهای مشخصی برای کاهش پیچیدگی درس‌ها و تمرین‌ها انتخاب شده‌اند. اگرچه ممکن است سخت‌افزارهای دیگری هم کار کنند، نمی‌توانیم تضمین کنیم که همهٔ تمرین‌ها بدون سخت‌افزار اضافی روی دستگاه شما اجرا شوند. برای مثال، بسیاری از دستگاه‌های Arduino وای‌فای ندارند؛ درحالی‌که برای اتصال به فضای ابری به آن نیاز است. ترمینال Wio انتخاب شد چون وای‌فای داخلی دارد.

همچنین به چند وسیلهٔ غیرتخصصی مانند خاک یا گلدان و میوه یا سبزیجات نیاز دارید.

## خرید کیت‌ها

![لوگوی Seeed Studios](../../translated_images/fa/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios لطف کرده و همهٔ سخت‌افزارها را در قالب کیت‌هایی با خرید آسان عرضه کرده است:

### Arduino - Wio Terminal

**[IoT برای مبتدیان با Seeed و Microsoft - کیت آغازین Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![کیت سخت‌افزاری Wio Terminal](../../translated_images/fa/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT برای مبتدیان با Seeed و Microsoft - کیت آغازین Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![کیت سخت‌افزاری Raspberry Pi Terminal](../../translated_images/fa/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

همهٔ کدهای دستگاه برای Arduino با C++ نوشته شده‌اند. برای تکمیل همهٔ تمرین‌ها به موارد زیر نیاز دارید:

### سخت‌افزار Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *اختیاری* - کابل USB-C یا مبدل USB-A به USB-C. Wio Terminal درگاه USB-C دارد و همراه آن یک کابل USB-C به USB-A ارائه می‌شود. اگر رایانهٔ PC یا Mac شما فقط درگاه USB-C دارد، به یک کابل USB-C یا مبدل USB-A به USB-C نیاز دارید.

### حسگرها و عملگرهای مخصوص Arduino

این موارد مخصوص استفاده از دستگاه Arduino مدل Wio Terminal هستند و برای استفاده از Raspberry Pi کاربردی ندارند.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [سیم‌های جامپر بردبورد](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* هدفون یا بلندگوی دیگری با جک 3.5 میلی‌متری، یا بلندگوی JST مانند:
  * [بلندگوی محصور تک‌کاناله - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* کارت microSD با ظرفیت 16GB یا کمتر، به‌همراه رابطی برای اتصال کارت SD به رایانه‌تان، اگر رایانه‌تان درگاه داخلی ندارد. **توجه** - Wio Terminal فقط از کارت‌های SD تا ظرفیت 16GB پشتیبانی می‌کند و از ظرفیت‌های بالاتر پشتیبانی نمی‌کند.

## Raspberry Pi

همهٔ کدهای دستگاه برای Raspberry Pi با Python نوشته شده‌اند. برای تکمیل همهٔ تمرین‌ها به موارد زیر نیاز دارید:

### سخت‌افزار Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 نسخه‌های Pi 2B و بالاتر باید با تمرین‌های این درس‌ها کار کنند. اگر قصد دارید VS Code را مستقیماً روی Pi اجرا کنید، به Pi 4 با 2GB یا بیشتر RAM نیاز دارید. اگر قرار است از راه دور به Pi دسترسی داشته باشید، هر Pi 2B یا بالاتر کار خواهد کرد.
* کارت microSD (می‌توانید کیت‌های Raspberry Pi را تهیه کنید که همراهشان کارت microSD ارائه می‌شود)، به‌همراه رابطی برای اتصال کارت SD به رایانه‌تان، اگر رایانه‌تان درگاه داخلی ندارد.
* منبع تغذیهٔ USB (می‌توانید کیت‌های Raspberry Pi 4 را تهیه کنید که همراهشان منبع تغذیه ارائه می‌شود). اگر از Raspberry Pi 4 استفاده می‌کنید، به منبع تغذیهٔ USB-C نیاز دارید؛ دستگاه‌های قدیمی‌تر به منبع تغذیهٔ micro-USB نیاز دارند.

### حسگرها و عملگرهای مخصوص Raspberry Pi

این موارد مخصوص استفاده از Raspberry Pi هستند و برای استفاده از دستگاه Arduino کاربردی ندارند.

* [کلاهک پایهٔ Grove Pi](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [ماژول دوربین Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* میکروفون و بلندگو:

  از یکی از موارد زیر استفاده کنید (یا معادل آن):
  * هر میکروفون USB همراه با هر بلندگوی USB، یا بلندگویی با کابل جک 3.5 میلی‌متری؛ یا خروجی صدای HDMI، اگر Raspberry Pi شما به نمایشگر یا تلویزیونی با بلندگو وصل است
  * هر هدست USB با میکروفون داخلی
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) به‌همراه
    * هدفون یا بلندگوی دیگری با جک 3.5 میلی‌متری، یا بلندگوی JST مانند:
    * [بلندگوی محصور تک‌کاناله - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [بلندگوی USB‌دار با میکروفون](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [حسگر نور Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [دکمهٔ Grove](https://www.seeedstudio.com/Grove-Button.html)

## حسگرها و عملگرها

بیشتر حسگرها و عملگرهای موردنیاز در مسیرهای یادگیری Arduino و Raspberry Pi مشترک هستند:

* [LED ‏Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [حسگر رطوبت و دمای Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [حسگر خازنی رطوبت خاک Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [رلهٔ Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS ‏Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [حسگر فاصله‌سنج زمان پرواز Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## سخت‌افزار اختیاری

درس‌های آبیاری خودکار با استفاده از یک رله کار می‌کنند. در صورت تمایل، می‌توانید این رله را با سخت‌افزارهای فهرست‌شده در زیر به یک پمپ آب USB وصل کنید.

* [پمپ آب 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [ترمینال USB](https://www.adafruit.com/product/3628)
* لوله‌های سیلیکونی
* سیم‌های قرمز و سیاه
* پیچ‌گوشتی دوسوی کوچک

## سخت‌افزار مجازی

در مسیر سخت‌افزار مجازی، شبیه‌سازهایی برای حسگرها و عملگرها که با Python پیاده‌سازی شده‌اند در اختیارتان قرار می‌گیرند. بسته به سخت‌افزاری که در دسترس دارید، می‌توانید آن را روی دستگاه معمول توسعهٔ خود، مانند Mac یا PC اجرا کنید؛ یا آن را روی Raspberry Pi اجرا کرده و فقط سخت‌افزاری را شبیه‌سازی کنید که در اختیار ندارید. برای مثال، اگر دوربین Raspberry Pi را دارید اما حسگرهای Grove را ندارید، می‌توانید کد دستگاه مجازی را روی Pi اجرا کنید و حسگرهای Grove را شبیه‌سازی کنید، اما از دوربین فیزیکی استفاده کنید.

سخت‌افزار مجازی از [پروژهٔ CounterFit](https://github.com/CounterFit-IoT/CounterFit).

برای تکمیل این درس‌ها به وب‌کم، میکروفون و خروجی صدا، مانند بلندگو یا هدفون، نیاز دارید. این موارد می‌توانند داخلی یا خارجی باشند و باید طوری پیکربندی شوند که با سیستم‌عامل شما کار کنند و از همهٔ برنامه‌ها در دسترس باشند.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->