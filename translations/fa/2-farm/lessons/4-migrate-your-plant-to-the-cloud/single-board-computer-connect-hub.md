# دستگاه اینترنت اشیای خود را به ابر متصل کنید - سخت‌افزار مجازی اینترنت اشیا و Raspberry Pi

در این بخش از درس، دستگاه مجازی اینترنت اشیای خود یا Raspberry Pi را به IoT Hub متصل می‌کنید تا داده‌های تله‌متری ارسال و فرمان‌ها را دریافت کنید.

## دستگاه خود را به IoT Hub متصل کنید

مرحلهٔ بعدی، اتصال دستگاه به IoT Hub است.

### وظیفه - اتصال به IoT Hub

1. پوشهٔ `soil-moisture-sensor` را در VS Code باز کنید. اگر از دستگاه مجازی اینترنت اشیا استفاده می‌کنید، مطمئن شوید محیط مجازی در ترمینال فعال است.

1. چند بستهٔ اضافی Pip را نصب کنید:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` کتابخانه‌ای برای ارتباط با IoT Hub شماست.

1. واردسازی‌های زیر را به ابتدای فایل `app.py` ، پس از واردسازی‌های موجود، اضافه کنید:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    این کد SDK را برای ارتباط با IoT Hub شما وارد می‌کند.

1. خط `import paho.mqtt.client as mqtt` را حذف کنید، زیرا دیگر به این کتابخانه نیازی نیست. همهٔ کدهای MQTT، از جمله نام موضوع‌ها و تمام کدهایی را که از `mqtt_client` و `handle_command`استفاده می‌کنند، حذف کنید. حلقهٔ `while True:` را نگه دارید و فقط خط `mqtt_client.publish` را از این حلقه حذف کنید.

1. کد زیر را پس از دستورهای واردسازی اضافه کنید:

    ```python
    connection_string = "<connection string>"
    ```

    مقدار `<connection string>` را با رشتهٔ اتصال دستگاهی که پیش‌تر در این درس دریافت کردید جایگزین کنید.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. درست پس از این کد، موارد زیر را اضافه کنید تا یک شیء کلاینت دستگاه ایجاد شود که بتواند با IoT Hub ارتباط برقرار کند و به آن متصل شود:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. این کد را اجرا کنید. خواهید دید که دستگاهتان متصل می‌شود.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## ارسال داده‌های تله‌متری

حالا که دستگاهتان متصل شده است، می‌توانید به‌جای کارگزار MQTT، داده‌های تله‌متری را به IoT Hub ارسال کنید.

### وظیفه - ارسال داده‌های تله‌متری

1. کد زیر را داخل حلقهٔ `while True` ، درست پیش از دستور sleep، اضافه کنید:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    این کد یک پیام IoT Hub ایجاد می‌کند `Message` که شامل مقدار رطوبت خاک به‌صورت یک رشتهٔ JSON است؛ سپس آن را به‌عنوان پیامی از دستگاه به ابر به IoT Hub می‌فرستد.

## مدیریت فرمان‌ها

دستگاه شما باید فرمانی را از کد سرور برای کنترل رله مدیریت کند. این فرمان به‌صورت یک درخواست متد مستقیم ارسال می‌شود.

## وظیفه - مدیریت درخواست متد مستقیم

1. کد زیر را پیش از حلقهٔ `while True` اضافه کنید:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    این کد متدی به نام `handle_method_request`تعریف می‌کند که هنگام فراخوانی یک متد مستقیم از سوی IoT Hub، اجرا خواهد شد. هر متد مستقیم نامی دارد و این کد انتظار دارد متدی به نام `relay_on` برای روشن کردن رله و متدی به نام `relay_off` برای خاموش کردن رله فراخوانی شود.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. متدهای مستقیم باید پاسخی برگردانند تا به کدی که آن‌ها را فراخوانده اطلاع دهند که درخواست مدیریت شده است. کد زیر را در انتهای تابع `handle_method_request` اضافه کنید تا پاسخی برای درخواست ایجاد شود:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    این کد پاسخی با کد وضعیت HTTP برابر با 200 به درخواست متد مستقیم می‌فرستد و آن را به IoT Hub بازمی‌گرداند.

1. کد زیر را پس از تعریف این تابع اضافه کنید:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    این کد به کلاینت IoT Hub می‌گوید هنگام فراخوانی یک متد مستقیم، تابع `handle_method_request` را فراخوانی کند.

> می‌توانید این کد را در پوشهٔ [کد/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) یا [کد/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) پیدا کنید.

😀 برنامهٔ حسگر رطوبت خاک شما به IoT Hub متصل است!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->