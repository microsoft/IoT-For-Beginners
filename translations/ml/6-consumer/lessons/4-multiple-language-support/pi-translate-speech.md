# സംസാരം വിവർത്തനം ചെയ്യുക - Raspberry Pi

ഈ പാഠഭാഗത്തിൽ, വിവർത്തക സേവനം ഉപയോഗിച്ച് വാചകം വിവർത്തനം ചെയ്യാനുള്ള കോഡ് നിങ്ങൾ എഴുതും.

## വിവർത്തക സേവനം ഉപയോഗിച്ച് വാചകം സംഭാഷണമായി മാറ്റുക

സ്പീച്ച് സേവനത്തിന്റെ REST API നേരിട്ട് വിവർത്തനം ചെയ്യുന്നതിനെ പിന്തുണയ്ക്കുന്നില്ല. പകരം, സ്പീച്ച്-ടു-ടെക്സ്റ്റ് സേവനം സൃഷ്ടിച്ച വാചകവും സംസാരിച്ച മറുപടിയുടെ വാചകവും വിവർത്തനം ചെയ്യാൻ Translator സേവനം ഉപയോഗിക്കാം. വാചകം വിവർത്തനം ചെയ്യാൻ ഉപയോഗിക്കാവുന്ന REST API ഈ സേവനത്തിനുണ്ട്.

### ടാസ്ക് - വാചകം വിവർത്തനം ചെയ്യാൻ Translator റിസോഴ്‌സ് ഉപയോഗിക്കുക

1. നിങ്ങളുടെ സ്മാർട്ട് ടൈമറിൽ 2 ഭാഷകൾ സജ്ജീകരിച്ചിരിക്കും - LUIS പരിശീലിപ്പിക്കാൻ ഉപയോഗിച്ച സെർവറിന്റെ ഭാഷ (ഉപയോക്താവിനോട് പറയാനുള്ള സന്ദേശങ്ങൾ സൃഷ്ടിക്കാനും ഇതേ ഭാഷയാണ് ഉപയോഗിക്കുന്നത്), കൂടാതെ ഉപയോക്താവ് സംസാരിക്കുന്ന ഭാഷയും. അപ്‌ഡേറ്റ് ചെയ്യുക `language` ഉപയോക്താവ് സംസാരിക്കുന്ന ഭാഷയായി സജ്ജീകരിക്കാൻ, കൂടാതെ LUIS പരിശീലിപ്പിക്കാൻ ഉപയോഗിച്ച ഭാഷയ്ക്കായി ഒരു പുതിയ വേരിയബിൾ ചേർക്കുക `server_language` വേരിയബിൾ:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    മാറ്റിസ്ഥാപിക്കുക `<user language>` നിങ്ങൾ സംസാരിക്കുന്ന ഭാഷയുടെ ലോക്കേൽ നാമം ഉപയോഗിച്ച്; ഉദാഹരണത്തിന് `fr-FR` ഫ്രഞ്ചിന് `zn-HK` അല്ലെങ്കിൽ കന്റോണീസിന്.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ml/bing-translate.348aa796d6efe2a9.webp)

1. താഴെ Translator API കീ ചേർക്കുക `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    മാറ്റിസ്ഥാപിക്കുക `<key>` നിങ്ങളുടെ Translator സേവന റിസോഴ്‌സിന്റെ API കീ ഉപയോഗിച്ച്.

1. മുകളിലായി `say` ഫങ്ഷൻ, ഒരു `translate_text` സെർവർ ഭാഷയിൽ നിന്ന് ഉപയോക്തൃ ഭാഷയിലേക്ക് വാചകം വിവർത്തനം ചെയ്യുന്ന ഫങ്ഷൻ നിർവചിക്കുക:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    from, to ഭാഷകൾ ഈ ഫങ്ഷനിലേക്ക് കൈമാറുന്നു - സംഭാഷണം തിരിച്ചറിയുമ്പോൾ നിങ്ങളുടെ ആപ്പ് ഉപയോക്തൃ ഭാഷയിൽ നിന്ന് സെർവർ ഭാഷയിലേക്ക് വിവർത്തനം ചെയ്യണം; സംസാരിച്ച പ്രതികരണം നൽകുമ്പോൾ സെർവർ ഭാഷയിൽ നിന്ന് ഉപയോക്തൃ ഭാഷയിലേക്കും വിവർത്തനം ചെയ്യണം.

1. ഈ ഫങ്ഷനുള്ളിൽ, REST API കോൾ ചെയ്യുന്നതിനുള്ള URL-ഉം ഹെഡറുകളും നിർവചിക്കുക:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ഈ API-യുടെ URL ലൊക്കേഷൻ അനുസരിച്ച് മാറുന്നതല്ല; പകരം, ലൊക്കേഷൻ ഒരു ഹെഡറായി കൈമാറുന്നു. API കീ നേരിട്ട് ഉപയോഗിക്കുന്നതിനാൽ, സ്പീച്ച് സേവനത്തിൽ നിന്ന് വ്യത്യസ്തമായി, ടോക്കൺ ഇഷ്യൂവർ API-യിൽ നിന്ന് ആക്‌സസ് ടോക്കൺ നേടേണ്ടതില്ല.

1. ഇതിന് താഴെ, കോളിനുള്ള പരാമീറ്ററുകളും ബോഡിയും നിർവചിക്കുക:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    ഇത് `params` API കോളിലേക്ക് കൈമാറേണ്ട പരാമീറ്ററുകൾ നിർവചിക്കുന്നു; from, to ഭാഷകൾ കൈമാറുന്നു. ഈ കോൾ, `from` ഭാഷയിലെ വാചകം `to` ഭാഷയിലേക്ക് വിവർത്തനം ചെയ്യും.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API കോൾ ചെയ്ത് പ്രതികരണം നേടുക:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    തിരികെ ലഭിക്കുന്ന പ്രതികരണം ഒരു JSON അറേയാണ്; അതിൽ വിവർത്തനങ്ങൾ അടങ്ങിയ ഒരു ഇനമുണ്ട്. ബോഡിയിൽ കൈമാറിയ എല്ലാ ഇനങ്ങളുടെയും വിവർത്തനങ്ങൾക്കായി ഈ ഇനത്തിൽ ഒരു അറേ ഉണ്ട്.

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

1. തിരികെ നൽകുക `test` അറേയിലെ ആദ്യ ഇനത്തിലുള്ള ആദ്യ വിവർത്തനത്തിന്റെ പ്രോപ്പർട്ടി:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. അപ്‌ഡേറ്റ് ചെയ്യുക `while True` കോളിൽ നിന്നുള്ള വാചകം വിവർത്തനം ചെയ്യാൻ ലൂപ്പ് `convert_speech_to_text` ഉപയോക്തൃ ഭാഷയിൽ നിന്ന് സെർവർ ഭാഷയിലേക്ക്:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    ഈ കോഡ് വാചകത്തിന്റെ യഥാർത്ഥവും വിവർത്തനം ചെയ്തതുമായ പതിപ്പുകൾ കൺസോളിലും പ്രിന്റ് ചെയ്യുന്നു.

1. അപ്‌ഡേറ്റ് ചെയ്യുക `say` പറയേണ്ട വാചകം സെർവർ ഭാഷയിൽ നിന്ന് ഉപയോക്തൃ ഭാഷയിലേക്ക് വിവർത്തനം ചെയ്യാൻ ഫങ്ഷൻ:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    ഈ കോഡ് വാചകത്തിന്റെ യഥാർത്ഥവും വിവർത്തനം ചെയ്തതുമായ പതിപ്പുകൾ കൺസോളിലും പ്രിന്റ് ചെയ്യുന്നു.

1. നിങ്ങളുടെ കോഡ് പ്രവർത്തിപ്പിക്കുക. നിങ്ങളുടെ ഫങ്ഷൻ ആപ്പ് പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കി, ഉപയോക്തൃ ഭാഷയിൽ ഒരു ടൈമർ ആവശ്യപ്പെടുക. ആ ഭാഷ സ്വയം സംസാരിച്ചോ വിവർത്തന ആപ്പ് ഉപയോഗിച്ചോ ഇത് ചെയ്യാം.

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

    > 💁 വ്യത്യസ്ത ഭാഷകളിൽ ഒരേ കാര്യം പറയുന്ന രീതികൾ വ്യത്യസ്തമായതിനാൽ, LUIS-ന് നൽകിയ ഉദാഹരണങ്ങളിൽ നിന്ന് അല്പം വ്യത്യസ്തമായ വിവർത്തനങ്ങൾ ലഭിച്ചേക്കാം. അങ്ങനെ സംഭവിച്ചാൽ, LUIS-ലേക്ക് കൂടുതൽ ഉദാഹരണങ്ങൾ ചേർത്ത്, വീണ്ടും പരിശീലിപ്പിച്ച്, തുടർന്ന് മോഡൽ വീണ്ടും പ്രസിദ്ധീകരിക്കുക.

> ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകുന്നത് [കോഡ്/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) ഫോൾഡറിലാണ്.

😀 നിങ്ങളുടെ ബഹുഭാഷാ ടൈമർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->