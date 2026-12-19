# Превођење говора — виртуелни IoT уређај

У овом делу лекције написаћете код за превођење говора при претварању у текст помоћу услуге за говор, а затим ћете превести текст помоћу услуге Translator пре генерисања изговореног одговора.

## Користите услугу за говор за превођење говора

Услуга за говор може да обради говор и не само да га претвори у текст на истом језику, већ и да преведе резултат на друге језике.

### Задатак — користите услугу за говор за превођење говора

1. Отворите `smart-timer` пројекат у VS Code-у и проверите да ли је виртуелно окружење учитано у терминалу.

1. Додајте следеће наредбе за увоз испод постојећих наредби за увоз:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Ово увози класе које се користе за превођење говора, као и `requests` библиотеку која ће се касније у овој лекцији користити за позив услузи Translator.

1. Ваш паметни тајмер ће имати подешена 2 језика — језик сервера који је коришћен за обучавање услуге LUIS (исти језик се такође користи за састављање порука које се изговарају кориснику), као и језик којим говори корисник. Ажурирајте `language` променљиву тако да буде језик којим ће корисник говорити и додајте нову променљиву под називом `server_language` за језик који се користи за обучавање услуге LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Замените `<user language>` називом локалитета за језик којим ћете говорити, на пример `fr-FR` за француски или `zn-HK` за кантонски.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sr/bing-translate.348aa796d6efe2a9.webp)

1. Замените декларације `recognizer_config` и `recognizer` следећим:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Ово креира конфигурацију за превођење која препознаје говор на језику корисника и прави преводе на језик корисника и језик сервера. Затим користи ову конфигурацију за креирање препознавача превода — препознавача говора који може да преведе резултат препознавања говора на више језика.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Ажурирајте `recognized` функцију тако што ћете заменити цео њен садржај следећим:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Овај код проверава да ли је догађај препознавања покренут зато што је говор преведен (овај догађај може да се покрене и у другим случајевима, на пример када је говор препознат, али није преведен). Ако је говор преведен, проналази превод у `args.result.translations` речнику који одговара језику сервера.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Покрените овај код да бисте тестирали преводе. Проверите да ли је апликација функције покренута и затражите тајмер на језику корисника, тако што ћете сами говорити тим језиком или користити апликацију за превођење.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Превођење текста помоћу услуге Translator

Услуга за говор не подржава превођење текста у говор. Уместо тога, можете да користите услугу Translator за превођење текста. Ова услуга има REST API који можете да користите за превођење текста.

### Задатак — користите ресурс Translator за превођење текста

1. Додајте API кључ за Translator испод `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Замените `<key>` API кључем за ресурс услуге Translator.

1. Изнад `say` функције дефинишите `translate_text` функцију која ће превести текст са језика сервера на језик корисника:

    ```python
    def translate_text(text):
    ```

1. Унутар ове функције дефинишите URL и заглавља за позив REST API-ју:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL овог API-ја не зависи од локације; уместо тога, локација се прослеђује у заглављу. API кључ се користи директно, па за разлику од услуге за говор није потребно преузимати приступни токен од API-ја за издавање токена.

1. Испод овога дефинишите параметре и тело позива:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Објекат `params` дефинише параметре који се прослеђују API позиву, укључујући језике са ког и на који се преводи. Овај позив преводи текст на језику `from` у текст на језику `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Позовите REST API и преузмите одговор:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Одговор који се враћа је JSON низ са једном ставком која садржи преводе. Ова ставка садржи низ превода за све ставке прослеђене у телу захтева.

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

1. Вратите `test` својство из првог превода прве ставке у низу:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Ажурирајте `say` функцију да бисте превели текст који треба изговорити пре генерисања SSML-а:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Овај код такође исписује оригиналну и преведену верзију текста у конзолу.

1. Покрените код. Проверите да ли је апликација функције покренута и затражите тајмер на језику корисника, тако што ћете сами говорити тим језиком или користити апликацију за превођење.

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

    > 💁 Пошто се неке ствари различито изражавају на различитим језицима, преводи се могу мало разликовати од примера које сте дали услузи LUIS. У том случају додајте још примера у LUIS, поново обучите модел, па га поново објавите.

> 💁 Овај код можете пронаћи у фасцикли [кода/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Ваш програм за вишејезични тајмер успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->