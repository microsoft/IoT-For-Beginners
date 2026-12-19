# Tafsiri matamshi - Kifaa Pepe cha IoT

Katika sehemu hii ya somo, utaandika msimbo wa kutafsiri matamshi unapoyabadilisha kuwa maandishi kwa kutumia huduma ya matamshi, kisha kutafsiri maandishi kwa kutumia huduma ya Translator kabla ya kutoa jibu la kusemwa.

## Tumia huduma ya matamshi kutafsiri matamshi

Huduma ya matamshi inaweza kupokea matamshi na si kuyabadilisha tu kuwa maandishi katika lugha ileile, bali pia kutafsiri matokeo kwenda katika lugha nyingine.

### Jukumu - tumia huduma ya matamshi kutafsiri matamshi

1. Fungua `smart-timer` mradi katika VS Code, na uhakikishe kuwa mazingira pepe yamewashwa kwenye terminal.

1. Ongeza kauli zifuatazo za kuagiza chini ya zilizoagizwa tayari:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Hii inaagiza madarasa yanayotumiwa kutafsiri matamshi, na maktaba ya `requests` ambayo itatumika kuita huduma ya Translator baadaye katika somo hili.

1. Kipima muda chako mahiri kitakuwa na lugha 2 zilizowekwa - lugha ya seva iliyotumiwa kufunza LUIS (lugha hiyo hiyo pia hutumiwa kuunda ujumbe wa kumsemesha mtumiaji), na lugha anayozungumza mtumiaji. Sasisha kigezo cha `language` kiwe lugha ambayo mtumiaji atazungumza, na uongeze kigezo kipya kinachoitwa `server_language` kwa lugha iliyotumiwa kufunza LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Badilisha `<user language>` kwa jina la eneo la lugha utakayozungumza, kwa mfano `fr-FR` kwa Kifaransa, au `zn-HK` kwa Kikantoni.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sw/bing-translate.348aa796d6efe2a9.webp)

1. Badilisha matamko ya `recognizer_config` na `recognizer` kwa yafuatayo:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Hii huunda usanidi wa tafsiri ili kutambua matamshi katika lugha ya mtumiaji na kuunda tafsiri katika lugha za mtumiaji na seva. Kisha hutumia usanidi huu kuunda kitambua tafsiri - kitambua matamshi kinachoweza kutafsiri matokeo ya utambuzi wa matamshi katika lugha nyingi.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Sasisha `recognized` function, ukibadilisha maudhui yote ya function kwa yafuatayo:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Msimbo huu hukagua ikiwa tukio la kutambua limetokea kwa sababu matamshi yalitafsiriwa (tukio hili linaweza kutokea nyakati nyingine, kama vile matamshi yanapotambuliwa lakini hayajatafsiriwa). Ikiwa matamshi yalitafsiriwa, hupata tafsiri katika kamusi ya `args.result.translations` inayolingana na lugha ya seva.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Endesha msimbo huu ili kujaribu tafsiri. Hakikisha programu yako ya function inafanya kazi, kisha omba kipima muda katika lugha ya mtumiaji, ama kwa kuzungumza lugha hiyo mwenyewe au kwa kutumia programu ya tafsiri.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Tafsiri maandishi kwa kutumia huduma ya Translator

Huduma ya matamshi haitumii kutafsiri maandishi na kuyabadilisha tena kuwa matamshi; badala yake, unaweza kutumia huduma ya Translator kutafsiri maandishi. Huduma hii ina REST API unayoweza kutumia kutafsiri maandishi.

### Jukumu - tumia rasilimali ya Translator kutafsiri maandishi

1. Ongeza ufunguo wa API ya Translator chini ya `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Badilisha `<key>` kwa ufunguo wa API wa rasilimali yako ya huduma ya Translator.

1. Juu ya `say` function, fafanua `translate_text` function itakayotafsiri maandishi kutoka lugha ya seva kwenda lugha ya mtumiaji:

    ```python
    def translate_text(text):
    ```

1. Ndani ya function hii, fafanua URL na vichwa vya ombi la REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL ya API hii haitegemei eneo; badala yake, eneo hutumwa kama kichwa. Ufunguo wa API hutumiwa moja kwa moja, kwa hiyo tofauti na huduma ya matamshi, hakuna haja ya kupata tokeni ya ufikiaji kutoka kwa API ya mtoaji wa tokeni.

1. Chini ya hili, fafanua vigezo na mwili wa ombi:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Kigezo cha `params` hufafanua vigezo vya kutuma kwenye ombi la API, ikituma lugha za chanzo na lengwa. Ombi hili litatafsiri maandishi katika lugha ya `from` kwenda katika lugha ya `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Tuma ombi kwenye REST API, na upate jibu:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Jibu linalorejeshwa ni safu ya JSON, yenye kipengee kimoja ambacho kina tafsiri. Kipengee hiki kina safu ya tafsiri za vipengee vyote vilivyotumwa kwenye mwili wa ombi.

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

1. Rejesha `test` sifa kutoka kwa tafsiri ya kwanza katika kipengee cha kwanza cha safu:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Sasisha `say` function ili kutafsiri maandishi yatakayosemwa kabla ya SSML kuzalishwa:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Msimbo huu pia huchapisha matoleo asilia na yaliyotafsiriwa ya maandishi kwenye koni.

1. Endesha msimbo wako. Hakikisha programu yako ya function inafanya kazi, kisha omba kipima muda katika lugha ya mtumiaji, ama kwa kuzungumza lugha hiyo mwenyewe au kwa kutumia programu ya tafsiri.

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

    > 💁 Kwa sababu ya tofauti za namna ya kusema jambo katika lugha mbalimbali, unaweza kupata tafsiri zinazotofautiana kidogo na mifano uliyompa LUIS. Hili likitokea, ongeza mifano zaidi kwenye LUIS, funza upya kisha uchapishe tena modeli.

> 💁 Unaweza kupata msimbo huu katika folda ya [msimbo/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Programu yako ya kipima muda cha lugha nyingi imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->