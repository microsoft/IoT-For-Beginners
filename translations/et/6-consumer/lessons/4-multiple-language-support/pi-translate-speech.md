# Kõne tõlkimine – Raspberry Pi

Selles tunni osas kirjutad koodi teksti tõlkimiseks tõlketeenuse abil.

## Teksti teisendamine kõneks tõlketeenuse abil

Kõneteenuse REST API ei toeta otsest tõlkimist. Selle asemel saad kasutada tõlketeenust, et tõlkida kõne tekstiks teisendamise teenuse loodud teksti ja kõnes esitatud vastuse teksti. Sellel teenusel on REST API, mille abil saad teksti tõlkida.

### Ülesanne – kasuta tõlkeressurssi teksti tõlkimiseks

1. Sinu nutikal taimeril on määratud kaks keelt – serveri keel, mida kasutati LUIS-i treenimiseks (sama keelt kasutatakse ka kasutajale öeldavate sõnumite koostamiseks), ning kasutaja räägitav keel. Uuenda `language` muutuja väärtuseks keel, mida kasutaja räägib, ja lisa uus muutuja nimega `server_language` keele jaoks, mida kasutati LUIS-i treenimiseks:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Asenda `<user language>` keele lokaadi nimega, mida kasutaja räägib, näiteks `fr-FR` prantsuse keele puhul või `zn-HK` kantoni keele puhul.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/et/bing-translate.348aa796d6efe2a9.webp)

1. Lisa tõlkija API võti allapoole `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Asenda `<key>` oma tõlketeenuse ressursi API võtmega.

1. Enne `say` funktsiooni defineeri `translate_text` funktsioon, mis tõlgib teksti serveri keelest kasutaja keelde:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Sellele funktsioonile antakse lähte- ja sihtkeel. Sinu rakendus peab kõnetuvastuse ajal teisendama kasutaja keele serveri keeleks ning kõnes esitatava tagasiside puhul serveri keele kasutaja keeleks.

1. Määra selle funktsiooni sees REST API kutse URL ja päised:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Selle API URL ei sõltu asukohast, selle asemel edastatakse asukoht päisena. API võtit kasutatakse otse, seega erinevalt kõneteenusest pole vaja hankida juurdepääsutõendit token issuer API-st.

1. Määra allpool kutse parameetrid ja sisu:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Parameeter `params` määrab API kutsele edastatavad parameetrid, sealhulgas lähte- ja sihtkeele. Selle kutsega tõlgitakse tekst `from` keelest `to` keelde.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Tee REST API kutse ja saa vastus:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Tagastatav vastus on JSON-massiiv, milles on üks tõlkeid sisaldav üksus. Sellel üksusel on massiiv kõigi sisus edastatud üksuste tõlgetega.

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

1. Tagasta `test` omadus massiivi esimese üksuse esimesest tõlkest:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Uuenda `while True` tsüklit, et tõlkida kutsest saadud tekst funktsiooniga `convert_speech_to_text` kasutaja keelest serveri keelde:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    See kood prindib konsooli ka teksti algse ja tõlgitud versiooni.

1. Uuenda `say` funktsiooni, et tõlgitav tekst teisendada serveri keelest kasutaja keelde:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    See kood prindib konsooli ka teksti algse ja tõlgitud versiooni.

1. Käivita kood. Veendu, et sinu funktsioonirakendus töötab, ja esita kasutaja keeles taimeri päring kas seda keelt ise rääkides või tõlkerakendust kasutades.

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

    > 💁 Kuna eri keeltes väljendatakse asju erinevalt, võivad saadud tõlked veidi erineda näidetest, mille LUIS-ile andsid. Sel juhul lisa LUIS-ile rohkem näiteid, treeni mudel uuesti ja avalda seejärel mudel uuesti.

> Selle koodi leiad kaustast [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) kausta alt.

😀 Sinu mitmekeelne taimerirakendus töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->