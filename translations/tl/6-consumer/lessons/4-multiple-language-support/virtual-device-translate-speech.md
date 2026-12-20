# Pagsasalin ng pagsasalita - Virtual IoT Device

Sa bahaging ito ng aralin, magsusulat ka ng code para magsalin ng pagsasalita kapag kino-convert ito sa text gamit ang speech service, at pagkatapos ay magsasalin ng text gamit ang Translator service bago bumuo ng pasalitang tugon.

## Gamitin ang speech service para magsalin ng pagsasalita

Kayang tumanggap ng speech ang speech service at hindi lamang ito i-convert sa text sa parehong wika, kundi isalin din ang output sa iba pang mga wika.

### Gawain - gamitin ang speech service para magsalin ng pagsasalita

1. Buksan ang `smart-timer` proyekto sa VS Code, at tiyaking na-load ang virtual environment sa terminal.

1. Idagdag ang mga sumusunod na import statement sa ibaba ng mga kasalukuyang import:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Ini-import nito ang mga class na ginagamit para magsalin ng pagsasalita, at isang `requests` library na gagamitin para tumawag sa Translator service mamaya sa araling ito.

1. Magkakaroon ng 2 wika ang iyong smart timer - ang wika ng server na ginamit para sanayin ang LUIS (ginagamit din ang wikang ito sa pagbuo ng mga mensaheng sasabihin sa user), at ang wikang sinasalita ng user. I-update ang `language` variable para maging wikang gagamitin ng user sa pagsasalita, at magdagdag ng bagong variable na tatawaging `server_language` para sa wikang ginamit sa pagsasanay ng LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Palitan ang `<user language>` ng locale name ng wikang gagamitin mo sa pagsasalita, halimbawa `fr-FR` para sa French, o `zn-HK` para sa Cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/tl/bing-translate.348aa796d6efe2a9.webp)

1. Palitan ang `recognizer_config` at `recognizer` mga deklarasyon ng sumusunod:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Gumagawa ito ng translation config para makilala ang pagsasalita sa wika ng user, at makalikha ng mga pagsasalin sa wika ng user at ng server. Pagkatapos, ginagamit nito ang config na ito para gumawa ng translation recognizer - isang speech recognizer na kayang magsalin ng output ng speech recognition sa maraming wika.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. I-update ang `recognized` function, at palitan ang buong laman nito ng sumusunod:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Tinitingnan ng code na ito kung na-trigger ang recognized event dahil isinalin ang pagsasalita (maaaring ma-trigger ang event na ito sa ibang pagkakataon, gaya ng kapag nakilala ang pagsasalita ngunit hindi ito isinalin). Kung isinalin ang pagsasalita, hinahanap nito ang pagsasalin sa `args.result.translations` dictionary na tumutugma sa wika ng server.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Patakbuhin ang code na ito para subukan ang mga pagsasalin. Tiyaking tumatakbo ang iyong function app, at humiling ng timer sa wika ng user, sa pamamagitan ng pagsasalita mismo sa wikang iyon o paggamit ng translation app.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Magsalin ng text gamit ang translator service

Hindi sinusuportahan ng speech service ang pagsasalin ng text pabalik sa pagsasalita. Sa halip, maaari mong gamitin ang Translator service para isalin ang text. May REST API ang serbisyong ito na magagamit mo para isalin ang text.

### Gawain - gamitin ang translator resource para magsalin ng text

1. Idagdag ang API key ng translator sa ibaba ng `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Palitan ang `<key>` ng API key para sa iyong translator service resource.

1. Sa itaas ng `say` function, magtakda ng `translate_text` function na magsasalin ng text mula sa wika ng server papunta sa wika ng user:

    ```python
    def translate_text(text):
    ```

1. Sa loob ng function na ito, itakda ang URL at mga header para sa REST API call:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Hindi partikular sa lokasyon ang URL para sa API na ito; sa halip, ipinapasa ang lokasyon bilang header. Direktang ginagamit ang API key, kaya hindi tulad ng speech service, hindi kailangang kumuha ng access token mula sa token issuer API.

1. Sa ibaba nito, tukuyin ang mga parameter at body para sa call:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Ang `params` ang nagtatakda ng mga parameter na ipapasa sa API call, kasama ang mga wikang pinagmulan at patutunguhan. Isasalin ng call na ito ang text sa wikang `from` papunta sa wikang `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Isagawa ang REST API call at kunin ang tugon:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Isang JSON array ang tugon, na may isang item na naglalaman ng mga pagsasalin. May array ang item na ito para sa mga pagsasalin ng lahat ng item na ipinasa sa body.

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

1. Ibalik ang `test` property mula sa unang pagsasalin ng unang item sa array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. I-update ang `say` function para isalin ang text na sasabihin bago buuin ang SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Pini-print din ng code na ito sa console ang orihinal at isinaling bersyon ng text.

1. Patakbuhin ang iyong code. Tiyaking tumatakbo ang iyong function app, at humiling ng timer sa wika ng user, sa pamamagitan ng pagsasalita mismo sa wikang iyon o paggamit ng translation app.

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

    > 💁 Dahil magkakaiba ang paraan ng pagpapahayag ng isang bagay sa iba’t ibang wika, maaaring bahagyang magkaiba ang makuhang pagsasalin sa mga halimbawang ibinigay mo sa LUIS. Kung mangyari ito, magdagdag ng higit pang mga halimbawa sa LUIS, sanayin itong muli, at pagkatapos ay muling i-publish ang modelo.

> 💁 Mahahanap mo ang code na ito sa [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) na folder.

😀 Tagumpay ang iyong programang timer na maraming wika!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->