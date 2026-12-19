# Tekst til tale – Raspberry Pi

I denne delen av leksjonen skal du skrive kode for å konvertere tekst til tale ved hjelp av taletjenesten.

## Konverter tekst til tale ved hjelp av taletjenesten

Teksten kan sendes til taletjenesten ved hjelp av REST API-et for å få tale som en lydfil som kan spilles av på IoT-enheten din. Når du ber om tale, må du oppgi hvilken stemme som skal brukes, siden tale kan genereres med en rekke ulike stemmer.

Hvert språk støtter flere ulike stemmer, og du kan sende en REST-forespørsel til taletjenesten for å få en liste over støttede stemmer for hvert språk.

### Oppgave – hent en stemme

1. Åpne `smart-timer` prosjektet i VS Code.

1. Legg til følgende kode over `say` funksjonen for å be om en liste over stemmer for et språk:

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

    Denne koden definerer en funksjon som heter `get_voice` som bruker taletjenesten til å hente en liste over stemmer. Deretter finner den den første stemmen som samsvarer med språket som brukes.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Oppgave – konverter tekst til tale

1. Definer nedenfor en konstant for lydformatet som skal hentes fra taletjenesten. Når du ber om lyd, kan du velge mellom en rekke ulike formater.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Formatet du kan bruke, avhenger av maskinvaren din. Hvis du får `Invalid sample rate` feil når du spiller av lyden, kan du endre dette til en annen verdi. Du finner en liste over støttede verdier i [dokumentasjonen for tekst-til-tale-REST-API-et på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Du må bruke `riff` lydformatet, og verdiene du kan prøve, er `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` og `riff-48khz-16bit-mono-pcm`.

1. Nedenfor erklærer du en funksjon som heter `get_speech` som konverterer teksten til tale ved hjelp av taletjenestens REST API:

    ```python
    def get_speech(text):
    ```

1. I `get_speech` funksjonen definerer du URL-en som skal kalles, og overskriftene som skal sendes:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Dette angir overskriftene som skal bruke et generert tilgangstoken, setter innholdstypen til SSML og definerer lydformatet som trengs.

1. Nedenfor definerer du SSML-en som skal sendes til REST API-et:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Denne SSML-en angir språket og stemmen som skal brukes, sammen med teksten som skal konverteres.

1. Til slutt legger du til kode i denne funksjonen for å sende REST-forespørselen og returnere de binære lyddataene:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Oppgave – spill av lyden

1. Under `get_speech` funksjonen definerer du en ny funksjon for å spille av lyden som returneres fra REST API-kallet:

    ```python
    def play_speech(speech):
    ```

1. De `speech` som sendes til denne funksjonen, vil være de binære lyddataene som returneres fra REST API-et. Bruk følgende kode for å åpne dem som en wave-fil og sende dem til PyAudio for avspilling:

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

    Denne koden bruker en PyAudio-strøm, på samme måte som når lyd tas opp. Forskjellen her er at strømmen er satt opp som en utstrømsstrøm, og at data leses fra lyddataene og sendes til strømmen.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Erstatt innholdet i `say` funksjonen med følgende:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Denne koden konverterer teksten til tale som binære lyddata og spiller av lyden.

1. Kjør appen, og sørg for at funksjonsappen også kjører. Still inn noen tidtakere, så hører du et muntlig svar som sier at tidtakeren er stilt inn, og deretter et nytt muntlig svar når tiden er ute.

    Hvis du får `Invalid sample rate` feil, endrer du `playback_format` som beskrevet ovenfor.

> 💁 Du finner denne koden i [kode for muntlig svar/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) mappen.

😀 Timerprogrammet ditt fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->