# Traduceți vorbirea - Dispozitiv IoT virtual

În această parte a lecției, veți scrie cod pentru a traduce vorbirea în text folosind serviciul de recunoaștere vocală, apoi pentru a traduce textul cu serviciul Translator înainte de a genera un răspuns rostit.

## Folosiți serviciul de recunoaștere vocală pentru a traduce vorbirea

Serviciul de recunoaștere vocală poate procesa vorbirea și nu doar să o convertească în text în aceeași limbă, ci și să traducă rezultatul în alte limbi.

### Sarcină - folosiți serviciul de recunoaștere vocală pentru a traduce vorbirea

1. Deschideți `smart-timer` proiectul în VS Code și asigurați-vă că mediul virtual este încărcat în terminal.

1. Adăugați următoarele instrucțiuni de import sub importurile existente:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Acestea importă clase folosite pentru a traduce vorbirea și o `requests` bibliotecă ce va fi folosită mai târziu în această lecție pentru a efectua un apel către serviciul Translator.

1. Cronometrul inteligent va avea setate 2 limbi - limba serverului folosit pentru antrenarea LUIS (aceeași limbă este folosită și pentru a construi mesajele rostite utilizatorului), precum și limba vorbită de utilizator. Actualizați `language` variabila astfel încât să reprezinte limba vorbită de utilizator și adăugați o variabilă nouă numită `server_language` pentru limba folosită la antrenarea LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Înlocuiți `<user language>` cu numele localei pentru limba în care veți vorbi, de exemplu `fr-FR` pentru franceză sau `zn-HK` pentru cantoneză.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ro/bing-translate.348aa796d6efe2a9.webp)

1. Înlocuiți `recognizer_config` și `recognizer` declarațiile cu următoarele:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Acest lucru creează o configurație de traducere pentru recunoașterea vorbirii în limba utilizatorului și pentru generarea traducerilor în limbile utilizatorului și serverului. Apoi folosește această configurație pentru a crea un recognizer de traducere - un recognizer vocal care poate traduce rezultatul recunoașterii vorbirii în mai multe limbi.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Actualizați `recognized` funcția, înlocuind întregul conținut al acesteia cu următoarele:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Acest cod verifică dacă evenimentul de recunoaștere a fost declanșat deoarece vorbirea a fost tradusă (acest eveniment se poate declanșa și în alte situații, de exemplu când vorbirea este recunoscută, dar nu este tradusă). Dacă vorbirea a fost tradusă, caută traducerea în dicționarul `args.result.translations` care corespunde limbii serverului.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Rulați acest cod pentru a testa traducerile. Asigurați-vă că aplicația funcției rulează și solicitați un cronometru în limba utilizatorului, fie vorbind chiar dumneavoastră acea limbă, fie folosind o aplicație de traducere.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Traduceți textul folosind serviciul Translator

Serviciul de recunoaștere vocală nu acceptă traducerea textului în vorbire; în schimb, puteți folosi serviciul Translator pentru a traduce textul. Acest serviciu are un REST API pe care îl puteți folosi pentru a traduce textul.

### Sarcină - folosiți resursa Translator pentru a traduce textul

1. Adăugați cheia API Translator sub `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Înlocuiți `<key>` cu cheia API pentru resursa serviciului Translator.

1. Deasupra funcției `say` definiți o funcție `translate_text` care va traduce textul din limba serverului în limba utilizatorului:

    ```python
    def translate_text(text):
    ```

1. În interiorul acestei funcții, definiți URL-ul și antetele pentru apelul REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL-ul acestui API nu este specific unei locații; în schimb, locația este transmisă ca antet. Cheia API este folosită direct, așadar, spre deosebire de serviciul de recunoaștere vocală, nu este necesar să obțineți un token de acces de la API-ul emitent de tokenuri.

1. Sub acesta, definiți parametrii și corpul pentru apel:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Obiectul `params` definește parametrii care trebuie transmiși apelului API, indicând limbile sursă și destinație. Acest apel va traduce textul din limba `from` în limba `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Efectuați apelul către REST API și obțineți răspunsul:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Răspunsul primit este un tablou JSON cu un element care conține traducerile. Acest element are un tablou cu traducerile tuturor elementelor transmise în corpul cererii.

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

1. Returnați proprietatea `test` din prima traducere a primului element din tablou:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Actualizați `say` funcția pentru a traduce textul care urmează să fie rostit înainte de generarea SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Acest cod afișează și versiunile originală și tradusă ale textului în consolă.

1. Rulați codul. Asigurați-vă că aplicația funcției rulează și solicitați un cronometru în limba utilizatorului, fie vorbind chiar dumneavoastră acea limbă, fie folosind o aplicație de traducere.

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

    > 💁 Deoarece modurile de exprimare diferă de la o limbă la alta, este posibil să obțineți traduceri ușor diferite față de exemplele oferite către LUIS. Dacă se întâmplă acest lucru, adăugați mai multe exemple în LUIS, antrenați din nou și apoi republicați modelul.

> 💁 Puteți găsi acest cod în folderul [cod/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Programul dumneavoastră multilingv pentru cronometru a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->