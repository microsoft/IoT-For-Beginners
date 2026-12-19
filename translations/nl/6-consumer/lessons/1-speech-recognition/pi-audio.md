# Audio opnemen - Raspberry Pi

In dit deel van de les schrijf je code om audio op te nemen met je Raspberry Pi. De audio-opname wordt bediend met een knop.

## Hardware

De Raspberry Pi heeft een knop nodig om de audio-opname te bedienen.

De knop die je gaat gebruiken is een Grove-knop. Dit is een digitale sensor die een signaal aan- of uitzet. Deze knoppen kunnen zo worden ingesteld dat ze een hoog signaal geven wanneer de knop wordt ingedrukt en een laag signaal wanneer dat niet zo is, of een laag signaal wanneer de knop wordt ingedrukt en een hoog signaal wanneer dat niet zo is.

Als je een ReSpeaker 2-Mics Pi HAT als microfoon gebruikt, hoef je geen knop aan te sluiten, want deze HAT heeft er al een ingebouwd. Ga verder naar het volgende gedeelte.

### De knop aansluiten

De knop kan worden aangesloten op de Grove Base HAT.

#### Opdracht - de knop aansluiten

![Een Grove-knop](../../../../../translated_images/nl/grove-button.a70cfbb809a85636.webp)

1. Steek het ene uiteinde van een Grove-kabel in de aansluiting op de knopmodule. De kabel past er maar op één manier in.

1. Sluit terwijl de Raspberry Pi is uitgeschakeld het andere uiteinde van de Grove-kabel aan op de digitale aansluiting met de markering **D5** op de Grove Base HAT die op de Pi is aangesloten. Deze aansluiting is de tweede van links, in de rij aansluitingen naast de GPIO-pinnen.

![De Grove-knop aangesloten op aansluiting D5](../../../../../translated_images/nl/pi-button.c7a1a4f55943341c.webp)

## Audio opnemen

Je kunt audio opnemen met de microfoon door Python-code te gebruiken.

### Opdracht - audio opnemen

1. Zet de Pi aan en wacht tot deze is opgestart

1. Start VS Code rechtstreeks op de Pi of maak verbinding via de Remote SSH-extensie.

1. Het PyAudio Pip-pakket bevat functies om audio op te nemen en af te spelen. Dit pakket is afhankelijk van enkele audiobibliotheken die eerst moeten worden geïnstalleerd. Voer de volgende opdrachten uit in de terminal om deze te installeren:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Installeer het PyAudio Pip-pakket.

    ```sh
    pip3 install pyaudio
    ```

1. Maak een nieuwe map met de naam `smart-timer` en voeg een bestand met de naam `app.py` toe aan deze map.

1. Voeg de volgende imports bovenaan dit bestand toe:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Dit importeert de `pyaudio` module, enkele standaardmodules van Python om WAV-bestanden te verwerken, en de `grove.factory` module om een `Factory` te importeren en een knopklasse te maken.

1. Voeg hieronder code toe om een Grove-knop te maken.

    Gebruik de volgende code als je de ReSpeaker 2-Mics Pi HAT gebruikt:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Hiermee wordt een knop gemaakt op poort **D17**, de poort waarop de knop op de ReSpeaker 2-Mics Pi HAT is aangesloten. Deze knop is zo ingesteld dat hij een laag signaal verstuurt wanneer hij wordt ingedrukt.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Hiermee wordt een knop gemaakt op poort **D5** die zo is ingesteld dat hij een hoog signaal verstuurt wanneer hij wordt ingedrukt.

1. Maak hieronder een instantie van de PyAudio-klasse om audio te verwerken:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Geef het hardwarenummer op van de kaart voor de microfoon en de luidspreker. Dit is het nummer van de kaart dat je hebt gevonden door eerder in deze les `arecord -l` uit te voeren `aplay -l` .

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Vervang `<microphone card number>` door het nummer van je microfoonkaart.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Geef hieronder de samplefrequentie op die voor het opnemen en afspelen van audio moet worden gebruikt. Mogelijk moet je deze waarde aanpassen, afhankelijk van de hardware die je gebruikt.

    ```python
    rate = 48000 #48KHz
    ```

    Als je later bij het uitvoeren van deze code fouten over de samplefrequentie krijgt, wijzig deze waarde dan in `44100` of `16000`. Hoe hoger de waarde, hoe beter de geluidskwaliteit.

1. Maak hieronder een nieuwe functie met de naam `capture_audio`. Deze wordt aangeroepen om audio op te nemen met de microfoon:

    ```python
    def capture_audio():
    ```

1. Voeg in deze functie het volgende toe om audio op te nemen:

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

    Deze code opent een audio-invoerstroom met het PyAudio-object. Deze stroom neemt audio op met de microfoon op 16 kHz, in buffers van 4096 bytes.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Voeg het volgende toe aan het einde van deze functie:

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

    Deze code maakt een binaire buffer en schrijft alle opgenomen audio ernaar als een [WAV-bestand](https://wikipedia.org/wiki/WAV). Dit is een standaardmanier om niet-gecomprimeerde audio naar een bestand te schrijven. Deze buffer wordt vervolgens teruggegeven.

1. Voeg de volgende `play_audio` functie toe om de audiobuffer af te spelen:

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

    Deze functie opent een andere audiostroom, dit keer voor uitvoer, om de audio af te spelen. Dezelfde instellingen worden gebruikt als voor de invoerstroom. De buffer wordt vervolgens geopend als WAV-bestand en in stukken van 4096 bytes naar de uitvoerstroom geschreven, zodat de audio wordt afgespeeld. Daarna wordt de stroom gesloten.

1. Voeg de volgende code toe onder de `capture_audio` functie om te blijven herhalen totdat de knop wordt ingedrukt. Zodra de knop wordt ingedrukt, wordt de audio opgenomen en vervolgens afgespeeld.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Voer de code uit. Druk op de knop en spreek in de microfoon. Laat de knop los wanneer je klaar bent; je hoort dan de opname.

    Mogelijk krijg je enkele ALSA-fouten wanneer de PyAudio-instantie wordt aangemaakt. Dit komt door de configuratie van audioapparaten op de Pi die je niet hebt. Je kunt deze fouten negeren.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Als je de volgende fout krijgt:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    wijzig dan de `rate` in 44100 of 16000.

> 💁 Je vindt deze code in de map [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Je programma voor audio-opnamen werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->