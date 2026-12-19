# স্পিচ থেকে টেক্সট - ভার্চুয়াল IoT ডিভাইস

এই পাঠের অংশে, স্পিচ সার্ভিস ব্যবহার করে আপনার মাইক্রোফোনে ধারণ করা কথাকে টেক্সটে রূপান্তর করার জন্য আপনি কোড লিখবেন।

## স্পিচকে টেক্সটে রূপান্তর করুন

Windows, Linux এবং macOS-এ, স্পিচ সার্ভিসেস Python SDK ব্যবহার করে আপনার মাইক্রোফোনের শব্দ শোনা যায় এবং শনাক্ত হওয়া কথাকে টেক্সটে রূপান্তর করা যায়। এটি অবিরত শুনতে থাকবে, অডিওর মাত্রা শনাক্ত করবে এবং অডিওর মাত্রা কমে গেলে—যেমন কথার একটি অংশের শেষে—কথাকে টেক্সটে রূপান্তরের জন্য পাঠাবে।

### কাজ - স্পিচকে টেক্সটে রূপান্তর করুন

1. আপনার কম্পিউটারে একটি ফোল্ডার তৈরি করে তাতে নতুন Python অ্যাপ তৈরি করুন, যার নাম `smart-timer` এবং একটিমাত্র ফাইল থাকবে, যার নাম `app.py` এবং একটি Python ভার্চুয়াল এনভায়রনমেন্ট।

1. স্পিচ সার্ভিসেসের জন্য Pip প্যাকেজটি ইনস্টল করুন। ভার্চুয়াল এনভায়রনমেন্ট সক্রিয় থাকা অবস্থায় টার্মিনাল থেকে এটি ইনস্টল করছেন কি না, তা নিশ্চিত করুন।

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ আপনি যদি নিচের ত্রুটিটি পান:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > তাহলে আপনাকে Pip আপডেট করতে হবে। নিচের কমান্ডটি ব্যবহার করে তা করুন, তারপর প্যাকেজটি আবার ইনস্টল করার চেষ্টা করুন
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. নিচের import-গুলো যোগ করুন `app.py` ফাইলে:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    এতে স্পিচ শনাক্ত করার জন্য ব্যবহৃত কিছু ক্লাস ইমপোর্ট করা হয়।

1. কিছু কনফিগারেশন ঘোষণা করতে নিচের কোডটি যোগ করুন:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    প্রতিস্থাপন করুন `<key>` আপনার স্পিচ সার্ভিসের API কী দিয়ে। প্রতিস্থাপন করুন `<location>` স্পিচ সার্ভিস রিসোর্স তৈরি করার সময় আপনি যে অবস্থানটি ব্যবহার করেছিলেন, সেটি দিয়ে।

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. স্পিচ রেকগনাইজার তৈরি করতে নিচের কোডটি যোগ করুন:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. স্পিচ রেকগনাইজারটি একটি ব্যাকগ্রাউন্ড থ্রেডে চলে, অডিও শোনে এবং তাতে থাকা কথাকে টেক্সটে রূপান্তর করে। আপনি একটি কলব্যাক ফাংশন ব্যবহার করে টেক্সট পেতে পারেন—এটি এমন একটি ফাংশন, যা আপনি সংজ্ঞায়িত করে রেকগনাইজারের কাছে পাঠান। প্রতিবার কথা শনাক্ত হলে কলব্যাকটি কল করা হয়। কলব্যাকটি সংজ্ঞায়িত করে রেকগনাইজারের কাছে পাঠাতে এবং টেক্সট প্রক্রিয়াকরণের জন্য একটি ফাংশন নির্ধারণ করতে নিচের কোডটি যোগ করুন, যা টেক্সটটি কনসোলে লিখবে:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. আপনি স্পষ্টভাবে চালু না করলে রেকগনাইজার শোনা শুরু করে না। শনাক্তকরণ শুরু করতে নিচের কোডটি যোগ করুন। এটি ব্যাকগ্রাউন্ডে চলে, তাই অ্যাপ্লিকেশন চালু রাখতে সেটিকে বিরতিসহ একটি অসীম লুপও চালাতে হবে।

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. এই অ্যাপটি চালান। আপনার মাইক্রোফোনে কথা বলুন; টেক্সটে রূপান্তরিত অডিও কনসোলে দেখানো হবে।

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    বিভিন্ন ধরনের বাক্য বলার চেষ্টা করুন, সেই সঙ্গে এমন বাক্যও বলুন যেখানে শব্দগুলোর উচ্চারণ একই রকম হলেও অর্থ আলাদা। উদাহরণস্বরূপ, আপনি যদি ইংরেজিতে কথা বলেন, তাহলে বলুন 'I want to buy two bananas and an apple too', এবং খেয়াল করুন কীভাবে শব্দগুলোর উচ্চারণের বদলে প্রসঙ্গ অনুযায়ী সঠিক to, two এবং too ব্যবহার করা হয়।

> 💁 এই কোডটি খুঁজে পাবেন [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) ফোল্ডারে।

😀 আপনার স্পিচ থেকে টেক্সট প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->