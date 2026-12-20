# Teksto vertimas į kalbą – Raspberry Pi

Šioje pamokos dalyje parašysite kodą, kuris naudodamas kalbos tarnybą pavers tekstą kalba.

## Teksto vertimas į kalbą naudojant kalbos tarnybą

Tekstą galima siųsti kalbos tarnybai naudojant REST API, kad gautumėte garso failą, kurį galima atkurti IoT įrenginyje. Prašydami sugeneruoti kalbą turite nurodyti naudojamą balsą, nes kalbą galima generuoti įvairiais balsais.

Kiekviena kalba turi įvairių balsų, o norėdami gauti kiekvienos kalbos palaikomų balsų sąrašą, galite pateikti REST užklausą kalbos tarnybai.

### Užduotis – gauti balsą

1. Atidarykite `smart-timer` projektą naudodami VS Code.

1. Pridėkite toliau pateiktą kodą virš `say` funkcijos, kad būtų pateikta užklausa gauti kalbos balsų sąrašą:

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

    Šis kodas apibrėžia funkciją, pavadintą `get_voice` kuri naudodama kalbos tarnybą gauna balsų sąrašą. Tada ji randa pirmą balsą, atitinkantį naudojamą kalbą.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Užduotis – paversti tekstą kalba

1. Toliau apibrėžkite konstantą, nurodančią iš kalbos tarnybos gaunamo garso formatą. Prašydami garso galite pasirinkti iš įvairių formatų.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Galimas naudoti formatas priklauso nuo aparatinės įrangos. Jei atkurdami garsą gaunate `Invalid sample rate` klaidų, pakeiskite jį kita reikšme. Palaikomų reikšmių sąrašą rasite [„Microsoft Docs“ teksto vertimo į kalbą REST API dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Reikės naudoti `riff` garso formatą, o išbandyti verta šias reikšmes: `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` ir `riff-48khz-16bit-mono-pcm`.

1. Toliau apibrėžkite funkciją, pavadintą `get_speech` kuri naudodama kalbos tarnybos REST API pavers tekstą kalba:

    ```python
    def get_speech(text):
    ```

1. Funkcijoje `get_speech` apibrėžkite iškviečiamą URL ir perduodamas antraštes:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Taip nustatomos antraštės, kad būtų naudojamas sugeneruotas prieigos raktas, turinys būtų nustatytas į SSML, o garso formatas – į reikiamą.

1. Toliau apibrėžkite REST API siunčiamą SSML:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Šis SSML nustato kalbą ir naudojamą balsą, taip pat tekstą, kurį reikia paversti kalba.

1. Galiausiai įtraukite į šią funkciją kodą, kuris pateiktų REST užklausą ir grąžintų dvejetainius garso duomenis:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Užduotis – atkurti garsą

1. Po funkcija `get_speech` apibrėžkite naują funkciją, kuri atkuria REST API iškvietimo grąžintą garsą:

    ```python
    def play_speech(speech):
    ```

1. Duomenys `speech` perduodami šiai funkcijai, bus dvejetainiai garso duomenys, grąžinti REST API. Naudokite toliau pateiktą kodą, kad atidarytumėte juos kaip WAV failą ir perduotumėte PyAudio, kuri atkurs garsą:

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

    Šiame kode naudojamas PyAudio srautas, kaip ir fiksuojant garsą. Skirtumas tas, kad čia srautas nustatomas kaip išvesties srautas, o duomenys nuskaitomi iš garso duomenų ir perduodami į srautą.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Pakeiskite funkcijos `say` turinį taip:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Šis kodas paverčia tekstą dvejetainiais garso duomenimis ir atkuria garsą.

1. Paleiskite programą ir įsitikinkite, kad veikia ir funkcijų programa. Nustatykite kelis laikmačius – išgirsite balso pranešimą, kad laikmatis nustatytas, o jam pasibaigus – kitą balso pranešimą.

    Jei gaunate `Invalid sample rate` klaidų, pakeiskite `playback_format` kaip aprašyta pirmiau.

> 💁 Šį kodą rasite aplanke [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Jūsų laikmačio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->