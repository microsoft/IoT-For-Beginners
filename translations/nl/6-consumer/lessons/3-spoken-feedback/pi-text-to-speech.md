# Tekst naar spraak - Raspberry Pi

In dit deel van de les schrijf je code om tekst met de spraakservice om te zetten naar spraak.

## Tekst naar spraak omzetten met de spraakservice

Je kunt de tekst via de REST API naar de spraakservice sturen om spraak als audiobestand te ontvangen dat op je IoT-apparaat kan worden afgespeeld. Wanneer je spraak aanvraagt, moet je de stem opgeven die je wilt gebruiken, omdat spraak met verschillende stemmen kan worden gegenereerd.

Elke taal ondersteunt verschillende stemmen. Je kunt een REST-aanvraag naar de spraakservice sturen om de lijst met ondersteunde stemmen voor elke taal op te halen.

### Taak - een stem ophalen

1. Open het `smart-timer` project in VS Code.

1. Voeg de volgende code toe boven de `say` functie om de lijst met stemmen voor een taal op te vragen:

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

    Deze code definieert een functie met de naam `get_voice` die de spraakservice gebruikt om een lijst met stemmen op te halen. Vervolgens zoekt de functie de eerste stem die overeenkomt met de gebruikte taal.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Taak - tekst naar spraak omzetten

1. Definieer hieronder een constante voor de audio-indeling die je van de spraakservices wilt ophalen. Wanneer je audio aanvraagt, kun je kiezen uit verschillende indelingen.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    De indeling die je kunt gebruiken, is afhankelijk van je hardware. Als je `Invalid sample rate` fouten krijgt bij het afspelen van de audio, wijzig dit dan in een andere waarde. Je vindt de lijst met ondersteunde waarden in de [documentatie over de REST API voor tekst-naar-spraak op Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Je moet `riff` audio-indeling gebruiken. De waarden die je kunt proberen, zijn `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` en `riff-48khz-16bit-mono-pcm`.

1. Declareer hieronder een functie met de naam `get_speech` die tekst naar spraak omzet met behulp van de REST API van de spraakservice:

    ```python
    def get_speech(text):
    ```

1. Definieer in de `get_speech` functie de URL die moet worden aangeroepen en de headers die moeten worden doorgegeven:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Hiermee worden de headers ingesteld om een gegenereerd toegangstoken te gebruiken, wordt de inhoud ingesteld op SSML en wordt de gewenste audio-indeling opgegeven.

1. Definieer hieronder de SSML die naar de REST API moet worden verzonden:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Deze SSML stelt de taal en de te gebruiken stem in, samen met de tekst die moet worden omgezet.

1. Voeg ten slotte code toe aan deze functie om de REST-aanvraag uit te voeren en de binaire audiogegevens terug te geven:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Taak - de audio afspelen

1. Definieer onder de `get_speech` functie een nieuwe functie om de audio af te spelen die door de REST API-aanroep wordt teruggegeven:

    ```python
    def play_speech(speech):
    ```

1. De `speech` die aan deze functie wordt doorgegeven, zijn de binaire audiogegevens die door de REST API worden teruggegeven. Gebruik de volgende code om deze als wave-bestand te openen en aan PyAudio door te geven om de audio af te spelen:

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

    Deze code gebruikt een PyAudio-stream, net als bij het opnemen van audio. Het verschil is dat de stream hier is ingesteld als uitvoerstream en dat gegevens uit de audiogegevens worden gelezen en naar de stream worden gestuurd.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Vervang de inhoud van de `say` functie door het volgende:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Deze code zet de tekst om naar binaire audiogegevens en speelt de audio af.

1. Voer de app uit en controleer of de functie-app ook actief is. Stel enkele timers in. Je hoort dan een gesproken reactie die meldt dat je timer is ingesteld, en daarna nog een gesproken reactie wanneer de timer is afgelopen.

    Als je `Invalid sample rate` fouten krijgt, wijzig dan de `playback_format` zoals hierboven beschreven.

> 💁 Je vindt deze code in de map [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Je timerprogramma is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->