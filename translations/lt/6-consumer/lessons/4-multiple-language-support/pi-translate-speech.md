# Kalbos vertimas – Raspberry Pi

Šioje pamokos dalyje parašysite kodą, kuris verčia tekstą naudodamas vertimo paslaugą.

## Teksto vertimas naudojant vertimo paslaugą

Kalbos paslaugos REST API nepalaiko tiesioginio vertimo. Vietoj to galite naudoti vertimo paslaugą, kad išverstumėte kalbos pavertimo tekstu paslaugos sugeneruotą tekstą ir ištarto atsakymo tekstą. Ši paslauga turi REST API, kurią galite naudoti tekstui versti.

### Užduotis – naudokite vertimo išteklių tekstui versti

1. Jūsų išmaniajame laikmatyje bus nustatytos 2 kalbos – serverio, kuri buvo naudota LUIS mokyti (ta pati kalba taip pat naudojama pranešimams, kuriuos sakysite naudotojui, kurti), ir naudotojo kalba. Atnaujinkite `language` kintamąjį, kad jame būtų nurodyta naudotojo kalba, ir pridėkite naują kintamąjį, pavadintą `server_language` kalbai, kuria buvo mokytas LUIS, nurodyti:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Pakeiskite `<user language>` kalbos, kuria kalbėsite, lokalės pavadinimu, pavyzdžiui, `fr-FR` prancūzų kalbai arba `zn-HK` kantoniečių kalbai.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/lt/bing-translate.348aa796d6efe2a9.webp)

1. Po `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Pakeiskite `<key>` savo vertimo paslaugos ištekliaus API raktu.

1. Virš `say` funkcijos apibrėžkite `translate_text` funkciją, kuri išvers tekstą iš serverio kalbos į naudotojo kalbą:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Kalbos, iš kurios verčiama, ir kalbos, į kurią verčiama, pavadinimai perduodami šiai funkcijai. Atpažindama kalbą jūsų programa turi versti iš naudotojo kalbos į serverio kalbą, o pateikdama sakytinį atsakymą – iš serverio kalbos į naudotojo kalbą.

1. Šios funkcijos viduje apibrėžkite REST API iškvietimo URL ir antraštes:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Šios API URL nepriklauso nuo vietos – vieta perduodama antraštėje. API raktas naudojamas tiesiogiai, todėl, kitaip nei naudojant kalbos paslaugą, nereikia gauti prieigos rakto iš prieigos raktų išdaviklio API.

1. Po tuo apibrėžkite iškvietimo parametrus ir turinį:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Elementas `params` apibrėžia API iškvietimui perduodamus parametrus – kalbas, iš kurių ir į kurias verčiama. Šis iškvietimas išvers tekstą iš `from` kalbos į `to` kalbą.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Iškvieskite REST API ir gaukite atsakymą:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Gautas atsakymas yra JSON masyvas, kurio viename elemente pateikti vertimai. Šiame elemente yra masyvas su visų turinyje perduotų elementų vertimais.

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

1. Grąžinkite `test` savybę iš pirmojo masyvo elemento pirmojo vertimo:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Atnaujinkite `while True` ciklą, kad iškvietimo tekstas būtų išverstas į `convert_speech_to_text` iš naudotojo kalbos į serverio kalbą:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Šis kodas konsolėje taip pat išveda pradinę ir išverstą teksto versijas.

1. Atnaujinkite `say` funkciją, kad sakomas tekstas būtų išverstas iš serverio kalbos į naudotojo kalbą:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Šis kodas konsolėje taip pat išveda pradinę ir išverstą teksto versijas.

1. Paleiskite kodą. Įsitikinkite, kad jūsų funkcijų programa veikia, ir paprašykite nustatyti laikmatį naudotojo kalba – patys kalbėkite ta kalba arba naudokite vertimo programėlę.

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

    > 💁 Kadangi skirtingose kalbose tą patį dalyką galima pasakyti skirtingai, vertimai gali šiek tiek skirtis nuo LUIS pateiktų pavyzdžių. Jei taip nutiktų, pridėkite daugiau pavyzdžių prie LUIS, iš naujo išmokykite modelį ir paskelbkite jį iš naujo.

> 💁 Šį kodą rasite aplanke [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Jūsų daugiakalbė laikmačio programa sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->