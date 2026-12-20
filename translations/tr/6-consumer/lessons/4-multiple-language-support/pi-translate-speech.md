# Konuşmayı çevirme - Raspberry Pi

Dersin bu bölümünde, çeviri hizmetini kullanarak metni çevirmek için kod yazacaksınız.

## Çeviri hizmetini kullanarak metni konuşmaya dönüştürme

Speech hizmetinin REST API'si doğrudan çevirileri desteklemez. Bunun yerine, speech-to-text hizmetinin oluşturduğu metni ve konuşulan yanıtın metnini çevirmek için Translator hizmetini kullanabilirsiniz. Bu hizmette, metni çevirmek için kullanabileceğiniz bir REST API bulunur.

### Görev - metni çevirmek için Translator kaynağını kullanma

1. Akıllı zamanlayıcınızda iki dil ayarlanmış olacak: LUIS'i eğitmek için kullanılan sunucunun dili (aynı dil, kullanıcıya söylenecek mesajları oluşturmak için de kullanılır), bir de kullanıcının konuştuğu dil. Şu `language` değişkenini, kullanıcının konuşacağı dil olarak ayarlayın ve LUIS'i eğitmek için kullanılan dili belirten yeni bir değişken ekleyin: `server_language` LUIS'i eğitmek için kullanılan dil:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Şunu `<user language>` konuşacağınız dilin yerel ayar adıyla değiştirin; örneğin `fr-FR` Fransızca için `zn-HK` veya Kantonca için.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/tr/bing-translate.348aa796d6efe2a9.webp)

1. Translator API anahtarını şu değişkenin altına ekleyin `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Şunu `<key>` Translator hizmeti kaynağınızın API anahtarıyla değiştirin.

1. ... işlevinin üstünde `say` sunucu dilindeki metni kullanıcı diline çevirecek bir işlev tanımlayın: `translate_text` sunucu dilinden kullanıcı diline metin çevirecek bir işlev:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Kaynak ve hedef diller bu işleve aktarılır. Uygulamanızın, konuşmayı tanırken kullanıcı dilinden sunucu diline, sözlü yanıt verirken ise sunucu dilinden kullanıcı diline çeviri yapması gerekir.

1. Bu işlevin içinde, REST API çağrısı için URL'yi ve üstbilgileri tanımlayın:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Bu API'nin URL'si konuma özgü değildir; bunun yerine konum bir üstbilgi olarak aktarılır. API anahtarı doğrudan kullanılır; bu nedenle Speech hizmetinden farklı olarak token issuer API'sinden erişim belirteci almanız gerekmez.

1. Bunun altında çağrı için parametreleri ve gövdeyi tanımlayın:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Bu `params` API çağrısına aktarılacak parametreleri tanımlar ve kaynak ile hedef dilleri belirtir. Bu çağrı, `from` dilindeki metni `to` diline çevirir.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API çağrısını yapın ve yanıtı alın:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Dönen yanıt, çevirileri içeren bir öğeden oluşan JSON dizisidir. Bu öğede, gövdede aktarılan tüm öğelerin çevirilerini içeren bir dizi bulunur.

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

1. Dizideki ilk öğenin ilk çevirisinden `test` özelliğini döndürün:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Güncelleyin `while True` döngüsünü; çağrıdan gelen metni `convert_speech_to_text` kullanıcı dilinden sunucu diline çevirecek şekilde:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Bu kod ayrıca metnin özgün ve çevrilmiş hâllerini konsola yazdırır.

1. Güncelleyin `say` işlevini, söylenecek metni sunucu dilinden kullanıcı diline çevirecek şekilde:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Bu kod ayrıca metnin özgün ve çevrilmiş hâllerini konsola yazdırır.

1. Kodunuzu çalıştırın. Function uygulamanızın çalıştığından emin olun ve kendi konuşmanızla ya da bir çeviri uygulaması kullanarak kullanıcı dilinde bir zamanlayıcı isteyin.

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

    > 💁 Farklı dillerde bir şeyi ifade etmenin farklı yolları olduğundan, LUIS'e verdiğiniz örneklerden biraz farklı çeviriler elde edebilirsiniz. Böyle olursa LUIS'e daha fazla örnek ekleyin, modeli yeniden eğitin ve ardından yeniden yayımlayın.

> 💁 Bu kodu şu [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) klasöründe bulabilirsiniz.

😀 Çok dilli zamanlayıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->