# Převod řeči – Raspberry Pi

V této části lekce napíšete kód pro překlad textu pomocí překladatelské služby.

## Převod textu na řeč pomocí překladatelské služby

REST API služby Speech nepodporuje přímé překlady. Místo toho můžete pomocí služby Translator přeložit text vygenerovaný službou převodu řeči na text i text mluvené odpovědi. Tato služba má REST API, které můžete použít k překladu textu.

### Úkol – použití prostředku Translator k překladu textu

1. Váš chytrý časovač bude mít nastavené dva jazyky – jazyk serveru, který byl použit k trénování LUIS (stejný jazyk se také používá k vytváření zpráv, které se mají uživateli přečíst), a jazyk, kterým mluví uživatel. Aktualizujte `language` proměnnou tak, aby označovala jazyk, kterým bude uživatel mluvit, a přidejte novou proměnnou nazvanou `server_language` pro jazyk použitý k trénování LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Nahraďte `<user language>` názvem locale jazyka, ve kterém budete mluvit, například `fr-FR` pro francouzštinu nebo `zn-HK` pro kantonštinu.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/cs/bing-translate.348aa796d6efe2a9.webp)

1. Pod řádek `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Nahraďte `<key>` klíčem API pro váš prostředek služby Translator.

1. Nad `say` funkcí definujte `translate_text` funkci, která přeloží text z jazyka serveru do jazyka uživatele:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Jazyky, ze kterého a do kterého se má překládat, se předávají této funkci – vaše aplikace musí při rozpoznávání řeči převádět z jazyka uživatele do jazyka serveru a při poskytování mluvené zpětné vazby z jazyka serveru do jazyka uživatele.

1. Uvnitř této funkce definujte adresu URL a hlavičky pro volání REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Adresa URL tohoto API není závislá na umístění; umístění se místo toho předává v hlavičce. Klíč API se používá přímo, takže na rozdíl od služby Speech není nutné získávat přístupový token z rozhraní API pro vydávání tokenů.

1. Pod tím definujte parametry a tělo požadavku:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Příkaz `params` definuje parametry předávané volání API, tedy jazyky, ze kterého a do kterého se má překládat. Toto volání přeloží text v jazyce `from` do jazyka `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Proveďte volání REST API a získejte odpověď:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Odpověď, která se vrátí, je pole JSON s jednou položkou obsahující překlady. Tato položka obsahuje pole s překlady všech položek předaných v těle požadavku.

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

1. Vraťte `test` vlastnost z prvního překladu první položky v poli:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Aktualizujte `while True` cyklus tak, aby se text z volání překládal do jazyka `convert_speech_to_text` z jazyka uživatele do jazyka serveru:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Tento kód také vypisuje původní i přeloženou verzi textu do konzole.

1. Aktualizujte `say` funkci tak, aby se text určený k přečtení překládal z jazyka serveru do jazyka uživatele:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Tento kód také vypisuje původní i přeloženou verzi textu do konzole.

1. Spusťte kód. Ověřte, že vaše aplikace Function běží, a požádejte o nastavení časovače v jazyce uživatele – buď v tomto jazyce promluvte sami, nebo použijte překladovou aplikaci.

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

    > 💁 Protože lze v různých jazycích vyjádřit stejnou věc různými způsoby, mohou se vaše překlady mírně lišit od příkladů, které jste zadali do LUIS. Pokud k tomu dojde, přidejte do LUIS další příklady, model znovu natrénujte a poté znovu publikujte.

> 💁 Tento kód najdete ve složce [s/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Váš vícejazyčný program časovače funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->