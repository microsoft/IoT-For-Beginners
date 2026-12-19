# Konuşmayı çevirme - Sanal IoT Cihazı

Bu ders bölümünde, konuşmayı metne dönüştürürken konuşmayı konuşma hizmetini kullanarak çevirmek, ardından konuşulan bir yanıt oluşturmadan önce metni Translator hizmetini kullanarak çevirmek için kod yazacaksınız.

## Konuşmayı çevirmek için konuşma hizmetini kullanma

Konuşma hizmeti, konuşmayı alıp yalnızca aynı dilde metne dönüştürmekle kalmaz, çıktıyı başka dillere de çevirebilir.

### Görev - konuşmayı çevirmek için konuşma hizmetini kullanma

1. VS Code'da `smart-timer` projesini açın ve terminalde sanal ortamın yüklendiğinden emin olun.

1. Mevcut içe aktarma ifadelerinin altına aşağıdaki içe aktarma ifadelerini ekleyin:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Bu, konuşmayı çevirmek için kullanılan sınıfları ve `requests` bu derste daha sonra Translator hizmetine çağrı yapmak için kullanılacak bir kitaplığı içe aktarır.

1. Akıllı zamanlayıcınızda 2 dil ayarlanacak: LUIS'i eğitmek için kullanılan sunucu dili (aynı dil, kullanıcıya söylenecek mesajları oluşturmak için de kullanılır), ve kullanıcı tarafından konuşulan dil. Şunu güncelleyin: `language` değişkenini, kullanıcının konuşacağı dil olarak ayarlayın ve LUIS'i eğitmek için kullanılan dil için `server_language` adında yeni bir değişken ekleyin:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Şunu `<user language>` konuşacağınız dilin yerel ayar adıyla değiştirin; örneğin `fr-FR` Fransızca için `zn-HK` veya Kantonca için.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/tr/bing-translate.348aa796d6efe2a9.webp)

1. Şu `recognizer_config` ve `recognizer` bildirimlerini aşağıdakilerle değiştirin:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Bu, kullanıcı dilinde konuşmayı tanımak ve kullanıcı ile sunucu dillerinde çeviriler oluşturmak için bir çeviri yapılandırması oluşturur. Ardından bu yapılandırmayı kullanarak bir çeviri tanıyıcısı oluşturur: konuşma tanıma çıktısını birden çok dile çevirebilen bir konuşma tanıyıcısı.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Şunu güncelleyin: `recognized` işlevinin içeriğinin tamamını aşağıdakilerle değiştirin:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Bu kod, tanınan olayın konuşma çevrildiği için tetiklenip tetiklenmediğini denetler (bu olay, konuşma tanındığında ancak çevrilmediğinde olduğu gibi başka zamanlarda da tetiklenebilir). Konuşma çevrildiyse, sunucu diliyle eşleşen çeviriyi `args.result.translations` sözlüğünde bulur.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Çevirileri test etmek için bu kodu çalıştırın. İşlev uygulamanızın çalıştığından emin olun ve kullanıcı dilinde bir zamanlayıcı isteyin; bu dili kendiniz konuşabilir veya bir çeviri uygulaması kullanabilirsiniz.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator hizmetini kullanarak metni çevirme

Konuşma hizmeti, metnin konuşmaya çevrilmesini desteklemez. Bunun yerine metni çevirmek için Translator hizmetini kullanabilirsiniz. Bu hizmette, metni çevirmek için kullanabileceğiniz bir REST API bulunur.

### Görev - metni çevirmek için Translator kaynağını kullanma

1. Translator API anahtarını şunun altına ekleyin: `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Şunu `<key>` Translator hizmeti kaynağınızın API anahtarıyla değiştirin.

1. Şunun üstünde `say` işlevini tanımlayın ve bir `translate_text` sunucu dilinden kullanıcı diline metin çevirecek işlev tanımlayın:

    ```python
    def translate_text(text):
    ```

1. Bu işlevin içinde, REST API çağrısı için URL'yi ve üst bilgileri tanımlayın:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Bu API'nin URL'si konuma özgü değildir; bunun yerine konum, üst bilgi olarak iletilir. API anahtarı doğrudan kullanılır, bu nedenle konuşma hizmetinden farklı olarak belirteç veren API'den erişim belirteci almanız gerekmez.

1. Bunun altında, çağrının parametrelerini ve gövdesini tanımlayın:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Şu `params` API çağrısına iletilecek parametreleri tanımlar; kaynak ve hedef dilleri iletir. Bu çağrı, `from` dilindeki metni `to` diline çevirir.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API çağrısını yapın ve yanıtı alın:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Dönen yanıt, çevirileri içeren bir öğeden oluşan JSON dizisidir. Bu öğede, gövdede iletilen tüm öğelerin çevirilerini içeren bir dizi bulunur.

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

1. Dizideki ilk öğenin ilk çevirisindeki `test` özelliğini döndürün:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Şunu güncelleyin: `say` SSML oluşturulmadan önce söylenecek metni çevirmek için işlevi kullanın:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Bu kod ayrıca metnin özgün ve çevrilmiş sürümlerini konsola yazdırır.

1. Kodunuzu çalıştırın. İşlev uygulamanızın çalıştığından emin olun ve kullanıcı dilinde bir zamanlayıcı isteyin; bu dili kendiniz konuşabilir veya bir çeviri uygulaması kullanabilirsiniz.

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

    > 💁 Farklı dillerde bir şeyi ifade etme biçimleri değiştiğinden, LUIS'e verdiğiniz örneklerden biraz farklı çeviriler elde edebilirsiniz. Böyle bir durumda LUIS'e daha fazla örnek ekleyin, modeli yeniden eğitin ve ardından yeniden yayımlayın.

> 💁 Bu kodu [kod/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) klasöründe bulabilirsiniz.

😀 Çok dilli zamanlayıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->