# টেক্সট থেকে কথায় - ভার্চুয়াল IoT ডিভাইস

পাঠের এই অংশে, আপনি স্পিচ সার্ভিস ব্যবহার করে টেক্সটকে কথায় রূপান্তরের কোড লিখবেন।

## টেক্সটকে কথায় রূপান্তর করুন

গত পাঠে স্পিচকে টেক্সটে রূপান্তর করতে ব্যবহৃত স্পিচ সার্ভিসেস SDK-টি টেক্সটকে আবার কথায় রূপান্তর করতেও ব্যবহার করা যায়। স্পিচের অনুরোধ করার সময়, কোন কণ্ঠস্বর ব্যবহার করতে হবে তা জানাতে হবে, কারণ বিভিন্ন কণ্ঠস্বর ব্যবহার করে স্পিচ তৈরি করা যায়।

প্রতিটি ভাষায় বিভিন্ন কণ্ঠস্বরের একটি পরিসর রয়েছে, এবং স্পিচ সার্ভিসেস SDK থেকে প্রতিটি ভাষার সমর্থিত কণ্ঠস্বরের তালিকা পাওয়া যায়।

### কাজ - টেক্সটকে কথায় রূপান্তর করুন

1. খুলুন `smart-timer` প্রকল্পটি VS Code-এ, এবং নিশ্চিত করুন যে টার্মিনালে ভার্চুয়াল এনভায়রনমেন্ট লোড করা আছে।

1. ইমপোর্ট করুন `SpeechSynthesizer` থেকে `azure.cognitiveservices.speech` প্যাকেজটি বিদ্যমান ইমপোর্টগুলোর সঙ্গে যোগ করুন:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. এর উপরে `say` ফাংশনটি, স্পিচ সিন্থেসাইজারের সঙ্গে ব্যবহারের জন্য একটি স্পিচ কনফিগারেশন তৈরি করুন:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    এতে রিকগনাইজারের ব্যবহৃত একই API কী, অবস্থান এবং ভাষা ব্যবহার করা হয়েছে।

1. এর নিচে, একটি কণ্ঠস্বর পেতে এবং সেটি স্পিচ কনফিগে সেট করতে নিচের কোডটি যোগ করুন:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    এটি উপলভ্য সব কণ্ঠস্বরের একটি তালিকা সংগ্রহ করে, তারপর ব্যবহৃত ভাষার সঙ্গে মেলে এমন প্রথম কণ্ঠস্বরটি খুঁজে বের করে।

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. এর বিষয়বস্তু আপডেট করুন `say` ফাংশনটি, যাতে প্রতিক্রিয়ার জন্য SSML তৈরি হয়:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. এর নিচে, স্পিচ রিকগনিশন বন্ধ করুন, SSML বলুন, তারপর আবার রিকগনিশন শুরু করুন:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    টেক্সটটি বলার সময় রিকগনিশন বন্ধ রাখা হয়, যাতে টাইমার শুরু হওয়ার ঘোষণা শনাক্ত হয়ে LUIS-এ পাঠানো না হয় এবং সম্ভবত নতুন টাইমার সেট করার অনুরোধ হিসেবে ব্যাখ্যা না করা হয়।

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. অ্যাপটি চালান এবং নিশ্চিত করুন যে ফাংশন অ্যাপটিও চলছে। কয়েকটি টাইমার সেট করুন; আপনি শুনতে পাবেন যে আপনার টাইমার সেট হয়েছে বলে একটি কণ্ঠস্বর জানাচ্ছে, তারপর টাইমার শেষ হলে আরেকটি কণ্ঠস্বর জানাবে।

> 💁 এই কোডটি আপনি খুঁজে পাবেন [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) ফোল্ডারে।

😀 আপনার টাইমার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->