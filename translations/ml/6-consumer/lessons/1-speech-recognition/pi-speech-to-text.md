# സ്പീച്ച് ടെക്സ്റ്റിലേക്ക് - Raspberry Pi

ഈ പാഠഭാഗത്തിൽ, പകർത്തിയ ഓഡിയോയിലെ സംഭാഷണം സ്പീച്ച് സേവനം ഉപയോഗിച്ച് ടെക്സ്റ്റാക്കി മാറ്റുന്നതിനുള്ള കോഡ് നിങ്ങൾ എഴുതും.

## ഓഡിയോ സ്പീച്ച് സേവനത്തിലേക്ക് അയയ്ക്കുക

REST API ഉപയോഗിച്ച് ഓഡിയോ സ്പീച്ച് സേവനത്തിലേക്ക് അയയ്ക്കാം. സ്പീച്ച് സേവനം ഉപയോഗിക്കുന്നതിന്, ആദ്യം നിങ്ങൾ ഒരു ആക്സസ് ടോക്കൺ അഭ്യർത്ഥിക്കണം; തുടർന്ന് REST API ആക്സസ് ചെയ്യാൻ ആ ടോക്കൺ ഉപയോഗിക്കണം. ഈ ആക്സസ് ടോക്കണുകളുടെ കാലാവധി 10 മിനിറ്റിന് ശേഷം അവസാനിക്കും, അതിനാൽ അവ എല്ലായ്പ്പോഴും പുതുക്കിയ നിലയിലാണെന്ന് ഉറപ്പാക്കാൻ നിങ്ങളുടെ കോഡ് പതിവായി അവ അഭ്യർത്ഥിക്കണം.

### ടാസ്ക് - ഒരു ആക്സസ് ടോക്കൺ നേടുക

1. നിങ്ങളുടെ Pi-യിലെ `smart-timer` പ്രോജക്റ്റ് തുറക്കുക.

1. ഫംഗ്ഷൻ `play_audio` നീക്കം ചെയ്യുക. നിങ്ങൾ പറയുന്നത് ഒരു സ്മാർട്ട് ടൈമർ തിരികെ ആവർത്തിക്കേണ്ടതില്ലാത്തതിനാൽ, ഇനി ഇത് ആവശ്യമില്ല.

1. താഴെ പറയുന്ന ഇറക്കുമതി നിർദ്ദേശം `app.py` ഫയലിന്റെ മുകളിൽ ചേർക്കുക:

    ```python
    import requests
    ```

1. താഴെ പറയുന്ന കോഡ് `while True` ലൂപ്പിന് മുകളിൽ ചേർത്ത് സ്പീച്ച് സേവനത്തിനായുള്ള ചില ക്രമീകരണങ്ങൾ പ്രഖ്യാപിക്കുക:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    മാറ്റിസ്ഥാപിക്കുക `<key>` നിങ്ങളുടെ സ്പീച്ച് സേവന റിസോഴ്സിനുള്ള API കീ ഉപയോഗിച്ച്. മാറ്റിസ്ഥാപിക്കുക `<location>` സ്പീച്ച് സേവന റിസോഴ്സ് സൃഷ്ടിക്കുമ്പോൾ ഉപയോഗിച്ച ലൊക്കേഷൻ ഉപയോഗിച്ച്.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. ഇതിന് താഴെ, ഒരു ആക്സസ് ടോക്കൺ നേടുന്നതിനായി താഴെ പറയുന്ന ഫംഗ്ഷൻ ചേർക്കുക:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    ഇത് ഒരു ടോക്കൺ നൽകുന്ന എൻഡ്‌പോയിന്റിനെ വിളിക്കുകയും API കീ ഒരു ഹെഡറായി കൈമാറുകയും ചെയ്യുന്നു. ഈ വിളി സ്പീച്ച് സേവനങ്ങളെ വിളിക്കാൻ ഉപയോഗിക്കാവുന്ന ഒരു ആക്സസ് ടോക്കൺ നൽകുന്നു.

1. ഇതിന് താഴെ, REST API ഉപയോഗിച്ച് പകർത്തിയ ഓഡിയോയിലെ സംഭാഷണം ടെക്സ്റ്റാക്കി മാറ്റുന്നതിനുള്ള ഒരു ഫംഗ്ഷൻ പ്രഖ്യാപിക്കുക:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. ഈ ഫംഗ്ഷനുള്ളിൽ REST API URL-ഉം ഹെഡറുകളും സജ്ജമാക്കുക:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    ഇത് സ്പീച്ച് സേവന റിസോഴ്സിന്റെ ലൊക്കേഷൻ ഉപയോഗിച്ച് ഒരു URL നിർമ്മിക്കുന്നു. തുടർന്ന്, `get_access_token` ഫംഗ്ഷനിൽ നിന്നുള്ള ആക്സസ് ടോക്കണും ഓഡിയോ പകർത്താൻ ഉപയോഗിച്ച സാമ്പിൾ നിരക്കും ഹെഡറുകളിൽ ചേർക്കുന്നു. ഒടുവിൽ, ഓഡിയോയിലെ ഭാഷ അടങ്ങിയ URL-നൊപ്പം കൈമാറേണ്ട ചില പാരാമീറ്ററുകൾ ഇത് നിർവചിക്കുന്നു.

1. ഇതിന് താഴെ, REST API വിളിച്ച് ടെക്സ്റ്റ് തിരികെ ലഭിക്കുന്നതിന് താഴെ പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    ഇത് URL വിളിക്കുകയും പ്രതികരണത്തിൽ ലഭിക്കുന്ന JSON മൂല്യം ഡീകോഡ് ചെയ്യുകയും ചെയ്യുന്നു. പ്രതികരണത്തിലെ `RecognitionStatus` മൂല്യം സംഭാഷണം ടെക്സ്റ്റിലേക്ക് വിജയകരമായി മാറ്റാൻ വിളിക്ക് കഴിഞ്ഞോ എന്ന് സൂചിപ്പിക്കുന്നു. ഇത് `Success` ആണെങ്കിൽ, ഫംഗ്ഷൻ ടെക്സ്റ്റ് തിരികെ നൽകും; അല്ലാത്തപക്ഷം ശൂന്യമായ ഒരു സ്ട്രിംഗ് നൽകും.

1. ലൂപ്പിന് `while True:` മുകളിൽ, സ്പീച്ച്-ടു-ടെക്സ്റ്റ് സേവനത്തിൽ നിന്ന് ലഭിച്ച ടെക്സ്റ്റ് പ്രോസസ്സ് ചെയ്യുന്നതിനുള്ള ഒരു ഫംഗ്ഷൻ നിർവചിക്കുക. ഇപ്പോൾ ഈ ഫംഗ്ഷൻ ടെക്സ്റ്റ് കൺസോളിൽ പ്രിന്റ് ചെയ്യുക മാത്രമേ ചെയ്യൂ.

    ```python
    def process_text(text):
        print(text)
    ```

1. അവസാനമായി, `play_audio` ലൂപ്പിലെ `while True` വിളി മാറ്റി, `convert_speech_to_text` ഫംഗ്ഷനിലേക്ക് ടെക്സ്റ്റ് കൈമാറിക്കൊണ്ട് `process_text` ഫംഗ്ഷനെ വിളിക്കുക:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. കോഡ് പ്രവർത്തിപ്പിക്കുക. ബട്ടൺ അമർത്തി മൈക്രോഫോണിലേക്ക് സംസാരിക്കുക. സംസാരിച്ചുകഴിഞ്ഞാൽ ബട്ടൺ വിടുക; അപ്പോൾ ഓഡിയോ ടെക്സ്റ്റാക്കി മാറ്റി കൺസോളിൽ പ്രിന്റ് ചെയ്യും.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    വ്യത്യസ്ത തരത്തിലുള്ള വാക്യങ്ങൾ പരീക്ഷിക്കുക; ഒരേപോലെ കേൾക്കുമെങ്കിലും വ്യത്യസ്ത അർത്ഥങ്ങളുള്ള വാക്കുകളുള്ള വാക്യങ്ങളും പരീക്ഷിക്കുക. ഉദാഹരണത്തിന്, നിങ്ങൾ ഇംഗ്ലീഷിലാണ് സംസാരിക്കുന്നതെങ്കിൽ, 'I want to buy two bananas and an apple too' എന്ന് പറയുക. വാക്കുകളുടെ ശബ്ദം മാത്രമല്ല, സന്ദർഭവും കണക്കിലെടുത്ത് to, two, too എന്നിവയിൽ ശരിയായത് എങ്ങനെ തിരഞ്ഞെടുക്കുന്നുവെന്ന് ശ്രദ്ധിക്കുക.

> 💁 ഈ കോഡ് [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) ഫോൾഡറിൽ കണ്ടെത്താം.

😀 നിങ്ങളുടെ സ്പീച്ച്-ടു-ടെക്സ്റ്റ് പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->