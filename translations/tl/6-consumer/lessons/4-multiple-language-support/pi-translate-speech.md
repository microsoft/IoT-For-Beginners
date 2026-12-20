# Pagsasalin ng pananalita - Raspberry Pi

Sa bahaging ito ng aralin, magsusulat ka ng code para magsalin ng text gamit ang serbisyo ng translator.

## I-convert ang text sa pananalita gamit ang serbisyo ng translator

Hindi sinusuportahan ng REST API ng serbisyo ng speech ang direktang pagsasalin. Sa halip, maaari mong gamitin ang serbisyo ng Translator para isalin ang text na nabuo ng serbisyo ng speech-to-text, pati na ang text ng binibigkas na tugon. May REST API ang serbisyong ito na magagamit mo para magsalin ng text.

### Gawain - gamitin ang resource ng translator para magsalin ng text

1. Magtatakda ang iyong smart timer ng 2 wika - ang wika ng server na ginamit para sanayin ang LUIS (ginagamit din ang wikang ito sa pagbuo ng mga mensaheng sasabihin sa user), at ang wikang sinasalita ng user. I-update ang `language` variable para maging wikang sasabihin ng user, at magdagdag ng bagong variable na tatawaging `server_language` para sa wikang ginamit para sanayin ang LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Palitan ang `<user language>` ng pangalan ng locale para sa wikang gagamitin mo sa pagsasalita, halimbawa `fr-FR` para sa French, o `zn-HK` para sa Cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/tl/bing-translate.348aa796d6efe2a9.webp)

1. Idagdag ang API key ng translator sa ibaba ng `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Palitan ang `<key>` ng API key para sa resource ng iyong serbisyo ng translator.

1. Sa itaas ng `say` function, magtakda ng `translate_text` function na magsasalin ng text mula sa wika ng server papunta sa wika ng user:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Ipinapasa sa function na ito ang mga wikang pinagmulan at patutunguhan - kailangang mag-convert ang iyong app mula sa wika ng user papunta sa wika ng server kapag kinikilala ang pananalita, at mula sa wika ng server papunta sa wika ng user kapag nagbibigay ng binibigkas na feedback.

1. Sa loob ng function na ito, tukuyin ang URL at mga header para sa tawag sa REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Hindi nakatali sa partikular na lokasyon ang URL para sa API na ito; sa halip, ipinapasa ang lokasyon bilang header. Direktang ginagamit ang API key, kaya hindi tulad ng serbisyo ng speech, hindi kailangang kumuha ng access token mula sa token issuer API.

1. Sa ibaba nito, tukuyin ang mga parameter at body para sa tawag:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Ang `params` ang tumutukoy sa mga parameter na ipapasa sa tawag sa API, kasama ang mga wikang pinagmulan at patutunguhan. Isasalin ng tawag na ito ang text mula sa wikang `from` papunta sa wikang `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Tawagan ang REST API at kunin ang tugon:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Ang tugong matatanggap ay isang JSON array na may isang item na naglalaman ng mga pagsasalin. May array ang item na ito para sa mga pagsasalin ng lahat ng item na ipinasa sa body.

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

1. Ibalik ang `test` property mula sa unang pagsasalin ng unang item sa array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. I-update ang `while True` loop para isalin ang text mula sa tawag sa `convert_speech_to_text` mula sa wika ng user papunta sa wika ng server:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Nagpi-print din ang code na ito sa console ng orihinal at isinaling bersyon ng text.

1. I-update ang `say` function para isalin ang text na sasabihin mula sa wika ng server papunta sa wika ng user:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Nagpi-print din ang code na ito sa console ng orihinal at isinaling bersyon ng text.

1. Patakbuhin ang iyong code. Tiyaking tumatakbo ang iyong function app, at humiling ng timer sa wika ng user, sa pamamagitan man ng pagsasalita mo mismo sa wikang iyon o paggamit ng translation app.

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

    > 💁 Dahil magkakaiba ang paraan ng pagsasabi ng isang bagay sa iba't ibang wika, maaaring bahagyang mag-iba ang mga pagsasalin kumpara sa mga halimbawang ibinigay mo sa LUIS. Kung mangyari ito, magdagdag pa ng mga halimbawa sa LUIS, sanayin itong muli, at pagkatapos ay i-publish muli ang modelo.

> 💁 Makikita mo ang code na ito sa [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) na folder.

😀 Tagumpay ang iyong programang timer na maraming wika!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->