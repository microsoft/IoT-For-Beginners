# വാചകത്തിലേക്ക് സംസാരം - വെർച്വൽ IoT ഉപകരണം

ഈ പാഠഭാഗത്തിൽ, നിങ്ങളുടെ മൈക്രോഫോണിൽ നിന്ന് പകർത്തിയ സംസാരം വാചകമാക്കി മാറ്റാൻ സ്പീച്ച് സേവനം ഉപയോഗിക്കുന്ന കോഡ് നിങ്ങൾ എഴുതും.

## സംസാരം വാചകമാക്കി മാറ്റുക

Windows, Linux, macOS എന്നിവയിൽ, നിങ്ങളുടെ മൈക്രോഫോണിൽ നിന്ന് കേൾക്കാനും തിരിച്ചറിയുന്ന സംസാരം വാചകമാക്കി മാറ്റാനും സ്പീച്ച് സേവനങ്ങളുടെ Python SDK ഉപയോഗിക്കാം. ഓഡിയോ നിലകൾ തിരിച്ചറിഞ്ഞ് തുടർച്ചയായി കേൾക്കും; ഓഡിയോ നില കുറയുമ്പോൾ, ഉദാഹരണത്തിന് ഒരു സംസാരം അവസാനിക്കുമ്പോൾ, സംസാരം വാചകമാക്കി മാറ്റാൻ അയയ്ക്കും.

### ചുമതല - സംസാരം വാചകമാക്കി മാറ്റുക

1. നിങ്ങളുടെ കമ്പ്യൂട്ടറിൽ എന്ന പേരിലുള്ള ഒരു ഫോൾഡറിൽ ഒരു പുതിയ Python ആപ്പ് സൃഷ്ടിക്കുക `smart-timer` എന്ന പേരിലുള്ള ഒരൊറ്റ ഫയലോടെ `app.py` ഒരു Python വെർച്വൽ എൻവയോൺമെന്റും സൃഷ്ടിക്കുക.

1. സ്പീച്ച് സേവനങ്ങൾക്കായുള്ള Pip പാക്കേജ് ഇൻസ്റ്റാൾ ചെയ്യുക. വെർച്വൽ എൻവയോൺമെന്റ് സജീവമാക്കിയ ടെർമിനലിൽ നിന്നാണ് ഇത് ഇൻസ്റ്റാൾ ചെയ്യുന്നതെന്ന് ഉറപ്പാക്കുക.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ താഴെപ്പറയുന്ന പിശക് ലഭിച്ചാൽ:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Pip അപ്ഡേറ്റ് ചെയ്യേണ്ടതുണ്ട്. താഴെപ്പറയുന്ന കമാൻഡ് ഉപയോഗിച്ച് ഇത് ചെയ്യുക, തുടർന്ന് പാക്കേജ് വീണ്ടും ഇൻസ്റ്റാൾ ചെയ്യാൻ ശ്രമിക്കുക
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. താഴെപ്പറയുന്ന ഇറക്കുമതി നിർദ്ദേശങ്ങൾ ചേർക്കുക `app.py` ഫയലിലേക്ക്:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    സംസാരം തിരിച്ചറിയാൻ ഉപയോഗിക്കുന്ന ചില ക്ലാസുകൾ ഇതിലൂടെ ഇറക്കുമതി ചെയ്യുന്നു.

1. ചില ക്രമീകരണങ്ങൾ പ്രഖ്യാപിക്കാൻ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    മാറ്റിസ്ഥാപിക്കുക `<key>` നിങ്ങളുടെ സ്പീച്ച് സേവനത്തിനായുള്ള API കീ ഉപയോഗിച്ച്. മാറ്റിസ്ഥാപിക്കുക `<location>` സ്പീച്ച് സേവന റിസോഴ്‌സ് സൃഷ്ടിക്കുമ്പോൾ നിങ്ങൾ ഉപയോഗിച്ച ലൊക്കേഷൻ ഉപയോഗിച്ച്.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. സ്പീച്ച് റെക്കഗ്നൈസർ സൃഷ്ടിക്കാൻ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. സ്പീച്ച് റെക്കഗ്നൈസർ ഒരു പശ്ചാത്തല ത്രെഡിൽ പ്രവർത്തിച്ച്, ഓഡിയോ കേൾക്കുകയും അതിലെ സംസാരം വാചകമാക്കി മാറ്റുകയും ചെയ്യുന്നു. ഒരു കോൾബാക്ക് ഫംഗ്ഷൻ ഉപയോഗിച്ച് നിങ്ങൾക്ക് വാചകം ലഭിക്കും — നിങ്ങൾ നിർവചിച്ച് റെക്കഗ്നൈസറിലേക്ക് കൈമാറുന്ന ഒരു ഫംഗ്ഷൻ. സംസാരം തിരിച്ചറിയുമ്പോഴെല്ലാം കോൾബാക്ക് വിളിക്കപ്പെടും. ഒരു കോൾബാക്ക് നിർവചിച്ച് അത് റെക്കഗ്നൈസറിലേക്ക് കൈമാറുന്നതിനും, വാചകം പ്രോസസ്സ് ചെയ്ത് കൺസോളിൽ എഴുതുന്ന ഒരു ഫംഗ്ഷൻ നിർവചിക്കുന്നതിനും താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. നിങ്ങൾ വ്യക്തമായി ആരംഭിക്കുമ്പോൾ മാത്രമേ റെക്കഗ്നൈസർ കേൾക്കാൻ തുടങ്ങൂ. തിരിച്ചറിയൽ ആരംഭിക്കാൻ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക. ഇത് പശ്ചാത്തലത്തിൽ പ്രവർത്തിക്കുന്നതിനാൽ, ആപ്പ് പ്രവർത്തിച്ചുകൊണ്ടിരിക്കാൻ ഉറക്കം ഉൾക്കൊള്ളുന്ന അനന്തമായ ഒരു ലൂപ്പും നിങ്ങളുടെ ആപ്ലിക്കേഷനിൽ വേണം.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. ഈ ആപ്പ് പ്രവർത്തിപ്പിക്കുക. നിങ്ങളുടെ മൈക്രോഫോണിലേക്ക് സംസാരിക്കുക; വാചകമാക്കി മാറ്റിയ ഓഡിയോ കൺസോളിൽ ദൃശ്യമാകും.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    വ്യത്യസ്ത തരത്തിലുള്ള വാക്യങ്ങൾ പരീക്ഷിക്കുക. ഒരേപോലെ കേൾക്കുമെങ്കിലും വ്യത്യസ്ത അർത്ഥങ്ങളുള്ള വാക്കുകളുള്ള വാക്യങ്ങളും പരീക്ഷിക്കുക. ഉദാഹരണത്തിന്, നിങ്ങൾ ഇംഗ്ലീഷിലാണ് സംസാരിക്കുന്നതെങ്കിൽ, 'I want to buy two bananas and an apple too' എന്ന് പറയുക. വാക്കിന്റെ ശബ്ദം മാത്രമല്ല, സന്ദർഭം അടിസ്ഥാനമാക്കി ശരിയായ to, two, too എങ്ങനെ തിരഞ്ഞെടുക്കുന്നുവെന്ന് ശ്രദ്ധിക്കുക.

> 💁 ഈ കോഡ് കണ്ടെത്താനാകുന്നത് [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) ഫോൾഡറിലാണ്.

😀 നിങ്ങളുടെ സംസാരം വാചകമാക്കുന്ന പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->