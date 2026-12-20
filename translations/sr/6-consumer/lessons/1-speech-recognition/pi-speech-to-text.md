# Говор у текст — Raspberry Pi

У овом делу лекције написаћете код за претварање говора у снимљеном звуку у текст помоћу сервиса за говор.

## Слање звука сервису за говор

Звук се сервису за говор може послати помоћу REST API-ја. Да бисте користили сервис за говор, прво морате да затражите приступни токен, а затим да га употребите за приступ REST API-ју. Ови приступни токени истичу после 10 минута, па код треба редовно да их затражује како би увек били ажурирани.

### Задатак — прибављање приступног токена

1. Отворите `smart-timer` пројекат на свом Pi-ју.

1. Уклоните `play_audio` функцију. Она више није потребна јер не желите да вам паметни тајмер понавља оно што сте рекли.

1. Додајте следећи увоз на почетак `app.py` датотеке:

    ```python
    import requests
    ```

1. Додајте следећи код изнад `while True` петље да бисте декларисали нека подешавања за сервис за говор:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Замените `<key>` API кључем за свој ресурс сервиса за говор. Замените `<location>` локацијом коју сте користили приликом креирања ресурса сервиса за говор.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Испод овога додајте следећу функцију за прибављање приступног токена:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Ово позива крајњу тачку за издавање токена и прослеђује API кључ као заглавље. Позив враћа приступни токен који се може користити за позивање сервиса за говор.

1. Испод овога декларишите функцију за претварање говора у снимљеном звуку у текст помоћу REST API-ја:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Унутар ове функције подесите URL и заглавља за REST API:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Овим се прави URL помоћу локације ресурса сервиса за говор. Затим се заглавља попуњавају приступним токеном из функције `get_access_token` , као и брзином узорковања која је коришћена за снимање звука. На крају се дефинишу неки параметри који се прослеђују URL-у и који садрже језик говора на снимку.

1. Испод овога додајте следећи код за позивање REST API-ја и преузимање текста:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Ово позива URL и декодира JSON вредност која стиже у одговору. Вредност `RecognitionStatus` у одговору показује да ли је позив успешно издвојио говор у текст, а ако је то `Success` случај, функција враћа текст; у супротном враћа празан стринг.

1. Изнад `while True:` петље дефинишите функцију за обраду текста који је вратио сервис за претварање говора у текст. Ова функција ће за сада само исписивати текст у конзолу.

    ```python
    def process_text(text):
        print(text)
    ```

1. На крају замените позив функције `play_audio` у `while True` петљи позивом функције `convert_speech_to_text` функције, прослеђујући текст `process_text` функцији:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Покрените код. Притисните дугме и говорите у микрофон. Отпустите дугме када завршите, па ће звук бити претворен у текст и исписан у конзоли.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Испробајте различите врсте реченица, укључујући и оне у којима речи звуче исто, али имају различита значења. На пример, ако говорите енглески, реците „I want to buy two bananas and an apple too“ и приметите како ће систем, на основу контекста речи, а не само њеног звука, употребити одговарајуће облике to, two и too.

> 💁 Овај код можете пронаћи у фасцикли [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Ваш програм за претварање говора у текст успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->