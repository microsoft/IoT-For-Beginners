# التقاط صورة - Raspberry Pi

في هذا الجزء من الدرس، ستضيف مستشعر كاميرا إلى Raspberry Pi، وتقرأ الصور منه.

## الأجهزة

يحتاج Raspberry Pi إلى كاميرا.

الكاميرا التي ستستخدمها هي [وحدة كاميرا Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/). صُممت هذه الكاميرا للعمل مع Raspberry Pi، وتتصل عبر موصل مخصص على اللوحة.

> 💁 تستخدم هذه الكاميرا [واجهة التسلسل للكاميرا، وهو بروتوكول من تحالف واجهة معالج الأجهزة المحمولة](https://wikipedia.org/wiki/Camera_Serial_Interface)، ويُعرف باسم MIPI-CSI. وهو بروتوكول مخصص لإرسال الصور

## توصيل الكاميرا

يمكن توصيل الكاميرا بـ Raspberry Pi باستخدام كابل شريطي.

### المهمة - توصيل الكاميرا

![كاميرا Raspberry Pi](../../../../../translated_images/ar/pi-camera-module.4278753c31bd6e75.webp)

1. أوقف تشغيل Pi.

1. صِل الكابل الشريطي المرفق بالكاميرا بالكاميرا. للقيام بذلك، اسحب المشبك البلاستيكي الأسود في الحامل برفق حتى يخرج قليلًا، ثم أدخل الكابل في المقبس، بحيث يكون الجانب الأزرق بعيدًا عن العدسة، وتكون شرائح الدبابيس المعدنية باتجاه العدسة. بعد إدخاله بالكامل، أعد المشبك البلاستيكي الأسود إلى مكانه.

    يمكنك العثور على رسوم متحركة توضّح كيفية فتح المشبك وإدخال الكابل في [وثائق البدء باستخدام وحدة الكاميرا على Raspberry Pi](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![الكابل الشريطي مُدخل في وحدة الكاميرا](../../../../../translated_images/ar/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. أزل Grove Base Hat من Pi.

1. مرّر الكابل الشريطي عبر فتحة الكاميرا في Grove Base Hat. تأكد من أن الجانب الأزرق للكابل يتجه نحو المنافذ التناظرية الموسومة **A0**, **A1** إلخ.

    ![الكابل الشريطي المار عبر Grove Base Hat](../../../../../translated_images/ar/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. أدخل الكابل الشريطي في منفذ الكاميرا على Pi. ومرة أخرى، ارفع المشبك البلاستيكي الأسود، وأدخل الكابل، ثم أعد المشبك إلى مكانه. يجب أن يكون الجانب الأزرق من الكابل باتجاه منافذ USB وEthernet.

    ![الكابل الشريطي متصل بمقبس الكاميرا على Pi](../../../../../translated_images/ar/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. أعد تركيب Grove Base Hat

## برمجة الكاميرا

يمكن الآن برمجة Raspberry Pi لاستخدام الكاميرا باستخدام مكتبة Python [PiCamera](https://pypi.org/project/picamera/) .

### المهمة - تفعيل وضع الكاميرا القديمة

للأسف، مع إصدار Raspberry Pi OS Bullseye، تغيرت برمجيات الكاميرا المرفقة بنظام التشغيل، ما يعني أن PiCamera لم تعد تعمل افتراضيًا. يجري العمل على بديل يُسمى PiCamera2، لكنه ليس جاهزًا للاستخدام بعد.

في الوقت الحالي، يمكنك ضبط Pi على وضع الكاميرا القديمة للسماح لـ PiCamera بالعمل. كما أن مقبس الكاميرا معطل افتراضيًا، لكن تشغيل برمجيات الكاميرا القديمة يفعّل المقبس تلقائيًا.

1. شغّل Pi وانتظر حتى يبدأ التشغيل

1. شغّل VS Code مباشرةً على Pi، أو اتصل به باستخدام امتداد Remote SSH.

1. نفّذ الأوامر التالية من الطرفية:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    سيؤدي هذا إلى تبديل أحد الإعدادات لتمكين برمجيات الكاميرا القديمة، ثم إعادة تشغيل Pi لتفعيل هذا الإعداد.

1. انتظر حتى يُعاد تشغيل Pi، ثم شغّل VS Code مجددًا.

### المهمة - برمجة الكاميرا

برمج الجهاز.

1. من الطرفية، أنشئ مجلدًا جديدًا في `pi` الدليل الرئيسي للمستخدم باسم `fruit-quality-detector`. أنشئ ملفًا في هذا المجلد باسم `app.py`.

1. افتح هذا المجلد في VS Code

1. للتفاعل مع الكاميرا، يمكنك استخدام مكتبة Python المسماة PiCamera. ثبّت حزمة Pip الخاصة بها باستخدام الأمر التالي:

    ```sh
    pip3 install picamera
    ```

1. أضف الشيفرة التالية إلى ملف `app.py` :

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    تستورد هذه الشيفرة بعض المكتبات المطلوبة، بما في ذلك مكتبة `PiCamera` .

1. أضف الشيفرة التالية أدناه لتهيئة الكاميرا:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    تنشئ هذه الشيفرة كائن PiCamera وتضبط الدقة على 640x480. وعلى الرغم من دعم دقات أعلى (تصل إلى 3280x2464)فإن مصنّف الصور يعمل على صور أصغر بكثير (227x227) لذا لا حاجة إلى التقاط صور أكبر وإرسالها.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/ar/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    تستغرق الكاميرا بضع ثوانٍ لبدء التشغيل، لذا فإن `time.sleep(2)`

1. أضف الشيفرة التالية أدناه لالتقاط الصورة كبيانات ثنائية:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    تنشئ هذه الشيفرة كائنًا من النوع `BytesIO` لتخزين البيانات الثنائية. تُقرأ الصورة من الكاميرا كملف JPEG وتُخزّن في هذا الكائن. يحتوي هذا الكائن على مؤشر موضع لتحديد مكانه في البيانات، بحيث يمكن كتابة مزيد من البيانات في نهايتها عند الحاجة، لذا فإن السطر `image.seek(0)` يعيد هذا الموضع إلى البداية حتى يمكن قراءة جميع البيانات لاحقًا.

1. أضف أدناه الشيفرة التالية لحفظ الصورة في ملف:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    تفتح هذه الشيفرة ملفًا باسم `image.jpg` للكتابة، ثم تقرأ جميع البيانات من الكائن `BytesIO` وتكتبها في الملف.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. وجّه الكاميرا نحو شيء ما وشغّل هذه الشيفرة.

1. سيتم التقاط صورة وحفظها باسم `image.jpg` في المجلد الحالي. سترى هذا الملف في مستكشف VS Code. حدد الملف لعرض الصورة. إذا احتاجت إلى تدوير، فحدّث السطر `camera.rotation = 0` حسب الحاجة، ثم التقط صورة أخرى.

> 💁 يمكنك العثور على هذه الشيفرة في المجلد [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 نجح برنامج الكاميرا الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->