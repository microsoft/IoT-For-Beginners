# Prevođenje govora – Raspberry Pi

U ovom dijelu lekcije napisat ćete kod za prevođenje teksta pomoću prevoditeljske usluge.

## Pretvaranje teksta u govor pomoću prevoditeljske usluge

REST API govorne usluge ne podržava izravno prevođenje. Umjesto toga, možete upotrijebiti uslugu Translator za prevođenje teksta dobivenog pretvaranjem govora u tekst i teksta izgovorenog odgovora. Ta usluga ima REST API koji možete upotrijebiti za prevođenje teksta.

### Zadatak – upotrijebite resurs Translator za prevođenje teksta

1. Vaš pametni mjerač vremena imat će postavljena 2 jezika – jezik poslužitelja koji je korišten za treniranje LUIS-a (isti se jezik koristi i za sastavljanje poruka koje će se izgovoriti korisniku), kao i jezik kojim govori korisnik. Ažurirajte `language` varijablu tako da bude jezik kojim će govoriti korisnik i dodajte novu varijablu pod nazivom `server_language` za jezik koji se koristi za treniranje LUIS-a:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Zamijenite `<user language>` nazivom lokaliteta za jezik kojim ćete govoriti, na primjer `fr-FR` za francuski ili `zn-HK` za kantonski.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hr/bing-translate.348aa796d6efe2a9.webp)

1. Dodajte ključ API-ja Translator ispod `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Zamijenite `<key>` ključem API-ja za resurs usluge Translator.

1. Iznad `say` funkcije definirajte `translate_text` funkciju koja će prevoditi tekst s jezika poslužitelja na jezik korisnika:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Jezici iz kojih se prevodi i na koje se prevodi prosljeđuju se ovoj funkciji – vaša aplikacija mora pretvoriti jezik korisnika u jezik poslužitelja pri prepoznavanju govora, a jezik poslužitelja u jezik korisnika pri davanju govorne povratne informacije.

1. Unutar ove funkcije definirajte URL i zaglavlja za poziv REST API-ja:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL ovog API-ja ne ovisi o lokaciji; umjesto toga, lokacija se prosljeđuje u zaglavlju. Ključ API-ja upotrebljava se izravno, pa za razliku od govorne usluge nije potrebno dohvatiti pristupni token putem API-ja za izdavanje tokena.

1. Ispod toga definirajte parametre i tijelo zahtjeva:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Objekt `params` definira parametre koje treba proslijediti pozivu API-ja, uključujući jezike s kojih se prevodi i na koje se prevodi. Ovaj poziv prevest će tekst s jezika `from` na jezik `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Uputite poziv REST API-ju i dohvatite odgovor:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Odgovor koji se vraća JSON je polje s jednom stavkom koja sadrži prijevode. Ta stavka ima polje s prijevodima svih stavki proslijeđenih u tijelu zahtjeva.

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

1. Vratite `test` svojstvo iz prvog prijevoda prve stavke u polju:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Ažurirajte `while True` petlju da biste preveli tekst iz poziva u `convert_speech_to_text` s jezika korisnika na jezik poslužitelja:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Ovaj kod također ispisuje izvorne i prevedene verzije teksta u konzolu.

1. Ažurirajte `say` funkciju tako da prevede tekst koji treba izgovoriti s jezika poslužitelja na jezik korisnika:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Ovaj kod također ispisuje izvorne i prevedene verzije teksta u konzolu.

1. Pokrenite kod. Provjerite je li vaša aplikacija funkcije pokrenuta i zatražite mjerač vremena na jeziku korisnika – tako da sami govorite tim jezikom ili upotrijebite aplikaciju za prevođenje.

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

    > 💁 Budući da se nešto može izraziti na različite načine u različitim jezicima, prijevodi se mogu neznatno razlikovati od primjera koje ste dali sustavu LUIS. Ako je tako, dodajte još primjera u LUIS, ponovno istrenirajte model i zatim ga ponovno objavite.

> 💁 Ovaj kod možete pronaći u mapi [koda/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Vaš višejezični program mjerača vremena uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->