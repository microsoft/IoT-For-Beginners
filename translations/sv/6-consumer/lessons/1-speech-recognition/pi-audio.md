# Spela in ljud – Raspberry Pi

I den här delen av lektionen skriver du kod för att spela in ljud på din Raspberry Pi. Ljudinspelningen styrs med en knapp.

## Hårdvara

Raspberry Pi behöver en knapp för att styra ljudinspelningen.

Knappen du ska använda är en Grove-knapp. Det här är en digital sensor som slår på eller av en signal. Knapparna kan konfigureras så att de skickar en hög signal när knappen trycks ned och en låg signal när den inte är nedtryckt, eller en låg signal när den trycks ned och en hög signal när den inte är nedtryckt.

Om du använder en ReSpeaker 2-Mics Pi HAT som mikrofon behöver du inte ansluta någon knapp, eftersom en sådan redan är monterad på HAT-kortet. Hoppa vidare till nästa avsnitt.

### Anslut knappen

Knappen kan anslutas till Grove Base HAT.

#### Uppgift – anslut knappen

![En Grove-knapp](../../../../../translated_images/sv/grove-button.a70cfbb809a85636.webp)

1. Sätt i ena änden av en Grove-kabel i uttaget på knappmodulen. Den går bara att sätta i åt ett håll.

1. Stäng av Raspberry Pi och anslut den andra änden av Grove-kabeln till det digitala uttaget märkt **D5** på Grove Base HAT-kortet som är anslutet till Pi. Det här uttaget är det näst längst till vänster i raden med uttag bredvid GPIO-stiften.

![Grove-knappen ansluten till uttag D5](../../../../../translated_images/sv/pi-button.c7a1a4f55943341c.webp)

## Spela in ljud

Du kan spela in ljud från mikrofonen med Python-kod.

### Uppgift – spela in ljud

1. Starta Pi och vänta tills den har startat

1. Starta VS Code, antingen direkt på Pi eller genom att ansluta via tillägget Remote SSH.

1. Pip-paketet PyAudio innehåller funktioner för att spela in och spela upp ljud. Paketet är beroende av vissa ljudbibliotek som först måste installeras. Kör följande kommandon i terminalen för att installera dem:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Installera Pip-paketet PyAudio.

    ```sh
    pip3 install pyaudio
    ```

1. Skapa en ny mapp som heter `smart-timer` och lägg till en fil som heter `app.py` i den här mappen.

1. Lägg till följande importer längst upp i filen:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Det här importerar `pyaudio` -modulen, några vanliga Python-moduler för att hantera wave-filer samt modulen `grove.factory` för att importera en `Factory` och skapa en knappklass.

1. Lägg till kod nedanför för att skapa en Grove-knapp.

    Om du använder en ReSpeaker 2-Mics Pi HAT ska du använda följande kod:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Det här skapar en knapp på port **D17**, porten som knappen på ReSpeaker 2-Mics Pi HAT är ansluten till. Knappen är inställd på att skicka en låg signal när den trycks ned.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Det här skapar en knapp på port **D5** som är inställd på att skicka en hög signal när den trycks ned.

1. Skapa därefter en instans av PyAudio-klassen för att hantera ljud:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Ange hårdvarukortets nummer för mikrofonen och högtalaren. Det är numret på kortet som du hittade genom att köra `arecord -l` och `aplay -l` tidigare i lektionen.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Ersätt `<microphone card number>` med numret på mikrofonkortet.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Ange därefter samplingsfrekvensen som ska användas för ljudinspelning och uppspelning. Du kan behöva ändra den beroende på vilken maskinvara du använder.

    ```python
    rate = 48000 #48KHz
    ```

    Om du får fel om samplingsfrekvensen när du kör koden senare ändrar du värdet till `44100` eller `16000`. Ju högre värde, desto bättre ljudkvalitet.

1. Skapa därefter en ny funktion som heter `capture_audio`. Den anropas för att spela in ljud från mikrofonen:

    ```python
    def capture_audio():
    ```

1. Lägg till följande i funktionen för att spela in ljudet:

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

    Den här koden öppnar en ljudingångsström med PyAudio-objektet. Strömmen spelar in ljud från mikrofonen vid 16 kHz och samlar in det i buffertar på 4096 byte.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Lägg till följande i slutet av funktionen:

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

    Den här koden skapar en binär buffert och skriver allt inspelat ljud till den som en [WAV-fil](https://wikipedia.org/wiki/WAV). Det här är ett standardformat för att skriva okomprimerat ljud till en fil. Bufferten returneras sedan.

1. Lägg till följande `play_audio` funktion för att spela upp ljudbufferten:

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

    Den här funktionen öppnar en ny ljudström, den här gången för utdata – för att spela upp ljudet. Den använder samma inställningar som ingångsströmmen. Bufferten öppnas sedan som en wave-fil och skrivs till utdataströmmen i block på 4096 byte, så att ljudet spelas upp. Därefter stängs strömmen.

1. Lägg till följande kod nedanför `capture_audio` -funktionen för att loopa tills knappen trycks ned. När knappen trycks ned spelas ljudet in och spelas sedan upp.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Kör koden. Tryck på knappen och prata in i mikrofonen. Släpp knappen när du är klar så hör du inspelningen.

    Du kan få vissa ALSA-fel när PyAudio-instansen skapas. Det beror på konfigurationen av ljudenheter på Pi som du inte har. Du kan ignorera felen.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Om du får följande fel:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    ändrar du `rate` till antingen 44100 eller 16000.

> 💁 Du hittar den här koden i mappen [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Ditt program för ljudinspelning fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->