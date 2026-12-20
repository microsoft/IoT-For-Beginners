# Prevođenje govora – virtualni IoT uređaj

U ovom ćete dijelu lekcije napisati kôd za prevođenje govora prilikom pretvaranja govora u tekst pomoću govorne usluge, a zatim prevesti tekst pomoću usluge Translator prije generiranja govornog odgovora.

## Prevođenje govora pomoću govorne usluge

Govorna usluga može primiti govor i ne samo ga pretvoriti u tekst na istom jeziku nego i prevesti izlazni tekst na druge jezike.

### Zadatak – upotrijebite govornu uslugu za prevođenje govora

1. Otvorite `smart-timer` projekt u VS Codeu i provjerite je li virtualno okruženje učitano u terminalu.

1. Dodajte sljedeće naredbe za uvoz ispod postojećih naredbi za uvoz:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Time se uvoze klase koje se upotrebljavaju za prevođenje govora i `requests` biblioteka koja će se kasnije u ovoj lekciji upotrijebiti za poziv usluge Translator.

1. Pametni mjerač vremena upotrebljavat će 2 jezika – jezik poslužitelja koji je upotrijebljen za treniranje sustava LUIS ((isti se jezik upotrebljava i za sastavljanje poruka koje se izgovaraju korisniku), kao i jezik kojim govori korisnik. Ažurirajte `language` varijablu tako da predstavlja jezik kojim će govoriti korisnik i dodajte novu varijablu pod nazivom `server_language` za jezik upotrijebljen za treniranje sustava LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Zamijenite `<user language>` nazivom lokalizacije jezika kojim ćete govoriti, na primjer `fr-FR` za francuski ili `zn-HK` za kantonski.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hr/bing-translate.348aa796d6efe2a9.webp)

1. Zamijenite deklaracije `recognizer_config` i `recognizer` sljedećim:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Time se stvara konfiguracija za prepoznavanje govora na jeziku korisnika i izradu prijevoda na jeziku korisnika i jeziku poslužitelja. Ta se konfiguracija zatim upotrebljava za izradu prepoznavača prijevoda – prepoznavača govora koji izlaz prepoznavanja govora može prevesti na više jezika.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Ažurirajte `recognized` funkciju tako da cijeli njezin sadržaj zamijenite sljedećim:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Ovaj kôd provjerava je li događaj prepoznavanja pokrenut zbog prevođenja govora (taj se događaj može pokrenuti i u drugim slučajevima, primjerice kada se govor prepozna, ali ne prevede). Ako je govor preveden, pronalazi prijevod u `args.result.translations` rječniku koji odgovara jeziku poslužitelja.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Pokrenite ovaj kôd da biste provjerili prijevode. Provjerite je li aplikacija funkcije pokrenuta i zatražite mjerač vremena na jeziku korisnika – tako da sami govorite tim jezikom ili upotrijebite aplikaciju za prevođenje.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Prevođenje teksta pomoću usluge Translator

Govorna usluga ne podržava prevođenje teksta natrag u govor. Umjesto toga, za prevođenje teksta možete upotrijebiti uslugu Translator. Ta usluga ima REST API koji možete upotrijebiti za prevođenje teksta.

### Zadatak – upotrijebite resurs Translator za prevođenje teksta

1. Dodajte API ključ usluge Translator ispod `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Zamijenite `<key>` API ključem resursa usluge Translator.

1. Iznad `say` funkcije definirajte `translate_text` funkciju koja će prevesti tekst s jezika poslužitelja na jezik korisnika:

    ```python
    def translate_text(text):
    ```

1. Unutar te funkcije definirajte URL i zaglavlja za poziv REST API-ja:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL za ovaj API nije specifičan za lokaciju; umjesto toga, lokacija se prosljeđuje u zaglavlju. API ključ upotrebljava se izravno pa, za razliku od govorne usluge, nije potrebno dobiti pristupni token od API-ja za izdavanje tokena.

1. Ispod toga definirajte parametre i tijelo zahtjeva:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Parametar `params` određuje parametre koji se prosljeđuju pozivu API-ja, uključujući jezike s kojih i na koje se prevodi. Tim se pozivom prevodi tekst na `from` jeziku na `to` jezik.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Pozovite REST API i dohvatite odgovor:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Odgovor koji se vraća JSON je niz s jednom stavkom koja sadrži prijevode. Ta stavka sadrži niz prijevoda za sve stavke proslijeđene u tijelu zahtjeva.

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

1. Vratite svojstvo `test` prvog prijevoda iz prve stavke niza:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Ažurirajte `say` funkciju tako da prevede tekst koji će se izgovoriti prije generiranja SSML-a:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Ovaj kôd ispisuje i izvornu i prevedenu verziju teksta u konzolu.

1. Pokrenite kôd. Provjerite je li aplikacija funkcije pokrenuta i zatražite mjerač vremena na jeziku korisnika – tako da sami govorite tim jezikom ili upotrijebite aplikaciju za prevođenje.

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

    > 💁 Budući da se izrazi na različitim jezicima formuliraju na različite načine, prijevodi se mogu malo razlikovati od primjera koje ste dali sustavu LUIS. Ako se to dogodi, dodajte još primjera u LUIS, ponovno istrenirajte model i zatim ga ponovno objavite.

> 💁 Ovaj kôd možete pronaći u mapi [kôd/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Uspješno ste izradili višejezični program mjerača vremena!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->