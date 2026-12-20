# Beszéd fordítása – virtuális IoT-eszköz

A lecke ezen részében kódot fogsz írni a beszéd szöveggé alakítás közbeni fordításához a beszédszolgáltatás segítségével, majd a szöveg lefordításához a Translator szolgáltatással, mielőtt létrehoznál egy kimondott választ.

## Beszéd fordítása a beszédszolgáltatással

A beszédszolgáltatás képes a beszédet nemcsak ugyanazon a nyelven szöveggé alakítani, hanem más nyelvekre is lefordítani a kimenetet.

### Feladat – beszéd fordítása a beszédszolgáltatással

1. Nyisd meg a `smart-timer` projektet a VS Code-ban, és ellenőrizd, hogy a terminálban be van-e töltve a virtuális környezet.

1. Add hozzá a következő importutasításokat a meglévő importok alá:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Ez importálja a beszéd fordításához használt osztályokat, valamint egy `requests` könyvtárat, amelyet a lecke későbbi részében a Translator szolgáltatás meghívásához fogunk használni.

1. Az okos időzítőnél 2 nyelvet kell megadni – annak a kiszolgálónak a nyelvét, amellyel a LUIS-t betanították (ugyanazt a nyelvet használjuk a felhasználónak kimondandó üzenetek összeállításához is), valamint a felhasználó által beszélt nyelvet. Frissítsd a `language` változót úgy, hogy a felhasználó által beszélt nyelvet jelölje, és adj hozzá egy új változót `server_language` néven, amely a LUIS betanításához használt nyelvet jelöli:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Cseréld le a `<user language>` értékét annak a nyelvnek a területi beállítására, amelyen beszélni fogsz, például `fr-FR` francia esetén, vagy `zn-HK` kantoni esetén.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hu/bing-translate.348aa796d6efe2a9.webp)

1. Cseréld le a `recognizer_config` és a `recognizer` deklarációját a következőre:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Ez létrehoz egy fordítási konfigurációt, amely felismeri a felhasználó nyelvén elhangzó beszédet, és fordításokat készít a felhasználó, illetve a kiszolgáló nyelvére. Ezután ezt a konfigurációt használja egy fordítófelismerő létrehozásához – ez olyan beszédfelismerő, amely több nyelvre is le tudja fordítani a beszédfelismerés kimenetét.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Frissítsd a `recognized` függvényt úgy, hogy a függvény teljes tartalmát lecseréled a következőre:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Ez a kód ellenőrzi, hogy a felismert esemény azért váltódott-e ki, mert a beszédet lefordították (ez az esemény máskor is kiváltható, például amikor a beszéd felismerése megtörténik, de fordítás nem történik). Ha a beszédet lefordították, megkeresi a `args.result.translations` szótárban a kiszolgáló nyelvének megfelelő fordítást.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Futtasd ezt a kódot a fordítások teszteléséhez. Ellenőrizd, hogy a függvényalkalmazás fut-e, majd kérj időzítőt a felhasználó nyelvén: beszélj te magad ezen a nyelven, vagy használj fordítóalkalmazást.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Szöveg fordítása a fordítószolgáltatással

A beszédszolgáltatás nem támogatja a szöveg beszéddé alakítását fordítással együtt. Ehelyett a Translator szolgáltatással fordíthatod le a szöveget. Ez a szolgáltatás egy REST API-t biztosít, amellyel lefordíthatod a szöveget.

### Feladat – szöveg fordítása a Translator-erőforrással

1. Add hozzá a Translator API-kulcsát a `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Cseréld le a `<key>` értékét a Translator szolgáltatáserőforrásod API-kulcsára.

1. A `say` függvény fölé definiálj egy `translate_text` függvényt, amely a szöveget a kiszolgáló nyelvéről a felhasználó nyelvére fordítja:

    ```python
    def translate_text(text):
    ```

1. A függvényen belül definiáld a REST API-hívás URL-címét és fejléceit:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Ennek az API-nak az URL-címe nem függ a helytől; a helyet ehelyett fejlécben kell megadni. Az API-kulcsot közvetlenül használjuk, így a beszédszolgáltatással ellentétben nem kell hozzáférési jogkivonatot kérni a jogkibocsátó API-tól.

1. Ez alá definiáld a hívás paramétereit és törzsét:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    A `params` megadja az API-hívásnak átadandó paramétereket, köztük a forrás- és célnyelvet. Ez a hívás a `from` nyelvű szöveget a `to` nyelvére fordítja.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Hívd meg a REST API-t, és kérd le a választ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    A visszakapott válasz egy JSON-tömb, amely egy elemet tartalmaz a fordításokkal. Ebben az elemben egy tömb található a törzsben átadott összes elem fordításával.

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

1. Add vissza az első tömb első elemének első fordításából a `test` tulajdonságot:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Frissítsd a `say` függvényt úgy, hogy lefordítsa a kimondandó szöveget az SSML létrehozása előtt:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Ez a kód a szöveg eredeti és lefordított változatát is kiírja a konzolra.

1. Futtasd a kódot. Ellenőrizd, hogy a függvényalkalmazás fut-e, majd kérj időzítőt a felhasználó nyelvén: beszélj te magad ezen a nyelven, vagy használj fordítóalkalmazást.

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

    > 💁 Mivel a különböző nyelveken eltérő módon fejezhetünk ki valamit, előfordulhat, hogy a kapott fordítások kissé eltérnek a LUIS-nak megadott példáktól. Ha ez történik, adj hozzá további példákat a LUIS-hoz, tanítsd be újra, majd tedd közzé ismét a modellt.

> 💁 Ezt a kódot itt találod: [kód/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) mappa.

😀 Sikeresen elkészült a többnyelvű időzítőprogramod!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->