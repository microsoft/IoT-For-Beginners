# Zamanlayıcı ayarlama - Wio Terminal

Dersin bu bölümünde, konuşmayı anlamak için sunucusuz kodunuzu çağıracak ve sonuçlara göre Wio Terminal'inizde bir zamanlayıcı ayarlayacaksınız.

## Zamanlayıcı ayarlama

Konuşmayı metne dönüştürme çağrısından dönen metnin, LUIS tarafından işlenmesi için sunucusuz kodunuza gönderilmesi ve zamanlayıcı için saniye sayısının alınması gerekir. Bu saniye sayısı bir zamanlayıcı ayarlamak için kullanılabilir.

Arduino'da mikrodenetleyiciler birden çok iş parçacığını yerel olarak desteklemediğinden, Python veya diğer üst düzey dillerde kod yazarken bulabileceğiniz türden standart zamanlayıcı sınıfları yoktur. Bunun yerine, geçen süreyi ölçerek çalışan zamanlayıcı kitaplıklarını kullanabilirsiniz: `loop` işlevinde geçen süre ölçülür ve süre dolduğunda işlevler çağrılır.

### Görev - metni sunucusuz işleve gönderme

1. Açın `smart-timer` projesini VS Code'da, zaten açık değilse.

1. Şu `config.h` üstbilgi dosyasını açın ve işlev uygulamanızın URL'sini ekleyin:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Şunun yerine `<URL>` önceki dersin son adımında edindiğiniz, işlev uygulamanızın URL'sini kullanın. URL, işlev uygulamasını çalıştıran yerel makinenizin IP adresini göstermelidir.

1. Şurada yeni bir dosya oluşturun: `src` klasöründe `language_understanding.h`. Bu dosya, tanınan konuşmayı LUIS kullanarak saniyeye dönüştürmek üzere işlev uygulamanıza gönderen bir sınıfı tanımlamak için kullanılacaktır.

1. Bu dosyanın en üstüne şunları ekleyin:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Bu, gerekli bazı üstbilgi dosyalarını ekler.

1. Adı `LanguageUnderstanding`olan bir sınıf tanımlayın ve bu sınıfın bir örneğini bildirin:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. İşlev uygulamanızı çağırmak için bir WiFi istemcisi bildirmeniz gerekir. Sınıfın `private` bölümüne şunları ekleyin:

    ```cpp
    WiFiClient _client;
    ```

1. bölümünde `public` adlı bir yöntem bildirin; bu yöntem `GetTimerDuration` işlev uygulamasını çağıracaktır:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. bölümündeki `GetTimerDuration` yöntemine, işlev uygulamasına gönderilecek JSON'u oluşturmak için şu kodu ekleyin:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Bu kod, `GetTimerDuration` yöntemine iletilen metni aşağıdaki JSON'a dönüştürür:

    ```json
    {
        "text" : "<text>"
    }
    ```

    burada `<text>` işleve iletilen metindir.

1. Bunun altına, işlev uygulaması çağrısını yapmak için şu kodu ekleyin:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Bu kod, JSON gövdesini göndererek işlev uygulamasına bir POST isteği yapar ve yanıt kodunu alır.

1. Bunun altına şu kodu ekleyin:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Bu kod yanıt kodunu denetler. Yanıt kodu 200 ise ( (başarılı)), zamanlayıcı için saniye sayısı yanıt gövdesinden alınır. Aksi takdirde seri monitöre bir hata gönderilir ve saniye sayısı 0 olarak ayarlanır.

1. HTTP bağlantısını kapatmak ve saniye sayısını döndürmek için bu yöntemin sonuna şu kodu ekleyin:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Şu `main.cpp` dosyasına bu yeni üstbilgiyi ekleyin:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Şu işlevin `processAudio` sonuna, zamanlayıcı süresini almak için `GetTimerDuration` yöntemini çağırın:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Bu kod, `SpeechToText` sınıfına yapılan çağrıdan dönen metni zamanlayıcı için saniye sayısına dönüştürür.

### Görev - zamanlayıcı ayarlama

Saniye sayısı bir zamanlayıcı ayarlamak için kullanılabilir.

1. Zamanlayıcı ayarlamak için bir kitaplık eklemek üzere şu kitaplık bağımlılığını `platformio.ini` dosyasına ekleyin:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Bu kitaplık için bir include yönergesini `main.cpp` dosyasına ekleyin:

    ```cpp
    #include <arduino-timer.h>
    ```

1. işlevinin üstüne şu kodu ekleyin: `processAudio` işlevinin üstüne şu kodu ekleyin:

    ```cpp
    auto timer = timer_create_default();
    ```

    Bu kod, adı `timer`.

1. olan bir zamanlayıcı bildirir.

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Bunun altına şu kodu ekleyin: `say` Bu

1. işlevi sonunda metni konuşmaya dönüştürecek; ancak şimdilik yalnızca iletilen metni seri monitöre yazacaktır. `say` işlevinin altına şu kodu ekleyin:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Bu, zamanlayıcının süresi dolduğunda çağrılacak bir geri çağırma işlevidir. Zamanlayıcının süresi dolduğunda söylenecek bir ileti alır. Zamanlayıcılar tekrarlanabilir ve bu durum geri çağırmanın dönüş değeriyle denetlenebilir. Bu işlev, zamanlayıcının yeniden çalışmaması için `false`değerini döndürür.

1. Şu işlevin sonuna aşağıdaki kodu ekleyin: `processAudio` işlevi:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Bu kod toplam saniye sayısını denetler; sayı 0 ise hiçbir zamanlayıcı ayarlanmaması için işlev çağrısından döner. Ardından toplam saniye sayısını dakika ve saniyeye dönüştürür.

1. Bu kodun altına, zamanlayıcının başladığını bildiren bir ileti oluşturmak için şunları ekleyin:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Bunun altına, zamanlayıcının süresinin dolduğunu bildiren benzer bir ileti oluşturmak için kod ekleyin:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Ardından zamanlayıcının başladığını bildiren iletiyi söyleyin:

    ```cpp
    say(begin_message);
    ```

1. Bu işlevin sonunda zamanlayıcıyı başlatın:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Bu, zamanlayıcıyı tetikler. Zamanlayıcı milisaniye cinsinden ayarlanır; bu nedenle toplam saniye sayısı milisaniyeye dönüştürülmek için 1.000 ile çarpılır. `timerExpired` işlevi geri çağırma işlevi olarak iletilir ve `end_message` geri çağırma işlevine iletilecek bağımsız değişken olarak kullanılır. Bu geri çağırma işlevi yalnızca `void *` bağımsız değişken alır; bu nedenle dize uygun biçime dönüştürülür.

1. Son olarak, zamanlayıcının *çalışması*, gerekir ve bu işlem `loop` işlevinde yapılır. Şu kodu `loop` işlevinin sonuna ekleyin:

    ```cpp
    timer.tick();
    ```

1. Bu kodu derleyin, Wio Terminal'inize yükleyin ve seri monitör üzerinden deneyin. Seri monitörde `Ready` ifadesini gördüğünüzde C düğmesine basın (bu düğme sol tarafta, güç anahtarına en yakın olanıdır)ve konuşun. 4 saniyelik ses kaydedilip metne dönüştürülecek, ardından işlev uygulamanıza gönderilecek ve bir zamanlayıcı ayarlanacaktır. İşlev uygulamanızın yerel olarak çalıştığından emin olun.

    Zamanlayıcının ne zaman başladığını ve ne zaman bittiğini göreceksiniz.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) klasöründe.

😀 Zamanlayıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->