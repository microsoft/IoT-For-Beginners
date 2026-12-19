# Kõneks teisendamine – Raspberry Pi

Selles tunni osas kirjutad koodi, mis teisendab teksti kõneks kõneteenuse abil.

## Teksti kõneks teisendamine kõneteenuse abil

Teksti saab saata kõneteenusele REST API kaudu, et saada helifail, mida saab sinu IoT-seadmes esitada. Kõnet taotledes pead määrama kasutatava hääle, sest kõnet saab genereerida mitmesuguste häältega.

Iga keel toetab mitut erinevat häält ning saad teha kõneteenusele REST-päringu, et saada iga keele toetatud häälte loend.

### Ülesanne – hääle hankimine

1. Ava `smart-timer` projekt VS Code’is.

1. Lisa järgmine kood funktsiooni `say` kohale, et küsida keele häälte loendit:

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

    See kood määratleb funktsiooni nimega `get_voice` mis kasutab kõneteenust häälte loendi hankimiseks. Seejärel leiab see esimese hääle, mis vastab kasutatavale keelele.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Ülesanne – teksti kõneks teisendamine

1. Määratle selle alla konstant kõneteenustest hangitava helivormingu jaoks. Heli taotlemisel saad valida mitme erineva vormingu vahel.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Kasutatav vorming sõltub sinu riistvarast. Kui heli esitamisel tekivad `Invalid sample rate` tõrked, muuda see mõneks muuks väärtuseks. Toetatud väärtuste loendi leiad [Microsoft Docsi teksti kõneks teisendamise REST API dokumentatsioonist](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Pead kasutama `riff` vormingus heli ning proovitavad väärtused on `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` ja `riff-48khz-16bit-mono-pcm`.

1. Määratle selle alla funktsioon nimega `get_speech` mis teisendab teksti kõneks kõneteenuse REST API abil:

    ```python
    def get_speech(text):
    ```

1. Funktsioonis `get_speech` määra kutsutav URL ja edastatavad päised:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    See määrab päised nii, et kasutatakse loodud pääsutõendit, sisuks määratakse SSML ja määratletakse vajalik helivorming.

1. Määratle selle alla REST API-le saadetav SSML:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    See SSML määrab keele ja kasutatava hääle ning teisendatava teksti.

1. Lõpuks lisa sellesse funktsiooni kood REST-päringu tegemiseks ja binaarsete heliandmete tagastamiseks:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Ülesanne – heli esitamine

1. Määratle funktsiooni `get_speech` alla uus funktsioon, mis esitab REST API päringuga tagastatud heli:

    ```python
    def play_speech(speech):
    ```

1. Sellele funktsioonile `speech` edastatakse REST API-st saadud binaarsed heliandmed. Kasuta järgmist koodi, et avada need WAV-failina ja edastada PyAudiole heli esitamiseks:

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

    See kood kasutab PyAudio voogu samamoodi nagu heli salvestamisel. Erinevus seisneb selles, et voog määratakse väljundvooks ning heliandmed loetakse helist ja edastatakse voogu.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Asenda funktsiooni `say` sisu järgmisega:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    See kood teisendab teksti binaarseteks heliandmeteks ja esitab heli.

1. Käivita rakendus ja veendu, et funktsioonirakendus samuti töötaks. Sea mõned taimerid ning kuuled häälteadet, mis ütleb, et taimer on seadistatud, ja seejärel teist häälteadet, kui taimer saab täis.

    Kui tekivad `Invalid sample rate` tõrked, muuda `playback_format` ülalkirjeldatud viisil.

> 💁 Selle koodi leiad kaustast [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Sinu taimeriprogramm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->