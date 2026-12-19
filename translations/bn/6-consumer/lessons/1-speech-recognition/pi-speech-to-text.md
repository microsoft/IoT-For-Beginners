# বক্তৃতা থেকে লেখা—Raspberry Pi

এই পাঠের অংশে, আপনি speech service ব্যবহার করে ধারণ করা অডিওর বক্তৃতাকে লেখায় রূপান্তর করার কোড লিখবেন।

## অডিও speech service-এ পাঠান

REST API ব্যবহার করে অডিও speech service-এ পাঠানো যায়। speech service ব্যবহার করতে, প্রথমে আপনাকে একটি access token-এর জন্য অনুরোধ করতে হবে, তারপর REST API অ্যাক্সেস করতে সেই token ব্যবহার করতে হবে। এই access token-গুলোর মেয়াদ ১০ মিনিট পর শেষ হয়ে যায়, তাই সেগুলো সবসময় হালনাগাদ রাখতে আপনার কোডের নিয়মিতভাবে token-এর জন্য অনুরোধ করা উচিত।

### কাজ—একটি access token সংগ্রহ করুন

1. খুলুন `smart-timer` আপনার Pi-তে থাকা প্রকল্পটি।

1. সরিয়ে ফেলুন `play_audio` ফাংশনটি। আপনি যা বলেছেন তা আবার শোনানোর জন্য স্মার্ট টাইমারটি ব্যবহার করতে চান না, তাই এই ফাংশনটির আর প্রয়োজন নেই।

1. নিচের import-টি `app.py` ফাইলের শুরুতে যোগ করুন:

    ```python
    import requests
    ```

1. নিচের কোডটি যোগ করুন `while True` লুপের আগে, speech service-এর জন্য কিছু সেটিংস নির্ধারণ করতে:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    প্রতিস্থাপন করুন `<key>` আপনার speech service রিসোর্সের API key দিয়ে। প্রতিস্থাপন করুন `<location>` speech service রিসোর্স তৈরি করার সময় আপনি যে অবস্থান ব্যবহার করেছিলেন সেটি দিয়ে।

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. এর নিচে, একটি access token পাওয়ার জন্য নিচের ফাংশনটি যোগ করুন:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    এটি একটি token ইস্যু করার এন্ডপয়েন্টে API key-টি হেডার হিসেবে পাঠিয়ে কল করে। এই কলটি একটি access token ফেরত দেয়, যা speech service-গুলোতে কল করতে ব্যবহার করা যায়।

1. এর নিচে, REST API ব্যবহার করে ধারণ করা অডিওর বক্তৃতাকে লেখায় রূপান্তর করার জন্য একটি ফাংশন নির্ধারণ করুন:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. এই ফাংশনের ভেতরে, REST API URL এবং হেডারগুলো সেট আপ করুন:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    এটি speech service রিসোর্সের অবস্থান ব্যবহার করে একটি URL তৈরি করে। এরপর এটি `get_access_token` ফাংশন থেকে পাওয়া access token এবং অডিও ধারণ করতে ব্যবহৃত sample rate দিয়ে হেডারগুলো পূরণ করে। সবশেষে, অডিওতে ব্যবহৃত ভাষা-সহ URL-এর সঙ্গে পাঠানোর জন্য কিছু প্যারামিটার নির্ধারণ করে।

1. এর নিচে, REST API-তে কল করে লেখা ফেরত পাওয়ার জন্য নিচের কোডটি যোগ করুন:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    এটি URL-এ কল করে এবং প্রতিক্রিয়ায় আসা JSON মানটি ডিকোড করে। প্রতিক্রিয়ার `RecognitionStatus` মানটি নির্দেশ করে, কলটি সফলভাবে বক্তৃতাকে লেখায় রূপান্তর করতে পেরেছে কি না, এবং যদি তা `Success` হয়, তাহলে ফাংশনটি লেখাটি ফেরত দেয়; অন্যথায় একটি খালি স্ট্রিং ফেরত দেয়।

1. এর ওপরে `while True:` লুপে, speech-to-text service থেকে ফেরত পাওয়া লেখা প্রক্রিয়া করার জন্য একটি ফাংশন নির্ধারণ করুন। আপাতত এই ফাংশনটি শুধু কনসোলে লেখাটি প্রিন্ট করবে।

    ```python
    def process_text(text):
        print(text)
    ```

1. সবশেষে, কলটি প্রতিস্থাপন করুন `play_audio` লুপের মধ্যে `while True` ফাংশনটিতে কল দিয়ে `convert_speech_to_text` ফাংশনটিতে লেখাটি পাঠিয়ে: `process_text` ফাংশনটি:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. কোডটি চালান। বোতাম টিপে মাইক্রোফোনে কথা বলুন। কথা বলা শেষ হলে বোতামটি ছেড়ে দিন; অডিওটি লেখায় রূপান্তরিত হয়ে কনসোলে প্রিন্ট হবে।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    বিভিন্ন ধরনের বাক্য বলার চেষ্টা করুন, পাশাপাশি এমন বাক্যও বলুন যেখানে শব্দের উচ্চারণ একই হলেও অর্থ ভিন্ন। উদাহরণস্বরূপ, আপনি যদি ইংরেজিতে কথা বলেন, তাহলে বলুন 'I want to buy two bananas and an apple too', এবং লক্ষ্য করুন—শুধু শব্দের উচ্চারণ নয়, প্রসঙ্গের ভিত্তিতে এটি কীভাবে সঠিক to, two এবং too ব্যবহার করে।

> 💁 এই কোডটি পাওয়া যাবে [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) ফোল্ডারে।

😀 আপনার speech-to-text প্রোগ্রামটি সফল হয়েছে!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->