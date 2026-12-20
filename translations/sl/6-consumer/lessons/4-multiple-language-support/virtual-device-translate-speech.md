# Prevajanje govora – navidezna naprava IoT

V tem delu lekcije boste napisali kodo za prevajanje govora med pretvarjanjem v besedilo s storitvijo za govor, nato pa boste besedilo prevedli s storitvijo Translator, preden ustvarite govorjeni odgovor.

## Uporaba storitve za govor za prevajanje govora

Storitev za govor lahko sprejme govor in ga ne samo pretvori v besedilo v istem jeziku, temveč tudi prevede izhod v druge jezike.

### Naloga – uporaba storitve za govor za prevajanje govora

1. Odprite `smart-timer` projekt v VS Code in preverite, ali je v terminalu naloženo navidezno okolje.

1. Pod obstoječe uvoze dodajte naslednje uvozne stavke:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    S tem uvozite razrede, ki se uporabljajo za prevajanje govora, in `requests` knjižnico, ki bo pozneje v tej lekciji uporabljena za klic storitve Translator.

1. Vaš pametni časovnik bo imel nastavljena 2 jezika – jezik strežnika, uporabljenega za učenje LUIS-a ((isti jezik se uporablja tudi za sestavljanje sporočil, ki jih povemo uporabniku)), in jezik, ki ga govori uporabnik. Posodobite `language` spremenljivko, tako da bo predstavljala jezik, ki ga bo govoril uporabnik, in dodajte novo spremenljivko z imenom `server_language` za jezik, uporabljen za učenje LUIS-a:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Zamenjajte `<user language>` z imenom področne nastavitve za jezik, v katerem boste govorili, na primer `fr-FR` za francoščino ali `zn-HK` za kantonščino.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sl/bing-translate.348aa796d6efe2a9.webp)

1. Zamenjajte `recognizer_config` in `recognizer` deklaraciji z naslednjim:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    S tem ustvarite konfiguracijo za prevod, ki prepoznava govor v uporabnikovem jeziku in ustvari prevode v uporabnikovem in strežniškem jeziku. Nato s to konfiguracijo ustvarite prepoznavalnik prevodov – prepoznavalnik govora, ki lahko izhod prepoznavanja govora prevede v več jezikov.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Posodobite `recognized` funkcijo tako, da celotno vsebino funkcije zamenjate z naslednjim:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Ta koda preveri, ali se je prepoznani dogodek sprožil zaradi prevoda govora ((ta dogodek se lahko sproži tudi v drugih primerih, na primer ko je govor prepoznan, vendar ni preveden)). Če je bil govor preveden, poišče prevod v `args.result.translations` slovarju, ki ustreza strežniškemu jeziku.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Zaženite to kodo, da preizkusite prevode. Preverite, ali se izvaja vaša aplikacija funkcij, in zahtevajte časovnik v uporabnikovem jeziku – tako, da ta jezik govorite sami ali uporabite aplikacijo za prevajanje.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Prevajanje besedila s storitvijo Translator

Storitev za govor ne podpira prevajanja besedila nazaj v govor, zato lahko za prevod besedila uporabite storitev Translator. Ta storitev ima API REST, s katerim lahko prevedete besedilo.

### Naloga – uporaba vira Translator za prevajanje besedila

1. Pod `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    dodajte ključ API-ja Translator `<key>` Zamenjajte

1. s ključem API-ja za vir storitve Translator. `say` Nad `translate_text` funkcijo definirajte funkcijo, ki bo prevedla besedilo iz strežniškega jezika v uporabnikov jezik:

    ```python
    def translate_text(text):
    ```

1. Znotraj te funkcije določite URL in glave za klic API-ja REST:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL tega API-ja ni odvisen od lokacije; lokacijo namesto tega posredujemo v glavi. Ključ API-ja se uporabi neposredno, zato za razliko od storitve za govor ni treba pridobiti žetona za dostop od API-ja izdajatelja žetonov.

1. Pod tem določite parametre in telo zahteve:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Parameter `params` določa parametre, ki jih je treba posredovati klicu API-ja, in jezika, iz katerega in v katerega se prevaja. Ta klic bo prevedel besedilo v `from` jeziku v `to` jezik.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Izvedite klic API-ja REST in pridobite odgovor:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Odgovor je matrika JSON z enim elementom, ki vsebuje prevode. Ta element vsebuje matriko s prevodi vseh elementov, posredovanih v telesu zahteve.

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

1. Vrni lastnost `test` iz prvega prevoda v prvem elementu matrike:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Posodobite `say` funkcijo, da prevede besedilo, ki ga želite izgovoriti, preden ustvarite SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Ta koda v konzolo izpiše tudi izvirno in prevedeno različico besedila.

1. Zaženite kodo. Preverite, ali se izvaja vaša aplikacija funkcij, in zahtevajte časovnik v uporabnikovem jeziku – tako, da ta jezik govorite sami ali uporabite aplikacijo za prevajanje.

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

    > 💁 Ker se način izražanja razlikuje med jeziki, so lahko prevodi nekoliko drugačni od primerov, ki ste jih podali v LUIS. V tem primeru dodajte v LUIS še več primerov, znova naučite model in ga nato znova objavite.

> 💁 To kodo najdete v mapi [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Vaš program za večjezični časovnik je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->