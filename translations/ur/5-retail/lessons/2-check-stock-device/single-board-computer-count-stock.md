# اپنی IoT ڈیوائس سے اسٹاک شمار کریں - ورچوئل IoT ہارڈویئر اور Raspberry Pi

پیش گوئیوں اور ان کے باؤنڈنگ باکسز کے امتزاج سے تصویر میں موجود اسٹاک شمار کیا جا سکتا ہے

## باؤنڈنگ باکسز دکھائیں

ڈیبگنگ کے مفید اقدام کے طور پر، آپ باؤنڈنگ باکسز کو صرف پرنٹ ہی نہیں کر سکتے بلکہ انہیں اس تصویر پر بھی بنا سکتے ہیں جو تصویر کھینچنے کے وقت ڈسک پر محفوظ کی گئی تھی۔

### کام - باؤنڈنگ باکسز پرنٹ کریں

1. یقینی بنائیں کہ `stock-counter` پروجیکٹ VS Code میں کھلا ہو، اور اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں تو ورچوئل ماحول فعال ہو۔

1. تبدیل کریں `print` بیان کو `for` لوپ میں درج ذیل سے بدلیں تاکہ باؤنڈنگ باکسز کنسول پر پرنٹ ہوں:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. ایپ چلائیں اور کیمرے کا رخ شیلف پر رکھے اسٹاک کی طرف کریں۔ باؤنڈنگ باکسز کنسول پر پرنٹ ہوں گے، جن میں بائیں، اوپر، چوڑائی اور اونچائی کی قدریں 0 سے 1 کے درمیان ہوں گی۔

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### کام - تصویر پر باؤنڈنگ باکسز بنائیں

1. Pip پیکیج [Pillow](https://pypi.org/project/Pillow/) تصاویر پر نقش بنانے کے لیے استعمال کیا جا سکتا ہے۔ اسے درج ذیل کمانڈ سے انسٹال کریں:

    ```sh
    pip3 install pillow
    ```

    اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں تو اسے فعال ورچوئل ماحول کے اندر سے چلانا یقینی بنائیں۔

1. درج ذیل import بیان `app.py` فائل کے شروع میں شامل کریں:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    یہ تصویر میں ترمیم کے لیے درکار کوڈ درآمد کرتا ہے۔

1. درج ذیل کوڈ `app.py` فائل کے آخر میں شامل کریں:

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

    یہ کوڈ اس تصویر کو ترمیم کے لیے کھولتا ہے جو پہلے محفوظ کی گئی تھی۔ اس کے بعد یہ پیش گوئیوں پر لوپ چلاتا ہے، باؤنڈنگ باکسز حاصل کرتا ہے اور باؤنڈنگ باکس کی 0 سے 1 تک کی قدروں سے نیچے دائیں کونے کے نقاط کا حساب لگاتا ہے۔ پھر انہیں تصویر کے متعلقہ بُعد سے ضرب دے کر تصویری نقاط میں تبدیل کیا جاتا ہے۔ مثال کے طور پر، اگر 600 پکسل چوڑی تصویر میں بائیں طرف کی قدر 0.5 ہو، تو یہ 300 میں تبدیل ہو جائے گی (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. ایپ چلائیں اور کیمرے کا رخ شیلف پر رکھے اسٹاک کی طرف کریں۔ آپ کو VS Code کے ایکسپلورر میں `image.jpg` فائل نظر آئے گی، اور آپ اسے منتخب کرکے باؤنڈنگ باکسز دیکھ سکیں گے۔

    ![ٹماٹر کے پیسٹ کے 4 ڈبے، ہر ڈبے کے گرد باؤنڈنگ باکسز کے ساتھ](../../../../../translated_images/ur/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## اسٹاک شمار کریں

اوپر دکھائی گئی تصویر میں باؤنڈنگ باکسز تھوڑا سا ایک دوسرے پر چڑھ رہے ہیں۔ اگر یہ اوورلیپ کہیں زیادہ ہو تو باؤنڈنگ باکسز ایک ہی چیز کی نشاندہی کر سکتے ہیں۔ چیزوں کو درست طور پر شمار کرنے کے لیے، آپ کو نمایاں اوورلیپ والے باکسز کو نظر انداز کرنا ہوگا۔

### کام - اوورلیپ کو نظر انداز کرکے اسٹاک شمار کریں

1. Pip پیکیج [Shapely](https://pypi.org/project/Shapely/) انٹرسیکشن کا حساب لگانے کے لیے استعمال کیا جا سکتا ہے۔ اگر آپ Raspberry Pi استعمال کر رہے ہیں تو پہلے ایک لائبریری کا انحصار انسٹال کرنا ہوگا:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip پیکیج انسٹال کریں:

    ```sh
    pip3 install shapely
    ```

    اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں تو اسے فعال ورچوئل ماحول کے اندر سے چلانا یقینی بنائیں۔

1. درج ذیل import بیان `app.py` فائل کے شروع میں شامل کریں:

    ```python
    from shapely.geometry import Polygon
    ```

    یہ اوورلیپ کا حساب لگانے کے لیے کثیرالاضلاع بنانے کا درکار کوڈ درآمد کرتا ہے۔

1. باؤنڈنگ باکسز بنانے والے کوڈ سے پہلے، درج ذیل کوڈ شامل کریں:

    ```python
    overlap_threshold = 0.20
    ```

    یہ اس اوورلیپ کا فیصد متعین کرتا ہے جس کی اجازت باؤنڈنگ باکسز کو ایک ہی چیز سمجھنے سے پہلے ہے۔ 0.20 کا مطلب 20% اوورلیپ ہے۔

1. Shapely کا استعمال کرتے ہوئے اوورلیپ کا حساب لگانے کے لیے، باؤنڈنگ باکسز کو Shapely کے کثیرالاضلاع میں تبدیل کرنا ہوگا۔ ایسا کرنے کے لیے درج ذیل فنکشن شامل کریں:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    یہ پیش گوئی کے باؤنڈنگ باکس کا استعمال کرکے ایک کثیرالاضلاع بناتا ہے۔

1. اوورلیپ ہونے والی چیزوں کو ہٹانے کی منطق میں تمام باؤنڈنگ باکسز کا موازنہ کرنا شامل ہے؛ اگر پیش گوئیوں کے کسی جوڑے کے باؤنڈنگ باکسز مقررہ حد سے زیادہ اوورلیپ ہوں تو ان میں سے ایک پیش گوئی حذف کر دیں۔ تمام پیش گوئیوں کا موازنہ کرنے کے لیے، پیش گوئی 1 کا موازنہ 2، 3، 4 وغیرہ سے، پھر 2 کا 3، 4 وغیرہ سے کیا جاتا ہے۔ درج ذیل کوڈ یہی کرتا ہے:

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

    اوورلیپ کا حساب Shapely کے `Polygon.intersection` طریقے سے لگایا جاتا ہے، جو اوورلیپ کو ظاہر کرنے والا ایک کثیرالاضلاع لوٹاتا ہے۔ پھر اس کثیرالاضلاع کا رقبہ نکالا جاتا ہے۔ اوورلیپ کی یہ حد کوئی مطلق قدر نہیں ہے، بلکہ اسے باؤنڈنگ باکس کے فیصد کے طور پر ہونا چاہیے۔ اس لیے سب سے چھوٹا باؤنڈنگ باکس تلاش کیا جاتا ہے، اور اوورلیپ کی حد سے یہ حساب لگایا جاتا ہے کہ اوورلیپ کا رقبہ کتنا ہو سکتا ہے تاکہ وہ سب سے چھوٹے باؤنڈنگ باکس کے مقررہ فیصد سے زیادہ نہ ہو۔ اگر اوورلیپ اس سے بڑھ جائے تو پیش گوئی کو حذف کرنے کے لیے نشان زد کیا جاتا ہے۔

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ایپ چلائیں اور کیمرے کا رخ شیلف پر رکھے اسٹاک کی طرف کریں۔ نتیجے میں ان باؤنڈنگ باکسز کی تعداد دکھائی جائے گی جن کا اوورلیپ مقررہ حد سے زیادہ نہیں ہے۔ پیش گوئیوں کو نظر انداز ہوتے دیکھنے کے لیے `overlap_threshold` قدر تبدیل کرکے دیکھیں۔

> 💁 آپ یہ کوڈ [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) یا [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) فولڈر میں تلاش کر سکتے ہیں۔

😀 آپ کا اسٹاک شمار کرنے والا پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->