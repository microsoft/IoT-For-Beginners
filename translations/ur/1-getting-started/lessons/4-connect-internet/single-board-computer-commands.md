# انٹرنیٹ کے ذریعے اپنی نائٹ لائٹ کو کنٹرول کریں - ورچوئل IoT ہارڈویئر اور Raspberry Pi

اس سبق کے اس حصے میں، آپ MQTT بروکر سے اپنے Raspberry Pi یا ورچوئل IoT ڈیوائس کو بھیجے گئے کمانڈز سبسکرائب کریں گے۔

## کمانڈز سبسکرائب کریں

اگلا مرحلہ MQTT بروکر سے بھیجے گئے کمانڈز کو سبسکرائب کرنا اور ان کے جواب میں کارروائی کرنا ہے۔

### کام

کمانڈز سبسکرائب کریں۔

1. VS Code میں نائٹ لائٹ پروجیکٹ کھولیں۔

1. اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں، تو یقینی بنائیں کہ ٹرمینل میں ورچوئل ماحول چل رہا ہے۔ اگر آپ Raspberry Pi استعمال کر رہے ہیں تو آپ ورچوئل ماحول استعمال نہیں کریں گے۔

1. درج ذیل کوڈ، کی تعریفوں کے بعد شامل کریں `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    یہ `server_command_topic` وہ MQTT موضوع ہے جسے آلہ LED کمانڈز وصول کرنے کے لیے سبسکرائب کرے گا۔

1. درج ذیل کوڈ مین لوپ سے بالکل پہلے، اس کے بعد شامل کریں `mqtt_client.loop_start()` سطر:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    یہ کوڈ ایک فنکشن متعین کرتا ہے `handle_command`، جو ایک پیغام کو JSON دستاویز کے طور پر پڑھتا ہے اور خاصیت کی قدر تلاش کرتا ہے۔ اگر اسے `led_on` خاصیت پر مقرر کیا جائے تو `True` LED روشن ہو جاتی ہے، بصورتِ دیگر بند ہو جاتی ہے۔

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. اسی طرح کوڈ چلائیں جس طرح آپ نے اس اسائنمنٹ کے پچھلے حصے کا کوڈ چلایا تھا۔ اگر آپ ورچوئل IoT ڈیوائس استعمال کر رہے ہیں، تو یقینی بنائیں کہ CounterFit ایپ چل رہی ہے اور لائٹ سینسر اور LED درست پنز پر بنائے گئے ہیں۔

1. اپنے فزیکل یا ورچوئل ڈیوائس سے دریافت ہونے والی روشنی کی سطح تبدیل کریں۔ موصول ہونے والے پیغامات اور بھیجے جانے والے کمانڈز ٹرمینل میں لکھے جائیں گے۔ روشنی کی سطح کے مطابق LED بھی آن اور آف ہوگی۔

> 💁 آپ کو یہ کوڈ اس میں مل سکتا ہے [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) فولڈر یا [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) فولڈر میں۔

😀 آپ نے کامیابی سے اپنے ڈیوائس کو MQTT بروکر کے کمانڈز کا جواب دینے کے لیے کوڈ کر لیا ہے۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->