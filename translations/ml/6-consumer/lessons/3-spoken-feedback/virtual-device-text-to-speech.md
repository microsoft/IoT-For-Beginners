# ടെക്സ്റ്റ് ടു സ്പീച്ച് - വിർച്വൽ IoT ഉപകരണം

ഈ പാഠഭാഗത്തിൽ, സ്പീച്ച് സേവനം ഉപയോഗിച്ച് ടെക്സ്റ്റിനെ സംഭാഷണമായി മാറ്റുന്നതിനുള്ള കോഡ് നിങ്ങൾ എഴുതും.

## ടെക്സ്റ്റിനെ സംഭാഷണമായി മാറ്റുക

സംഭാഷണത്തെ ടെക്സ്റ്റായി മാറ്റാൻ കഴിഞ്ഞ പാഠഭാഗത്തിൽ ഉപയോഗിച്ച സ്പീച്ച് സേവനങ്ങളുടെ SDK, ടെക്സ്റ്റിനെ വീണ്ടും സംഭാഷണമായി മാറ്റാനും ഉപയോഗിക്കാം. സംഭാഷണം ആവശ്യപ്പെടുമ്പോൾ, ഉപയോഗിക്കേണ്ട ശബ്ദം നൽകണം; പലതരം ശബ്ദങ്ങൾ ഉപയോഗിച്ച് സംഭാഷണം സൃഷ്ടിക്കാനാകും.

ഓരോ ഭാഷയും വ്യത്യസ്ത ശബ്ദങ്ങളുടെ ഒരു ശ്രേണിയെ പിന്തുണയ്ക്കുന്നു. ഓരോ ഭാഷയ്ക്കും പിന്തുണയ്ക്കുന്ന ശബ്ദങ്ങളുടെ പട്ടിക സ്പീച്ച് സേവനങ്ങളുടെ SDK-യിൽ നിന്ന് നിങ്ങൾക്ക് ലഭിക്കും.

### ടാസ്ക് - ടെക്സ്റ്റിനെ സംഭാഷണമായി മാറ്റുക

1. തുറക്കുക `smart-timer` പ്രോജക്റ്റ് VS Code-ൽ തുറന്ന്, ടെർമിനലിൽ വിർച്വൽ എൻവയോൺമെന്റ് ലോഡ് ചെയ്തിട്ടുണ്ടെന്ന് ഉറപ്പാക്കുക.

1. ഇംപോർട്ട് ചെയ്യുക `SpeechSynthesizer` എന്നതിൽ നിന്ന് `azure.cognitiveservices.speech` പാക്കേജ്, നിലവിലുള്ള ഇംപോർട്ടുകളിൽ ചേർത്ത്:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. ഇതിന് മുകളിൽ `say` ഫംഗ്ഷൻ, സ്പീച്ച് സിന്തസൈസറിനൊപ്പം ഉപയോഗിക്കാൻ ഒരു സ്പീച്ച് കോൺഫിഗറേഷൻ സൃഷ്ടിക്കുക:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    ഇത് റെക്കഗ്നൈസർ ഉപയോഗിച്ചതേ API കീയും ലൊക്കേഷനും ഭാഷയുമാണ് ഉപയോഗിക്കുന്നത്.

1. ഇതിന് താഴെ, ഒരു ശബ്ദം കണ്ടെത്തി അത് സ്പീച്ച് കോൺഫിഗിൽ സജ്ജമാക്കാൻ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    ഇത് ലഭ്യമായ എല്ലാ ശബ്ദങ്ങളുടെയും പട്ടിക വീണ്ടെടുക്കുകയും, തുടർന്ന് ഉപയോഗിക്കുന്ന ഭാഷയുമായി പൊരുത്തപ്പെടുന്ന ആദ്യത്തെ ശബ്ദം കണ്ടെത്തുകയും ചെയ്യുന്നു.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. ഇതിലെ ഉള്ളടക്കം പുതുക്കുക `say` പ്രതികരണത്തിനായി SSML സൃഷ്ടിക്കുന്നതിന് ഫംഗ്ഷൻ:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. ഇതിന് താഴെ, സ്പീച്ച് റെക്കഗ്നിഷൻ നിർത്തി SSML സംസാരിപ്പിച്ച ശേഷം റെക്കഗ്നിഷൻ വീണ്ടും ആരംഭിക്കുക:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    ടെക്സ്റ്റ് സംസാരിക്കുമ്പോൾ റെക്കഗ്നിഷൻ നിർത്തിവെക്കുന്നു. ടൈമർ ആരംഭിക്കുന്നതായി അറിയിക്കുന്ന ശബ്ദം തിരിച്ചറിയപ്പെടുകയും LUIS-ലേക്ക് അയയ്ക്കപ്പെടുകയും പുതിയ ടൈമർ സജ്ജമാക്കാനുള്ള അഭ്യർത്ഥനയായി തെറ്റിദ്ധരിക്കപ്പെടുകയും ചെയ്യുന്നത് ഒഴിവാക്കാനാണിത്.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. ആപ്പ് പ്രവർത്തിപ്പിക്കുക, ഫംഗ്ഷൻ ആപ്പും പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. കുറച്ച് ടൈമറുകൾ സജ്ജമാക്കുക. നിങ്ങളുടെ ടൈമർ സജ്ജമാക്കിയെന്ന് പറയുന്ന ശബ്ദപ്രതികരണവും ടൈമർ പൂർത്തിയാകുമ്പോൾ മറ്റൊരു ശബ്ദപ്രതികരണവും നിങ്ങൾ കേൾക്കും.

> ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകും [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ ടൈമർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->