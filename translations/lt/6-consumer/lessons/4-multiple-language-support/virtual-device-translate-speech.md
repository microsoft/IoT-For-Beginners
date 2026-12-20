# Kalbos vertimas – virtualusis IoT įrenginys

Šioje pamokos dalyje parašysite kodą, kuris, naudojant kalbos tarnybą, pavers kalbą tekstu ir ją išvers, tada išvers tekstą naudodamas vertimo tarnybą, o galiausiai sugeneruos ištartą atsakymą.

## Kalbos vertimas naudojant kalbos tarnybą

Kalbos tarnyba gali ne tik paversti kalbą tekstu ta pačia kalba, bet ir išversti rezultatą į kitas kalbas.

### Užduotis – versti kalbą naudojant kalbos tarnybą

1. Atidarykite `smart-timer` projektą VS Code ir įsitikinkite, kad terminale įkelta virtualioji aplinka.

1. Po esamais importais pridėkite šias importavimo instrukcijas:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Taip importuojamos klasės, naudojamos kalbai versti, ir `requests` biblioteka, kuri bus naudojama vėliau šioje pamokoje iškviesti vertimo tarnybą.

1. Jūsų išmaniajame laikmatyje bus nustatytos 2 kalbos – kalba, kuria buvo apmokytas LUIS serveris (ta pati kalba taip pat naudojama kuriant naudotojui ištariamus pranešimus), ir naudotojo vartojama kalba. Atnaujinkite `language` kintamąjį, kad jis nurodytų naudotojo vartojamą kalbą, ir pridėkite naują kintamąjį, pavadintą `server_language` LUIS apmokyti naudojamai kalbai:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Pakeiskite `<user language>` vietovės pavadinimu, atitinkančiu kalbą, kuria kalbėsite, pavyzdžiui, `fr-FR` prancūzų kalbai arba `zn-HK` kantoniečių kalbai.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/lt/bing-translate.348aa796d6efe2a9.webp)

1. Pakeiskite `recognizer_config` ir `recognizer` deklaracijas šiomis:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Taip sukuriama vertimo konfigūracija, kuri atpažįsta naudotojo kalbą ir kuria vertimus naudotojo bei serverio kalbomis. Tada pagal šią konfigūraciją sukuriamas vertimo atpažintuvas – kalbos atpažintuvas, galintis išversti kalbos atpažinimo rezultatą į kelias kalbas.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Atnaujinkite `recognized` funkciją – pakeiskite visą jos turinį šiuo kodu:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Šis kodas patikrina, ar atpažintas įvykis buvo suaktyvintas dėl išverstos kalbos (šis įvykis gali būti suaktyvintas ir kitais atvejais, pavyzdžiui, kai kalba atpažįstama, bet neišverčiama). Jei kalba buvo išversta, jis suranda vertimą `args.result.translations` žodyne, atitinkantį serverio kalbą.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Paleiskite šį kodą ir išbandykite vertimus. Įsitikinkite, kad veikia jūsų funkcijų programa, ir paprašykite nustatyti laikmatį naudotojo kalba – patys kalbėkite ta kalba arba naudokite vertimo programą.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Teksto vertimas naudojant vertimo tarnybą

Kalbos tarnyba nepalaiko teksto vertimo atgal į kalbą, todėl tekstui versti galite naudoti vertimo tarnybą. Ši tarnyba turi REST API, kurią galite naudoti tekstui versti.

### Užduotis – versti tekstą naudojant vertimo išteklių

1. Po `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Pakeiskite `<key>` vertimo tarnybos ištekliaus API raktu.

1. Virš `say` funkcijos apibrėžkite `translate_text` funkciją, kuri išvers tekstą iš serverio kalbos į naudotojo kalbą:

    ```python
    def translate_text(text):
    ```

1. Šios funkcijos viduje apibrėžkite REST API iškvietimo URL ir antraštes:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Šios API URL nepriklauso nuo vietos – vieta nurodoma antraštėje. API raktas naudojamas tiesiogiai, todėl, kitaip nei kalbos tarnybos atveju, nereikia gauti prieigos žetono iš žetonų išdavimo API.

1. Po šio apibrėžkite iškvietimo parametrus ir turinį:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Parametras `params` apibrėžia API iškvietimui perduodamus parametrus – kalbas, iš kurios ir į kurią verčiama. Šiuo iškvietimu tekstas bus išverstas iš `from` kalbos į `to` kalbą.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Iškvieskite REST API ir gaukite atsakymą:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Grąžinamas atsakymas yra JSON masyvas, kuriame yra vienas vertimus turintis elementas. Šiame elemente yra masyvas su visų užklausoje perduotų elementų vertimais.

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

1. Grąžinkite `test` pirmojo masyvo elemento pirmojo vertimo savybę:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Atnaujinkite `say` funkciją, kad ji išverstų tekstą, kuris bus ištariamas prieš sugeneruojant SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Šis kodas taip pat išveda į konsolę pradinį ir išverstą teksto variantus.

1. Paleiskite kodą. Įsitikinkite, kad veikia jūsų funkcijų programa, ir paprašykite nustatyti laikmatį naudotojo kalba – patys kalbėkite ta kalba arba naudokite vertimo programą.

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

    > 💁 Kadangi skirtingose kalbose tas pats dalykas pasakomas skirtingai, vertimai gali šiek tiek skirtis nuo pavyzdžių, kuriuos pateikėte LUIS. Jei taip nutiktų, pridėkite daugiau pavyzdžių prie LUIS, iš naujo apmokykite modelį ir paskelbkite jį iš naujo.

> 💁 Šį kodą rasite aplanke [kodas/virtualus-iot-įrenginys](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Jūsų daugiakalbė laikmačio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->