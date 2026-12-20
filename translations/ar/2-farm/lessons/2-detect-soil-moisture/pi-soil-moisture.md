# قياس رطوبة التربة - Raspberry Pi

في هذا الجزء من الدرس، ستضيف مستشعرًا سعويًا لرطوبة التربة إلى Raspberry Pi، وستقرأ القيم الصادرة عنه.

## الأجهزة

يحتاج Raspberry Pi إلى مستشعر سعوي لرطوبة التربة.

المستشعر الذي ستستخدمه هو [مستشعر سعوي لرطوبة التربة](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)، وهو يقيس رطوبة التربة من خلال اكتشاف سعتها الكهربائية، وهي خاصية تتغير مع تغير رطوبة التربة. كلما زادت رطوبة التربة، انخفض الجهد.

هذا مستشعر تناظري، لذا يستخدم دبوسًا تناظريًا ومحوّل ADC بدقة 10 بت في Grove Base Hat على Pi لتحويل الجهد إلى إشارة رقمية من 1 إلى 1,023. ثم تُرسل عبر I<sup>2</sup>C من خلال دبابيس GPIO على Pi.

### توصيل مستشعر رطوبة التربة

يمكن توصيل مستشعر رطوبة التربة من Grove بـ Raspberry Pi.

#### مهمة - توصيل مستشعر رطوبة التربة

وصّل مستشعر رطوبة التربة.

![مستشعر رطوبة التربة من Grove](../../../../../translated_images/ar/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. أدخل أحد طرفي كابل Grove في المقبس الموجود على مستشعر رطوبة التربة. لا يمكن إدخاله إلا باتجاه واحد.

1. أثناء إيقاف تشغيل Raspberry Pi، وصّل الطرف الآخر من كابل Grove بالمقبس التناظري الذي يحمل العلامة **A0** على Grove Base Hat المتصل بـ Pi. هذا المقبس هو الثاني من اليمين، في صف المقابس المجاور لدبابيس GPIO.

![مستشعر رطوبة التربة من Grove موصول بمقبس A0](../../../../../translated_images/ar/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. أدخل مستشعر رطوبة التربة في التربة. عليه «خط لأقصى موضع» — وهو خط أبيض يمتد عبر المستشعر. أدخل المستشعر حتى هذا الخط، ولكن لا تتجاوزه.

![مستشعر رطوبة التربة من Grove في التربة](../../../../../translated_images/ar/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## برمجة مستشعر رطوبة التربة

يمكن الآن برمجة Raspberry Pi لاستخدام مستشعر رطوبة التربة المتصل به.

### مهمة - برمجة مستشعر رطوبة التربة

برمج الجهاز.

1. شغّل Pi وانتظر حتى يبدأ التشغيل

1. شغّل VS Code مباشرةً على Pi، أو اتصل به باستخدام إضافة Remote SSH.

    > ⚠️ يمكنك الرجوع إلى [تعليمات إعداد VS Code وتشغيله في الدرس 1 من nightlight عند الحاجة](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. من الوحدة الطرفية، أنشئ مجلدًا جديدًا في `pi` الدليل الرئيسي للمستخدم باسم `soil-moisture-sensor`. أنشئ ملفًا في هذا المجلد باسم `app.py`.

1. افتح هذا المجلد في VS Code

1. أضف التعليمة البرمجية التالية إلى ملف `app.py` لاستيراد بعض المكتبات المطلوبة:

    ```python
    import time
    from grove.adc import ADC
    ```

    تعليمة `import time` تستورد `time` الوحدة التي ستُستخدم لاحقًا في هذا التكليف.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. أضف التعليمة البرمجية التالية أسفل ذلك لإنشاء مثيل من الفئة `ADC` :

    ```python
    adc = ADC()
    ```

1. أضف حلقة لا نهائية تقرأ من محوّل ADC هذا على الدبوس A0، وتكتب النتيجة في وحدة التحكم. ويمكن للحلقة بعد ذلك الانتظار 10 ثوانٍ بين القراءات.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. شغّل تطبيق Python. ستظهر قياسات رطوبة التربة في وحدة التحكم. أضف بعض الماء إلى التربة، أو أخرج المستشعر منها، ولاحظ تغير القيمة.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    في المخرجات النموذجية أعلاه، يمكنك رؤية انخفاض الجهد عند إضافة الماء.

> 💁 يمكنك العثور على هذا الرمز في مجلد [الرمز/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 نجح برنامج مستشعر رطوبة التربة!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->