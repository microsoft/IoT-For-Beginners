# Tafsiri matamshi - Raspberry Pi

Katika sehemu hii ya somo, utaandika msimbo wa kutafsiri maandishi kwa kutumia huduma ya tafsiri.

## Badilisha maandishi kuwa matamshi kwa kutumia huduma ya tafsiri

REST API ya huduma ya matamshi haitumii tafsiri za moja kwa moja. Badala yake, unaweza kutumia huduma ya Translator kutafsiri maandishi yaliyotengenezwa na huduma ya kubadilisha matamshi kuwa maandishi, pamoja na maandishi ya jibu linalozungumzwa. Huduma hii ina REST API unayoweza kutumia kutafsiri maandishi.

### Jukumu - tumia rasilimali ya Translator kutafsiri maandishi

1. Kipima muda chako mahiri kitakuwa na lugha 2 zilizowekwa - lugha ya seva iliyotumiwa kufunza LUIS (lugha hiyo hiyo pia hutumiwa kutengeneza ujumbe wa kumwambia mtumiaji), na lugha inayozungumzwa na mtumiaji. Sasisha `language` kigezo kiwe lugha ambayo mtumiaji atazungumza, na uongeze kigezo kipya kinachoitwa `server_language` kwa lugha iliyotumiwa kufunza LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Badilisha `<user language>` kwa jina la eneo la lugha utakayozungumza, kwa mfano `fr-FR` kwa Kifaransa, au `zn-HK` kwa Kikantoni.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sw/bing-translate.348aa796d6efe2a9.webp)

1. Ongeza ufunguo wa API wa Translator chini ya `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Badilisha `<key>` kwa ufunguo wa API wa rasilimali yako ya huduma ya Translator.

1. Juu ya `say` function, fafanua `translate_text` function ambayo itatafsiri maandishi kutoka lugha ya seva kwenda lugha ya mtumiaji:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Lugha za chanzo na lengwa hupitishwa kwa function hii - programu yako inahitaji kubadilisha kutoka lugha ya mtumiaji kwenda lugha ya seva inapotambua matamshi, na kutoka lugha ya seva kwenda lugha ya mtumiaji inapotoa mrejesho wa matamshi.

1. Ndani ya function hii, fafanua URL na vichwa vya ombi la REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL ya API hii haitegemei eneo; badala yake, eneo hupitishwa kama kichwa. Ufunguo wa API hutumiwa moja kwa moja, kwa hiyo tofauti na huduma ya matamshi, hakuna haja ya kupata tokeni ya ufikiaji kutoka kwa API ya mtoa tokeni.

1. Chini ya hapa fafanua vigezo na mwili wa ombi:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    The `params` hufafanua vigezo vya kupitisha kwenye ombi la API, ikipitisha lugha za chanzo na lengwa. Ombi hili litatafsiri maandishi katika lugha ya `from` kuwa lugha ya `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Tuma ombi kwa REST API, kisha upate jibu:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Jibu linalorejeshwa ni safu ya JSON yenye kipengee kimoja ambacho kina tafsiri. Kipengee hiki kina safu ya tafsiri za vipengee vyote vilivyopitishwa kwenye mwili wa ombi.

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

1. Rejesha `test` sifa kutoka kwa tafsiri ya kwanza ya kipengee cha kwanza katika safu:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Sasisha `while True` loop ili kutafsiri maandishi kutoka kwenye ombi kwenda `convert_speech_to_text` kutoka lugha ya mtumiaji kwenda lugha ya seva:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Msimbo huu pia huchapisha matoleo asilia na yaliyotafsiriwa ya maandishi kwenye koni.

1. Sasisha `say` function ili kutafsiri maandishi yatakayosemwa kutoka lugha ya seva kwenda lugha ya mtumiaji:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Msimbo huu pia huchapisha matoleo asilia na yaliyotafsiriwa ya maandishi kwenye koni.

1. Endesha msimbo wako. Hakikisha programu yako ya function inafanya kazi, kisha omba kipima muda kwa lugha ya mtumiaji, ama kwa kuzungumza lugha hiyo mwenyewe au kwa kutumia programu ya kutafsiri.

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

    > 💁 Kwa sababu ya tofauti za namna ya kusema jambo katika lugha mbalimbali, unaweza kupata tafsiri zinazotofautiana kidogo na mifano uliyotoa kwa LUIS. Hili likitokea, ongeza mifano zaidi kwenye LUIS, funza upya modeli kisha uichapishe tena.

> 💁 Unaweza kupata msimbo huu katika folda ya [msimbo/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Programu yako ya kipima muda cha lugha nyingi imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->