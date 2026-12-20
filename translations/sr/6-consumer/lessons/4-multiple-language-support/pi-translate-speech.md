# Превод говора — Raspberry Pi

У овом делу лекције написаћете код за превођење текста помоћу услуге за превођење.

## Претварање текста у говор помоћу услуге за превођење

REST API услуге за говор не подржава директно превођење. Уместо тога, можете да користите услугу Translator да бисте превели текст добијен помоћу услуге за претварање говора у текст, као и текст изговореног одговора. Ова услуга има REST API који можете да користите за превођење текста.

### Задатак — користите ресурс Translator за превођење текста

1. Ваш паметни тајмер ће имати подешена 2 језика — језик сервера који је коришћен за обучавање услуге LUIS (исти језик се користи и за састављање порука које ће се изговарати кориснику), као и језик којим говори корисник. Ажурирајте `language` променљиву тако да буде подешена на језик којим ће корисник говорити и додајте нову променљиву под називом `server_language` за језик који се користи за обучавање услуге LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Замените `<user language>` називом локализације језика на ком ћете говорити, на пример `fr-FR` за француски или `zn-HK` за кантонски.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sr/bing-translate.348aa796d6efe2a9.webp)

1. Додајте кључ API-ја услуге Translator испод `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Замените `<key>` кључем API-ја за ваш ресурс услуге Translator.

1. Изнад функције `say` дефинишите функцију `translate_text` која ће преводити текст са језика сервера на језик корисника:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Језици са којег и на који се преводи прослеђују се овој функцији — ваша апликација треба да преводи са језика корисника на језик сервера при препознавању говора, а са језика сервера на језик корисника када пружа говорне повратне информације.

1. Унутар ове функције дефинишите URL и заглавља за позив REST API-ја:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL овог API-ја не зависи од локације; уместо тога, локација се прослеђује у заглављу. Кључ API-ја се користи директно, тако да, за разлику од услуге за говор, није потребно да добијете приступни токен од API-ја за издавање токена.

1. Испод овога дефинишите параметре и тело захтева:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Објекат `params` дефинише параметре који се прослеђују API позиву, укључујући језике са којег и на који се преводи. Овај позив ће превести текст са језика `from` на језик `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Упутите позив REST API-ју и преузмите одговор:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Одговор који стиже је JSON низ са једном ставком која садржи преводе. Та ставка има низ превода за све ставке прослеђене у телу захтева.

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

1. Вратите својство `test` из првог превода прве ставке у низу:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Ажурирајте `while True` петљу тако да преводи текст из позива `convert_speech_to_text` са језика корисника на језик сервера:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Овај код исписује и оригиналну и преведену верзију текста у конзолу.

1. Ажурирајте `say` функцију тако да преводи текст који треба изговорити са језика сервера на језик корисника:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Овај код исписује и оригиналну и преведену верзију текста у конзолу.

1. Покрените код. Уверите се да је апликација функције покренута, а затим затражите тајмер на језику корисника — тако што ћете сами говорити тим језиком или употребити апликацију за превођење.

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

    > 💁 Пошто се изрази различито формулишу на различитим језицима, можда ћете добити преводе који се мало разликују од примера које сте задали услузи LUIS. Ако се то деси, додајте још примера у LUIS, поново обучите модел, а затим га поново објавите.

> 💁 Овај код можете да пронађете у фасцикли [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Ваш програм за вишејезични тајмер успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->