# Traducerea vorbirii - Raspberry Pi

În această parte a lecției, vei scrie cod pentru a traduce text folosind serviciul de traducere.

## Conversia textului în vorbire folosind serviciul de traducere

API-ul REST al serviciului de vorbire nu acceptă traduceri directe; în schimb, poți folosi serviciul Translator pentru a traduce textul generat de serviciul de conversie a vorbirii în text, precum și textul răspunsului rostit. Acest serviciu are un API REST pe care îl poți folosi pentru a traduce textul.

### Sarcină - folosește resursa Translator pentru a traduce text

1. Cronometrul inteligent va avea setate 2 limbi - limba serverului, folosită pentru antrenarea LUIS (aceeași limbă este folosită și pentru a crea mesajele rostite utilizatorului), și limba vorbită de utilizator. Actualizează `language` variabila astfel încât să fie limba vorbită de utilizator și adaugă o variabilă nouă numită `server_language` pentru limba folosită la antrenarea LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Înlocuiește `<user language>` cu numele localei pentru limba în care vei vorbi, de exemplu `fr-FR` pentru franceză sau `zn-HK` pentru cantoneză.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ro/bing-translate.348aa796d6efe2a9.webp)

1. Adaugă cheia API Translator sub `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Înlocuiește `<key>` cu cheia API pentru resursa serviciului Translator.

1. Deasupra funcției `say` , definește o funcție `translate_text` care va traduce textul din limba serverului în limba utilizatorului:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Limbile sursă și destinație sunt transmise acestei funcții - aplicația ta trebuie să convertească din limba utilizatorului în limba serverului la recunoașterea vorbirii și din limba serverului în limba utilizatorului atunci când oferă răspuns vocal.

1. În această funcție, definește adresa URL și antetele pentru apelul API REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Adresa URL pentru acest API nu depinde de locație; în schimb, locația este transmisă într-un antet. Cheia API este folosită direct, așa că, spre deosebire de serviciul de vorbire, nu este nevoie să obții un token de acces de la API-ul emitent de tokenuri.

1. Mai jos, definește parametrii și corpul solicitării:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Obiectul `params` definește parametrii care trebuie transmiși apelului API, incluzând limbile sursă și destinație. Acest apel va traduce textul din limba `from` în limba `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Efectuează apelul către API-ul REST și obține răspunsul:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Răspunsul primit este un tablou JSON cu un element care conține traducerile. Acest element are un tablou cu traducerile tuturor elementelor transmise în corpul solicitării.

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

1. Returnează proprietatea `test` din prima traducere a primului element din tablou:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Actualizează bucla `while True` pentru a traduce textul din apelul către `convert_speech_to_text` din limba utilizatorului în limba serverului:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Acest cod afișează în consolă și versiunile originale, și cele traduse ale textului.

1. Actualizează funcția `say` pentru a traduce textul care urmează să fie rostit din limba serverului în limba utilizatorului:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Acest cod afișează în consolă și versiunile originale, și cele traduse ale textului.

1. Rulează codul. Asigură-te că aplicația funcțională rulează și solicită setarea unui temporizator în limba utilizatorului, fie vorbind chiar tu acea limbă, fie folosind o aplicație de traducere.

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

    > 💁 Deoarece există moduri diferite de a spune același lucru în diferite limbi, este posibil să obții traduceri ușor diferite de exemplele oferite către LUIS. Dacă se întâmplă acest lucru, adaugă mai multe exemple în LUIS, antrenează din nou modelul și apoi publică-l din nou.

> 💁 Poți găsi acest cod în folderul [de/cod](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Programul tău de cronometru multilingv a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->