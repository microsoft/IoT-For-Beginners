# സംസാരത്തെ വിവർത്തനം ചെയ്യുക - Virtual IoT Device

ഈ പാഠഭാഗത്തിൽ, സ്പീച്ച് സേവനം ഉപയോഗിച്ച് സംസാരത്തെ വാചകമാക്കി മാറ്റുമ്പോൾ അത് വിവർത്തനം ചെയ്യുന്നതിനുള്ള കോഡും, തുടർന്ന് വിവർത്തക സേവനം ഉപയോഗിച്ച് വാചകം വിവർത്തനം ചെയ്ത് സംസാരരൂപത്തിലുള്ള പ്രതികരണം സൃഷ്ടിക്കുന്നതിനുള്ള കോഡും നിങ്ങൾ എഴുതും.

## സംസാരം വിവർത്തനം ചെയ്യാൻ സ്പീച്ച് സേവനം ഉപയോഗിക്കുക

സ്പീച്ച് സേവനത്തിന് സംസാരം സ്വീകരിച്ച് അതേ ഭാഷയിൽ വാചകമാക്കി മാറ്റാൻ മാത്രമല്ല, ഔട്ട്പുട്ട് മറ്റ് ഭാഷകളിലേക്ക് വിവർത്തനം ചെയ്യാനും കഴിയും.

### ചുമതല - സംസാരം വിവർത്തനം ചെയ്യാൻ സ്പീച്ച് സേവനം ഉപയോഗിക്കുക

1. തുറക്കുക `smart-timer` VS Code-ലെ പ്രോജക്റ്റ്, കൂടാതെ ടെർമിനലിൽ വെർച്വൽ എൻവയോൺമെന്റ് ലോഡ് ചെയ്തിട്ടുണ്ടെന്ന് ഉറപ്പാക്കുക.

1. നിലവിലുള്ള ഇംപോർട്ടുകൾക്ക് താഴെ ഇനിപ്പറയുന്ന ഇംപോർട്ട് പ്രസ്താവനകൾ ചേർക്കുക:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    ഇത് സംസാരം വിവർത്തനം ചെയ്യാൻ ഉപയോഗിക്കുന്ന ക്ലാസുകളും ഒരു `requests` ലൈബ്രറിയും ഇംപോർട്ട് ചെയ്യുന്നു. ഈ പാഠത്തിൽ പിന്നീട് Translator സേവനത്തിലേക്ക് ഒരു അഭ്യർത്ഥന നടത്താൻ ഇത് ഉപയോഗിക്കും.

1. നിങ്ങളുടെ സ്മാർട്ട് ടൈമറിൽ 2 ഭാഷകൾ സജ്ജീകരിച്ചിരിക്കും - LUIS പരിശീലിപ്പിക്കാൻ ഉപയോഗിച്ച സെർവറിന്റെ ഭാഷ (ഉപയോക്താവിനോട് സംസാരിക്കാനുള്ള സന്ദേശങ്ങൾ സൃഷ്ടിക്കുന്നതിനും ഇതേ ഭാഷയാണ് ഉപയോഗിക്കുന്നത്), കൂടാതെ ഉപയോക്താവ് സംസാരിക്കുന്ന ഭാഷയും. ഉപയോക്താവ് സംസാരിക്കുന്ന ഭാഷയായിരിക്കാൻ `language` വേരിയബിൾ അപ്ഡേറ്റ് ചെയ്യുക, കൂടാതെ LUIS പരിശീലിപ്പിക്കാൻ ഉപയോഗിച്ച ഭാഷയ്ക്കായി `server_language` എന്ന പേരിൽ ഒരു പുതിയ വേരിയബിൾ ചേർക്കുക:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    മാറ്റിസ്ഥാപിക്കുക `<user language>` നിങ്ങൾ സംസാരിക്കുന്ന ഭാഷയുടെ ലൊക്കേൽ നാമം ഉപയോഗിച്ച്; ഉദാഹരണത്തിന് `fr-FR` ഫ്രഞ്ചിന് `zn-HK` അല്ലെങ്കിൽ കന്റോണീസിന്.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ml/bing-translate.348aa796d6efe2a9.webp)

1. മാറ്റിസ്ഥാപിക്കുക `recognizer_config` യും `recognizer` യും ഉൾപ്പെടുന്ന ഡിക്ലറേഷനുകൾ ഇനിപ്പറയുന്നവ ഉപയോഗിച്ച്:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    ഇത് ഉപയോക്താവിന്റെ ഭാഷയിൽ സംസാരം തിരിച്ചറിയാനും ഉപയോക്താവിന്റെയും സെർവറിന്റെയും ഭാഷകളിൽ വിവർത്തനങ്ങൾ സൃഷ്ടിക്കാനും ഒരു വിവർത്തന കോൺഫിഗറേഷൻ ഒരുക്കുന്നു. തുടർന്ന് ഈ കോൺഫിഗറേഷൻ ഉപയോഗിച്ച് ഒരു വിവർത്തന തിരിച്ചറിയൽ സംവിധാനം സൃഷ്ടിക്കുന്നു - സ്പീച്ച് റെക്കഗ്നിഷന്റെ ഔട്ട്പുട്ട് ഒന്നിലധികം ഭാഷകളിലേക്ക് വിവർത്തനം ചെയ്യാൻ കഴിയുന്ന ഒരു സ്പീച്ച് റെക്കഗ്നൈസർ.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. അപ്ഡേറ്റ് ചെയ്യുക `recognized` ഫംഗ്ഷൻ; ഫംഗ്ഷന്റെ ഉള്ളടക്കം മുഴുവൻ ഇനിപ്പറയുന്നവ ഉപയോഗിച്ച് മാറ്റിസ്ഥാപിക്കുക:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    തിരിച്ചറിഞ്ഞ ഇവന്റ് സംസാരം വിവർത്തനം ചെയ്തതിനാലാണോ പ്രവർത്തിച്ചതെന്ന് ഈ കോഡ് പരിശോധിക്കുന്നു (സംസാരം തിരിച്ചറിഞ്ഞെങ്കിലും വിവർത്തനം ചെയ്യാത്തപ്പോൾ പോലുള്ള മറ്റ് സന്ദർഭങ്ങളിലും ഈ ഇവന്റ് പ്രവർത്തിക്കാം). സംസാരം വിവർത്തനം ചെയ്തതാണെങ്കിൽ, സെർവറിന്റെ ഭാഷയുമായി പൊരുത്തപ്പെടുന്ന വിവർത്തനം `args.result.translations` ഡിക്ഷണറിയിൽ കണ്ടെത്തുന്നു.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. വിവർത്തനങ്ങൾ പരിശോധിക്കാൻ ഈ കോഡ് പ്രവർത്തിപ്പിക്കുക. നിങ്ങളുടെ function app പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കി, ഉപയോക്താവിന്റെ ഭാഷയിൽ ഒരു ടൈമർ ആവശ്യപ്പെടുക; ആ ഭാഷ നിങ്ങൾ സ്വയം സംസാരിക്കുകയോ വിവർത്തന ആപ്പ് ഉപയോഗിക്കുകയോ ചെയ്യാം.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## വിവർത്തക സേവനം ഉപയോഗിച്ച് വാചകം വിവർത്തനം ചെയ്യുക

വാചകം സംസാരരൂപത്തിലേക്ക് വിവർത്തനം ചെയ്യുന്നതിനെ സ്പീച്ച് സേവനം പിന്തുണയ്ക്കുന്നില്ല. പകരം, വാചകം വിവർത്തനം ചെയ്യാൻ നിങ്ങൾക്ക് Translator സേവനം ഉപയോഗിക്കാം. വാചകം വിവർത്തനം ചെയ്യാൻ ഉപയോഗിക്കാവുന്ന ഒരു REST API ഈ സേവനത്തിനുണ്ട്.

### ചുമതല - വാചകം വിവർത്തനം ചെയ്യാൻ translator resource ഉപയോഗിക്കുക

1. താഴെ Translator API കീ ചേർക്കുക `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    മാറ്റിസ്ഥാപിക്കുക `<key>` നിങ്ങളുടെ translator service resource-ന്റെ API കീ ഉപയോഗിച്ച്.

1. മുകളിൽ `say` ഫംഗ്ഷൻ, ഒരു `translate_text` സെർവർ ഭാഷയിൽ നിന്ന് ഉപയോക്താവിന്റെ ഭാഷയിലേക്ക് വാചകം വിവർത്തനം ചെയ്യുന്ന ഫംഗ്ഷൻ നിർവചിക്കുക:

    ```python
    def translate_text(text):
    ```

1. ഈ ഫംഗ്ഷനുള്ളിൽ, REST API അഭ്യർത്ഥനയ്ക്കുള്ള URL-ഉം ഹെഡറുകളും നിർവചിക്കുക:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ഈ API-യുടെ URL ലൊക്കേഷനെ ആശ്രയിക്കുന്നതല്ല; പകരം ലൊക്കേഷൻ ഒരു ഹെഡറായി നൽകുന്നു. API കീ നേരിട്ട് ഉപയോഗിക്കുന്നതിനാൽ, സ്പീച്ച് സേവനത്തിലെപ്പോലെ token issuer API-യിൽ നിന്ന് ആക്സസ് ടോക്കൺ നേടേണ്ടതില്ല.

1. ഇതിന് താഴെ, അഭ്യർത്ഥനയ്ക്കുള്ള പാരാമീറ്ററുകളും ബോഡിയും നിർവചിക്കുക:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    ഇത് `params` API അഭ്യർത്ഥനയിലേക്ക് നൽകേണ്ട പാരാമീറ്ററുകൾ നിർവചിക്കുന്നു; from, to ഭാഷകൾ കൈമാറുന്നു. ഈ അഭ്യർത്ഥന `from` ഭാഷയിലെ വാചകത്തെ `to` ഭാഷയിലേക്ക് വിവർത്തനം ചെയ്യും.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API-യിലേക്ക് അഭ്യർത്ഥന നടത്തി പ്രതികരണം നേടുക:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    തിരികെ ലഭിക്കുന്ന പ്രതികരണം ഒരു JSON അറേയാണ്; അതിൽ വിവർത്തനങ്ങൾ അടങ്ങിയ ഒരൊറ്റ ഇനമുണ്ടാകും. ബോഡിയിൽ നൽകിയ എല്ലാ ഇനങ്ങളുടെയും വിവർത്തനങ്ങൾക്കായി ഈ ഇനത്തിൽ ഒരു അറേ ഉണ്ടായിരിക്കും.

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

1. തിരികെ നൽകുക `test` അറേയിലെ ആദ്യ ഇനത്തിന്റെ ആദ്യ വിവർത്തനത്തിൽ നിന്നുള്ള പ്രോപ്പർട്ടി:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. അപ്ഡേറ്റ് ചെയ്യുക `say` SSML സൃഷ്ടിക്കുന്നതിന് മുമ്പ് പറയേണ്ട വാചകം വിവർത്തനം ചെയ്യാൻ ഫംഗ്ഷൻ:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    ഈ കോഡ് വാചകത്തിന്റെ യഥാർത്ഥവും വിവർത്തനം ചെയ്തതുമായ പതിപ്പുകൾ കൺസോളിൽ പ്രിന്റ് ചെയ്യുകയും ചെയ്യുന്നു.

1. നിങ്ങളുടെ കോഡ് പ്രവർത്തിപ്പിക്കുക. നിങ്ങളുടെ function app പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കി, ഉപയോക്താവിന്റെ ഭാഷയിൽ ഒരു ടൈമർ ആവശ്യപ്പെടുക; ആ ഭാഷ നിങ്ങൾ സ്വയം സംസാരിക്കുകയോ വിവർത്തന ആപ്പ് ഉപയോഗിക്കുകയോ ചെയ്യാം.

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

    > 💁 വ്യത്യസ്ത ഭാഷകളിൽ കാര്യങ്ങൾ പറയുന്ന രീതികൾ വ്യത്യസ്തമായതിനാൽ, നിങ്ങൾ LUIS-ന് നൽകിയ ഉദാഹരണങ്ങളിൽ നിന്ന് അല്പം വ്യത്യസ്തമായ വിവർത്തനങ്ങൾ ലഭിച്ചേക്കാം. അങ്ങനെ സംഭവിച്ചാൽ, LUIS-ലേക്ക് കൂടുതൽ ഉദാഹരണങ്ങൾ ചേർത്ത്, വീണ്ടും പരിശീലിപ്പിച്ച്, തുടർന്ന് മോഡൽ വീണ്ടും പ്രസിദ്ധീകരിക്കുക.

> ഈ കോഡ് ഇവിടെ കണ്ടെത്താം: [കോഡ്/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ ബഹുഭാഷാ ടൈമർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->