# Преобразуване на реч в текст — Raspberry Pi

В тази част на урока ще напишете код, който преобразува речта в записания звук в текст чрез услугата за разпознаване на реч.

## Изпращане на звука към услугата за разпознаване на реч

Звукът може да бъде изпратен към услугата за разпознаване на реч чрез REST API. За да използвате услугата, първо трябва да заявите токен за достъп, а след това да използвате този токен за достъп до REST API. Тези токени за достъп изтичат след 10 минути, затова кодът ви трябва редовно да ги заявява, за да са винаги актуални.

### Задача — получаване на токен за достъп

1. Отворете `smart-timer` проекта на вашия Pi.

1. Премахнете `play_audio` функцията. Тя вече не е необходима, тъй като не искате интелигентен таймер да ви повтаря казаното от вас.

1. Добавете следния импорт в началото на `app.py` файла:

    ```python
    import requests
    ```

1. Добавете следния код над `while True` цикъла, за да декларирате някои настройки за услугата за разпознаване на реч:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Заменете `<key>` с API ключа за ресурса на услугата за разпознаване на реч. Заменете `<location>` с местоположението, което сте използвали при създаването на ресурса на услугата за разпознаване на реч.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Под това добавете следната функция за получаване на токен за достъп:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Тя извиква крайна точка за издаване на токени и предава API ключа като заглавка. Това извикване връща токен за достъп, който може да се използва за извикване на услугите за разпознаване на реч.

1. Под това декларирайте функция за преобразуване на речта в записания звук в текст чрез REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. В тази функция настройте URL адреса и заглавките на REST API:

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

    Така се създава URL адрес с помощта на местоположението на ресурса на услугата за разпознаване на реч. След това заглавките се попълват с токена за достъп от функцията `get_access_token` , както и с честотата на семплиране, използвана за записване на звука. Накрая се задават параметри за предаване с URL адреса, които съдържат езика на речта в звука.

1. Под това добавете следния код, за да извикате REST API и да получите текста:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Това извиква URL адреса и декодира JSON стойността, получена в отговора. Стойността `RecognitionStatus` в отговора показва дали извикването е успяло да преобразува речта в текст и ако това е `Success` така, текстът се връща от функцията; в противен случай се връща празен низ.

1. Над `while True:` цикъла дефинирайте функция за обработка на текста, върнат от услугата за преобразуване на реч в текст. Засега тази функция просто ще отпечатва текста в конзолата.

    ```python
    def process_text(text):
        print(text)
    ```

1. Накрая заменете извикването на `play_audio` в `while True` цикъла с извикване на функцията `convert_speech_to_text` , като предадете текста на функцията `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Стартирайте кода. Натиснете бутона и говорете в микрофона. Когато приключите, отпуснете бутона и звукът ще бъде преобразуван в текст, който ще се отпечата в конзолата.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Опитайте различни видове изречения, включително такива, в които думите звучат еднакво, но имат различни значения. Например, ако говорите на английски, кажете „I want to buy two bananas and an apple too“ и забележете как системата избира правилните думи to, two и too според контекста, а не само според звученето им.

> 💁 Можете да намерите този код в папката [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Програмата ви за преобразуване на реч в текст работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->