# ടെക്സ്റ്റിൽ നിന്ന് സംഭാഷണത്തിലേക്ക് - Raspberry Pi

ഈ പാഠഭാഗത്തിൽ, സ്പീച്ച് സേവനം ഉപയോഗിച്ച് ടെക്സ്റ്റിനെ സംഭാഷണമായി മാറ്റുന്നതിനുള്ള കോഡ് നിങ്ങൾ എഴുതും.

## സ്പീച്ച് സേവനം ഉപയോഗിച്ച് ടെക്സ്റ്റിനെ സംഭാഷണമായി മാറ്റുക

നിങ്ങളുടെ IoT ഉപകരണത്തിൽ പ്ലേ ചെയ്യാവുന്ന ഓഡിയോ ഫയലായി സംഭാഷണം ലഭിക്കാൻ REST API ഉപയോഗിച്ച് ടെക്സ്റ്റ് സ്പീച്ച് സേവനത്തിലേക്ക് അയയ്ക്കാം. സംഭാഷണം അഭ്യർത്ഥിക്കുമ്പോൾ, ഉപയോഗിക്കേണ്ട ശബ്ദം നൽകണം; കാരണം വ്യത്യസ്ത ശബ്ദങ്ങൾ ഉപയോഗിച്ച് സംഭാഷണം സൃഷ്ടിക്കാനാകും.

ഓരോ ഭാഷയ്ക്കും വ്യത്യസ്ത ശബ്ദങ്ങളുടെ ഒരു നിര ലഭ്യമാണ്. ഓരോ ഭാഷയ്ക്കും പിന്തുണയ്ക്കുന്ന ശബ്ദങ്ങളുടെ പട്ടിക ലഭിക്കാൻ സ്പീച്ച് സേവനത്തിലേക്ക് REST അഭ്യർത്ഥന നടത്താം.

### ടാസ്‌ക് - ഒരു ശബ്ദം നേടുക

1. തുറക്കുക `smart-timer` പ്രോജക്റ്റ് VS Code-ൽ.

1. താഴെപ്പറയുന്ന കോഡ് ഇതിന് മുകളിൽ ചേർക്കുക `say` ഒരു ഭാഷയ്ക്കുള്ള ശബ്ദങ്ങളുടെ പട്ടിക അഭ്യർത്ഥിക്കുന്നതിനുള്ള ഫംഗ്ഷൻ:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    ഈ കോഡ് എന്ന പേരിൽ ഒരു ഫംഗ്ഷൻ നിർവചിക്കുന്നു `get_voice` സ്പീച്ച് സേവനം ഉപയോഗിച്ച് ശബ്ദങ്ങളുടെ പട്ടിക ലഭ്യമാക്കുന്നത്. തുടർന്ന്, ഉപയോഗിക്കുന്ന ഭാഷയുമായി പൊരുത്തപ്പെടുന്ന ആദ്യത്തെ ശബ്ദം ഇത് കണ്ടെത്തുന്നു.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### ടാസ്‌ക് - ടെക്സ്റ്റിനെ സംഭാഷണമായി മാറ്റുക

1. ഇതിന് താഴെ, സ്പീച്ച് സേവനങ്ങളിൽ നിന്ന് ലഭിക്കേണ്ട ഓഡിയോ ഫോർമാറ്റിനായി ഒരു കോൺസ്റ്റന്റ് നിർവചിക്കുക. ഓഡിയോ അഭ്യർത്ഥിക്കുമ്പോൾ, വ്യത്യസ്ത ഫോർമാറ്റുകളുടെ ഒരു നിരയിൽ നിന്ന് തിരഞ്ഞെടുക്കാം.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    നിങ്ങൾക്ക് ഉപയോഗിക്കാവുന്ന ഫോർമാറ്റ് നിങ്ങളുടെ ഹാർഡ്‌വെയറിനെ ആശ്രയിച്ചിരിക്കുന്നു. ഓഡിയോ പ്ലേ ചെയ്യുമ്പോൾ `Invalid sample rate` പിശകുകൾ സംഭവിച്ചാൽ, ഇത് മറ്റൊരു മൂല്യത്തിലേക്ക് മാറ്റുക. പിന്തുണയ്ക്കുന്ന മൂല്യങ്ങളുടെ പട്ടിക [Microsoft Docs-ലെ Text to speech REST API ഡോക്യുമെന്റേഷനിൽ കണ്ടെത്താം](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). നിങ്ങൾ ഉപയോഗിക്കേണ്ടത് `riff` ഓഡിയോ ഫോർമാറ്റാണ്; പരീക്ഷിക്കേണ്ട മൂല്യങ്ങൾ `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` കൂടാതെ `riff-48khz-16bit-mono-pcm`.

1. ഇതിന് താഴെ, എന്ന പേരിൽ ഒരു ഫംഗ്ഷൻ പ്രഖ്യാപിക്കുക `get_speech` സ്പീച്ച് സേവനത്തിന്റെ REST API ഉപയോഗിച്ച് ടെക്സ്റ്റിനെ സംഭാഷണമായി മാറ്റുന്നത്:

    ```python
    def get_speech(text):
    ```

1. ൽ `get_speech` ഫംഗ്ഷനിൽ, വിളിക്കേണ്ട URL-ഉം നൽകേണ്ട ഹെഡറുകളും നിർവചിക്കുക:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    ഇത് സൃഷ്ടിച്ച ആക്‌സസ് ടോക്കൺ ഉപയോഗിക്കുന്ന തരത്തിൽ ഹെഡറുകൾ സജ്ജമാക്കുകയും, ഉള്ളടക്കത്തെ SSML ആയി സജ്ജമാക്കുകയും, ആവശ്യമായ ഓഡിയോ ഫോർമാറ്റ് നിർവചിക്കുകയും ചെയ്യുന്നു.

1. ഇതിന് താഴെ, REST API-യിലേക്ക് അയയ്ക്കാനുള്ള SSML നിർവചിക്കുക:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    ഈ SSML, ഭാഷയും ഉപയോഗിക്കേണ്ട ശബ്ദവും സജ്ജമാക്കുന്നതിനൊപ്പം പരിവർത്തനം ചെയ്യേണ്ട ടെക്സ്റ്റും നിശ്ചയിക്കുന്നു.

1. അവസാനമായി, REST അഭ്യർത്ഥന നടത്തി ബൈനറി ഓഡിയോ ഡാറ്റ തിരികെ നൽകുന്നതിനുള്ള കോഡ് ഈ ഫംഗ്ഷനിൽ ചേർക്കുക:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### ടാസ്‌ക് - ഓഡിയോ പ്ലേ ചെയ്യുക

1. ഇതിന് താഴെ `get_speech` ഫംഗ്ഷൻ, REST API കോൾ തിരികെ നൽകുന്ന ഓഡിയോ പ്ലേ ചെയ്യാൻ ഒരു പുതിയ ഫംഗ്ഷൻ നിർവചിക്കുക:

    ```python
    def play_speech(speech):
    ```

1. ഈ `speech` ഈ ഫംഗ്ഷനിലേക്ക് കൈമാറുന്നത് REST API-യിൽ നിന്ന് തിരികെ ലഭിച്ച ബൈനറി ഓഡിയോ ഡാറ്റയായിരിക്കും. ഇത് വേവ് ഫയലായി തുറന്ന് ഓഡിയോ പ്ലേ ചെയ്യുന്നതിനായി PyAudio-യിലേക്ക് കൈമാറാൻ താഴെപ്പറയുന്ന കോഡ് ഉപയോഗിക്കുക:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    ഓഡിയോ ക്യാപ്ചർ ചെയ്യുന്നതുപോലെ ഈ കോഡും PyAudio സ്ട്രീം ഉപയോഗിക്കുന്നു. ഇവിടെ സ്ട്രീം ഔട്ട്പുട്ട് സ്ട്രീമായി സജ്ജീകരിച്ചിരിക്കുന്നു എന്നതാണ് വ്യത്യാസം; ഓഡിയോ ഡാറ്റയിൽ നിന്ന് ഡാറ്റ വായിച്ച് സ്ട്രീമിലേക്ക് അയയ്ക്കുന്നു.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. ഉള്ളടക്കം മാറ്റിസ്ഥാപിക്കുക `say` ഫംഗ്ഷനെ താഴെപ്പറയുന്ന രീതിയിൽ:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    ഈ കോഡ് ടെക്സ്റ്റിനെ ബൈനറി ഓഡിയോ ഡാറ്റയായ സംഭാഷണമായി മാറ്റുകയും ഓഡിയോ പ്ലേ ചെയ്യുകയും ചെയ്യുന്നു.

1. ആപ്പ് പ്രവർത്തിപ്പിക്കുക, ഫംഗ്ഷൻ ആപ്പും പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക. കുറച്ച് ടൈമറുകൾ സജ്ജമാക്കുക. നിങ്ങളുടെ ടൈമർ സജ്ജമാക്കിയെന്ന് പറയുന്ന ശബ്ദപ്രതികരണവും തുടർന്ന് ടൈമർ പൂർത്തിയാകുമ്പോൾ മറ്റൊരു ശബ്ദപ്രതികരണവും നിങ്ങൾ കേൾക്കും.

    നിങ്ങൾക്ക് `Invalid sample rate` പിശകുകൾ ലഭിച്ചാൽ, `playback_format` മുകളിൽ വിവരിച്ചതുപോലെ മാറ്റുക.

> ഈ കോഡ് നിങ്ങൾക്ക് കണ്ടെത്താനാകുന്നത് [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) ഫോൾഡറിലാണ്.

😀 നിങ്ങളുടെ ടൈമർ പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->