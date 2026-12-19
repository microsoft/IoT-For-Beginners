# ہارڈویئر

IoT میں **T** سے مراد **Things** ہیں، اور اس سے مراد ایسے آلات ہیں جو ہمارے اردگرد کی دنیا کے ساتھ تعامل کرتے ہیں۔ ہر پروجیکٹ حقیقی دنیا کے ہارڈویئر پر مبنی ہے جو طلبہ اور شوقین افراد کے لیے دستیاب ہے۔ ذاتی ترجیح، پروگرامنگ زبان کے علم یا پسند، سیکھنے کے اہداف اور دستیابی کے مطابق ہمارے پاس استعمال کے لیے IoT ہارڈویئر کے دو انتخاب ہیں۔ ہم نے اُن لوگوں کے لیے ایک ’ورچوئل ہارڈویئر‘ ورژن بھی فراہم کیا ہے جن کے پاس ہارڈویئر تک رسائی نہیں ہے، یا جو خریدنے کا فیصلہ کرنے سے پہلے مزید سیکھنا چاہتے ہیں۔

> 💁 اسائنمنٹس مکمل کرنے کے لیے آپ کو کوئی IoT ہارڈویئر خریدنے کی ضرورت نہیں ہے۔ آپ ورچوئل IoT ہارڈویئر استعمال کرکے سب کچھ کر سکتے ہیں۔

فزیکل ہارڈویئر کے انتخاب Arduino یا Raspberry Pi ہیں۔ ہر پلیٹ فارم کے اپنے فوائد اور نقصانات ہیں، اور ان سب کا احاطہ ابتدائی اسباق میں سے ایک میں کیا گیا ہے۔ اگر آپ نے ابھی تک ہارڈویئر پلیٹ فارم کا فیصلہ نہیں کیا ہے، تو آپ یہ دیکھ سکتے ہیں [پہلے پروجیکٹ کا دوسرا سبق](./1-getting-started/lessons/2-deeper-dive/README.md) یہ فیصلہ کرنے کے لیے کہ آپ کس ہارڈویئر پلیٹ فارم کے بارے میں سیکھنے میں زیادہ دلچسپی رکھتے ہیں۔

مخصوص ہارڈویئر کا انتخاب اس لیے کیا گیا تاکہ اسباق اور اسائنمنٹس کی پیچیدگی کم کی جا سکے۔ اگرچہ دوسرے ہارڈویئر بھی کام کر سکتے ہیں، لیکن ہم اس بات کی ضمانت نہیں دے سکتے کہ اضافی ہارڈویئر کے بغیر تمام اسائنمنٹس آپ کے آلے پر چلیں گی۔ مثال کے طور پر، Arduino کے بہت سے آلات میں WiFi نہیں ہوتا، جو کلاؤڈ سے جڑنے کے لیے ضروری ہے۔ Wio terminal کا انتخاب اس لیے کیا گیا کیونکہ اس میں WiFi پہلے سے موجود ہے۔

آپ کو چند غیر تکنیکی چیزوں کی بھی ضرورت ہوگی، مثلاً مٹی یا گملے میں لگا پودا، اور پھل یا سبزیاں۔

## کٹس خریدیں

![Seeed Studios کا لوگو](../../translated_images/ur/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios نے نہایت مہربانی سے تمام ہارڈویئر آسانی سے خریدی جا سکنے والی کٹس کی صورت میں دستیاب کرایا ہے:

### Arduino - Wio Terminal

**[Seeed اور Microsoft کے ساتھ مبتدیوں کے لیے IoT - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal ہارڈویئر کٹ](../../translated_images/ur/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed اور Microsoft کے ساتھ مبتدیوں کے لیے IoT - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal ہارڈویئر کٹ](../../translated_images/ur/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino کے لیے تمام ڈیوائس کوڈ C++ میں ہے۔ تمام اسائنمنٹس مکمل کرنے کے لیے آپ کو درج ذیل چیزوں کی ضرورت ہوگی:

### Arduino ہارڈویئر

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *اختیاری* - USB-C کیبل یا USB-A سے USB-C اڈاپٹر۔ Wio terminal میں USB-C پورٹ ہے اور اس کے ساتھ USB-C سے USB-A کیبل آتی ہے۔ اگر آپ کے PC یا Mac میں صرف USB-C پورٹس ہیں تو آپ کو USB-C کیبل یا USB-A سے USB-C اڈاپٹر درکار ہوگا۔

### Arduino کے لیے مخصوص سینسرز اور ایکچیویٹرز

یہ Wio terminal Arduino آلے کے استعمال کے لیے مخصوص ہیں، اور Raspberry Pi کے استعمال سے متعلق نہیں ہیں۔

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [بریڈ بورڈ جمپر تاریں](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 3.5mm جیک والے ہیڈفون یا کوئی دوسرا اسپیکر، یا JST اسپیکر، مثلاً:
  * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB یا اس سے کم گنجائش والا microSD Card، اور اگر آپ کے کمپیوٹر میں SD کارڈ استعمال کرنے کے لیے بلٹ اِن کنیکٹر نہیں ہے تو اسے استعمال کرنے کے لیے ایک کنیکٹر۔ **نوٹ** - Wio Terminal صرف 16GB تک کے SD کارڈز کو سپورٹ کرتا ہے، اس سے زیادہ گنجائش والے کارڈز کو نہیں۔

## Raspberry Pi

Raspberry Pi کے لیے تمام ڈیوائس کوڈ Python میں ہے۔ تمام اسائنمنٹس مکمل کرنے کے لیے آپ کو درج ذیل چیزوں کی ضرورت ہوگی:

### Raspberry Pi ہارڈویئر

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B اور اس کے بعد کے ورژنز کو ان اسباق کی اسائنمنٹس کے ساتھ کام کرنا چاہیے۔ اگر آپ VS Code کو براہِ راست Pi پر چلانے کا ارادہ رکھتے ہیں، تو کم از کم 2GB RAM والا Pi 4 درکار ہے۔ اگر آپ Pi تک دور سے رسائی حاصل کریں گے تو Pi 2B یا اس کے بعد کا کوئی بھی ماڈل کام کرے گا۔
* microSD Card (آپ Raspberry Pi کٹس حاصل کر سکتے ہیں جن کے ساتھ microSD Card آتا ہے)، اور اگر آپ کے کمپیوٹر میں SD کارڈ استعمال کرنے کے لیے بلٹ اِن کنیکٹر نہیں ہے تو اسے استعمال کرنے کے لیے ایک کنیکٹر بھی۔
* USB پاور سپلائی (آپ Raspberry Pi 4 کٹس حاصل کر سکتے ہیں جن کے ساتھ پاور سپلائی آتی ہے). اگر آپ Raspberry Pi 4 استعمال کر رہے ہیں تو آپ کو USB-C پاور سپلائی درکار ہے، جبکہ پرانے آلات کے لیے micro-USB پاور سپلائی چاہیے۔

### Raspberry Pi کے لیے مخصوص سینسرز اور ایکچیویٹرز

یہ Raspberry Pi کے استعمال کے لیے مخصوص ہیں، اور Arduino آلے کے استعمال سے متعلق نہیں ہیں۔

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi Camera module](https://www.raspberrypi.org/products/camera-module-v2/)
* مائیکروفون اور اسپیکر:

  درج ذیل میں سے کوئی ایک استعمال کریں (یا اس کے مساوی):
  * کوئی بھی USB مائیکروفون، USB اسپیکر یا 3.5mm جیک والی کیبل کا اسپیکر، یا اگر آپ کا Raspberry Pi اسپیکرز والے مانیٹر یا ٹی وی سے منسلک ہے تو HDMI آڈیو آؤٹ پٹ
  * کوئی بھی ایسا USB ہیڈسیٹ جس میں مائیکروفون بلٹ اِن ہو
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) کے ساتھ
    * 3.5mm جیک والے ہیڈفون یا کوئی دوسرا اسپیکر، یا JST اسپیکر، مثلاً:
    * [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB Speakerphone](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove Light sensor](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove button](https://www.seeedstudio.com/Grove-Button.html)

## سینسرز اور ایکچیویٹرز

درکار زیادہ تر سینسرز اور ایکچیویٹرز Arduino اور Raspberry Pi، دونوں کے تعلیمی راستوں میں استعمال ہوتے ہیں:

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [Grove humidity and temperature sensor](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove capacitive soil moisture sensor](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove Time of flight Distance Sensor](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## اختیاری ہارڈویئر

خودکار آب پاشی کے اسباق ریلے کے ذریعے کام کرتے ہیں۔ اختیاری طور پر، آپ نیچے دیے گئے ہارڈویئر کا استعمال کرتے ہوئے اس ریلے کو USB سے چلنے والے واٹر پمپ سے جوڑ سکتے ہیں۔

* [6V واٹر پمپ](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB ٹرمینل](https://www.adafruit.com/product/3628)
* سلیکون پائپ
* سرخ اور سیاہ تاریں
* چھوٹا فلیٹ ہیڈ اسکریو ڈرایور

## ورچوئل ہارڈویئر

ورچوئل ہارڈویئر کے راستے میں Python میں بنائے گئے سینسرز اور ایکچیویٹرز کے سمیولیٹر فراہم کیے جائیں گے۔ آپ کے ہارڈویئر کی دستیابی کے مطابق، آپ اسے اپنے عام ڈیولپمنٹ آلے، مثلاً Mac یا PC پر چلا سکتے ہیں، یا اسے Raspberry Pi پر چلا کر صرف اُس ہارڈویئر کی نقل کر سکتے ہیں جو آپ کے پاس نہیں ہے۔ مثال کے طور پر، اگر آپ کے پاس Raspberry Pi camera ہے لیکن Grove sensors نہیں ہیں، تو آپ اپنے Pi پر ورچوئل ڈیوائس کوڈ چلا کر Grove sensors کی نقل کر سکیں گے، اور فزیکل کیمرہ استعمال کر سکیں گے۔

ورچوئل ہارڈویئر میں [CounterFit project](https://github.com/CounterFit-IoT/CounterFit).

ان اسباق کو مکمل کرنے کے لیے آپ کو ویب کیم، مائیکروفون اور آڈیو آؤٹ پٹ، مثلاً اسپیکرز یا ہیڈفونز، کی ضرورت ہوگی۔ یہ آلات بلٹ اِن یا بیرونی ہو سکتے ہیں، اور انہیں آپ کے آپریٹنگ سسٹم کے ساتھ کام کرنے کے لیے ترتیب دیا جانا چاہیے اور تمام ایپلیکیشنز میں استعمال کے لیے دستیاب ہونا چاہیے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->