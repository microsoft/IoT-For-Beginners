# Текст у говор — Wio Terminal

У овом делу лекције претворићете текст у говор да бисте добили повратне информације изговорене наглас.

## Текст у говор

SDK за говорне услуге који сте користили у претходној лекцији за претварање говора у текст може се користити и за претварање текста у говор.

## Преузимање листе гласова

Када затражите говор, треба да наведете глас који желите да користите, јер се говор може генерисати помоћу различитих гласова. Сваки језик подржава низ различитих гласова, а листу подржаних гласова за сваки језик можете да преузмете помоћу SDK-а за говорне услуге. Овде долазе до изражаја ограничења микроконтролера — позив за преузимање листе гласова које подржавају услуге претварања текста у говор враћа JSON документ већи од 77 KB, што је превелико за обраду на уређају Wio Terminal. У време писања овог текста, потпуна листа садржи 215 гласова, од којих је сваки дефинисан JSON документом попут следећег:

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

Овај JSON приказује глас **Aria** , који има више стилова гласа. За претварање текста у говор потребно је само кратко име, `en-US-AriaNeural`.

Уместо да преузимате и декодирате целу ову листу на микроконтролеру, мораћете да напишете још кода без сервера да бисте преузели листу гласова за језик који користите и позвали тај код са уређаја Wio Terminal. Затим ваш код може да изабере одговарајући глас са листе, на пример први који пронађе.

### Задатак — креирање функције без сервера за преузимање листе гласова

1. Отворите свој `smart-timer-trigger` пројекат у програму VS Code и отворите терминал, водећи рачуна да је виртуелно окружење активирано. Ако није, затворите терминал и поново га отворите.

1. Отворите датотеку `local.settings.json` и додајте поставке за API кључ и локацију услуге за говор:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    Замените `<key>` API кључем за ресурс услуге за говор. Замените `<location>` локацијом коју сте користили приликом креирања ресурса услуге за говор.

1. Додајте нови HTTP окидач у ову апликацију, под називом `get-voices` помоћу следеће команде у терминалу програма VS Code, у основном директоријуму пројекта апликације functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    Тиме ћете креирати HTTP окидач под називом `get-voices`.

1. Замените садржај датотеке `__init__.py` у директоријуму `get-voices` следећим садржајем:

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

    Овај код шаље HTTP захтев крајњој тачки за преузимање гласова. Листа гласова је велики блок JSON-а који садржи гласове за све језике, па се издвајају гласови за језик наведен у телу захтева, затим се издвајају њихова кратка имена и враћају као JSON листа. Кратко име је вредност потребна за претварање текста у говор, па се враћа само та вредност.

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. Покрените апликацију functions локално. Затим је можете позвати алатком као што је curl, на исти начин на који сте тестирали свој `text-to-timer` HTTP окидач. Обавезно проследите језик као JSON тело:

    ```json
    {
        "language":"<language>"
    }
    ```

    Замените `<language>` својим језиком, као што је `en-GB`, или `zh-CN`.

> 💁 Овај код можете да пронађете у директоријуму [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Задатак — преузимање гласа са уређаја Wio Terminal

1. Отворите пројекат `smart-timer` у програму VS Code ако већ није отворен.

1. Отворите датотеку `config.h` заглавља и додајте URL своје апликације functions:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    Замените `<URL>` URL-ом за HTTP окидач `get-voices` у вашој апликацији functions. Он ће бити исти као вредност за `TEXT_TO_TIMER_FUNCTION_URL`, осим што ће име функције бити `get-voices` уместо `text-to-timer`.

1. Креирајте нову датотеку у директоријуму `src` под називом `text_to_speech.h`. Она ће се користити за дефинисање класе за претварање текста у говор.

1. На врх нове датотеке `text_to_speech.h` додајте следеће директиве include:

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

1. Испод тога додајте следећи код да бисте декларисали класу `TextToSpeech` и њену инстанцу која се може користити у остатку апликације:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. Да бисте позвали апликацију functions, треба да декларишете WiFi клијент. Додајте следеће у одељак `private` класе:

    ```cpp
    WiFiClient _client;
    ```

1. У одељку `private` додајте поље за изабрани глас:

    ```cpp
    String _voice;
    ```

1. У одељак `public` додајте функцију `init` која ће преузети први глас:

    ```cpp
    void init()
    {
    }
    ```

1. Да бисте преузели гласове, апликацији functions треба послати JSON документ са језиком. Додајте следећи код у функцију `init` да бисте креирали овај JSON документ:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. Затим креирајте објекат `HTTPClient`па га употребите за позивање апликације functions и преузимање гласова, слањем JSON документа:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Испод овога додајте код за проверу кода одговора и, ако је 200 ((успех)), издвојте листу гласова и преузмите први са листе:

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

1. Након тога затворите везу HTTP клијента:

    ```cpp
    httpClient.end();
    ```

1. Отворите датотеку `main.cpp` и додајте следећу директиву include на врх да бисте укључили ову нову датотеку заглавља:

    ```cpp
    #include "text_to_speech.h"
    ```

1. У датотеци `setup` додајте следеће у функцију `speechToText.init();`, испод позива функције `TextToSpeech` , да бисте иницијализовали класу

    ```cpp
    textToSpeech.init();
    ```

1. Изградите овај код, отпремите га на уређај Wio Terminal и тестирајте га преко серијског монитора. Проверите да ли је апликација functions покренута.

    Видећете листу доступних гласова коју је вратила апликација functions, као и изабрани глас.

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

## Претварање текста у говор

Када имате глас који желите да користите, помоћу њега можете да претворите текст у говор. Иста ограничења меморије која важе за гласове примењују се и приликом претварања говора у текст, па ћете морати да сачувате говор на SD картици како би могао да се репродукује преко уређаја ReSpeaker.

> 💁 У ранијим лекцијама овог пројекта користили сте флеш меморију за чување говора снимљеног микрофоном. У овој лекцији користи се SD картица јер је помоћу аудио библиотека Seeed лакше репродуковати звук са ње.

Треба узети у обзир и друга ограничења: доступне аудио податке из услуге за говор и формате које подржава Wio Terminal. За разлику од рачунара опште намене, аудио библиотеке за микроконтролере могу имати врло ограничену подршку за аудио формате. На пример, библиотека Seeed Arduino Audio, која може да репродукује звук преко уређаја ReSpeaker, подржава само звук са фреквенцијом узорковања од 44,1 KHz. Azure говорне услуге могу да испоручују аудио у више формата, али ниједан од њих не користи ову фреквенцију узорковања — подржане су само фреквенције од 8 KHz, 16 KHz, 24 KHz и 48 KHz. То значи да аудио треба поново узорковати на 44,1 KHz, што захтева више ресурса него што их Wio Terminal има, посебно меморије.

Када је потребно овако обрађивати податке, често је боље користити код без сервера, нарочито ако се подаци преузимају преко веб позива. Wio Terminal може да позове функцију без сервера и проследи јој текст за претварање, а функција без сервера може и да позове услугу за говор ради претварања текста у говор и да поново узоркује аудио на потребну фреквенцију. Затим може да врати аудио у облику који је потребан уређају Wio Terminal, како би се сачувао на SD картици и репродуковао преко уређаја ReSpeaker.

### Задатак — креирање функције без сервера за претварање текста у говор

1. Отворите свој `smart-timer-trigger` пројекат у програму VS Code и отворите терминал, водећи рачуна да је виртуелно окружење активирано. Ако није, затворите терминал и поново га отворите.

1. Додајте нови HTTP окидач у ову апликацију, под називом `text-to-speech` помоћу следеће команде у терминалу програма VS Code, у основном директоријуму пројекта апликације functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    Тиме ћете креирати HTTP окидач под називом `text-to-speech`.

1. Пакет [librosa](https://librosa.org) за Python има функције за поновно узорковање звука, па га додајте у датотеку `requirements.txt` :

    ```sh
    librosa
    ```

    Када то додате, инсталирајте Pip пакете помоћу следеће команде у терминалу програма VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ Ако користите Linux, укључујући Raspberry Pi OS, можда ћете морати да инсталирате `libsndfile` помоћу следеће команде:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. Да бисте претворили текст у говор, не можете директно да користите API кључ за говор; уместо тога треба да затражите приступни токен, а API кључ да употребите за аутентификацију захтева за приступни токен. Отворите датотеку `__init__.py` из директоријума `text-to-speech` и замените сав њен код следећим:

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

    Овим се дефинишу константе за локацију и кључ за говор, које ће бити прочитане из поставки. Затим се дефинише функција `get_access_token` која ће преузети приступни токен за услугу за говор.

1. Испод овог кода додајте следеће:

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

    Овим се дефинише HTTP окидач који претвара текст у говор. Он издваја текст за претварање, језик и глас из JSON тела захтева, саставља SSML за захтев за говор, а затим позива одговарајући REST API, уз аутентификацију помоћу приступног токена. Овај REST API позив враћа аудио кодиран као моно WAV датотеку од 16 бита и 48 KHz, што је одређено вредношћу `playback_format`, која се прослеђује REST API позиву.

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. Покрените апликацију functions локално или је примените у облаку. Затим је можете позвати алатком као што је curl, на исти начин на који сте тестирали свој `text-to-timer` HTTP окидач. Обавезно проследите језик, глас и текст као JSON тело:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    Замените `<language>` својим језиком, као што је `en-GB`, или `zh-CN`. Замените `<voice>` гласом који желите да користите. Замените `<text>` текстом који желите да претворите у говор. Излаз можете да сачувате у датотеку и репродукујете помоћу било ког аудио плејера који може да пушта WAV датотеке.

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

    Овим ћете сачувати аудио у датотеку `hello.wav` у тренутном директоријуму.

> 💁 Овај код можете да пронађете у директоријуму [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) .

### Задатак — преузимање говора на уређај Wio Terminal

1. Отворите пројекат `smart-timer` у програму VS Code ако већ није отворен.

1. Отворите датотеку `config.h` заглавља и додајте URL своје апликације functions:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    Замените `<URL>` URL-ом за HTTP окидач `text-to-speech` у вашој апликацији functions. Он ће бити исти као вредност за `TEXT_TO_TIMER_FUNCTION_URL`, осим што ће име функције бити `text-to-speech` уместо `text-to-timer`.

1. Отворите датотеку `text_to_speech.h` заглавља и додајте следећи метод у одељак `public` класе `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. У метод `convertTextToSpeech` додајте следећи код за креирање JSON-а који треба послати апликацији functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Овим се језик, глас и текст уписују у JSON документ, а затим се он серијализује у стринг.

1. Испод овога додајте следећи код за позивање апликације functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Овим се креира HTTPClient, а затим се шаље POST захтев са JSON документом HTTP окидачу за претварање текста у говор.

1. Ако је позив успешан, необрађени бинарни подаци које врати позив апликације functions могу да се упишу у датотеку на SD картици. Додајте следећи код да бисте то урадили:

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

    Овај код проверава одговор и, ако је 200 ((успех)), бинарни подаци се уписују у датотеку у основном директоријуму SD картице под називом `SPEECH.WAV`.

1. На крају овог метода затворите HTTP везу:

    ```cpp
    httpClient.end();
    ```

1. Текст који треба изговорити сада може да се конвертује у аудио. У датотеци под називом `main.cpp` додајте следећи ред на крај функције `say` за конвертовање текста који треба изговорити у аудио:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### Задатак — пуштање звука са Wio Terminal-а

**Ускоро**

## Постављање апликације функција у облак

Разлог за локално покретање апликације функција је то што `librosa` Pip пакет за Linux зависи од библиотеке која није подразумевано инсталирана и коју је потребно инсталирати пре него што апликација функција може да се покрене. Апликације функција су без сервера — нема сервера којима можете сами да управљате, па не постоји начин да унапред инсталирате ову библиотеку.

Уместо тога, апликацију функција можете да поставите помоћу Docker контејнера. Облак поставља овај контејнер кад год треба да покрене нову инстанцу ваше апликације функција (на пример, када потражња премаши доступне ресурсе или ако апликација функција неко време није коришћена и буде угашена).

Упутства за подешавање апликације функција и њено постављање помоћу Docker-а можете пронаћи у документацији [за креирање функције у систему Linux помоћу прилагођеног контејнера на Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

Када ово буде постављено, можете да прилагодите код за Wio Terminal тако да приступа овој функцији:

1. Додајте сертификат за Azure Functions у `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. Промените све директиве за укључивање `<WiFiClient.h>` у `<WiFiClientSecure.h>`.

1. Промените сва `WiFiClient` поља у `WiFiClientSecure`.

1. У свакој класи која има `WiFiClientSecure` поље, додајте конструктор и подесите сертификат у том конструктору:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->