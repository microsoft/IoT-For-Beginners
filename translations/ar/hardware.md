# الأجهزة

إنّ **T** في IoT تعني **الأشياء** وتشير إلى الأجهزة التي تتفاعل مع العالم من حولنا. يعتمد كل مشروع على أجهزة حقيقية متاحة للطلاب والهواة. لدينا خياران من أجهزة إنترنت الأشياء للاستخدام، حسب التفضيلات الشخصية، ومعرفة لغات البرمجة أو تفضيلاتها، وأهداف التعلّم ومدى التوفر. كما وفرنا إصدارًا من «الأجهزة الافتراضية» لمن لا يملكون أجهزة فعلية، أو يرغبون في معرفة المزيد قبل الالتزام بالشراء.

> 💁 لست بحاجة إلى شراء أي أجهزة إنترنت أشياء لإكمال المهام. يمكنك إنجاز كل شيء باستخدام أجهزة إنترنت الأشياء الافتراضية.

خيارات الأجهزة الفعلية هي Arduino أو Raspberry Pi. لكل منصة مزاياها وعيوبها، وقد تناولناها جميعًا في أحد الدروس التمهيدية. إذا لم تكن قد قررت بعد أي منصة أجهزة ستستخدم، فيمكنك مراجعة [الدرس الثاني من المشروع الأول](./1-getting-started/lessons/2-deeper-dive/README.md) لتحديد منصة الأجهزة التي تهمك أكثر للتعلّم.

اختيرت الأجهزة المحددة لتقليل تعقيد الدروس والمهام. قد تعمل أجهزة أخرى، لكن لا يمكننا ضمان دعم جهازك لجميع المهام دون أجهزة إضافية. على سبيل المثال، لا تتضمن كثير من أجهزة Arduino اتصال WiFi، اللازم للاتصال بالسحابة؛ وقد اختيرت وحدة Wio Terminal لأنها تتضمن WiFi.

ستحتاج أيضًا إلى بعض الأغراض غير التقنية، مثل التربة أو نبتة في أصيص، وفاكهة أو خضروات.

## شراء المجموعات

![شعار Seeed Studios](../../translated_images/ar/seeed-logo.74732b6b482b6e8e.webp)

أتاحت Seeed Studios، مشكورةً، جميع الأجهزة في مجموعات سهلة الشراء:

### Arduino - Wio Terminal

**[إنترنت الأشياء للمبتدئين من Seeed وMicrosoft - مجموعة البدء Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![مجموعة أجهزة Wio Terminal](../../translated_images/ar/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[إنترنت الأشياء للمبتدئين من Seeed وMicrosoft - مجموعة البدء Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![مجموعة أجهزة Raspberry Pi Terminal](../../translated_images/ar/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

كُتب كل رمز الأجهزة الخاص بـ Arduino بلغة C++. لإكمال جميع المهام، ستحتاج إلى ما يلي:

### أجهزة Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *اختياري* - كابل USB-C أو محوّل USB-A إلى USB-C. يحتوي Wio Terminal على منفذ USB-C ويأتي مع كابل USB-C إلى USB-A. إذا كان جهاز الكمبيوتر الشخصي أو Mac لا يحتوي إلا على منافذ USB-C، فستحتاج إلى كابل USB-C أو محوّل USB-A إلى USB-C.

### المستشعرات والمشغلات الخاصة بـ Arduino

هذه العناصر خاصة باستخدام جهاز Arduino Wio Terminal، ولا تلزم عند استخدام Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [أسلاك توصيل للوحة التجارب](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* سماعات رأس أو مكبر صوت آخر بمقبس 3.5mm، أو مكبر صوت JST مثل:
  * [مكبر صوت أحادي مغلق - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* بطاقة microSD بسعة 16GB أو أقل، إلى جانب موصل لاستخدام بطاقة SD مع جهاز الكمبيوتر إذا لم يكن يحتوي على واحد مدمج. **ملاحظة** - يدعم Wio Terminal بطاقات SD حتى سعة 16GB فقط، ولا يدعم السعات الأكبر.

## Raspberry Pi

كُتب كل رمز الأجهزة الخاص بـ Raspberry Pi بلغة Python. لإكمال جميع المهام، ستحتاج إلى ما يلي:

### أجهزة Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 ينبغي أن تعمل الإصدارات بدءًا من Pi 2B وما بعده مع المهام الواردة في هذه الدروس. إذا كنت تخطط لتشغيل VS Code مباشرةً على Pi، فستحتاج إلى Pi 4 بذاكرة وصول عشوائي (RAM) سعتها 2GB أو أكثر. أما إذا كنت ستتصل بـ Pi عن بُعد، فسيعمل أي إصدار بدءًا من Pi 2B وما بعده.
* بطاقة microSD (يمكنك الحصول على مجموعات Raspberry Pi تأتي مع بطاقة microSD)، إلى جانب موصل لاستخدام بطاقة SD مع جهاز الكمبيوتر إذا لم يكن يحتوي على واحد مدمج.
* مزود طاقة USB (يمكنك الحصول على مجموعات Raspberry Pi 4 تأتي مع مزود طاقة). إذا كنت تستخدم Raspberry Pi 4، فستحتاج إلى مزود طاقة USB-C؛ أما الأجهزة الأقدم فتحتاج إلى مزود طاقة micro-USB.

### المستشعرات والمشغلات الخاصة بـ Raspberry Pi

هذه العناصر خاصة باستخدام Raspberry Pi، ولا تلزم عند استخدام جهاز Arduino.

* [قاعدة Grove Pi HAT](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [وحدة كاميرا Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* ميكروفون ومكبر صوت:

  استخدم أحد الخيارات التالية (أو ما يعادله):
  * أي ميكروفون USB مع أي مكبر صوت USB، أو مكبر صوت بكابل مقبس 3.5mm، أو استخدم إخراج الصوت عبر HDMI إذا كان Raspberry Pi متصلًا بشاشة أو تلفاز مزود بمكبرات صوت
  * أي سماعة رأس USB مزودة بميكروفون مدمج
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) مع
    * سماعات رأس أو مكبر صوت آخر بمقبس 3.5mm، أو مكبر صوت JST مثل:
    * [مكبر صوت أحادي مغلق - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [مكبر صوت USB ومجموعة ميكروفون](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [مستشعر Grove للضوء](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [زر Grove](https://www.seeedstudio.com/Grove-Button.html)

## المستشعرات والمشغلات

تُستخدم معظم المستشعرات والمشغلات المطلوبة في مساري التعلّم الخاصين بـ Arduino وRaspberry Pi:

* [مصباح LED من Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) × 2
* [مستشعر Grove للرطوبة ودرجة الحرارة](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [مستشعر Grove السعوي لرطوبة التربة](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [مرحل Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [نظام تحديد المواقع GPS من Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [مستشعر Grove لقياس المسافة بزمن الرحلة](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## أجهزة اختيارية

تعمل دروس الري الآلي باستخدام مرحل. ويمكنك، كخيار إضافي، توصيل هذا المرحل بمضخة مياه تعمل عبر USB باستخدام الأجهزة المدرجة أدناه.

* [مضخة مياه 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [طرفية USB](https://www.adafruit.com/product/3628)
* أنابيب سيليكون
* أسلاك حمراء وسوداء
* مفك صغير مسطح الرأس

## الأجهزة الافتراضية

يوفر مسار الأجهزة الافتراضية محاكيات للمستشعرات والمشغلات، مطبّقة بلغة Python. وبحسب الأجهزة المتاحة لديك، يمكنك تشغيلها على جهازك المعتاد للتطوير، مثل Mac أو الكمبيوتر الشخصي، أو تشغيلها على Raspberry Pi ومحاكاة الأجهزة التي لا تملكها فقط. على سبيل المثال، إذا كانت لديك كاميرا Raspberry Pi ولكنك لا تملك مستشعرات Grove، فستتمكن من تشغيل رمز الجهاز الافتراضي على Pi ومحاكاة مستشعرات Grove مع استخدام كاميرا فعلية.

ستستخدم الأجهزة الافتراضية [مشروع CounterFit](https://github.com/CounterFit-IoT/CounterFit).

لإكمال هذه الدروس، ستحتاج إلى كاميرا ويب وميكروفون ومخرج صوت، مثل مكبرات الصوت أو سماعات الرأس. قد تكون هذه الأجهزة مدمجة أو خارجية، ويجب إعدادها لتعمل مع نظام التشغيل لديك وإتاحتها للاستخدام من جميع التطبيقات.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->