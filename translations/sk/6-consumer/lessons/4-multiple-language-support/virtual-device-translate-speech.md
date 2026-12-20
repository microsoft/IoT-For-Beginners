# Preklad reči – virtuálne zariadenie IoT

V tejto časti lekcie napíšete kód na preklad reči pri prevode na text pomocou služby Speech a potom preložíte text pomocou služby Translator ešte pred vygenerovaním hovorenej odpovede.

## Preklad reči pomocou služby Speech

Služba Speech dokáže previesť reč nielen na text v tom istom jazyku, ale aj preložiť výstup do iných jazykov.

### Úloha – preklad reči pomocou služby Speech

1. Otvorte `smart-timer` projekt vo VS Code a skontrolujte, či je v termináli načítané virtuálne prostredie.

1. Pod existujúce príkazy importu pridajte tieto príkazy:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Týmto sa importujú triedy používané na preklad reči a knižnica `requests` ktorá sa neskôr v tejto lekcii použije na volanie služby Translator.

1. Váš inteligentný časovač bude mať nastavené 2 jazyky – jazyk servera, ktorý sa použil na trénovanie LUIS (ten istý jazyk sa používa aj na vytváranie správ, ktoré sa prečítajú používateľovi), a jazyk, ktorým hovorí používateľ. Aktualizujte `language` premennú tak, aby predstavovala jazyk, ktorým bude používateľ hovoriť, a pridajte novú premennú s názvom `server_language` pre jazyk použitý na trénovanie LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Nahraďte `<user language>` názvom lokality pre jazyk, ktorým budete hovoriť, napríklad `fr-FR` pre francúzštinu alebo `zn-HK` pre kantončinu.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sk/bing-translate.348aa796d6efe2a9.webp)

1. Nahraďte deklarácie `recognizer_config` a `recognizer` nasledujúcimi deklaráciami:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Týmto sa vytvorí konfigurácia prekladu, ktorá rozpoznáva reč v jazyku používateľa a vytvára preklady v jazyku používateľa aj servera. Potom sa pomocou tejto konfigurácie vytvorí nástroj na rozpoznávanie prekladu – nástroj na rozpoznávanie reči, ktorý dokáže preložiť výstup rozpoznávania reči do viacerých jazykov.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Aktualizujte `recognized` funkciu a nahraďte celý jej obsah nasledujúcim kódom:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Tento kód kontroluje, či sa udalosť rozpoznania vyvolala preto, že bola reč preložená (táto udalosť sa môže vyvolať aj inokedy, napríklad keď sa reč rozpozná, ale nepreloží). Ak bola reč preložená, nájde preklad v slovníku `args.result.translations` zodpovedajúci jazyku servera.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Spustite tento kód a otestujte preklady. Skontrolujte, či je aplikácia funkcií spustená, a požiadajte o nastavenie časovača v jazyku používateľa – buď tým, že budete hovoriť týmto jazykom, alebo pomocou prekladateľskej aplikácie.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Preklad textu pomocou služby Translator

Služba Speech nepodporuje preklad textu späť na reč. Namiesto toho môžete na preklad textu použiť službu Translator. Táto služba má REST API, pomocou ktorého môžete text preložiť.

### Úloha – preklad textu pomocou prostriedku Translator

1. Pod položku `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Nahraďte `<key>` kľúčom API vášho prostriedku služby Translator.

1. Nad funkciou `say` definujte funkciu `translate_text` ktorá preloží text z jazyka servera do jazyka používateľa:

    ```python
    def translate_text(text):
    ```

1. Vnútri tejto funkcie definujte adresu URL a hlavičky volania REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Adresa URL tohto rozhrania API nie je špecifická pre dané umiestnenie; umiestnenie sa namiesto toho odovzdáva v hlavičke. Kľúč API sa používa priamo, takže na rozdiel od služby Speech nie je potrebné získavať prístupový token z rozhrania API vydávajúceho tokeny.

1. Nižšie definujte parametre a telo požiadavky:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Objekt `params` definuje parametre, ktoré sa odovzdajú volaniu API, a odovzdáva jazyky zdroja a cieľa. Týmto volaním sa preloží text z jazyka `from` do jazyka `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Vykonajte volanie REST API a získajte odpoveď:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Vrátená odpoveď je pole JSON s jednou položkou, ktorá obsahuje preklady. Táto položka obsahuje pole s prekladmi všetkých položiek odovzdaných v tele požiadavky.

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

1. Vráťte vlastnosť `test` z prvého prekladu v prvej položke poľa:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Aktualizujte funkciu `say` tak, aby sa text pred vytvorením SSML preložil:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Tento kód tiež vypíše pôvodnú aj preloženú verziu textu do konzoly.

1. Spustite kód. Skontrolujte, či je aplikácia funkcií spustená, a požiadajte o nastavenie časovača v jazyku používateľa – buď tým, že budete hovoriť týmto jazykom, alebo pomocou prekladateľskej aplikácie.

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

    > 💁 Keďže sa v rôznych jazykoch niečo vyjadruje rôznymi spôsobmi, preklady sa môžu mierne líšiť od príkladov, ktoré ste zadali do LUIS. Ak sa tak stane, pridajte do LUIS ďalšie príklady, model znova natrénujte a potom ho znova publikujte.

> 💁 Tento kód nájdete v priečinku [kódu/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Váš program viacjazyčného časovača funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->