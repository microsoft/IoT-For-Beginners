# Ta opp lyd – Raspberry Pi

I denne delen av leksjonen skal du skrive kode for å ta opp lyd på Raspberry Pi. Lydopptaket styres med en knapp.

## Maskinvare

Raspberry Pi trenger en knapp for å styre lydopptaket.

Knappen du skal bruke, er en Grove-knapp. Dette er en digital sensor som slår et signal av eller på. Disse knappene kan konfigureres til å sende et høyt signal når knappen trykkes inn, og et lavt signal når den ikke trykkes inn, eller et lavt signal når den trykkes inn og et høyt signal når den ikke trykkes inn.

Hvis du bruker et ReSpeaker 2-Mics Pi HAT som mikrofon, trenger du ikke å koble til en knapp, siden dette HAT-et allerede har en knapp. Gå videre til neste del.

### Koble til knappen

Knappen kan kobles til Grove Base HAT.

#### Oppgave – koble til knappen

![En Grove-knapp](../../../../../translated_images/no/grove-button.a70cfbb809a85636.webp)

1. Sett den ene enden av en Grove-kabel inn i kontakten på knappemodulen. Den kan bare settes inn én vei.

1. Slå av Raspberry Pi, og koble den andre enden av Grove-kabelen til den digitale kontakten merket **D5** på Grove Base HAT-et som er koblet til Pi-en. Denne kontakten er den andre fra venstre i raden med kontakter ved siden av GPIO-pinnene.

![Grove-knappen koblet til kontakt D5](../../../../../translated_images/no/pi-button.c7a1a4f55943341c.webp)

## Ta opp lyd

Du kan ta opp lyd fra mikrofonen ved hjelp av Python-kode.

### Oppgave – ta opp lyd

1. Slå på Pi-en, og vent til den har startet opp

1. Start VS Code direkte på Pi-en, eller koble til via utvidelsen Remote SSH.

1. PyAudio Pip-pakken har funksjoner for å ta opp og spille av lyd. Denne pakken er avhengig av noen lydbiblioteker som må installeres først. Kjør følgende kommandoer i terminalen for å installere dem:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Installer PyAudio Pip-pakken.

    ```sh
    pip3 install pyaudio
    ```

1. Opprett en ny mappe med navnet `smart-timer` og legg til en fil med navnet `app.py` i denne mappen.

1. Legg til følgende importer øverst i denne filen:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Dette importerer `pyaudio` -modulen, noen standard Python-moduler for håndtering av wave-filer, og `grove.factory` -modulen for å importere en `Factory` for å opprette en knappklasse.

1. Legg til kode for å opprette en Grove-knapp nedenfor dette.

    Hvis du bruker et ReSpeaker 2-Mics Pi HAT, bruker du følgende kode:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Dette oppretter en knapp på port **D17**, porten som knappen på ReSpeaker 2-Mics Pi HAT er koblet til. Denne knappen er satt opp til å sende et lavt signal når den trykkes inn.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Dette oppretter en knapp på port **D5** som er satt opp til å sende et høyt signal når den trykkes inn.

1. Opprett en forekomst av PyAudio-klassen nedenfor for å håndtere lyd:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Deklarer maskinvarekortnummeret for mikrofonen og høyttaleren. Dette er nummeret på kortet du fant ved å kjøre `arecord -l` og `aplay -l` tidligere i denne leksjonen.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Erstatt `<microphone card number>` med nummeret på mikrofonkortet ditt.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Deklarer samplingsfrekvensen som skal brukes til lydopptak og -avspilling, nedenfor. Det kan hende du må endre denne avhengig av maskinvaren du bruker.

    ```python
    rate = 48000 #48KHz
    ```

    Hvis du får feil om samplingsfrekvens når du kjører denne koden senere, endrer du denne verdien til `44100` eller `16000`. Jo høyere verdien er, desto bedre blir lydkvaliteten.

1. Opprett en ny funksjon med navnet `capture_audio`. Denne brukes til å ta opp lyd fra mikrofonen:

    ```python
    def capture_audio():
    ```

1. Legg til følgende inne i denne funksjonen for å ta opp lyden:

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    Denne koden åpner en lydinngangsstrøm ved hjelp av PyAudio-objektet. Denne strømmen tar opp lyd fra mikrofonen ved 16 kHz og lagrer den i buffere på 4096 byte.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Legg til følgende på slutten av denne funksjonen:

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    Denne koden oppretter en binær buffer og skriver all den innspilte lyden til den som en [WAV-fil](https://wikipedia.org/wiki/WAV). Dette er en standard måte å skrive ukomprimert lyd til en fil på. Deretter returneres denne bufferen.

1. Legg til følgende `play_audio` funksjon for å spille av lydbufferen:

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    Denne funksjonen åpner en ny lydstrøm, denne gangen for utdata – for å spille av lyden. Den bruker de samme innstillingene som inngangsstrømmen. Deretter åpnes bufferen som en wave-fil og skrives til utgangsstrømmen i blokker på 4096 byte, slik at lyden spilles av. Deretter lukkes strømmen.

1. Legg til følgende kode nedenfor `capture_audio` -funksjonen for å fortsette i en løkke til knappen trykkes inn. Når knappen trykkes inn, tas lyden opp og spilles deretter av.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Kjør koden. Trykk på knappen og snakk inn i mikrofonen. Slipp knappen når du er ferdig, så hører du opptaket.

    Det kan hende du får noen ALSA-feil når PyAudio-forekomsten opprettes. Dette skyldes konfigurasjonen på Pi-en for lydenheter du ikke har. Du kan ignorere disse feilene.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Hvis du får følgende feil:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    endrer du `rate` til enten 44100 eller 16000.

> 💁 Du finner denne koden i mappen [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Lydopptaksprogrammet ditt fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->