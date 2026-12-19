# বক্তৃতা অনুবাদ করুন - Raspberry Pi

এই পাঠের অংশে, অনুবাদক পরিষেবা ব্যবহার করে লেখা অনুবাদ করার কোড লিখবেন।

## অনুবাদক পরিষেবা ব্যবহার করে লেখাকে বক্তৃতায় রূপান্তর করুন

স্পিচ পরিষেবার REST API সরাসরি অনুবাদ সমর্থন করে না। এর বদলে, স্পিচ-টু-টেক্সট পরিষেবা থেকে তৈরি করা লেখা এবং কথ্য উত্তরের লেখা অনুবাদ করতে আপনি Translator পরিষেবা ব্যবহার করতে পারেন। এই পরিষেবাটিতে একটি REST API রয়েছে, যা দিয়ে লেখা অনুবাদ করা যায়।

### কাজ - লেখা অনুবাদ করতে Translator রিসোর্স ব্যবহার করুন

1. আপনার স্মার্ট টাইমারে দুটি ভাষা নির্ধারণ করা থাকবে - LUIS প্রশিক্ষণের জন্য ব্যবহৃত সার্ভারের ভাষা (ব্যবহারকারীর সঙ্গে কথা বলার বার্তা তৈরি করতেও একই ভাষা ব্যবহার করা হয়)এবং ব্যবহারকারীর বলা ভাষা। আপডেট করুন `language` ভেরিয়েবলটিকে ব্যবহারকারীর বলা ভাষা হিসেবে নির্ধারণ করুন, এবং একটি নতুন ভেরিয়েবল যোগ করুন যার নাম `server_language` LUIS প্রশিক্ষণের জন্য ব্যবহৃত ভাষার জন্য:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    প্রতিস্থাপন করুন `<user language>` যে ভাষায় আপনি কথা বলবেন তার লোকেল নাম দিয়ে, যেমন `fr-FR` ফরাসি ভাষার জন্য, অথবা `zn-HK` ক্যান্টনিজ ভাষার জন্য।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/bn/bing-translate.348aa796d6efe2a9.webp)

1. নিচে Translator API কী যোগ করুন `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    প্রতিস্থাপন করুন `<key>` আপনার Translator পরিষেবা রিসোর্সের API কী দিয়ে।

1. এর ওপরে `say` ফাংশনটি, একটি `translate_text` ফাংশন নির্ধারণ করুন, যা সার্ভারের ভাষা থেকে ব্যবহারকারীর ভাষায় লেখা অনুবাদ করবে:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    এই ফাংশনে from এবং to ভাষা পাঠানো হয় - কথা শনাক্ত করার সময় আপনার অ্যাপকে ব্যবহারকারীর ভাষা থেকে সার্ভারের ভাষায় রূপান্তর করতে হবে, আর কথ্য প্রতিক্রিয়া দেওয়ার সময় সার্ভারের ভাষা থেকে ব্যবহারকারীর ভাষায় রূপান্তর করতে হবে।

1. এই ফাংশনের ভেতরে, REST API কলের URL এবং হেডার নির্ধারণ করুন:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    এই API-এর URL অবস্থান-নির্দিষ্ট নয়; বরং অবস্থানটি হেডার হিসেবে পাঠানো হয়। API কী সরাসরি ব্যবহার করা হয়, তাই স্পিচ পরিষেবার মতো টোকেন ইস্যুকারী API থেকে অ্যাক্সেস টোকেন নেওয়ার প্রয়োজন নেই।

1. এর নিচে কলের প্যারামিটার এবং বডি নির্ধারণ করুন:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    টি `params` API কলে পাঠানোর প্যারামিটার নির্ধারণ করে, এবং from ও to ভাষা পাঠায়। এই কলটি `from` ভাষার লেখা `to` ভাষায় অনুবাদ করবে।

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API কল করুন এবং প্রতিক্রিয়া নিন:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ফিরে আসা প্রতিক্রিয়াটি একটি JSON অ্যারে, যাতে অনুবাদগুলোসহ একটি আইটেম থাকে। এই আইটেমে বডিতে পাঠানো সব আইটেমের অনুবাদের জন্য একটি অ্যারে রয়েছে।

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. ফেরত দিন `test` অ্যারেতে থাকা প্রথম আইটেমের প্রথম অনুবাদ থেকে প্রপার্টিটি:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. আপডেট করুন `while True` লুপটিকে, যাতে কল থেকে পাওয়া লেখাটি `convert_speech_to_text` ব্যবহারকারীর ভাষা থেকে সার্ভারের ভাষায় অনুবাদ হয়:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    এই কোডটি কনসোলে লেখার মূল এবং অনূদিত সংস্করণও প্রিন্ট করে।

1. আপডেট করুন `say` ফাংশনটিকে, যাতে বলার জন্য লেখাটি সার্ভারের ভাষা থেকে ব্যবহারকারীর ভাষায় অনুবাদ হয়:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    এই কোডটি কনসোলে লেখার মূল এবং অনূদিত সংস্করণও প্রিন্ট করে।

1. আপনার কোড চালান। নিশ্চিত করুন যে আপনার ফাংশন অ্যাপ চলছে, এবং ব্যবহারকারীর ভাষায় একটি টাইমারের অনুরোধ করুন—হয় নিজে সেই ভাষায় কথা বলে, অথবা অনুবাদ অ্যাপ ব্যবহার করে।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 বিভিন্ন ভাষায় কিছু বলার ধরন আলাদা হওয়ায়, আপনি LUIS-কে দেওয়া উদাহরণগুলোর থেকে সামান্য ভিন্ন অনুবাদ পেতে পারেন। এমন হলে, LUIS-এ আরও উদাহরণ যোগ করুন, আবার প্রশিক্ষণ দিন এবং মডেলটি পুনরায় প্রকাশ করুন।

> 💁 এই কোডটি আপনি খুঁজে পাবেন [কোড/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) ফোল্ডারে।

😀 আপনার বহুভাষিক টাইমার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->