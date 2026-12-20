# شمارش موجودی با دستگاه IoT شما - سخت‌افزار مجازی IoT و Raspberry Pi

می‌توان از ترکیب پیش‌بینی‌ها و کادرهای محدودکنندهٔ آن‌ها برای شمارش موجودی در یک تصویر استفاده کرد

## نمایش کادرهای محدودکننده

برای اشکال‌زدایی، علاوه بر چاپ کادرهای محدودکننده، می‌توانید آن‌ها را روی تصویری که هنگام ثبت تصویر روی دیسک ذخیره شده است نیز رسم کنید.

### وظیفه - چاپ کادرهای محدودکننده

1. مطمئن شوید که `stock-counter` پروژه در VS Code باز است و اگر از دستگاه مجازی IoT استفاده می‌کنید، محیط مجازی فعال شده است.

1. عبارت `print` درون حلقهٔ `for` را به شکل زیر تغییر دهید تا کادرهای محدودکننده در کنسول چاپ شوند:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. برنامه را در حالی اجرا کنید که دوربین به سمت مقداری موجودی روی قفسه باشد. کادرهای محدودکننده با مقادیر چپ، بالا، عرض و ارتفاع در بازهٔ ۰ تا ۱ در کنسول چاپ می‌شوند.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### وظیفه - رسم کادرهای محدودکننده روی تصویر

1. بستهٔ Pip به نام [Pillow](https://pypi.org/project/Pillow/) را می‌توان برای رسم روی تصاویر به کار برد. آن را با دستور زیر نصب کنید:

    ```sh
    pip3 install pillow
    ```

    اگر از دستگاه مجازی IoT استفاده می‌کنید، حتماً این دستور را در محیط مجازی فعال‌شده اجرا کنید.

1. عبارت import زیر را به ابتدای فایل `app.py` اضافه کنید:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    این کد، کدهای لازم برای ویرایش تصویر را وارد می‌کند.

1. کد زیر را به انتهای فایل `app.py` اضافه کنید:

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

    این کد تصویر ذخیره‌شدهٔ قبلی را برای ویرایش باز می‌کند. سپس پیش‌بینی‌ها را پیمایش می‌کند، کادرهای محدودکننده را به دست می‌آورد و با استفاده از مقادیر کادر در بازهٔ ۰ تا ۱، مختصات گوشهٔ پایین سمت راست را محاسبه می‌کند. سپس این مقادیر با ضرب در بُعد متناظر تصویر به مختصات تصویر تبدیل می‌شوند. برای مثال، اگر مقدار چپ در تصویری با عرض ۶۰۰ پیکسل برابر ۰٫۵ باشد، مقدار حاصل ۳۰۰ خواهد بود (۰٫۵ × ۶۰۰ = ۳۰۰).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. برنامه را در حالی اجرا کنید که دوربین به سمت مقداری موجودی روی قفسه باشد. فایل `image.jpg` را در مرورگر VS Code خواهید دید و می‌توانید آن را انتخاب کنید تا کادرهای محدودکننده را ببینید.

    ![۴ قوطی رب گوجه‌فرنگی با کادرهای محدودکننده دور هر قوطی](../../../../../translated_images/fa/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## شمارش موجودی

در تصویر بالا، کادرهای محدودکننده کمی با هم هم‌پوشانی دارند. اگر این هم‌پوشانی بسیار بیشتر بود، ممکن بود کادرها به یک شیء اشاره کنند. برای شمارش درست اشیا، باید کادرهایی را که هم‌پوشانی قابل‌توجهی دارند نادیده بگیرید.

### وظیفه - شمارش موجودی با نادیده‌گرفتن هم‌پوشانی

1. بستهٔ Pip به نام [Shapely](https://pypi.org/project/Shapely/) را می‌توان برای محاسبهٔ اشتراک به کار برد. اگر از Raspberry Pi استفاده می‌کنید، ابتدا باید یک وابستگی کتابخانه‌ای را نصب کنید:

    ```sh
    sudo apt install libgeos-dev
    ```

1. بستهٔ Pip مربوط به Shapely را نصب کنید:

    ```sh
    pip3 install shapely
    ```

    اگر از دستگاه مجازی IoT استفاده می‌کنید، حتماً این دستور را در محیط مجازی فعال‌شده اجرا کنید.

1. عبارت import زیر را به ابتدای فایل `app.py` اضافه کنید:

    ```python
    from shapely.geometry import Polygon
    ```

    این کد، کدهای لازم برای ایجاد چندضلعی‌ها و محاسبهٔ هم‌پوشانی را وارد می‌کند.

1. کد زیر را پیش از کدی که کادرهای محدودکننده را رسم می‌کند اضافه کنید:

    ```python
    overlap_threshold = 0.20
    ```

    این مقدار درصد هم‌پوشانی مجاز را پیش از آن‌که کادرهای محدودکننده به‌عنوان یک شیء یکسان در نظر گرفته شوند، تعیین می‌کند. ۰٫۲۰ به معنی هم‌پوشانی ۲۰درصدی است.

1. برای محاسبهٔ هم‌پوشانی با Shapely، باید کادرهای محدودکننده را به چندضلعی‌های Shapely تبدیل کرد. تابع زیر را برای انجام این کار اضافه کنید:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    این تابع با استفاده از کادر محدودکنندهٔ یک پیش‌بینی، چندضلعی‌ای ایجاد می‌کند.

1. منطق حذف اشیای هم‌پوشان شامل مقایسهٔ همهٔ کادرهای محدودکننده و حذف یکی از پیش‌بینی‌ها در صورت هم‌پوشانی بیش از آستانه میان کادرهای هر جفت از پیش‌بینی‌هاست. برای مقایسهٔ همهٔ پیش‌بینی‌ها، پیش‌بینی ۱ را با ۲، ۳، ۴ و غیره مقایسه می‌کنید، سپس ۲ را با ۳، ۴ و غیره. کد زیر این کار را انجام می‌دهد:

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

    هم‌پوشانی با استفاده از متد Shapely `Polygon.intersection` محاسبه می‌شود که چندضلعی‌ای با بخش هم‌پوشان برمی‌گرداند. سپس مساحت از این چندضلعی محاسبه می‌شود. آستانهٔ هم‌پوشانی یک مقدار مطلق نیست، بلکه باید درصدی از کادر محدودکننده باشد؛ بنابراین کوچک‌ترین کادر محدودکننده پیدا می‌شود و از آستانهٔ هم‌پوشانی برای محاسبهٔ بیشترین مساحت مجاز بخش هم‌پوشان استفاده می‌شود تا درصد هم‌پوشانی از آستانهٔ کادر محدودکنندهٔ کوچک‌تر بیشتر نشود. اگر هم‌پوشانی از این مقدار بیشتر باشد، پیش‌بینی برای حذف علامت‌گذاری می‌شود.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. برنامه را در حالی اجرا کنید که دوربین به سمت مقداری موجودی روی قفسه باشد. خروجی تعداد کادرهای محدودکننده‌ای را نشان می‌دهد که هم‌پوشانی آن‌ها از آستانه بیشتر نیست. مقدار `overlap_threshold` را تغییر دهید تا ببینید کدام پیش‌بینی‌ها نادیده گرفته می‌شوند.

> 💁 این کد را می‌توانید در پوشهٔ [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) یا [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) پیدا کنید.

😀 برنامهٔ شمارش موجودی شما با موفقیت انجام شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->