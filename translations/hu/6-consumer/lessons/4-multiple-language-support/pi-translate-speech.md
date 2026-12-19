# Beszéd fordítása – Raspberry Pi

A lecke ezen részében kódot írsz a szöveg fordításához a fordítószolgáltatás használatával.

## Szöveg beszéddé alakítása a fordítószolgáltatással

A beszédszolgáltatás REST API-ja nem támogatja a közvetlen fordítást; ehelyett a Translator szolgáltatással fordíthatod le a beszéd szöveggé alakítására szolgáló szolgáltatás által létrehozott szöveget, valamint a kimondott válasz szövegét. Ez a szolgáltatás egy REST API-t biztosít, amelyet a szöveg fordítására használhatsz.

### Feladat – szöveg fordítása a Translator-erőforrás használatával

1. Az intelligens időzítő két nyelvet fog használni: annak a kiszolgálónak a nyelvét, amellyel a LUIS-t betanították (ugyanezt a nyelvet használjuk a felhasználónak felolvasandó üzenetek létrehozásához), valamint a felhasználó által beszélt nyelvet. Frissítsd a `language` változót úgy, hogy a felhasználó által beszélt nyelvet jelölje, és adj hozzá egy új, `server_language` nevű változót a LUIS betanításához használt nyelvhez:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Cseréld le `<user language>` annak a nyelvnek a területi beállításnevére, amelyen beszélni fogsz, például `fr-FR` francia esetén, vagy `zn-HK` kantoni esetén.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hu/bing-translate.348aa796d6efe2a9.webp)

1. Add hozzá a Translator API-kulcsot a `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Cseréld le `<key>` a Translator-szolgáltatás erőforrásához tartozó API-kulcsra.

1. A `say` függvény fölött definiálj egy `translate_text` függvényt, amely a kiszolgáló nyelvéről a felhasználó nyelvére fordítja a szöveget:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    A forrás- és célnyelvet a függvény paraméterként kapja meg – az alkalmazásnak a beszéd felismerésekor a felhasználó nyelvéről a kiszolgáló nyelvére, a kimondott visszajelzés megadásakor pedig a kiszolgáló nyelvéről a felhasználó nyelvére kell fordítania.

1. A függvényen belül definiáld a REST API-hívás URL-címét és fejléceit:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Ennek az API-nak az URL-címe nem függ a helytől; a helyet ehelyett fejlécben kell megadni. Az API-kulcsot közvetlenül használjuk, így a beszédszolgáltatással ellentétben nem kell hozzáférési tokent kérni a tokenkibocsátó API-tól.

1. Ez alatt definiáld a hívás paramétereit és törzsét:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    A `params` adja meg az API-hívásnak átadandó paramétereket, beleértve a forrás- és célnyelvet. Ez a hívás a `from` nyelvről a `to` nyelvre fordítja a szöveget.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Hajtsd végre a REST API-hívást, és kérd le a választ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    A válasz egy JSON-tömb, benne egy elemmel, amely a fordításokat tartalmazza. Ez az elem egy tömböt tartalmaz a törzsben átadott összes elem fordításával.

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

1. Add vissza a `test` tulajdonságot a tömb első elemének első fordításából:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Frissítsd a `while True` ciklust úgy, hogy a hívásból kapott szöveget erre fordítsa: `convert_speech_to_text` a felhasználó nyelvéről a kiszolgáló nyelvére:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Ez a kód az eredeti és a lefordított szöveget is kiírja a konzolra.

1. Frissítsd a `say` függvényt úgy, hogy a felolvasandó szöveget a kiszolgáló nyelvéről a felhasználó nyelvére fordítsa:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Ez a kód az eredeti és a lefordított szöveget is kiírja a konzolra.

1. Futtasd a kódot. Győződj meg róla, hogy a függvényalkalmazás fut, majd kérj időzítőt a felhasználó nyelvén: beszélj te magad ezen a nyelven, vagy használj fordítóalkalmazást.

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

    > 💁 Mivel a különböző nyelveken eltérő módokon fejezhetünk ki valamit, előfordulhat, hogy a fordítások kissé eltérnek azoktól a példáktól, amelyeket a LUIS-nek megadtál. Ha így van, adj hozzá további példákat a LUIS-hez, tanítsd be újra, majd tedd közzé ismét a modellt.

> Ezt a kódot a [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) mappában találod.

😀 Sikerült létrehoznod a többnyelvű időzítőprogramot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->