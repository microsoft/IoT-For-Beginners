# اپنے IoT ڈیوائس کو کلاؤڈ سے منسلک کریں - ورچوئل IoT ہارڈویئر اور Raspberry Pi

سبق کے اس حصے میں، آپ اپنے ورچوئل IoT ڈیوائس یا Raspberry Pi کو اپنے IoT Hub سے منسلک کریں گے تاکہ ٹیلی میٹری بھیج سکیں اور کمانڈز وصول کر سکیں۔

## اپنے ڈیوائس کو IoT Hub سے منسلک کریں

اگلا مرحلہ اپنے ڈیوائس کو IoT Hub سے منسلک کرنا ہے۔

### کام - IoT Hub سے منسلک کریں

1. VS Code میں `soil-moisture-sensor` فولڈر کھولیں۔ اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں تو یقینی بنائیں کہ ٹرمینل میں ورچوئل ماحول چل رہا ہے۔

1. کچھ اضافی Pip پیکیجز انسٹال کریں:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` آپ کے IoT Hub سے مواصلت کے لیے ایک لائبریری ہے۔

1. درج ذیل امپورٹس شامل کریں `app.py` فائل کے اوپری حصے میں، موجودہ امپورٹس کے نیچے:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    یہ کوڈ آپ کے IoT Hub سے مواصلت کے لیے SDK امپورٹ کرتا ہے۔

1. ہٹا دیں `import paho.mqtt.client as mqtt` لائن، کیونکہ اب اس لائبریری کی ضرورت نہیں ہے۔ تمام MQTT کوڈ بھی ہٹا دیں، بشمول ٹاپک کے نام، اور وہ تمام کوڈ جو استعمال کرتا ہے `mqtt_client` اور `handle_command`. `while True:` لوپ کو برقرار رکھیں، صرف `mqtt_client.publish` والی لائن اس لوپ سے حذف کر دیں۔

1. امپورٹ کے بیانات کے نیچے درج ذیل کوڈ شامل کریں:

    ```python
    connection_string = "<connection string>"
    ```

    کو تبدیل کریں `<connection string>` اس کنکشن اسٹرنگ سے جو آپ نے اس سبق میں پہلے ڈیوائس کے لیے حاصل کی تھی۔

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. اس کوڈ کے نیچے، ایسا ڈیوائس کلائنٹ آبجیکٹ بنانے کے لیے درج ذیل شامل کریں جو IoT Hub سے مواصلت کر سکے، اور اسے منسلک کریں:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. یہ کوڈ چلائیں۔ آپ دیکھیں گے کہ آپ کا ڈیوائس منسلک ہو گیا ہے۔

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## ٹیلی میٹری بھیجیں

اب جب کہ آپ کا ڈیوائس منسلک ہے، آپ MQTT بروکر کے بجائے IoT Hub کو ٹیلی میٹری بھیج سکتے ہیں۔

### کام - ٹیلی میٹری بھیجیں

1. درج ذیل کوڈ شامل کریں `while True` لوپ کے اندر، سلیپ سے ذرا پہلے:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    یہ کوڈ ایک IoT Hub `Message` بناتا ہے جس میں مٹی کی نمی کی ریڈنگ JSON اسٹرنگ کی صورت میں شامل ہوتی ہے، پھر اسے ڈیوائس سے کلاؤڈ پیغام کے طور پر IoT Hub کو بھیجتا ہے۔

## کمانڈز ہینڈل کریں

ریلے کو کنٹرول کرنے کے لیے آپ کے ڈیوائس کو سرور کوڈ سے آنے والی کمانڈ ہینڈل کرنی ہوگی۔ یہ ایک ڈائریکٹ میتھڈ درخواست کے طور پر بھیجی جاتی ہے۔

## کام - ڈائریکٹ میتھڈ درخواست ہینڈل کریں

1. درج ذیل کوڈ شامل کریں `while True` لوپ سے پہلے:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    یہ ایک میتھڈ، `handle_method_request`تعریف کرتا ہے، جسے IoT Hub کی جانب سے ڈائریکٹ میتھڈ کال کیے جانے پر چلایا جائے گا۔ ہر ڈائریکٹ میتھڈ کا ایک نام ہوتا ہے، اور یہ کوڈ ایک ایسے میتھڈ کی توقع کرتا ہے جس کا نام ہو `relay_on` ریلے کو آن کرنے کے لیے، اور `relay_off` ریلے کو آف کرنے کے لیے۔

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. ڈائریکٹ میتھڈز کے لیے ضروری ہے کہ جواب بھیجا جائے تاکہ کال کرنے والے کوڈ کو معلوم ہو کہ انہیں ہینڈل کر لیا گیا ہے۔ درخواست کا جواب بنانے کے لیے، درج ذیل کوڈ `handle_method_request` فنکشن کے آخر میں شامل کریں:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    یہ کوڈ ڈائریکٹ میتھڈ درخواست کے جواب میں HTTP اسٹیٹس کوڈ 200 بھیجتا ہے اور یہ جواب IoT Hub کو واپس بھیجتا ہے۔

1. اس فنکشن کی تعریف کے نیچے درج ذیل کوڈ شامل کریں:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    یہ کوڈ IoT Hub کلائنٹ کو ہدایت دیتا ہے کہ ڈائریکٹ میتھڈ کال ہونے پر `handle_method_request` فنکشن چلائے۔

> 💁 آپ کو یہ کوڈ اس فولڈر میں مل سکتا ہے: [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) یا [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) فولڈر میں۔

😀 آپ کا مٹی کی نمی کا سینسر پروگرام IoT Hub سے منسلک ہے!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->