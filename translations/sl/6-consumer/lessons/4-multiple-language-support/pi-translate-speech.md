# Prevajanje govora – Raspberry Pi

V tem delu lekcije boste napisali kodo za prevajanje besedila s prevajalsko storitvijo.

## Pretvarjanje besedila v govor s prevajalsko storitvijo

REST API govorne storitve ne podpira neposrednega prevajanja. Namesto tega lahko s prevajalsko storitvijo prevedete besedilo, ki ga ustvari storitev za pretvorbo govora v besedilo, in besedilo izgovorjenega odgovora. Ta storitev ima REST API, s katerim lahko prevajate besedilo.

### Naloga – uporaba prevajalskega vira za prevajanje besedila

1. Vaš pametni časovnik bo uporabljal 2 jezika – jezik strežnika, ki je bil uporabljen za učenje storitve LUIS (isti jezik se uporablja tudi za sestavljanje sporočil, ki jih izgovorite uporabniku), in jezik, ki ga govori uporabnik. Posodobite `language` spremenljivko, da bo vsebovala jezik, ki ga bo govoril uporabnik, in dodajte novo spremenljivko z imenom `server_language` za jezik, uporabljen za učenje storitve LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Zamenjajte `<user language>` z imenom področnih nastavitev za jezik, v katerem boste govorili, na primer `fr-FR` za francoščino ali `zn-HK` za kantonščino.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sl/bing-translate.348aa796d6efe2a9.webp)

1. Dodajte ključ API-ja prevajalske storitve pod `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Zamenjajte `<key>` s ključem API-ja za vir prevajalske storitve.

1. Nad `say` funkcijo določite `translate_text` funkcijo, ki bo prevedla besedilo iz jezika strežnika v jezik uporabnika:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Jezika »from« in »to« se posredujeta tej funkciji – vaša aplikacija mora pri prepoznavanju govora prevajati iz uporabnikovega jezika v jezik strežnika, pri podajanju govorjenih povratnih informacij pa iz jezika strežnika v uporabnikov jezik.

1. Znotraj te funkcije določite URL in glave za klic REST API-ja:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL tega API-ja ni odvisen od lokacije; lokacija se namesto tega posreduje v glavi. Ključ API-ja se uporabi neposredno, zato za razliko od govorne storitve ni treba pridobiti žetona za dostop z API-ja za izdajanje žetonov.

1. Pod tem določite parametre in telo klica:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Objekt `params` določa parametre, ki jih je treba posredovati klicu API-ja, vključno z jezikoma from in to. Ta klic bo prevedel besedilo iz jezika `from` v jezik `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Izvedite klic REST API-ja in pridobite odgovor:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Odgovor, ki ga prejmete, je polje JSON z enim elementom, ki vsebuje prevode. Ta element vsebuje polje s prevodi vseh elementov, posredovanih v telesu.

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

1. Vrnite `test` lastnost prvega prevoda iz prvega elementa v polju:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Posodobite `while True` zanko, da bo prevedla besedilo iz klica v `convert_speech_to_text` iz uporabnikovega jezika v jezik strežnika:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Ta koda tudi izpiše izvirno in prevedeno različico besedila v konzolo.

1. Posodobite `say` funkcijo, da bo besedilo, ki ga je treba izgovoriti, prevedla iz jezika strežnika v uporabnikov jezik:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Ta koda tudi izpiše izvirno in prevedeno različico besedila v konzolo.

1. Zaženite kodo. Prepričajte se, da se aplikacija funkcij izvaja, in zahtevajte časovnik v uporabnikovem jeziku – tako, da ta jezik govorite sami ali uporabite prevajalsko aplikacijo.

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

    > 💁 Ker se načini izražanja v različnih jezikih razlikujejo, se lahko zgodi, da bodo prevodi nekoliko drugačni od primerov, ki ste jih posredovali storitvi LUIS. V tem primeru dodajte več primerov v LUIS, znova naučite in nato ponovno objavite model.

> To kodo najdete v mapi [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Vaš večjezični program za časovnik je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->