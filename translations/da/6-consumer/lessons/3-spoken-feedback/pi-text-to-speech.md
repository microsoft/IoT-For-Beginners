# Tekst til tale – Raspberry Pi

I denne del af lektionen skriver du kode til at konvertere tekst til tale ved hjælp af taletjenesten.

## Konvertér tekst til tale ved hjælp af taletjenesten

Teksten kan sendes til taletjenesten via REST API'et for at hente tale som en lydfil, der kan afspilles på din IoT-enhed. Når du anmoder om tale, skal du angive, hvilken stemme der skal bruges, da tale kan genereres med en række forskellige stemmer.

Hvert sprog understøtter en række forskellige stemmer, og du kan sende en REST-anmodning til taletjenesten for at få en liste over de understøttede stemmer for hvert sprog.

### Opgave – hent en stemme

1. Åbn `smart-timer` projektet i VS Code.

1. Tilføj følgende kode over funktionen `say` for at anmode om en liste over stemmer for et sprog:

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

    Denne kode definerer en funktion kaldet `get_voice` som bruger taletjenesten til at hente en liste over stemmer. Derefter finder den den første stemme, der passer til det anvendte sprog.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Opgave – konvertér tekst til tale

1. Definér nedenfor en konstant for det lydformat, der skal hentes fra taletjenesterne. Når du anmoder om lyd, kan du vælge mellem en række forskellige formater.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Det format, du kan bruge, afhænger af din hardware. Hvis du får `Invalid sample rate` fejl, når lyden afspilles, skal du ændre dette til en anden værdi. Du kan finde listen over understøttede værdier i [dokumentationen til REST API'et for tekst til tale på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Du skal bruge `riff` formatet audio, og de værdier, du kan prøve, er `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` og `riff-48khz-16bit-mono-pcm`.

1. Deklarér nedenfor en funktion kaldet `get_speech` som konverterer teksten til tale ved hjælp af taletjenestens REST API:

    ```python
    def get_speech(text):
    ```

1. I `get_speech` funktionen skal du definere den URL, der skal kaldes, og de headere, der skal sendes:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Dette angiver headerne, så de bruger et genereret adgangstoken, indstiller indholdet til SSML og definerer det ønskede lydformat.

1. Definér nedenfor den SSML, der skal sendes til REST API'et:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Denne SSML angiver sproget og den stemme, der skal bruges, samt teksten, der skal konverteres.

1. Tilføj til sidst kode i denne funktion for at sende REST-anmodningen og returnere de binære lyddata:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Opgave – afspil lyden

1. Definér nedenfor `get_speech` funktionen en ny funktion til at afspille den lyd, der returneres fra REST API-kaldet:

    ```python
    def play_speech(speech):
    ```

1. De `speech` data, der sendes til denne funktion, er de binære lyddata, som returneres fra REST API'et. Brug følgende kode til at åbne dem som en wave-fil og sende dem til PyAudio for at afspille lyden:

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

    Denne kode bruger en PyAudio-strøm, ligesom når der optages lyd. Forskellen er, at strømmen her er angivet som en outputstrøm, og at data læses fra lyddataene og sendes til strømmen.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Erstat indholdet af `say` funktionen med følgende:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Denne kode konverterer teksten til tale som binære lyddata og afspiller lyden.

1. Kør appen, og kontrollér, at funktionsappen også kører. Indstil nogle timere, så hører du et talt svar om, at timeren er blevet indstillet, og derefter et nyt talt svar, når timeren udløber.

    Hvis du får `Invalid sample rate` fejl, skal du ændre `playback_format` som beskrevet ovenfor.

> 💁 Du kan finde denne kode i mappen [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Dit timerprogram virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->