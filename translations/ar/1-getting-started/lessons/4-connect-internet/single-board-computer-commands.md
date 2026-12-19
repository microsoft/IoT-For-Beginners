# تحكّم في مصباحك الليلي عبر الإنترنت - أجهزة إنترنت الأشياء الافتراضية وRaspberry Pi

في هذا الجزء من الدرس، ستشترك في الأوامر المُرسلة من وسيط MQTT إلى Raspberry Pi أو جهاز إنترنت الأشياء الافتراضي.

## الاشتراك في الأوامر

الخطوة التالية هي الاشتراك في الأوامر المُرسلة من وسيط MQTT والاستجابة لها.

### المهمة

اشترك في الأوامر.

1. افتح مشروع المصباح الليلي في VS Code.

1. إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فتأكد من تشغيل الطرفية في البيئة الافتراضية. أما إذا كنت تستخدم Raspberry Pi، فلن تستخدم بيئة افتراضية.

1. أضف الشفرة التالية بعد تعريفات `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    إنّ `server_command_topic` هو موضوع MQTT الذي سيشترك فيه الجهاز لاستقبال أوامر LED.

1. أضف الشفرة التالية فوق الحلقة الرئيسية مباشرةً، بعد `mqtt_client.loop_start()` في السطر:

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

    تعرّف هذه الشفرة دالةً `handle_command`، تقرأ رسالةً كمستند JSON وتبحث عن قيمة الخاصية `led_on` . إذا كانت قيمتها `True` ، يُشغَّل LED، وإلا فيُطفأ.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. شغّل الشفرة بالطريقة نفسها التي شغّلت بها الشفرة في الجزء السابق من المهمة. إذا كنت تستخدم جهاز إنترنت أشياء افتراضيًا، فتأكد من تشغيل تطبيق CounterFit وإنشاء مستشعر الضوء وLED على المنافذ الصحيحة.

1. غيّر مستويات الضوء التي يكتشفها جهازك الفعلي أو الافتراضي. ستُكتب الرسائل المستلمة والأوامر المُرسلة في الطرفية. وسيُشغَّل LED ويُطفأ أيضًا بناءً على مستوى الضوء.

> 💁 يمكنك العثور على هذه الشفرة في مجلد [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) أو في مجلد [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) مجلد.

😀 لقد نجحت في برمجة جهازك ليستجيب للأوامر الواردة من وسيط MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->