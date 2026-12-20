# متن سے تقریر — ورچوئل IoT ڈیوائس

سبق کے اس حصے میں، آپ اسپیچ سروس کا استعمال کرتے ہوئے متن کو تقریر میں تبدیل کرنے کے لیے کوڈ لکھیں گے۔

## متن کو تقریر میں تبدیل کریں

اسپیچ سروسز SDK، جسے آپ نے پچھلے سبق میں تقریر کو متن میں تبدیل کرنے کے لیے استعمال کیا تھا، متن کو دوبارہ تقریر میں تبدیل کرنے کے لیے بھی استعمال کیا جا سکتا ہے۔ تقریر کی درخواست کرتے وقت، آپ کو استعمال ہونے والی آواز فراہم کرنی ہوتی ہے، کیونکہ تقریر مختلف آوازوں میں تیار کی جا سکتی ہے۔

ہر زبان میں مختلف آوازوں کی ایک رینج دستیاب ہوتی ہے، اور آپ اسپیچ سروسز SDK سے ہر زبان کے لیے معاون آوازوں کی فہرست حاصل کر سکتے ہیں۔

### کام — متن کو تقریر میں تبدیل کریں

1. کھولیں `smart-timer` پروجیکٹ کو VS Code میں، اور یقینی بنائیں کہ ٹرمینل میں ورچوئل ماحول لوڈ ہے۔

1. درآمد کریں `SpeechSynthesizer` کو `azure.cognitiveservices.speech` پیکیج سے، اسے موجودہ imports میں شامل کرکے:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. اوپر `say` فنکشن، اسپیچ سنتھیسائزر کے ساتھ استعمال کرنے کے لیے اسپیچ کنفیگریشن بنائیں:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    یہ وہی API key، مقام اور زبان استعمال کرتا ہے جو ریکگنائزر کے لیے استعمال ہوئے تھے۔

1. اس کے نیچے، آواز حاصل کرنے اور اسے اسپیچ کنفیگ پر سیٹ کرنے کے لیے درج ذیل کوڈ شامل کریں:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    یہ تمام دستیاب آوازوں کی فہرست حاصل کرتا ہے، پھر پہلی ایسی آواز تلاش کرتا ہے جو استعمال ہونے والی زبان سے مطابقت رکھتی ہو۔

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. کے مواد کو اپ ڈیٹ کریں `say` فنکشن تاکہ جواب کے لیے SSML تیار ہو:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. اس کے نیچے، اسپیچ ریکگنیشن روکیں، SSML بولیں، پھر ریکگنیشن دوبارہ شروع کریں:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    متن بولے جانے کے دوران ریکگنیشن روک دی جاتی ہے تاکہ ٹائمر شروع ہونے کا اعلان شناخت نہ ہو، LUIS کو نہ بھیجا جائے اور ممکنہ طور پر نیا ٹائمر سیٹ کرنے کی درخواست نہ سمجھا جائے۔

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. ایپ چلائیں، اور یقینی بنائیں کہ فنکشن ایپ بھی چل رہی ہے۔ کچھ ٹائمر سیٹ کریں؛ آپ کو ایک بولتا ہوا جواب سنائی دے گا کہ آپ کا ٹائمر سیٹ ہو گیا ہے، پھر ٹائمر مکمل ہونے پر ایک اور بولتا ہوا جواب سنائی دے گا۔

> 💁 آپ کو یہ کوڈ اس فولڈر میں مل سکتا ہے: [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) فولڈر میں۔

😀 آپ کا ٹائمر پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->