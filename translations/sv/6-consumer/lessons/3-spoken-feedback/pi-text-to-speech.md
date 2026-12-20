# Text till tal – Raspberry Pi

I den här delen av lektionen skriver du kod för att konvertera text till tal med hjälp av taltjänsten.

## Konvertera text till tal med hjälp av taltjänsten

Texten kan skickas till taltjänsten med REST-API:et för att få tal som en ljudfil som kan spelas upp på din IoT-enhet. När du begär tal måste du ange vilken röst som ska användas, eftersom tal kan genereras med en mängd olika röster.

Varje språk stöder flera olika röster, och du kan skicka en REST-begäran till taltjänsten för att få en lista över de röster som stöds för varje språk.

### Uppgift – hämta en röst

1. Öppna `smart-timer` projektet i VS Code.

1. Lägg till följande kod ovanför `say` funktionen för att begära en lista över röster för ett språk:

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

    Den här koden definierar en funktion som heter `get_voice` som använder taltjänsten för att hämta en lista över röster. Därefter hittar den den första rösten som matchar språket som används.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Uppgift – konvertera text till tal

1. Nedanför definierar du en konstant för det ljudformat som ska hämtas från taltjänsterna. När du begär ljud kan du välja bland flera olika format.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Vilket format du kan använda beror på din maskinvara. Om du får `Invalid sample rate` fel när du spelar upp ljudet ändrar du detta till ett annat värde. Du hittar listan över värden som stöds i [dokumentationen för REST-API:et för text till tal på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Du behöver använda `riff` ljudformatet, och värdena att prova är `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` och `riff-48khz-16bit-mono-pcm`.

1. Nedanför deklarerar du en funktion som heter `get_speech` som konverterar text till tal med hjälp av taltjänstens REST-API:

    ```python
    def get_speech(text):
    ```

1. I `get_speech` funktionen definierar du URL:en som ska anropas och de headers som ska skickas:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Detta ställer in headers så att en genererad åtkomsttoken används, anger innehållet som SSML och definierar det ljudformat som behövs.

1. Nedanför definierar du den SSML-kod som ska skickas till REST-API:et:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Den här SSML-koden anger språket och rösten som ska användas, tillsammans med texten som ska konverteras.

1. Slutligen lägger du till kod i den här funktionen för att göra REST-anropet och returnera binära ljuddata:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Uppgift – spela upp ljudet

1. Nedanför `get_speech` funktionen definierar du en ny funktion som spelar upp ljudet som returneras av REST-API-anropet:

    ```python
    def play_speech(speech):
    ```

1. De `speech` som skickas till den här funktionen är de binära ljuddata som returneras från REST-API:et. Använd följande kod för att öppna dessa som en wave-fil och skicka dem till PyAudio för att spela upp ljudet:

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

    Den här koden använder en PyAudio-ström, precis som vid ljudinspelning. Skillnaden här är att strömmen ställs in som en utdataström, och data läses från ljuddata och skickas till strömmen.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Ersätt innehållet i `say` funktionen med följande:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Den här koden konverterar texten till tal som binära ljuddata och spelar upp ljudet.

1. Kör appen och se till att funktionsappen också körs. Ställ in några timers, så hör du ett talat svar som säger att timern har ställts in, och sedan ett annat talat svar när timern är klar.

    Om du får `Invalid sample rate` fel ändrar du `playback_format` enligt beskrivningen ovan.

> 💁 Du hittar den här koden i mappen [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Ditt timerprogram fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->