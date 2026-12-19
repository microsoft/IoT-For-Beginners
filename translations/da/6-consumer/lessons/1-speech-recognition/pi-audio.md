# Optag lyd – Raspberry Pi

I denne del af lektionen skriver du kode til at optage lyd på din Raspberry Pi. Lydoptagelsen styres af en knap.

## Hardware

Raspberry Pi skal bruge en knap til at styre lydoptagelsen.

Den knap, du skal bruge, er en Grove-knap. Det er en digital sensor, der slår et signal til eller fra. Disse knapper kan konfigureres til at sende et højt signal, når der trykkes på knappen, og et lavt signal, når der ikke trykkes på den, eller et lavt signal, når der trykkes på den, og et højt signal, når der ikke trykkes på den.

Hvis du bruger en ReSpeaker 2-Mics Pi HAT som mikrofon, behøver du ikke tilslutte en knap, da denne HAT allerede har en indbygget. Gå videre til næste afsnit.

### Tilslut knappen

Knappen kan tilsluttes Grove-bundkortet.

#### Opgave – tilslut knappen

![En Grove-knap](../../../../../translated_images/da/grove-button.a70cfbb809a85636.webp)

1. Sæt den ene ende af et Grove-kabel i stikket på knapmodulet. Det kan kun sættes i på én måde.

1. Sluk Raspberry Pi, og tilslut den anden ende af Grove-kablet til det digitale stik mærket **D5** på Grove-bundkortet, der er tilsluttet Pi'en. Dette stik er det næstlængst til venstre i rækken af stik ved siden af GPIO-benene.

![Grove-knappen tilsluttet stik D5](../../../../../translated_images/da/pi-button.c7a1a4f55943341c.webp)

## Optag lyd

Du kan optage lyd fra mikrofonen ved hjælp af Python-kode.

### Opgave – optag lyd

1. Tænd Pi'en, og vent på, at den starter op

1. Start VS Code enten direkte på Pi'en, eller opret forbindelse via udvidelsen Remote SSH.

1. PyAudio Pip-pakken indeholder funktioner til at optage og afspille lyd. Denne pakke afhænger af nogle lydbiblioteker, der først skal installeres. Kør følgende kommandoer i terminalen for at installere dem:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Installer PyAudio Pip-pakken.

    ```sh
    pip3 install pyaudio
    ```

1. Opret en ny mappe med navnet `smart-timer` og tilføj en fil med navnet `app.py` i denne mappe.

1. Tilføj følgende imports øverst i denne fil:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Dette importerer `pyaudio` modulet, nogle standardmoduler i Python til håndtering af wave-filer samt `grove.factory` modulet til at importere en `Factory` til at oprette en knapklasse.

1. Tilføj nedenunder kode til at oprette en Grove-knap.

    Hvis du bruger ReSpeaker 2-Mics Pi HAT, skal du bruge følgende kode:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Dette opretter en knap på port **D17**, den port, som knappen på ReSpeaker 2-Mics Pi HAT er tilsluttet. Denne knap er indstillet til at sende et lavt signal, når der trykkes på den.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Dette opretter en knap på port **D5** som er indstillet til at sende et højt signal, når der trykkes på den.

1. Opret nedenunder en instans af PyAudio-klassen til at håndtere lyd:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Angiv hardwarens kortnummer for mikrofonen og højttaleren. Det er det kortnummer, du fandt ved at køre `arecord -l` og `aplay -l` tidligere i denne lektion.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Erstat `<microphone card number>` med kortnummeret for dine mikrofoner.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Angiv nedenunder den samplingsfrekvens, der skal bruges til lydoptagelse og -afspilning. Det kan være nødvendigt at ændre den afhængigt af den hardware, du bruger.

    ```python
    rate = 48000 #48KHz
    ```

    Hvis du får fejl om samplingsfrekvens, når du senere kører denne kode, skal du ændre værdien til `44100` eller `16000`. Jo højere værdien er, desto bedre er lydkvaliteten.

1. Opret nedenunder en ny funktion med navnet `capture_audio`. Denne funktion kaldes for at optage lyd fra mikrofonen:

    ```python
    def capture_audio():
    ```

1. Tilføj følgende i denne funktion for at optage lyden:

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

    Denne kode åbner en lydinputstrøm ved hjælp af PyAudio-objektet. Strømmen optager lyd fra mikrofonen ved 16 KHz og gemmer den i buffere på 4096 bytes.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Tilføj følgende til sidst i denne funktion:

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

    Denne kode opretter en binær buffer og skriver al den optagede lyd til den som en [WAV-fil](https://wikipedia.org/wiki/WAV). Dette er en standardmetode til at skrive ukomprimeret lyd til en fil. Bufferen returneres derefter.

1. Tilføj følgende `play_audio` funktion for at afspille lydbufferen:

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

    Denne funktion åbner en anden lydstrøm, denne gang til output, så lyden kan afspilles. Den bruger de samme indstillinger som inputstrømmen. Bufferen åbnes derefter som en wave-fil og skrives til outputstrømmen i bidder på 4096 bytes, mens lyden afspilles. Strømmen lukkes derefter.

1. Tilføj følgende kode nedenunder `capture_audio` funktionen for at fortsætte i en løkke, indtil der trykkes på knappen. Når der trykkes på knappen, optages lyden og afspilles derefter.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Kør koden. Tryk på knappen, og tal ind i mikrofonen. Slip knappen, når du er færdig, så hører du optagelsen.

    Du får muligvis nogle ALSA-fejl, når PyAudio-instansen oprettes. Det skyldes konfigurationen af lydenheder på Pi'en, som du ikke har. Du kan ignorere disse fejl.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Hvis du får følgende fejl:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    skal du ændre `rate` til enten 44100 eller 16000.

> 💁 Du kan finde denne kode i mappen [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Dit lydoptagelsesprogram virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->