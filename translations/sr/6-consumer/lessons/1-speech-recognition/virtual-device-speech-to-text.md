# Говор у текст — виртуелни IoT уређај

У овом делу лекције написаћете код који претвара говор снимљен микрофоном у текст помоћу услуге за препознавање говора.

## Претварање говора у текст

На оперативним системима Windows, Linux и macOS, Python SDK за услуге препознавања говора може да се користи за слушање микрофона и претварање у текст сваког препознатог говора. Слушаће непрекидно, детектовати ниво звука и слати говор на претварање у текст када ниво звука опадне, на пример на крају говорног исказа.

### Задатак — претварање говора у текст

1. На рачунару направите нову Python апликацију у фасцикли под називом `smart-timer` са једном датотеком под називом `app.py` и Python виртуелним окружењем.

1. Инсталирајте Pip пакет за услуге препознавања говора. Обавезно га инсталирајте из терминала у ком је активирано виртуелно окружење.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Ако добијете следећу грешку:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Мораћете да ажурирате Pip. Урадите то помоћу следеће команде, а затим покушајте поново да инсталирате пакет
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Додајте следеће увозе у датотеку `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Ово увози неке класе које се користе за препознавање говора.

1. Додајте следећи код да бисте декларисали нека подешавања:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Замените `<key>` API кључем за услугу препознавања говора. Замените `<location>` локацијом коју сте користили приликом креирања ресурса услуге препознавања говора.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Додајте следећи код да бисте направили препознавач говора:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Препознавач говора ради у позадинској нити, слуша аудио и претвара сваки говор у њему у текст. Текст можете да преузмете помоћу повратне функције — функције коју дефинишете и проследите препознавачу. Сваки пут када се детектује говор, позива се повратна функција. Додајте следећи код да бисте дефинисали повратну функцију и проследили је препознавачу, као и дефинисали функцију за обраду текста и његов испис у конзолу:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Препознавач почиње да слуша тек када га изричито покренете. Додајте следећи код да бисте покренули препознавање. Ово се извршава у позадини, па ће ваша апликација морати да има и бесконачну петљу која мирује како би апликација остала покренута.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Покрените ову апликацију. Говорите у микрофон и аудио претворен у текст биће приказан у конзоли.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Испробајте различите врсте реченица, као и реченице у којима речи звуче исто, али имају различита значења. На пример, ако говорите енглески, изговорите „I want to buy two bananas and an apple too“ и приметите како ће, на основу контекста речи, одабрати одговарајуће облике to, two и too, а не само на основу њиховог изговора.

> 💁 Овај код можете да пронађете у фасцикли [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Ваш програм за претварање говора у текст успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->