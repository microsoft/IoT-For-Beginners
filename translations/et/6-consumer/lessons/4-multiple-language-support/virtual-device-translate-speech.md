# Kõne tõlkimine – virtuaalne IoT-seade

Selles õppetüki osas kirjutad koodi kõne tekstiks teisendamisel kõne tõlkimiseks kõneteenuse abil ning seejärel teksti tõlkimiseks Translator-teenuse abil, enne kui genereerid kõnes vastuse.

## Kõne tõlkimine kõneteenuse abil

Kõneteenus saab kõne vastu võtta ja selle mitte ainult samas keeles tekstiks teisendada, vaid ka teistesse keeltesse tõlkida.

### Ülesanne – kõne tõlkimine kõneteenuse abil

1. Ava `smart-timer` projekt VS Code'is ja veendu, et terminalis on virtuaalkeskkond aktiveeritud.

1. Lisa olemasolevate importlausete järele järgmised importlaused:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    See impordib kõne tõlkimiseks kasutatavad klassid ja `requests` teegi, mida kasutatakse hiljem selles õppetükis Translator-teenusele päringu tegemiseks.

1. Sinu nutikal taimeril on määratud 2 keelt – LUIS-i treenimiseks kasutatud serveri keel (sama keelt kasutatakse ka kasutajale öeldavate sõnumite koostamiseks), ja kasutaja räägitav keel. Uuenda `language` muutujat nii, et see oleks kasutaja räägitav keel, ning lisa uus muutuja nimega `server_language` LUIS-i treenimiseks kasutatava keele jaoks:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Asenda `<user language>` keelega, milles rääkima hakkad, näiteks `fr-FR` prantsuse keele puhul või `zn-HK` kantoni keele puhul.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/et/bing-translate.348aa796d6efe2a9.webp)

1. Asenda `recognizer_config` ja `recognizer` deklaratsioonid järgmisega:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    See loob tõlkekonfiguratsiooni, mis tuvastab kõne kasutaja keeles ja loob tõlked kasutaja ning serveri keeles. Seejärel kasutab see seda konfiguratsiooni tõlketuvasti loomiseks – kõnetuvastit, mis suudab kõnetuvastuse väljundi mitmesse keelde tõlkida.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Uuenda `recognized` funktsiooni, asendades kogu funktsiooni sisu järgmisega:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    See kood kontrollib, kas tuvastatud sündmus käivitati kõne tõlkimise tõttu (see sündmus võib käivituda ka muul ajal, näiteks siis, kui kõne tuvastatakse, kuid seda ei tõlgita). Kui kõne tõlgiti, otsib see tõlke `args.result.translations` sõnastikust, mis vastab serveri keelele.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Käivita see kood tõlgete testimiseks. Veendu, et sinu funktsioonirakendus töötab, ja küsi taimerit kasutaja keeles, rääkides ise selles keeles või kasutades tõlkerakendust.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Teksti tõlkimine tõlketeenuse abil

Kõneteenus ei toeta teksti kõneks tagasi tõlkimist; selle asemel saad teksti tõlkimiseks kasutada Translator-teenust. Sellel teenusel on REST API, mida saad teksti tõlkimiseks kasutada.

### Ülesanne – teksti tõlkimine Translator-ressursi abil

1. Lisa Translator API võti allpool `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Asenda `<key>` Translator-teenuse ressursi API võtmega.

1. Määra `say` funktsiooni kohale `translate_text` funktsioon, mis tõlgib teksti serveri keelest kasutaja keelde:

    ```python
    def translate_text(text):
    ```

1. Määra selle funktsiooni sees REST API päringu URL ja päised:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Selle API URL ei sõltu asukohast; asukoht edastatakse selle asemel päisena. API võtit kasutatakse otse, seega pole erinevalt kõneteenusest vaja hankida juurdepääsutõendit tokeni väljastamise API-st.

1. Määra selle alla päringu parameetrid ja sisu:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    See `params` määratleb API-päringule edastatavad parameetrid, sealhulgas lähte- ja sihtkeele. See päring tõlgib teksti `from` keelest `to` keelde.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Tee REST API päring ja saa vastus:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Tagastatav vastus on JSON-massiiv, milles on üks element, mis sisaldab tõlkeid. Sellel elemendil on massiiv kõigi päringu sisus edastatud üksuste tõlgetega.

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

1. Tagasta `test` atribuut, mis sisaldab massiivi esimese elemendi esimest tõlget:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Uuenda `say` funktsiooni, et tõlkida öeldav tekst enne SSML-i genereerimist:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    See kood prindib konsooli ka teksti algse ja tõlgitud versiooni.

1. Käivita kood. Veendu, et sinu funktsioonirakendus töötab, ja küsi taimerit kasutaja keeles, rääkides ise selles keeles või kasutades tõlkerakendust.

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

    > 💁 Kuna eri keeltes väljendatakse samu asju erinevalt, võivad saadud tõlked veidi erineda näidetest, mille LUIS-ile esitasid. Kui nii juhtub, lisa LUIS-ile veel näiteid, treeni mudel uuesti ja avalda seejärel uuesti.

> 💁 Selle koodi leiad kaustast [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) kaustast.

😀 Sinu mitmekeelne taimeriprogramm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->