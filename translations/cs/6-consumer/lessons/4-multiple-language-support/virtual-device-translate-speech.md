# Překlad řeči – Virtual IoT Device

V této části lekce napíšete kód, který přeloží řeč při převodu na text pomocí služby Speech a poté přeloží text pomocí služby Translator, než vytvoří mluvenou odpověď.

## Překlad řeči pomocí služby Speech

Služba Speech dokáže řeč nejen převést na text ve stejném jazyce, ale také přeložit výstup do jiných jazyků.

### Úkol – překlad řeči pomocí služby Speech

1. Otevřete `smart-timer` projekt ve VS Code a ujistěte se, že je v terminálu načtené virtuální prostředí.

1. Pod stávající importy přidejte následující příkazy import:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Tím se naimportují třídy používané k překladu řeči a také `requests` knihovna, která se později v této lekci použije k volání služby Translator.

1. Váš chytrý časovač bude mít nastavené 2 jazyky – jazyk serveru, který byl použit k trénování LUIS ((stejný jazyk se také používá k vytváření zpráv, které se mají uživateli předčítat)), a jazyk, kterým mluví uživatel. Aktualizujte `language` proměnnou tak, aby určovala jazyk, kterým bude uživatel mluvit, a přidejte novou proměnnou s názvem `server_language` pro jazyk použitý k trénování LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Nahraďte `<user language>` názvem locale jazyka, kterým budete mluvit, například `fr-FR` pro francouzštinu nebo `zn-HK` pro kantonštinu.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/cs/bing-translate.348aa796d6efe2a9.webp)

1. Nahraďte `recognizer_config` a `recognizer` deklarace následujícím kódem:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Tím se vytvoří konfigurace překladu, která rozpoznává řeč v jazyce uživatele a vytváří překlady v jazyce uživatele a serveru. Poté se pomocí této konfigurace vytvoří překladač – rozpoznávač řeči, který dokáže převést výstup rozpoznávání řeči do několika jazyků.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Aktualizujte `recognized` funkci tak, že nahradíte celý její obsah následujícím kódem:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Tento kód kontroluje, zda byla událost rozpoznání vyvolána překladem řeči (tato událost se může vyvolat i jindy, například když je řeč rozpoznána, ale není přeložena). Pokud byla řeč přeložena, vyhledá překlad ve slovníku `args.result.translations` odpovídající jazyku serveru.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Spusťte tento kód a otestujte překlady. Ujistěte se, že aplikace funkcí běží, a požádejte o nastavení časovače v jazyce uživatele – buď v tomto jazyce mluvte sami, nebo použijte překladovou aplikaci.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Překlad textu pomocí služby Translator

Služba Speech nepodporuje překlad textu zpět na řeč. K překladu textu můžete místo toho použít službu Translator. Tato služba má REST API, které můžete k překladu textu použít.

### Úkol – překlad textu pomocí prostředku Translator

1. Pod `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    přidejte klíč API služby Translator. `<key>` Nahraďte

1. Nad `say` funkcí definujte funkci `translate_text` která přeloží text z jazyka serveru do jazyka uživatele:

    ```python
    def translate_text(text):
    ```

1. Uvnitř této funkce definujte URL a hlavičky pro volání REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL tohoto API není závislé na umístění; umístění se místo toho předává v hlavičce. Klíč API se používá přímo, takže na rozdíl od služby Speech není nutné získávat přístupový token z rozhraní API pro vydávání tokenů.

1. Níže definujte parametry a tělo požadavku:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Objekt `params` určuje parametry předávané při volání API, včetně jazyků, ze kterého a do kterého se překládá. Toto volání přeloží text z jazyka `from` do jazyka `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Proveďte volání REST API a získejte odpověď:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Vrácená odpověď je pole JSON s jednou položkou obsahující překlady. Tato položka obsahuje pole s překlady všech položek předaných v těle požadavku.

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

1. Vraťte vlastnost `test` z prvního překladu první položky v poli:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Aktualizujte funkci `say` tak, aby přeložila text, který se má říkat, ještě před vytvořením SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Tento kód také vypíše původní a přeloženou verzi textu do konzole.

1. Spusťte kód. Ujistěte se, že aplikace funkcí běží, a požádejte o nastavení časovače v jazyce uživatele – buď v tomto jazyce mluvte sami, nebo použijte překladovou aplikaci.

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

    > 💁 Vzhledem k tomu, že se v různých jazycích používají odlišné způsoby vyjadřování, mohou se vaše překlady mírně lišit od příkladů, které jste zadali do LUIS. Pokud k tomu dojde, přidejte do LUIS další příklady, model znovu natrénujte a poté jej znovu publikujte.

> 💁 Tento kód najdete ve složce [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Váš program vícejazyčného časovače funguje správně!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->