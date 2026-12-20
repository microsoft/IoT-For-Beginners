# Preklad reči – Raspberry Pi

V tejto časti lekcie napíšete kód na preklad textu pomocou prekladateľskej služby.

## Prevod textu na reč pomocou prekladateľskej služby

REST API hlasovej služby nepodporuje priame preklady. Namiesto toho môžete pomocou služby Translator preložiť text vytvorený službou prevodu reči na text aj text hovoreného výstupu. Táto služba má REST API, ktoré môžete použiť na preklad textu.

### Úloha – použitie prostriedku Translator na preklad textu

1. Váš inteligentný časovač bude mať nastavené 2 jazyky – jazyk servera, ktorý sa použil na trénovanie LUIS (rovnaký jazyk sa používa aj na zostavovanie správ, ktoré sa majú používateľovi prečítať), a jazyk, ktorým hovorí používateľ. Aktualizujte `language` premennú tak, aby obsahovala jazyk, ktorým bude používateľ hovoriť, a pridajte novú premennú s názvom `server_language` pre jazyk použitý na trénovanie LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Nahraďte `<user language>` názvom lokality jazyka, ktorým budete hovoriť, napríklad `fr-FR` pre francúzštinu alebo `zn-HK` pre kantončinu.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sk/bing-translate.348aa796d6efe2a9.webp)

1. Pridajte kľúč rozhrania API prekladateľa pod `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Nahraďte `<key>` kľúčom API pre prostriedok služby Translator.

1. Nad `say` funkciou definujte `translate_text` funkciu, ktorá bude prekladať text z jazyka servera do jazyka používateľa:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Jazyky zdroja a cieľa sa odovzdávajú tejto funkcii – vaša aplikácia musí pri rozpoznávaní reči prevádzať jazyk používateľa na jazyk servera a pri poskytovaní hovorených odpovedí jazyk servera na jazyk používateľa.

1. V tejto funkcii definujte URL adresu a hlavičky volania REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL adresa tohto API nezávisí od umiestnenia; umiestnenie sa namiesto toho odovzdáva v hlavičke. Kľúč API sa používa priamo, takže na rozdiel od hlasovej služby nie je potrebné získavať prístupový token z API na vydávanie tokenov.

1. Pod týmto definujte parametre a telo požiadavky:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Príkaz `params` definuje parametre, ktoré sa majú odovzdať volaniu API, a odovzdáva jazyky zdroja a cieľa. Toto volanie preloží text v jazyku `from` do jazyka `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Vykonajte volanie REST API a získajte odpoveď:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Odpoveď je pole JSON s jednou položkou obsahujúcou preklady. Táto položka obsahuje pole s prekladmi všetkých položiek odovzdaných v tele požiadavky.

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

1. Vráťte `test` vlastnosť prvého prekladu prvej položky v poli:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Aktualizujte `while True` cyklus tak, aby sa text z volania preložil `convert_speech_to_text` z jazyka používateľa do jazyka servera:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Tento kód tiež vypíše pôvodnú aj preloženú verziu textu do konzoly.

1. Aktualizujte `say` funkciu tak, aby sa text, ktorý sa má vysloviť, preložil z jazyka servera do jazyka používateľa:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Tento kód tiež vypíše pôvodnú aj preloženú verziu textu do konzoly.

1. Spustite kód. Skontrolujte, či aplikácia funkcie beží, a požiadajte o nastavenie časovača v jazyku používateľa – buď v tomto jazyku hovorte sami, alebo použite prekladateľskú aplikáciu.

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

    > 💁 Keďže sa rôzne veci v rôznych jazykoch vyjadrujú odlišne, môžete dostať preklady, ktoré sa mierne líšia od príkladov zadaných v LUIS. V takom prípade pridajte do LUIS ďalšie príklady, znova natrénujte model a potom ho znova publikujte.

> 💁 Tento kód nájdete v priečinku [kódu/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Váš viacjazyčný program časovača funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->