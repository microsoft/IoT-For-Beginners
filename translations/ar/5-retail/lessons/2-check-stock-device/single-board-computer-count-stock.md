# عدّ المخزون من جهاز إنترنت الأشياء - أجهزة إنترنت الأشياء الافتراضية وRaspberry Pi

يمكن استخدام مجموعة من التنبؤات ومربعات الإحاطة لعدّ المخزون في صورة

## إظهار مربعات الإحاطة

كخطوة مفيدة لتصحيح الأخطاء، يمكنك ليس فقط طباعة مربعات الإحاطة، بل أيضًا رسمها على الصورة المحفوظة على القرص عند التقاط الصورة.

### مهمة - طباعة مربعات الإحاطة

1. تأكد من أن `stock-counter` المشروع مفتوح في VS Code، وأن البيئة الافتراضية مفعّلة إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا.

1. غيّر `print` التعليمة في حلقة `for` إلى ما يلي لطباعة مربعات الإحاطة في وحدة التحكم:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. شغّل التطبيق ووجّه الكاميرا إلى بعض المخزون على أحد الأرفف. ستُطبع مربعات الإحاطة في وحدة التحكم، مع قيم اليسار والأعلى والعرض والارتفاع من 0 إلى 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### مهمة - رسم مربعات الإحاطة على الصورة

1. يمكن استخدام حزمة Pip المسماة [Pillow](https://pypi.org/project/Pillow/) للرسم على الصور. ثبّتها باستخدام الأمر التالي:

    ```sh
    pip3 install pillow
    ```

    إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فتأكد من تشغيل هذا الأمر من داخل البيئة الافتراضية المفعّلة.

1. أضف تعليمة الاستيراد التالية إلى أعلى `app.py` الملف:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    يستورد هذا الشيفرة اللازمة لتحرير الصورة.

1. أضف الشيفرة التالية إلى نهاية `app.py` الملف:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    تفتح هذه الشيفرة الصورة التي حُفظت سابقًا لتحريرها. ثم تمر على التنبؤات للحصول على مربعات الإحاطة، وتحسب الإحداثي السفلي الأيمن باستخدام قيم مربع الإحاطة من 0 إلى 1. بعد ذلك، تُحوّل هذه القيم إلى إحداثيات الصورة بضربها في البُعد المناسب للصورة. على سبيل المثال، إذا كانت قيمة اليسار 0.5 في صورة عرضها 600 بكسل، فستُحوّل إلى 300 (0.5 × 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. شغّل التطبيق ووجّه الكاميرا إلى بعض المخزون على أحد الأرفف. سترى الملف `image.jpg` في مستكشف VS Code، وستتمكن من تحديده لرؤية مربعات الإحاطة.

    ![4 علب من معجون الطماطم تحيط بكل منها مربعات إحاطة](../../../../../translated_images/ar/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## عدّ المخزون

في الصورة المعروضة أعلاه، تتداخل مربعات الإحاطة قليلًا. إذا كان هذا التداخل أكبر بكثير، فقد تشير مربعات الإحاطة إلى الكائن نفسه. لعدّ الكائنات بشكل صحيح، عليك تجاهل المربعات التي تتداخل بدرجة كبيرة.

### مهمة - عدّ المخزون مع تجاهل التداخل

1. يمكن استخدام حزمة Pip المسماة [Shapely](https://pypi.org/project/Shapely/) لحساب التقاطع. إذا كنت تستخدم Raspberry Pi، فستحتاج أولًا إلى تثبيت أحد تبعيات المكتبة:

    ```sh
    sudo apt install libgeos-dev
    ```

1. ثبّت حزمة Pip المسماة Shapely:

    ```sh
    pip3 install shapely
    ```

    إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فتأكد من تشغيل هذا الأمر من داخل البيئة الافتراضية المفعّلة.

1. أضف تعليمة الاستيراد التالية إلى أعلى `app.py` الملف:

    ```python
    from shapely.geometry import Polygon
    ```

    يستورد هذا الشيفرة اللازمة لإنشاء مضلعات لحساب التداخل.

1. أضف الشيفرة التالية فوق الشيفرة التي ترسم مربعات الإحاطة:

    ```python
    overlap_threshold = 0.20
    ```

    يحدّد هذا النسبة المئوية المسموح بها للتداخل قبل اعتبار مربعات الإحاطة للكائن نفسه. القيمة 0.20 تعني تداخلًا بنسبة 20٪.

1. لحساب التداخل باستخدام Shapely، يجب تحويل مربعات الإحاطة إلى مضلعات Shapely. أضف الدالة التالية لتنفيذ ذلك:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    ينشئ هذا مضلعًا باستخدام مربع الإحاطة الخاص بأحد التنبؤات.

1. يتضمن منطق إزالة الكائنات المتداخلة مقارنة جميع مربعات الإحاطة، وحذف أحد التنبؤين إذا تجاوز التداخل بين مربعي الإحاطة الخاصين بهما الحدّ المسموح. ولمقارنة جميع التنبؤات، تقارن التنبؤ 1 بالتنبؤات 2 و3 و4 وما إلى ذلك، ثم تقارن التنبؤ 2 بالتنبؤات 3 و4 وما إلى ذلك. تنفّذ الشيفرة التالية ذلك:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    يُحسب التداخل باستخدام `Polygon.intersection` الطريقة التي تُرجع مضلعًا يمثّل منطقة التداخل. ثم تُحسب المساحة من هذا المضلع. ولا يُعد حدّ التداخل هذا قيمة مطلقة، بل يجب أن يكون نسبة مئوية من مربع الإحاطة؛ لذلك يُعثر على أصغر مربع إحاطة، ويُستخدم حدّ التداخل لحساب المساحة التي يمكن أن يشغلها التداخل دون تجاوز نسبة التداخل المحددة لأصغر مربع إحاطة. إذا تجاوز التداخل هذه النسبة، يُعلّم التنبؤ للحذف.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. شغّل التطبيق ووجّه الكاميرا إلى بعض المخزون على أحد الأرفف. سيشير الناتج إلى عدد مربعات الإحاطة التي لا يتجاوز تداخلها الحدّ المسموح. جرّب تعديل قيمة `overlap_threshold` لمعرفة التنبؤات التي سيتم تجاهلها.

> 💁 يمكنك العثور على هذه الشيفرة في المجلد [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) أو [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 لقد نجح برنامج عدّ المخزون الخاص بك!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->