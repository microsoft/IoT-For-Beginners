# إنشاء مصباح ليلي - عتاد إنترنت الأشياء الافتراضي

في هذا الجزء من الدرس، ستضيف LED إلى جهاز إنترنت الأشياء الافتراضي وتستخدمه لإنشاء مصباح ليلي.

## العتاد الافتراضي

يحتاج المصباح الليلي إلى مشغّل واحد، يُنشأ في تطبيق CounterFit.

المشغّل هو **LED**. في جهاز إنترنت الأشياء المادي، سيكون [صمامًا ثنائيًا باعثًا للضوء](https://wikipedia.org/wiki/Light-emitting_diode) يصدر الضوء عند مرور التيار فيه. هذا مشغّل رقمي له حالتان: التشغيل والإيقاف. يؤدي إرسال القيمة 1 إلى تشغيل LED، بينما يؤدي إرسال القيمة 0 إلى إيقافه.

منطق المصباح الليلي بالرمز الكاذب هو:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### إضافة المشغّل إلى CounterFit

لاستخدام LED افتراضي، تحتاج إلى إضافته إلى تطبيق CounterFit

#### المهمة - إضافة المشغّل إلى CounterFit

أضف LED إلى تطبيق CounterFit.

1. تأكد من تشغيل تطبيق الويب CounterFit من الجزء السابق من هذا التكليف. وإذا لم يكن قيد التشغيل، فابدأه وأعد إضافة مستشعر الضوء.

1. أنشئ LED:

    1. في مربع *إنشاء مشغّل* ضمن جزء *المشغّلات* افتح القائمة المنسدلة الخاصة بمربع *نوع المشغّل* وحدد *LED*.

    1. اضبط *الدبوس* على *5*

    1. حدد الزر **إضافة** لإنشاء LED على الدبوس 5

    ![إعدادات LED](../../../../../translated_images/ar/counterfit-create-led.ba9db1c9b8c622a6.webp)

    سيتم إنشاء LED وسيظهر في قائمة المشغّلات.

    ![تم إنشاء LED](../../../../../translated_images/ar/counterfit-led.c0ab02de6d256ad8.webp)

    بعد إنشاء LED، يمكنك تغيير اللون باستخدام *اللون* منتقي. حدد **تعيين** لتغيير اللون بعد تحديده.

### برمجة المصباح الليلي

يمكنك الآن برمجة المصباح الليلي باستخدام مستشعر الضوء وLED في CounterFit.

#### المهمة - برمجة المصباح الليلي

برمج المصباح الليلي.

1. افتح مشروع المصباح الليلي في VS Code الذي أنشأته في الجزء السابق من هذا التكليف. أوقف الطرفية وأنشئها من جديد للتأكد من تشغيلها باستخدام البيئة الافتراضية عند الحاجة.

1. افتح `app.py` الملف

1. أضف التعليمة البرمجية التالية إلى `app.py` الملف `import` سطرًا.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    العبارة `from counterfit_shims_grove.grove_led import GroveLed` البرمجية `GroveLed` من مكتبات Python الوسيطة لـ CounterFit Grove. تحتوي هذه المكتبة على تعليمات برمجية للتفاعل مع LED أُنشئ في تطبيق CounterFit.

1. أضف التعليمة البرمجية التالية بعد `light_sensor` التصريح لإنشاء مثيل من الصنف الذي يدير LED:

    ```python
    led = GroveLed(5)
    ```

    السطر `led = GroveLed(5)` ينشئ مثيلًا من الصنف `GroveLed` الذي يتصل بالدبوس **5** - دبوس CounterFit Grove المتصل به LED.

1. أضف تحققًا داخل حلقة `while` وقبل `time.sleep` للتحقق من مستويات الضوء وتشغيل LED أو إيقافه:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    يتحقق هذا الرمز من قيمة `light` إذا كانت أقل من 300، فإنه يستدعي `on` التابعة للصنف `GroveLed` التي ترسل قيمة رقمية مقدارها 1 إلى LED لتشغيله. وإذا كانت قيمة الضوء أكبر من 300 أو مساوية لها، فإنه يستدعي `off` التي ترسل قيمة رقمية مقدارها 0 إلى LED لإيقافه.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. من طرفية VS Code، نفّذ ما يلي لتشغيل تطبيق Python:

    ```sh
    python3 app.py
    ```

    ستُعرض قيم الضوء في وحدة التحكم.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. غيّر *القيمة* أو إعدادات *العشوائي* لتغيير مستوى الضوء إلى ما فوق 300 أو ما دونه. سيُشغّل LED ويُطفأ.

![تشغيل LED في تطبيق CounterFit وإيقافه مع تغير مستوى الضوء](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 يمكنك العثور على هذا الرمز في المجلد [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 نجح برنامج المصباح الليلي!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->