# وصّل جهاز إنترنت الأشياء بالسحابة - أجهزة إنترنت الأشياء الافتراضية وRaspberry Pi

في هذا الجزء من الدرس، ستوصّل جهاز إنترنت الأشياء الافتراضي أو Raspberry Pi بـ IoT Hub، لإرسال بيانات القياس عن بُعد واستقبال الأوامر.

## وصّل جهازك بـ IoT Hub

الخطوة التالية هي توصيل جهازك بـ IoT Hub.

### المهمة - الاتصال بـ IoT Hub

1. افتح المجلد `soil-moisture-sensor` في VS Code. تأكد من تشغيل البيئة الافتراضية في الوحدة الطرفية إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا.

1. ثبّت بعض حزم Pip الإضافية:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` مكتبة للتواصل مع IoT Hub.

1. أضف عمليات الاستيراد التالية إلى أعلى الملف `app.py` ، أسفل عمليات الاستيراد الموجودة:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    تستورد هذه الشيفرة حزمة SDK للتواصل مع IoT Hub.

1. أزِل السطر `import paho.mqtt.client as mqtt` لأن هذه المكتبة لم تعد مطلوبة. أزِل كل شيفرة MQTT، بما في ذلك أسماء الموضوعات، وكل الشيفرة التي تستخدم `mqtt_client` و `handle_command`. أبقِ على حلقة `while True:` فقط، واحذف السطر `mqtt_client.publish` من هذه الحلقة.

1. أضف الشيفرة التالية أسفل عبارات الاستيراد:

    ```python
    connection_string = "<connection string>"
    ```

    استبدل `<connection string>` بسلسلة الاتصال التي استخرجتها للجهاز في وقت سابق من هذا الدرس.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. أسفل هذه الشيفرة، أضف ما يلي لإنشاء كائن عميل للجهاز يمكنه التواصل مع IoT Hub، ثم وصّله:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. شغّل هذه الشيفرة. سترى جهازك يتصل.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## إرسال بيانات القياس عن بُعد

بعد أن أصبح جهازك متصلًا، يمكنك إرسال بيانات القياس عن بُعد إلى IoT Hub بدلًا من وسيط MQTT.

### المهمة - إرسال بيانات القياس عن بُعد

1. أضف الشيفرة التالية داخل حلقة `while True` ، قبل أمر الإيقاف المؤقت مباشرةً:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    تنشئ هذه الشيفرة رسالة IoT Hub `Message` تتضمن قراءة رطوبة التربة كسلسلة JSON، ثم ترسلها إلى IoT Hub كرسالة من الجهاز إلى السحابة.

## معالجة الأوامر

يحتاج جهازك إلى معالجة أمر من شيفرة الخادم للتحكم بالمرحل. يُرسَل هذا الأمر كطلب طريقة مباشرة.

## المهمة - معالجة طلب طريقة مباشرة

1. أضف الشيفرة التالية قبل حلقة `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    يعرّف هذا دالةً، `handle_method_request`، سيتم استدعاؤها عندما يستدعي IoT Hub طريقة مباشرة. لكل طريقة مباشرة اسم، وتتوقع هذه الشيفرة استدعاء طريقة باسم `relay_on` لتشغيل المرحل، و `relay_off` لإيقاف المرحل.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. تتطلب الطرق المباشرة استجابةً لإبلاغ الشيفرة المستدعية بأنه تمت معالجتها. أضف الشيفرة التالية في نهاية الدالة `handle_method_request` لإنشاء استجابة للطلب:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    ترسل هذه الشيفرة استجابةً لطلب الطريقة المباشرة، برمز حالة HTTP قدره 200، ثم ترسلها إلى IoT Hub.

1. أضف الشيفرة التالية أسفل تعريف هذه الدالة:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    تخبر هذه الشيفرة عميل IoT Hub باستدعاء الدالة `handle_method_request` عند استدعاء طريقة مباشرة.

> 💁 يمكنك العثور على هذه الشيفرة في مجلد [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) أو [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 أصبح برنامج مستشعر رطوبة التربة متصلًا بـ IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->