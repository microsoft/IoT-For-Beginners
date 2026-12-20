# ইন্টারনেটের মাধ্যমে আপনার নাইটলাইট নিয়ন্ত্রণ করুন - ভার্চুয়াল IoT হার্ডওয়্যার এবং Raspberry Pi

এই পাঠের এই অংশে, আপনি একটি MQTT ব্রোকার থেকে আপনার Raspberry Pi বা ভার্চুয়াল IoT ডিভাইসে পাঠানো কমান্ডগুলোর জন্য সাবস্ক্রাইব করবেন।

## কমান্ডের জন্য সাবস্ক্রাইব করুন

পরবর্তী ধাপে MQTT ব্রোকার থেকে পাঠানো কমান্ডগুলোর জন্য সাবস্ক্রাইব করতে হবে এবং সেগুলোর প্রতিক্রিয়া জানাতে হবে।

### কাজ

কমান্ডের জন্য সাবস্ক্রাইব করুন।

1. VS Code-এ nightlight প্রজেক্টটি খুলুন।

1. আপনি যদি ভার্চুয়াল IoT ডিভাইস ব্যবহার করেন, তাহলে নিশ্চিত করুন যে টার্মিনালে ভার্চুয়াল এনভায়রনমেন্ট চলছে। Raspberry Pi ব্যবহার করলে আপনি ভার্চুয়াল এনভায়রনমেন্ট ব্যবহার করবেন না।

1. এর সংজ্ঞাগুলোর পরে নিচের কোডটি যোগ করুন `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    এটি `server_command_topic` হলো MQTT টপিক, যেটিতে ডিভাইসটি LED কমান্ড গ্রহণের জন্য সাবস্ক্রাইব করবে।

1. মেইন লুপের ঠিক ওপরে, এর পরে নিচের কোডটি যোগ করুন `mqtt_client.loop_start()` লাইনটির:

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

    এই কোডটি একটি ফাংশন সংজ্ঞায়িত করে, `handle_command`, যা একটি বার্তাকে JSON ডকুমেন্ট হিসেবে পড়ে এবং `led_on` প্রপার্টির মান খোঁজে। সেটি যদি `True` হয়, তাহলে LED জ্বলে ওঠে; অন্যথায় এটি নিভে যায়।

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. অ্যাসাইনমেন্টের আগের অংশের কোড যেভাবে চালিয়েছিলেন, একইভাবে এই কোডটি চালান। আপনি যদি ভার্চুয়াল IoT ডিভাইস ব্যবহার করেন, তাহলে নিশ্চিত করুন যে CounterFit অ্যাপটি চলছে এবং লাইট সেন্সর ও LED সঠিক পিনে তৈরি করা হয়েছে।

1. আপনার বাস্তব বা ভার্চুয়াল ডিভাইস দ্বারা শনাক্ত করা আলোর মাত্রা পরিবর্তন করুন। প্রাপ্ত বার্তা এবং পাঠানো কমান্ডগুলো টার্মিনালে লেখা হবে। আলোর মাত্রার ওপর নির্ভর করে LED-টিও জ্বলবে ও নিভবে।

> 💁 এই কোডটি আপনি [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ফোল্ডারে অথবা [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) ফোল্ডারে পাবেন।

😀 MQTT ব্রোকার থেকে আসা কমান্ডের প্রতিক্রিয়া জানাতে আপনি সফলভাবে আপনার ডিভাইসের কোড লিখেছেন।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->