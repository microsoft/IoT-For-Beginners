# আপনার IoT ডিভাইসকে ক্লাউডের সঙ্গে সংযুক্ত করুন - ভার্চুয়াল IoT হার্ডওয়্যার এবং Raspberry Pi

এই পাঠের এই অংশে, আপনি আপনার ভার্চুয়াল IoT ডিভাইস বা Raspberry Pi-কে আপনার IoT Hub-এর সঙ্গে সংযুক্ত করবেন, যাতে টেলিমেট্রি পাঠাতে এবং কমান্ড গ্রহণ করতে পারেন।

## আপনার ডিভাইসকে IoT Hub-এর সঙ্গে সংযুক্ত করুন

পরবর্তী ধাপ হলো আপনার ডিভাইসকে IoT Hub-এর সঙ্গে সংযুক্ত করা।

### কাজ - IoT Hub-এর সঙ্গে সংযোগ করুন

1. খুলুন `soil-moisture-sensor` VS Code-এ ফোল্ডারটি। ভার্চুয়াল IoT ডিভাইস ব্যবহার করলে, টার্মিনালে ভার্চুয়াল এনভায়রনমেন্ট চালু আছে কি না নিশ্চিত করুন।

1. কিছু অতিরিক্ত Pip প্যাকেজ ইনস্টল করুন:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` আপনার IoT Hub-এর সঙ্গে যোগাযোগের জন্য একটি লাইব্রেরি।

1. নিচের ইমপোর্টগুলো যোগ করুন `app.py` ফাইলের শুরুতে, আগে থেকে থাকা ইমপোর্টগুলোর নিচে:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    এই কোডটি আপনার IoT Hub-এর সঙ্গে যোগাযোগের জন্য SDK ইমপোর্ট করে।

1. সরিয়ে ফেলুন `import paho.mqtt.client as mqtt` লাইনটি, কারণ এই লাইব্রেরিটির আর প্রয়োজন নেই। MQTT কোডের সবটুকু সরিয়ে ফেলুন, যার মধ্যে রয়েছে টপিকের নাম, ব্যবহার করা সমস্ত কোড `mqtt_client` এবং `handle_command`। রেখে দিন `while True:` লুপটি, শুধু এই `mqtt_client.publish` লাইনটি লুপ থেকে মুছে ফেলুন।

1. ইমপোর্ট স্টেটমেন্টগুলোর নিচে নিচের কোডটি যোগ করুন:

    ```python
    connection_string = "<connection string>"
    ```

    প্রতিস্থাপন করুন `<connection string>` এই পাঠের আগে ডিভাইসটির জন্য যে সংযোগ স্ট্রিংটি সংগ্রহ করেছিলেন, সেটি দিয়ে।

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. এই কোডের নিচে, IoT Hub-এর সঙ্গে যোগাযোগ করতে পারে এমন একটি ডিভাইস ক্লায়েন্ট অবজেক্ট তৈরি এবং সংযোগ করার জন্য নিচের কোডটি যোগ করুন:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. এই কোডটি চালান। আপনার ডিভাইসটি সংযুক্ত হতে দেখবেন।

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## টেলিমেট্রি পাঠান

এখন আপনার ডিভাইসটি সংযুক্ত হয়েছে, তাই MQTT ব্রোকারের পরিবর্তে IoT Hub-এ টেলিমেট্রি পাঠাতে পারবেন।

### কাজ - টেলিমেট্রি পাঠান

1. নিচের কোডটি যোগ করুন `while True` লুপের ভেতরে, sleep-এর ঠিক আগে:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    এই কোডটি একটি IoT Hub বার্তা তৈরি করে `Message` যাতে মাটির আর্দ্রতার পাঠ JSON স্ট্রিং হিসেবে থাকে, তারপর ডিভাইস-টু-ক্লাউড বার্তা হিসেবে এটি IoT Hub-এ পাঠায়।

## কমান্ড পরিচালনা করুন

রিলেটি নিয়ন্ত্রণ করতে সার্ভার কোড থেকে আসা একটি কমান্ড আপনার ডিভাইসকে পরিচালনা করতে হবে। এটি সরাসরি মেথড অনুরোধ হিসেবে পাঠানো হয়।

## কাজ - সরাসরি মেথড অনুরোধ পরিচালনা করুন

1. নিচের কোডটি যোগ করুন `while True` লুপের আগে:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    এটি একটি মেথড নির্ধারণ করে, `handle_method_request`যা IoT Hub থেকে সরাসরি মেথড কল করা হলে চালানো হবে। প্রতিটি সরাসরি মেথডের একটি নাম থাকে, এবং এই কোডটি এমন একটি মেথড আশা করে যার নাম `relay_on` রিলেটি চালু করতে, এবং `relay_off` রিলেটি বন্ধ করতে।

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. সরাসরি মেথডের ক্ষেত্রে কল করা কোডকে জানাতে হয় যে সেগুলো পরিচালনা করা হয়েছে। অনুরোধটির জন্য একটি প্রতিক্রিয়া তৈরি করতে `handle_method_request` ফাংশনের শেষে নিচের কোডটি যোগ করুন:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    এই কোডটি HTTP স্ট্যাটাস কোড 200-সহ সরাসরি মেথড অনুরোধের একটি প্রতিক্রিয়া পাঠায় এবং সেটি IoT Hub-এ ফেরত পাঠায়।

1. এই ফাংশন সংজ্ঞার নিচে নিচের কোডটি যোগ করুন:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    এই কোডটি IoT Hub ক্লায়েন্টকে বলে, সরাসরি মেথড কল করা হলে `handle_method_request` ফাংশনটি চালাতে।

> আপনি এই কোডটি খুঁজে পাবেন [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) অথবা [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) ফোল্ডারে।

😀 আপনার মাটির আর্দ্রতা সেন্সরের প্রোগ্রামটি আপনার IoT Hub-এর সঙ্গে সংযুক্ত হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->