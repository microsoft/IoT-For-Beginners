# বক্তৃতা অনুবাদ করুন - ভার্চুয়াল IoT ডিভাইস

এই পাঠের অংশে, আপনি স্পিচ সার্ভিস ব্যবহার করে বক্তৃতাকে লেখায় রূপান্তর করার সময় তা অনুবাদ করার কোড লিখবেন, তারপর কথ্য উত্তর তৈরি করার আগে Translator সার্ভিস ব্যবহার করে লেখা অনুবাদ করবেন।

## বক্তৃতা অনুবাদ করতে স্পিচ সার্ভিস ব্যবহার করুন

স্পিচ সার্ভিস বক্তৃতা গ্রহণ করে শুধু সেটিকে একই ভাষায় লেখায় রূপান্তরই করতে পারে না, বরং ফলাফল অন্য ভাষায় অনুবাদও করতে পারে।

### কাজ - বক্তৃতা অনুবাদ করতে স্পিচ সার্ভিস ব্যবহার করুন

1. খুলুন `smart-timer` প্রজেক্টটি VS Code-এ খুলুন এবং টার্মিনালে ভার্চুয়াল এনভায়রনমেন্ট লোড করা আছে কি না নিশ্চিত করুন।

1. বিদ্যমান ইমপোর্টগুলোর নিচে নিম্নলিখিত import স্টেটমেন্টগুলো যোগ করুন:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    এটি বক্তৃতা অনুবাদ করতে ব্যবহৃত ক্লাসগুলো ইমপোর্ট করে, এবং একটি `requests` লাইব্রেরি, যা এই পাঠের পরে Translator সার্ভিসে কল করার জন্য ব্যবহার করা হবে।

1. আপনার স্মার্ট টাইমারে ২টি ভাষা থাকবে - LUIS-কে প্রশিক্ষণ দিতে ব্যবহৃত সার্ভারের ভাষা (ব্যবহারকারীর সঙ্গে কথা বলার বার্তা তৈরি করতেও একই ভাষা ব্যবহার করা হয়), এবং ব্যবহারকারীর কথ্য ভাষা। ব্যবহারকারীর কথ্য ভাষা নির্ধারণ করতে `language` ভেরিয়েবলটি হালনাগাদ করুন, এবং LUIS-কে প্রশিক্ষণ দিতে ব্যবহৃত ভাষার জন্য `server_language` নামে একটি নতুন ভেরিয়েবল যোগ করুন:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    প্রতিস্থাপন করুন `<user language>` যে ভাষায় আপনি কথা বলবেন তার লোকেল নাম দিয়ে, যেমন `fr-FR` ফরাসির জন্য `zn-HK` অথবা ক্যান্টনিজের জন্য।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/bn/bing-translate.348aa796d6efe2a9.webp)

1. প্রতিস্থাপন করুন `recognizer_config` এবং `recognizer` ডিক্লারেশনগুলো নিচের কোড দিয়ে:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    এটি ব্যবহারকারীর ভাষায় বক্তৃতা শনাক্ত করার জন্য এবং ব্যবহারকারী ও সার্ভারের ভাষায় অনুবাদ তৈরি করার জন্য একটি অনুবাদ কনফিগারেশন তৈরি করে। এরপর এই কনফিগারেশন ব্যবহার করে একটি অনুবাদক শনাক্তকারী তৈরি করে - এটি এমন একটি স্পিচ শনাক্তকারী, যা বক্তৃতা শনাক্তকরণের ফলাফল একাধিক ভাষায় অনুবাদ করতে পারে।

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. হালনাগাদ করুন `recognized` ফাংশনটি, ফাংশনের সম্পূর্ণ বিষয়বস্তু নিচের কোড দিয়ে প্রতিস্থাপন করে:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    এই কোডটি পরীক্ষা করে, শনাক্ত করা ইভেন্টটি বক্তৃতা অনুবাদ হওয়ার কারণে ঘটেছে কি না (এই ইভেন্ট অন্য সময়েও ঘটতে পারে, যেমন বক্তৃতা শনাক্ত হয়েছে কিন্তু অনুবাদ করা হয়নি). বক্তৃতা অনুবাদ করা হয়ে থাকলে, এটি `args.result.translations` ডিকশনারিতে সার্ভারের ভাষার সঙ্গে মেলে এমন অনুবাদটি খুঁজে বের করে।

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. অনুবাদগুলো পরীক্ষা করতে এই কোডটি চালান। নিশ্চিত করুন যে আপনার ফাংশন অ্যাপ চলছে, এবং ব্যবহারকারীর ভাষায় টাইমারের অনুরোধ করুন—নিজে সেই ভাষায় কথা বলে, অথবা অনুবাদ অ্যাপ ব্যবহার করে।

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator সার্ভিস ব্যবহার করে লেখা অনুবাদ করুন

স্পিচ সার্ভিস লেখা থেকে বক্তৃতায় অনুবাদ সমর্থন করে না। এর পরিবর্তে, লেখা অনুবাদ করতে আপনি Translator সার্ভিস ব্যবহার করতে পারেন। এই সার্ভিসে একটি REST API আছে, যা দিয়ে লেখা অনুবাদ করা যায়।

### কাজ - লেখা অনুবাদ করতে Translator রিসোর্স ব্যবহার করুন

1. নিচে Translator API কী যোগ করুন `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    প্রতিস্থাপন করুন `<key>` আপনার Translator সার্ভিস রিসোর্সের API কী দিয়ে।

1. এর ওপরে `say` ফাংশনটি, একটি `translate_text` ফাংশন নির্ধারণ করুন, যা সার্ভারের ভাষা থেকে ব্যবহারকারীর ভাষায় লেখা অনুবাদ করবে:

    ```python
    def translate_text(text):
    ```

1. এই ফাংশনের ভেতরে, REST API কলের URL এবং হেডার নির্ধারণ করুন:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    এই API-র URL অবস্থাননির্ভর নয়; বরং অবস্থানটি হেডার হিসেবে পাঠানো হয়। API কী সরাসরি ব্যবহার করা হয়, তাই স্পিচ সার্ভিসের মতো টোকেন ইস্যুকারী API থেকে অ্যাক্সেস টোকেন নেওয়ার প্রয়োজন নেই।

1. এর নিচে কলের প্যারামিটার ও বডি নির্ধারণ করুন:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    এটি `params` API কলের জন্য পাঠানোর প্যারামিটারগুলো নির্ধারণ করে, এবং from ও to ভাষা পাঠায়। এই কলটি `from` ভাষার লেখা অনুবাদ করে `to` ভাষায়।

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API কলটি করুন এবং প্রতিক্রিয়াটি নিন:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ফিরে আসা প্রতিক্রিয়াটি একটি JSON অ্যারে, যাতে একটি আইটেম থাকে এবং সেই আইটেমে অনুবাদগুলো রয়েছে। এই আইটেমে বডিতে পাঠানো সব আইটেমের অনুবাদের জন্য একটি অ্যারে থাকে।

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. ফেরত দিন `test` অ্যারেতে থাকা প্রথম আইটেমের প্রথম অনুবাদ থেকে প্রপার্টিটি:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. হালনাগাদ করুন `say` SSML তৈরি করার আগে বলার লেখাটি অনুবাদ করতে ফাংশনটি:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    এই কোডটি লেখার মূল ও অনূদিত সংস্করণও কনসোলে প্রিন্ট করে।

1. আপনার কোড চালান। নিশ্চিত করুন যে আপনার ফাংশন অ্যাপ চলছে, এবং ব্যবহারকারীর ভাষায় টাইমারের অনুরোধ করুন—নিজে সেই ভাষায় কথা বলে, অথবা অনুবাদ অ্যাপ ব্যবহার করে।

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 বিভিন্ন ভাষায় কথা বলার ধরন আলাদা হওয়ায়, আপনি LUIS-কে দেওয়া উদাহরণগুলোর চেয়ে কিছুটা ভিন্ন অনুবাদ পেতে পারেন। এমন হলে, LUIS-এ আরও উদাহরণ যোগ করুন, আবার প্রশিক্ষণ দিন, তারপর মডেলটি পুনরায় প্রকাশ করুন।

> 💁 এই কোডটি এখানে পাবেন [কোড/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) ফোল্ডারে।

😀 আপনার বহুভাষিক টাইমার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->