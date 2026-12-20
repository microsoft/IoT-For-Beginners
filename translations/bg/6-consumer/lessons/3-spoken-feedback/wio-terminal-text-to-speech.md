# Преобразуване на текст в реч - Wio Terminal

В тази част на урока ще преобразувате текст в реч, за да предоставяте гласова обратна връзка.

## Преобразуване на текст в реч

SDK за речеви услуги, който използвахте в предишния урок за преобразуване на реч в текст, може да се използва и за преобразуване на текст обратно в реч.

## Получаване на списък с гласове

Когато заявявате реч, трябва да посочите кой глас да се използва, тъй като речта може да бъде генерирана с различни гласове. Всеки език поддържа набор от различни гласове и можете да получите списъка с поддържаните гласове за всеки език от SDK за речеви услуги. Тук се проявяват ограниченията на микроконтролерите — извикването за получаване на списъка с гласове, поддържани от услугите за преобразуване на текст в реч, връща JSON документ с размер над 77KB, който е твърде голям, за да бъде обработен от Wio Terminal. Към момента на писане пълният списък съдържа 215 гласа, всеки описан с JSON документ като следния:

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

Този JSON е за **Aria** — глас, който има няколко стила на говорене. При преобразуването на текст в реч е необходимо само краткото име, `en-US-AriaNeural`.

Вместо да изтегляте и декодирате целия този списък на микроконтролера си, ще трябва да напишете още малко безсървърен код, който да извлича списъка с гласове за езика, който използвате, и да го извиквате от Wio Terminal. След това кодът ви може да избере подходящ глас от списъка, например първия намерен.

### Задача — създаване на безсървърна функция за получаване на списък с гласове

1. Отворете своя `smart-timer-trigger` проект във VS Code и отворете терминала, като се уверите, че виртуалната среда е активирана. Ако не е, затворете и отворете отново терминала.

1. Отворете файла `local.settings.json` и добавете настройките за ключа и местоположението на Speech API:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Заменете `<key>` с ключа за API за ресурса на услугата за реч. Заменете `<location>` с местоположението, което сте използвали при създаването на ресурса на услугата за реч.

1. Добавете нов HTTP тригер към това приложение с име `get-voices` като използвате следната команда в терминала на VS Code, намирайки се в основната папка на проекта на приложението functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Така ще бъде създаден HTTP тригер с име `get-voices`.

1. Заменете съдържанието на файла `__init__.py` в папката `get-voices` със следното:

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

    Този код изпраща HTTP заявка до крайната точка, за да получи гласовете. Списъкът с гласове е голям блок JSON с гласове за всички езици, затова се филтрират гласовете за езика, предаден в тялото на заявката, след което се извлича краткото име и се връща като JSON списък. Краткото име е стойността, необходима за преобразуване на текст в реч, затова се връща само тя.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Стартирайте приложението си functions локално. След това можете да го извикате с инструмент като curl, по същия начин, по който тествахте своя `text-to-timer` HTTP тригер. Не забравяйте да предадете езика като JSON тяло:

    ```json
    {
        "language":"<language>"
    }
    ```

    Заменете `<language>` с езика си, например `en-GB`, или `zh-CN`.

> 💁 Можете да намерите този код в папката [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Задача — извличане на гласа от Wio Terminal

1. Отворете `smart-timer` проекта във VS Code, ако той още не е отворен.

1. Отворете файла `config.h` с разширение header и добавете URL адреса на приложението си functions:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Заменете `<URL>` с URL адреса на `get-voices` HTTP тригера в приложението си functions. Той ще бъде същият като стойността за `TEXT_TO_TIMER_FUNCTION_URL`, но с име на функция `get-voices` вместо `text-to-timer`.

1. Създайте нов файл в папката `src` с име `text_to_speech.h`. Той ще се използва за дефиниране на клас за преобразуване на текст в реч.

1. Добавете следните директиви include в началото на новия файл `text_to_speech.h` :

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

1. Добавете следния код под тях, за да декларирате класа `TextToSpeech` заедно с екземпляр, който може да се използва в останалата част от приложението:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. За да извикате приложението си functions, трябва да декларирате WiFi клиент. Добавете следното към секцията `private` на класа:

    ```cpp
    WiFiClient _client;
    ```

1. В секцията `private` добавете поле за избрания глас:

    ```cpp
    String _voice;
    ```

1. Към секцията `public` добавете функция `init` за получаване на първия глас:

    ```cpp
    void init()
    {
    }
    ```

1. За да получите гласовете, към приложението functions трябва да бъде изпратен JSON документ с езика. Добавете следния код към функцията `init` за създаване на този JSON документ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. След това създайте `HTTPClient`, а после го използвайте, за да извикате приложението functions и да получите гласовете, като изпратите JSON документа с POST заявка:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Под това добавете код за проверка на кода на отговора и, ако е 200 (успех), извлечете списъка с гласове и вземете първия от него:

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

1. След това прекратете връзката с HTTP клиента:

    ```cpp
    httpClient.end();
    ```

1. Отворете файла `main.cpp` и добавете в началото следната директива include, за да включите този нов header файл:

    ```cpp
    #include "text_to_speech.h"
    ```

1. Във функцията `setup` , под извикването на `speechToText.init();`, добавете следното, за да инициализирате класа `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. Компилирайте този код, качете го на Wio Terminal и го тествайте чрез серийния монитор. Уверете се, че приложението ви functions работи.

    Ще видите списъка с наличните гласове, върнат от приложението functions, заедно с избрания глас.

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

## Преобразуване на текст в реч

След като имате глас, който да използвате, можете да го използвате за преобразуване на текст в реч. Същите ограничения на паметта, които важат за гласовете, важат и при преобразуване на реч в текст, затова ще трябва да запишете речта на SD карта, откъдето да може да се възпроизведе през ReSpeaker.

> 💁 В предишните уроци от този проект използвахте флаш памет за съхраняване на речта, заснета с микрофона. В този урок се използва SD карта, тъй като възпроизвеждането на аудио от нея е по-лесно с библиотеките за аудио на Seeed.

Има и друго ограничение, което трябва да вземете предвид: наличните аудиоданни от услугата за реч и форматите, които поддържа Wio Terminal. За разлика от пълноценните компютри, аудиобиблиотеките за микроконтролери може да поддържат много малко аудиоформати. Например библиотеката Seeed Arduino Audio, която може да възпроизвежда звук през ReSpeaker, поддържа само аудио с честота на дискретизация 44.1KHz. Услугите Azure за реч могат да предоставят аудио в различни формати, но нито един от тях не използва тази честота на дискретизация — поддържат се само 8KHz, 16KHz, 24KHz и 48KHz. Това означава, че аудиото трябва да бъде преобразувано до честота на дискретизация 44.1KHz — операция, която изисква повече ресурси, отколкото Wio Terminal разполага, особено памет.

Когато се налага да обработвате данни по този начин, често е по-добре да използвате безсървърен код, особено ако данните се получават чрез уеб заявка. Wio Terminal може да извика безсървърна функция и да ѝ предаде текста за преобразуване, а тя може както да извика услугата за реч, за да преобразува текста в реч, така и да преобразува честотата на дискретизация на аудиото до необходимата. След това може да върне аудиото във формат, подходящ за съхраняване на SD картата от Wio Terminal и възпроизвеждане през ReSpeaker.

### Задача — създаване на безсървърна функция за преобразуване на текст в реч

1. Отворете своя `smart-timer-trigger` проект във VS Code и отворете терминала, като се уверите, че виртуалната среда е активирана. Ако не е, затворете и отворете отново терминала.

1. Добавете нов HTTP тригер към това приложение с име `text-to-speech` като използвате следната команда в терминала на VS Code, намирайки се в основната папка на проекта на приложението functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Така ще бъде създаден HTTP тригер с име `text-to-speech`.

1. Пакетът [librosa](https://librosa.org) от Pip съдържа функции за преобразуване на честотата на дискретизация на аудио, затова добавете го към файла `requirements.txt` :

    ```sh
    librosa
    ```

    След като го добавите, инсталирайте пакетите Pip със следната команда в терминала на VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Ако използвате Linux, включително Raspberry Pi OS, може да се наложи да инсталирате `libsndfile` със следната команда:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. За преобразуване на текст в реч не можете да използвате директно ключа на Speech API. Вместо това трябва да заявите токен за достъп, като използвате ключа на API за удостоверяване на заявката за токен. Отворете файла `__init__.py` от папката `text-to-speech` и заменете целия му код със следното:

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

    Това дефинира константи за местоположението и ключа за реч, които ще бъдат прочетени от настройките. След това се дефинира функцията `get_access_token` за получаване на токен за достъп до услугата за реч.

1. Под този код добавете следното:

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

    Това дефинира HTTP тригера, който преобразува текста в реч. Той извлича текста за преобразуване, езика и гласа от зададеното в заявката JSON тяло, създава SSML за заявяване на речта и след това извиква съответния REST API, като се удостоверява с помощта на токена за достъп. Това извикване на REST API връща аудиото като 16-битов моно WAV файл с честота на дискретизация 48KHz, зададен със стойността `playback_format`, която се изпраща при извикването на REST API.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Стартирайте приложението си functions локално или го разположете в облака. След това можете да го извикате с инструмент като curl, по същия начин, по който тествахте своя `text-to-timer` HTTP тригер. Не забравяйте да предадете езика, гласа и текста като JSON тяло:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Заменете `<language>` с езика си, например `en-GB`, или `zh-CN`. Заменете `<voice>` с гласа, който искате да използвате. Заменете `<text>` с текста, който искате да преобразувате в реч. Можете да запишете изхода във файл и да го възпроизведете с всеки аудиоплейър, който поддържа WAV файлове.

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

    Така аудиото ще бъде записано във файла `hello.wav` в текущата директория.

> 💁 Можете да намерите този код в папката [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Задача — извличане на речта от Wio Terminal

1. Отворете `smart-timer` проекта във VS Code, ако той още не е отворен.

1. Отворете файла `config.h` с разширение header и добавете URL адреса на приложението си functions:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Заменете `<URL>` с URL адреса на `text-to-speech` HTTP тригера в приложението си functions. Той ще бъде същият като стойността за `TEXT_TO_TIMER_FUNCTION_URL`, но с име на функция `text-to-speech` вместо `text-to-timer`.

1. Отворете файла `text_to_speech.h` с разширение header и добавете следния метод към секцията `public` на `TextToSpeech` класа:

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. Към метода `convertTextToSpeech` добавете следния код, за да създадете JSON за изпращане към приложението functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Това записва езика, гласа и текста в JSON документа и след това го сериализира до низ.

1. Под него добавете следния код за извикване на приложението functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Това създава HTTPClient и след това изпраща POST заявка с помощта на JSON документа до HTTP тригера за преобразуване на текст в реч.

1. Ако извикването е успешно, необработените двоични данни, върнати от приложението functions, могат да бъдат записани поточно във файл на SD картата. Добавете следния код за тази цел:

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

    Този код проверява отговора и, ако е 200 (успех), двоичните данни се записват поточно във файл в основната директория на SD картата с име `SPEECH.WAV`.

1. В края на този метод затворете HTTP връзката:

    ```cpp
    httpClient.end();
    ```

1. Във `main.cpp` файл добавете следния ред в края на `say` функцията, за да преобразувате текста за произнасяне в аудио:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Задача – възпроизвеждане на аудио от вашия Wio Terminal

**Очаквайте скоро**

## Разгръщане на приложението ви с функции в облака

Причината приложението с функции да се изпълнява локално е, че `librosa` Pip пакетът за Linux има зависимост от библиотека, която не е инсталирана по подразбиране и трябва да бъде инсталирана, преди приложението с функции да може да се изпълни. Приложенията с функции са безсървърни – няма сървъри, които можете да управлявате сами, затова няма как предварително да инсталирате тази библиотека.

Вместо това разположете приложението си с функции чрез Docker контейнер. Този контейнер се разгръща от облака винаги когато трябва да стартира нов екземпляр на приложението ви с функции (например когато търсенето надхвърли наличните ресурси или когато приложението с функции не е използвано известно време и бъде спряно).

Инструкциите за настройване на приложение с функции и разгръщането му чрез Docker можете да намерите в [документацията за създаване на функция в Linux с помощта на персонализиран контейнер в Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

След като бъде разположено, можете да промените кода на Wio Terminal, за да осъществява достъп до тази функция:

1. Добавете сертификата на Azure Functions към `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Променете всички включвания на `<WiFiClient.h>` на `<WiFiClientSecure.h>`.

1. Променете всички `WiFiClient` полета на `WiFiClientSecure`.

1. Във всеки клас, който има `WiFiClientSecure` поле, добавете конструктор и задайте сертификата в този конструктор:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->