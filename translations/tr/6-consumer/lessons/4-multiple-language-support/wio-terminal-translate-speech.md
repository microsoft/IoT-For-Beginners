# Konuşmayı çevir - Wio Terminal

Dersin bu bölümünde, çeviri hizmetini kullanarak metni çevirecek kodlar yazacaksınız.

## Çeviri hizmetini kullanarak metni konuşmaya dönüştürme

Konuşma hizmetinin REST API'si doğrudan çevirileri desteklemez. Bunun yerine, konuşmayı metne dönüştürme hizmetinin oluşturduğu metni ve konuşulan yanıtın metnini çevirmek için Translator hizmetini kullanabilirsiniz. Bu hizmette, metni çevirmek için kullanabileceğiniz bir REST API bulunur; ancak kullanımı kolaylaştırmak için bu API, işlev uygulamanızdaki başka bir HTTP tetikleyicisinin içine alınacaktır.

### Görev - metni çevirmek için sunucusuz bir işlev oluşturma

1. Şunu açın: `smart-timer-trigger` VS Code'daki projenizi açın ve sanal ortamın etkin olduğundan emin olarak terminali açın. Etkin değilse terminali kapatıp yeniden oluşturun.

1. Şunu açın: `local.settings.json` dosyasını açın ve Translator API anahtarı ile konum ayarlarını ekleyin:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Şununla değiştirin: `<key>` Translator hizmeti kaynağınızın API anahtarıyla değiştirin. Şununla değiştirin: `<location>` Translator hizmeti kaynağını oluştururken kullandığınız konumla değiştirin.

1. Bu uygulamaya adlı yeni bir HTTP tetikleyicisi ekleyin: `translate-text` Bunun için, işlev uygulaması projesinin kök klasöründe VS Code terminalinden şu komutu çalıştırın:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Bu işlem, adlı bir HTTP tetikleyicisi oluşturur: `translate-text`.

1. Şunun içeriğini değiştirin: `__init__.py` dosyasını, şu klasördeki `translate-text` aşağıdakiyle değiştirin:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Bu kod, HTTP isteğinden metni ve dilleri çıkarır. Ardından dilleri URL parametreleri, çevrilecek metni ise gövde olarak göndererek Translator REST API'sine bir istek gönderir. Son olarak çeviri döndürülür.

1. İşlev uygulamanızı yerel olarak çalıştırın. Ardından bunu, daha önce test ettiğiniz `text-to-timer` HTTP tetikleyicisiyle aynı şekilde curl gibi bir araç kullanarak çağırabilirsiniz. Çevrilecek metni ve dilleri JSON gövdesi olarak gönderdiğinizden emin olun:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Bu örnek, şu ifadeyi çevirir: *Définir une minuterie de 30 secondes* Fransızcadan ABD İngilizcesine. Şu sonucu döndürür: *Set a 30-second timer*.

> 💁 Bu kodu şurada bulabilirsiniz: [kod/işlevler](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) klasöründe.

### Görev - metni çevirmek için Translator işlevini kullanma

1. Şunu açın: `smart-timer` henüz açık değilse VS Code'daki projeyi açın.

1. Akıllı zamanlayıcınızda 2 dil ayarlanmış olacak: LUIS'i eğitmek için kullanılan sunucunun dili (aynı dil, kullanıcıya söylenecek iletileri oluşturmak için de kullanılır), ve kullanıcı tarafından konuşulan dil. Şunu güncelleyin: `LANGUAGE` sabitini, `config.h` başlık dosyasında kullanıcı tarafından konuşulacak dil olacak şekilde ayarlayın ve LUIS'i eğitmek için kullanılan dil için adlı yeni bir sabit ekleyin: `SERVER_LANGUAGE` Şununla değiştirin:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Şununla değiştirin: `<user language>` konuşacağınız dilin yerel ayar adıyla; örneğin `fr-FR` Fransızca için veya `zn-HK` Kantonca için.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/tr/bing-translate.348aa796d6efe2a9.webp)

1. Translator API anahtarını ve konumunu şunun altına ekleyin: `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Şununla değiştirin: `<KEY>` Translator hizmeti kaynağınızın API anahtarıyla değiştirin. Şununla değiştirin: `<LOCATION>` Translator hizmeti kaynağını oluştururken kullandığınız konumla değiştirin.

1. Translator tetikleyicisinin URL'sini şunun altına ekleyin: `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Şununla değiştirin: `<URL>` şunun URL'siyle: `translate-text` işlev uygulamanızdaki HTTP tetikleyicisi. Bu, `TEXT_TO_TIMER_FUNCTION_URL`değerinin aynısı olacaktır; ancak işlev adı `translate-text` yerine `text-to-timer`.

1. klasörüne yeni bir dosya ekleyin: `src` adıyla `text_translator.h`.

1. Bu yeni `text_translator.h` başlık dosyası, metni çevirecek bir sınıf içerecek. Bu sınıfı bildirmek için dosyaya şunları ekleyin:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Bu, `TextTranslator` sınıfını ve bu sınıfın bir örneğini bildirir. Sınıfta WiFi istemcisi için tek bir alan bulunur.

1. Bu sınıfın `public` bölümüne metni çevirmek için bir yöntem ekleyin:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Bu yöntem, çevirinin yapılacağı kaynak dili ve hedef dili alır. Konuşma işlenirken konuşma, kullanıcı dilinden LUIS sunucusunun diline çevrilir; yanıtlar verilirken ise LUIS sunucusunun dilinden kullanıcıların diline çevrilir.

1. Bu yöntemde, çevrilecek metni ve dilleri içeren bir JSON gövdesi oluşturacak kodu ekleyin:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Bunun altına, gövdeyi sunucusuz işlev uygulamasına göndermek için şu kodu ekleyin:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Ardından yanıtı almak için kod ekleyin:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Son olarak bağlantıyı kapatıp çevrilmiş metni döndürmek için kod ekleyin:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Görev - tanınan konuşmayı ve yanıtları çevirme

1. Şunu açın: `main.cpp` dosyasını açın.

1. Dosyanın en üstüne, şunun için bir include yönergesi ekleyin: `TextTranslator` sınıfının başlık dosyası:

    ```cpp
    #include "text_translator.h"
    ```

1. Zamanlayıcı ayarlandığında veya süresi dolduğunda söylenen metnin çevrilmesi gerekir. Bunu yapmak için, şunun ilk satırı olarak aşağıdakini ekleyin: `say` işlevi:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Bu, metni kullanıcıların diline çevirir.

1. Şurada `processAudio` işlevinde, yakalanan sesin metni şu çağrıyla alınır: `String text = speechToText.convertSpeechToText();` Bu çağrıdan sonra metni çevirin:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Bu, metni kullanıcıların dilinden sunucuda kullanılan dile çevirir.

1. Bu kodu derleyin, Wio Terminal'inize yükleyin ve seri monitör üzerinden deneyin. Seri monitörde şu ifadeyi gördüğünüzde: `Ready` C düğmesine basın (güç anahtarına en yakın, sol taraftaki düğme)ve konuşun. İşlev uygulamanızın çalıştığından emin olun ve kendi dilinizde konuşarak veya bir çeviri uygulaması kullanarak kullanıcı dilinde bir zamanlayıcı isteyin.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Bu kodu şurada bulabilirsiniz: [kod/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) klasöründe.

😀 Çok dilli zamanlayıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->