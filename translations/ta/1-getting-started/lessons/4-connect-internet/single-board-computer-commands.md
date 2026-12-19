# இணையம் வழியாக உங்கள் இரவு விளக்கைக் கட்டுப்படுத்துங்கள் - மெய்நிகர் IoT வன்பொருள் மற்றும் Raspberry Pi

இந்தப் பாடத்தின் இந்தப் பகுதியில், MQTT தரகரிடமிருந்து உங்கள் Raspberry Pi அல்லது மெய்நிகர் IoT சாதனத்திற்கு அனுப்பப்படும் கட்டளைகளுக்குச் சந்தா செய்யப்போகிறீர்கள்.

## கட்டளைகளுக்குச் சந்தா செய்யுங்கள்

அடுத்த படியாக, MQTT தரகரிடமிருந்து அனுப்பப்படும் கட்டளைகளுக்குச் சந்தா செய்து அவற்றுக்குப் பதிலளிக்க வேண்டும்.

### பணி

கட்டளைகளுக்குச் சந்தா செய்யுங்கள்.

1. VS Code-இல் nightlight திட்டத்தைத் திறக்கவும்.

1. நீங்கள் மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்துகிறீர்கள் என்றால், முனையத்தில் மெய்நிகர் சூழல் இயங்குவதை உறுதிசெய்யவும். Raspberry Pi-ஐப் பயன்படுத்தினால், மெய்நிகர் சூழலைப் பயன்படுத்த மாட்டீர்கள்.

1. பின்வரும் குறியீட்டை, `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    இது `server_command_topic` சாதனம் LED கட்டளைகளைப் பெறச் சந்தா செய்யும் MQTT தலைப்பு.

1. பின்வரும் குறியீட்டை முதன்மைச் சுழற்சிக்கு சற்று மேலே, `mqtt_client.loop_start()` வரிக்குப் பிறகு சேர்க்கவும்:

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

    இந்தக் குறியீடு ஒரு செயல்பாட்டை வரையறுக்கிறது, `handle_command`இது ஒரு செய்தியை JSON ஆவணமாகப் படித்து, `led_on` பண்பின் மதிப்பு என்னவென்று பார்க்கிறது. அது `True` என அமைக்கப்பட்டிருந்தால் LED எரியும்; இல்லையெனில் அது அணைக்கப்படும்.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. பணியின் முந்தைய பகுதியில் இருந்த குறியீட்டை இயக்கிய அதே முறையில் இந்தக் குறியீட்டையும் இயக்கவும். நீங்கள் மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்துகிறீர்கள் என்றால், CounterFit செயலி இயங்குவதையும், ஒளி உணரி மற்றும் LED சரியான பின்களில் உருவாக்கப்பட்டிருப்பதையும் உறுதிசெய்யவும்.

1. உங்கள் இயற்பியல் அல்லது மெய்நிகர் சாதனம் கண்டறியும் ஒளி அளவுகளைச் சரிசெய்யவும். பெறப்படும் செய்திகள் மற்றும் அனுப்பப்படும் கட்டளைகள் முனையத்தில் எழுதப்படும். ஒளி அளவைப் பொறுத்து LED-யும் எரியவோ அணையவோ செய்யும்.

> இந்தக் குறியீட்டை [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) கோப்புறையில் அல்லது [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) கோப்புறையில் காணலாம்.

😀 MQTT தரகரிடமிருந்து வரும் கட்டளைகளுக்குப் பதிலளிக்கும் வகையில் உங்கள் சாதனத்திற்கான குறியீட்டை வெற்றிகரமாக எழுதிவிட்டீர்கள்.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->