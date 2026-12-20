# Metni konuşmaya dönüştürme - Wio Terminal

Dersin bu bölümünde, sesli geri bildirim sağlamak için metni konuşmaya dönüştüreceksiniz.

## Metni konuşmaya dönüştürme

Son derste konuşmayı metne dönüştürmek için kullandığınız konuşma hizmetleri SDK'sı, metni yeniden konuşmaya dönüştürmek için de kullanılabilir.

## Seslerin listesini alma

Konuşma isteğinde bulunurken kullanılacak sesi belirtmeniz gerekir; çünkü konuşma çeşitli farklı sesler kullanılarak üretilebilir. Her dil bir dizi farklı sesi destekler ve her dil için desteklenen seslerin listesini konuşma hizmetleri SDK'sından alabilirsiniz. Mikrodenetleyicilerin sınırlamaları burada devreye giriyor: Metni konuşmaya dönüştürme hizmetlerinin desteklediği seslerin listesini alma çağrısı, Wio Terminal'in işleyemeyeceği kadar büyük, 77 KB'tan fazla boyutta bir JSON belgesidir. Yazım sırasında tam liste, her biri aşağıdakine benzer bir JSON belgesiyle tanımlanan 215 ses içeriyor:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

Bu JSON, **Aria** sesi içindir; bu sesin birden çok ses stili vardır. Metni konuşmaya dönüştürürken gereken tek şey kısa addır, `en-US-AriaNeural`.

Mikrodenetleyicinizde bu listenin tamamını indirip çözümlemek yerine, kullandığınız dilin ses listesini almak için sunucusuz kod yazmanız ve bu kodu Wio Terminal'inizden çağırmanız gerekir. Kodunuz daha sonra listeden uygun bir ses seçebilir; örneğin bulduğu ilk sesi kullanabilir.

### Görev - ses listesi almak için sunucusuz bir işlev oluşturma

1. Şunu açın: `smart-timer-trigger` VS Code'daki projenizi açın ve sanal ortamın etkin olduğundan emin olarak terminali açın. Etkin değilse terminali kapatıp yeniden oluşturun.

1. Şunu açın: `local.settings.json` dosyasına konuşma API anahtarı ve konum için ayarları ekleyin:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Şunun yerine: `<key>` konuşma hizmeti kaynağınızın API anahtarını yazın. Şunun yerine: `<location>` konuşma hizmeti kaynağını oluştururken kullandığınız konumu yazın.

1. Bu uygulamaya şu adlı yeni bir HTTP tetikleyicisi ekleyin: `get-voices` VS Code terminalinde, işlev uygulaması projesinin kök klasöründeyken aşağıdaki komutu kullanın:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Bu işlem, şu adlı bir HTTP tetikleyicisi oluşturur: `get-voices`.

1. Şunun içeriğini değiştirin: `__init__.py` dosyasını `get-voices` klasöründe aşağıdakiyle değiştirin:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    Bu kod, sesleri almak için uç noktaya bir HTTP isteği gönderir. Ses listesi, tüm dillerin seslerini içeren büyük bir JSON bloğudur. Bu nedenle, istek gövdesinde iletilen dilin sesleri filtrelenir ve ardından kısa adları ayıklanıp JSON listesi olarak döndürülür. Metni konuşmaya dönüştürmek için gereken değer kısa ad olduğundan yalnızca bu değer döndürülür.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. İşlev uygulamanızı yerel olarak çalıştırın. Ardından, `text-to-timer` HTTP tetikleyicinizi test ettiğiniz şekilde curl gibi bir araç kullanarak çağırabilirsiniz. Dilinizi JSON gövdesi olarak ilettiğinizden emin olun:

    ```json
    {
        "language":"<language>"
    }
    ```

    Şunun yerine: `<language>` dilinizi yazın; örneğin `en-GB`veya `zh-CN`.

> Bu kodu şu klasörde bulabilirsiniz: [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) klasörü.

### Görev - sesi Wio Terminal'inizden alma

1. Şunu açın: `smart-timer` VS Code'daki projeyi, zaten açık değilse açın.

1. Şunu açın: `config.h` başlık dosyasına işlev uygulamanızın URL'sini ekleyin:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Şunun yerine: `<URL>` şunun URL'sini yazın: `get-voices` işlev uygulamanızdaki HTTP tetikleyicisi. Bu URL, şu değerle aynı olacaktır: `TEXT_TO_TIMER_FUNCTION_URL`, ancak işlev adı `get-voices` yerine `text-to-timer`.

1. klasöründe yeni bir dosya oluşturun ve dosyaya şu adı verin: `src` klasöründe şu adlı `text_to_speech.h`dosya. Bu dosya, metni konuşmaya dönüştürecek bir sınıf tanımlamak için kullanılacaktır.

1. Yeni dosyanın en üstüne aşağıdaki include yönergelerini ekleyin: `text_to_speech.h` dosyası:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. Bunun altına, aşağıdaki kodu ekleyerek `TextToSpeech` sınıfını ve uygulamanın geri kalanında kullanılabilecek bir örneğini tanımlayın:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. İşlev uygulamanızı çağırmak için bir WiFi istemcisi tanımlamanız gerekir. Aşağıdakileri `private` bölümüne ekleyin:

    ```cpp
    WiFiClient _client;
    ```

1. bölümünde `private` seçilen ses için bir alan ekleyin:

    ```cpp
    String _voice;
    ```

1. bölümüne `public` ekleyin: `init` ilk sesi alacak bir işlev

    ```cpp
    void init()
    {
    }
    ```

1. Sesleri almak için dil bilgisini içeren bir JSON belgesinin işlev uygulamasına gönderilmesi gerekir. Bu JSON belgesini oluşturmak için aşağıdaki kodu `init` işlevine ekleyin:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Ardından bir `HTTPClient`oluşturun; sonra JSON belgesini göndererek işlev uygulamasından sesleri almak için bunu kullanın:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Bunun altına, yanıt kodunu kontrol eden ve 200 ise (başarılı)ses listesini ayıklayıp listedeki ilk sesi alan kodu ekleyin:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Bundan sonra HTTP istemci bağlantısını kapatın:

    ```cpp
    httpClient.end();
    ```

1. Şunu açın: `main.cpp` dosyasına gidin ve bu yeni başlık dosyasını eklemek için en üste aşağıdaki include yönergesini ekleyin:

    ```cpp
    #include "text_to_speech.h"
    ```

1. işlevinde, `setup` çağrısının altına `speechToText.init();`başlatmak için aşağıdakileri ekleyin: `TextToSpeech` sınıfını:

    ```cpp
    textToSpeech.init();
    ```

1. Bu kodu derleyin, Wio Terminal'inize yükleyin ve seri monitör üzerinden test edin. İşlev uygulamanızın çalıştığından emin olun.

    İşlev uygulamasından döndürülen kullanılabilir seslerin listesini ve seçilen sesi göreceksiniz.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## Metni konuşmaya dönüştürme

Kullanılacak bir sesiniz olduğunda, bu sesi metni konuşmaya dönüştürmek için kullanabilirsiniz. Seslerdeki bellek sınırlamaları, konuşmayı metne dönüştürürken de geçerlidir. Bu nedenle, ReSpeaker üzerinden çalınmaya hazır olması için konuşmayı bir SD karta yazmanız gerekir.

> 💁 Bu projedeki önceki derslerde, mikrofondan alınan konuşmayı depolamak için flash bellek kullanmıştınız. Bu derste SD kart kullanılıyor; çünkü Seeed ses kitaplıklarıyla karttan ses çalmak daha kolaydır.

Dikkate alınması gereken başka bir sınırlama da konuşma hizmetindeki kullanılabilir ses verileri ve Wio Terminal'in desteklediği biçimlerdir. Tam boyutlu bilgisayarların aksine, mikrodenetleyiciler için ses kitaplıkları destekledikleri ses biçimleri bakımından çok sınırlı olabilir. Örneğin, ReSpeaker üzerinden ses çalabilen Seeed Arduino Audio kitaplığı yalnızca 44,1 KHz örnekleme hızındaki sesi destekler. Azure konuşma hizmetleri çeşitli biçimlerde ses sağlayabilir, ancak bunların hiçbiri bu örnekleme hızını kullanmaz; yalnızca 8 KHz, 16 KHz, 24 KHz ve 48 KHz sağlarlar. Bu, sesin 44,1 KHz'e yeniden örneklenmesi gerektiği anlamına gelir. Bu işlem, özellikle bellek açısından, Wio Terminal'in sahip olduğundan daha fazla kaynak gerektirir.

Bunun gibi verileri işlemek gerektiğinde, özellikle veriler bir web çağrısıyla alınıyorsa, genellikle sunucusuz kod kullanmak daha iyidir. Wio Terminal, dönüştürülecek metni ileterek sunucusuz bir işlevi çağırabilir; sunucusuz işlev de hem metni konuşmaya dönüştürmek için konuşma hizmetini çağırabilir hem de sesi gereken örnekleme hızına yeniden örnekleyebilir. Ardından sesi Wio Terminal'in SD karta kaydedip ReSpeaker üzerinden çalmak için ihtiyaç duyduğu biçimde geri gönderebilir.

### Görev - metni konuşmaya dönüştürmek için sunucusuz bir işlev oluşturma

1. Şunu açın: `smart-timer-trigger` VS Code'daki projenizi açın ve sanal ortamın etkin olduğundan emin olarak terminali açın. Etkin değilse terminali kapatıp yeniden oluşturun.

1. Bu uygulamaya şu adlı yeni bir HTTP tetikleyicisi ekleyin: `text-to-speech` VS Code terminalinde, işlev uygulaması projesinin kök klasöründeyken aşağıdaki komutu kullanın:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Bu işlem, şu adlı bir HTTP tetikleyicisi oluşturur: `text-to-speech`.

1. Pip [librosa](https://librosa.org) paketinde sesi yeniden örneklemeye yönelik işlevler bulunur; bu nedenle aşağıdakini `requirements.txt` dosyasına ekleyin:

    ```sh
    librosa
    ```

    Bunu ekledikten sonra, VS Code terminalinde aşağıdaki komutu kullanarak Pip paketlerini yükleyin:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Raspberry Pi OS dahil Linux kullanıyorsanız, `libsndfile` paketini aşağıdaki komutla yüklemeniz gerekebilir:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Metni konuşmaya dönüştürmek için konuşma API anahtarını doğrudan kullanamazsınız. Bunun yerine, erişim belirteci isteğini doğrulamak için API anahtarını kullanarak bir erişim belirteci istemeniz gerekir. Şunu açın: `__init__.py` dosyasını `text-to-speech` klasöründen alın ve içindeki tüm kodu aşağıdakilerle değiştirin:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Bu kod, ayarlardan okunacak konum ve konuşma anahtarı için sabitleri tanımlar. Ardından, konuşma hizmeti için bir erişim belirteci alacak `get_access_token` işlevini tanımlar.

1. Bu kodun altına aşağıdakileri ekleyin:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    Bu kod, metni konuşmaya dönüştüren HTTP tetikleyicisini tanımlar. İstek için ayarlanan JSON gövdesinden dönüştürülecek metni, dili ve sesi ayıklar; konuşma isteğinde bulunmak için SSML oluşturur ve ardından erişim belirtecini kullanarak kimlik doğrulaması yapıp ilgili REST API'yi çağırır. Bu REST API çağrısı, 16 bit, 48 KHz, mono WAV dosyası olarak kodlanmış sesi döndürür. Bu biçim, REST API çağrısına gönderilen `playback_format`değeriyle belirtilir.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. İşlev uygulamanızı yerel olarak çalıştırın veya buluta dağıtın. Ardından, `text-to-timer` HTTP tetikleyicinizi test ettiğiniz şekilde curl gibi bir araç kullanarak çağırabilirsiniz. Dil, ses ve metni JSON gövdesi olarak ilettiğinizden emin olun:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Şunun yerine: `<language>` dilinizi yazın; örneğin `en-GB`veya `zh-CN`. Şunun yerine: `<voice>` kullanmak istediğiniz sesi yazın. Şunun yerine: `<text>` konuşmaya dönüştürmek istediğiniz metni yazın. Çıktıyı bir dosyaya kaydedebilir ve WAV dosyalarını çalabilen herhangi bir ses oynatıcıyla dinleyebilirsiniz.

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    Bu işlem sesi şu konuma kaydeder: `hello.wav` geçerli dizinde.

> Bu kodu şu klasörde bulabilirsiniz: [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) klasörü.

### Görev - konuşmayı Wio Terminal'inizden alma

1. Şunu açın: `smart-timer` VS Code'daki projeyi, zaten açık değilse açın.

1. Şunu açın: `config.h` başlık dosyasına işlev uygulamanızın URL'sini ekleyin:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Şunun yerine: `<URL>` şunun URL'sini yazın: `text-to-speech` işlev uygulamanızdaki HTTP tetikleyicisi. Bu URL, şu değerle aynı olacaktır: `TEXT_TO_TIMER_FUNCTION_URL`, ancak işlev adı `text-to-speech` yerine `text-to-timer`.

1. Şunu açın: `text_to_speech.h` başlık dosyasına gidin ve `public` bölümüne aşağıdaki yöntemi ekleyin: `TextToSpeech` sınıfının:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. yöntemine `convertTextToSpeech` işlev uygulamasına gönderilecek JSON'u oluşturmak için aşağıdaki kodu ekleyin:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Bu kod, dili, sesi ve metni JSON belgesine yazar ve ardından bunu bir dizeye serileştirir.

1. Bunun altına, işlev uygulamasını çağırmak için aşağıdaki kodu ekleyin:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Bu kod bir HTTPClient oluşturur ve ardından JSON belgesini kullanarak metni konuşmaya dönüştüren HTTP tetikleyicisine POST isteği gönderir.

1. Çağrı başarılı olursa, işlev uygulaması çağrısından döndürülen ham ikili veriler SD karttaki bir dosyaya akış olarak yazılabilir. Bunu yapmak için aşağıdaki kodu ekleyin:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Bu kod yanıtı kontrol eder ve yanıt 200 ise (başarılı)ikili veriler SD kartın kök dizininde şu adlı bir dosyaya akış olarak yazılır: `SPEECH.WAV`.

1. Bu yöntemin sonunda HTTP bağlantısını kapatın:

    ```cpp
    httpClient.end();
    ```

1. Artık söylenecek metin sese dönüştürülebilir. `main.cpp` dosyasına, aşağıdaki satırı `say` işlevinin sonuna, söylenecek metni sese dönüştürmek için ekleyin:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Görev - Wio Terminal'inizden ses çalma

**Yakında**

## Functions uygulamanızı buluta dağıtma

Functions uygulamasını yerel olarak çalıştırmamızın nedeni, `librosa` Linux'taki Pip paketinin varsayılan olarak yüklenmeyen bir kitaplığa bağımlı olması ve uygulama çalıştırılmadan önce bu kitaplığın yüklenmesinin gerekmesidir. Functions uygulamaları sunucusuzdur; yönetebileceğiniz sunucular yoktur, dolayısıyla bu kitaplığı önceden yüklemenin bir yolu da yoktur.

Bunun yerine, Functions uygulamanızı bir Docker kapsayıcısı kullanarak dağıtabilirsiniz. Bu kapsayıcı, yeni bir Functions uygulaması örneği başlatılması gerektiğinde bulut tarafından dağıtılır (örneğin talep kullanılabilir kaynakları aştığında veya Functions uygulaması bir süredir kullanılmadığı için kapatıldığında).

Functions uygulaması oluşturma ve Docker aracılığıyla dağıtma yönergelerini şu belgede bulabilirsiniz: [Microsoft Docs'ta Linux üzerinde özel bir kapsayıcı kullanarak işlev oluşturma belgeleri](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Dağıtım tamamlandıktan sonra, bu işleve erişmek için Wio Terminal kodunuzu şu şekilde uyarlayabilirsiniz:

1. Azure Functions sertifikasını `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Tüm `<WiFiClient.h>` eklemelerini `<WiFiClientSecure.h>`.

1. Tüm `WiFiClient` alanlarını `WiFiClientSecure`.

1. Bir `WiFiClientSecure` alanına sahip her sınıfta bir kurucu ekleyin ve sertifikayı bu kurucuda ayarlayın:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->