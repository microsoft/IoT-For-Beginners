# طبقه‌بندی یک تصویر با استفاده از طبقه‌بند تصویر مبتنی بر IoT Edge - سخت‌افزار مجازی IoT و Raspberry Pi

در این بخش از درس، از طبقه‌بند تصویرِ در حال اجرا روی دستگاه IoT Edge استفاده خواهید کرد.

## استفاده از طبقه‌بند IoT Edge

می‌توان دستگاه IoT را برای استفاده از طبقه‌بند تصویر IoT Edge پیکربندی کرد. نشانی URL طبقه‌بند تصویر این است `http://<IP address or name>/image`، و ... را جایگزین کنید `<IP address or name>` با نشانی IP یا نام میزبان رایانه‌ای که IoT Edge را اجرا می‌کند.

کتابخانهٔ Python برای Custom Vision فقط با مدل‌های میزبانی‌شده در فضای ابری کار می‌کند، نه مدل‌های میزبانی‌شده روی IoT Edge. بنابراین باید از REST API برای فراخوانی طبقه‌بند استفاده کنید.

### وظیفه - استفاده از طبقه‌بند IoT Edge

1. باز کنید `fruit-quality-detector` پروژه را در VS Code، اگر از قبل باز نیست. اگر از دستگاه مجازی IoT استفاده می‌کنید، مطمئن شوید که محیط مجازی فعال است.

1. باز کنید `app.py` فایل را باز کنید و دستورهای import را از `azure.cognitiveservices.vision.customvision.prediction` و `msrest.authentication`.

1. واردسازی زیر را در ابتدای فایل اضافه کنید:

    ```python
    import requests
    ```

1. تمام کدهای بعد از ذخیره‌شدن تصویر در یک فایل را، از `image_file.write(image.read())` تا انتهای فایل حذف کنید.

1. کد زیر را به انتهای فایل اضافه کنید:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    جایگزین کنید `<URL>` با نشانی URL طبقه‌بندتان.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. کدتان را اجرا کنید، درحالی‌که دوربین به سمت چند میوه یا مجموعه‌ای مناسب از تصاویر گرفته‌شده از میوه‌ها نشانه رفته باشد؛ یا اگر از سخت‌افزار مجازی IoT استفاده می‌کنید، میوه‌ها در وب‌کم دیده شوند. خروجی را در کنسول خواهید دید:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 این کد را می‌توانید در پوشهٔ [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) یا [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) پیدا کنید.

😀 برنامهٔ طبقه‌بندی کیفیت میوهٔ شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->