# Äänen tallentaminen – Raspberry Pi

Tässä oppitunnin osassa kirjoitat koodia äänen tallentamiseen Raspberry Pi -laitteellasi. Äänen tallennusta ohjataan painikkeella.

## Laitteisto

Raspberry Pi tarvitsee painikkeen äänen tallennuksen ohjaamiseen.

Käytät Grove-painiketta. Se on digitaalinen anturi, joka kytkee signaalin päälle tai pois päältä. Painikkeet voidaan määrittää lähettämään korkea signaali, kun painiketta painetaan, ja matala signaali, kun sitä ei paineta, tai matala signaali painettaessa ja korkea signaali, kun painiketta ei paineta.

Jos käytät mikrofonina ReSpeaker 2-Mics Pi HAT -korttia, painiketta ei tarvitse liittää, sillä kortissa on jo painike. Siirry seuraavaan osioon.

### Liitä painike

Painikkeen voi liittää Grove-peruskorttiin.

#### Tehtävä – liitä painike

![Grove-painike](../../../../../translated_images/fi/grove-button.a70cfbb809a85636.webp)

1. Liitä Grove-kaapelin toinen pää painikemoduulin liitäntään. Kaapeli sopii siihen vain yhdellä tavalla.

1. Kun Raspberry Pi on sammutettuna, liitä Grove-kaapelin toinen pää digitaaliseen liitäntään, jonka merkintä on **D5** Pi-laitteeseen liitetyssä Grove Base -kortissa. Tämä liitäntä on vasemmalta katsottuna toinen, GPIO-nastojen vieressä olevalla liitäntärivillä.

![Grove-painike liitettynä D5-liitäntään](../../../../../translated_images/fi/pi-button.c7a1a4f55943341c.webp)

## Äänen tallentaminen

Voit tallentaa ääntä mikrofonista Python-koodin avulla.

### Tehtävä – tallenna ääntä

1. Käynnistä Pi ja odota, että se käynnistyy

1. Käynnistä VS Code suoraan Pi-laitteessa tai muodosta yhteys Remote SSH -laajennuksen kautta.

1. PyAudio Pip -paketti sisältää toimintoja äänen tallentamiseen ja toistamiseen. Tämä paketti tarvitsee joitakin äänikirjastoja, jotka on asennettava ensin. Asenna ne suorittamalla seuraavat komennot päätteessä:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Asenna PyAudio Pip -paketti.

    ```sh
    pip3 install pyaudio
    ```

1. Luo uusi kansio nimeltä `smart-timer` ja lisää siihen tiedosto nimeltä `app.py` tähän kansioon.

1. Lisää tämän tiedoston alkuun seuraavat import-lauseet:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Tämä tuo käyttöön `pyaudio` moduulin, joitakin Pythonin vakiomoduuleja WAV-tiedostojen käsittelyyn sekä `grove.factory` moduulin, jolla tuodaan käyttöön `Factory` painikeluokan luomista varten.

1. Lisää tämän alle koodi Grove-painikkeen luomista varten.

    Jos käytät ReSpeaker 2-Mics Pi HAT -korttia, käytä seuraavaa koodia:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Tämä luo painikkeen porttiin **D17**, eli porttiin, johon ReSpeaker 2-Mics Pi HAT -kortin painike on liitetty. Painike on määritetty lähettämään matala signaali, kun sitä painetaan.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Tämä luo painikkeen porttiin **D5** ja määrittää sen lähettämään korkean signaalin painettaessa.

1. Luo tämän alle PyAudio-luokan ilmentymä äänen käsittelyä varten:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Määritä mikrofonin ja kaiuttimen laitteistokortin numero. Tämä on sen kortin numero, jonka sait suorittamalla `arecord -l` ja `aplay -l` aiemmin tässä oppitunnissa.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Korvaa `<microphone card number>` mikrofonikorttisi numerolla.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Määritä tämän alle äänen tallennuksessa ja toistossa käytettävä näytteenottotaajuus. Tätä arvoa voi joutua muuttamaan käyttämäsi laitteiston mukaan.

    ```python
    rate = 48000 #48KHz
    ```

    Jos saat myöhemmin tätä koodia suorittaessasi näytteenottotaajuusvirheitä, muuta arvoksi `44100` tai `16000`. Mitä suurempi arvo, sitä parempi äänenlaatu.

1. Luo tämän alle uusi funktio nimeltä `capture_audio`. Sitä kutsutaan äänen tallentamiseen mikrofonista:

    ```python
    def capture_audio():
    ```

1. Lisää tämän funktion sisään seuraava koodi äänen tallentamista varten:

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

    Tämä koodi avaa PyAudio-olion avulla äänen sisäänmenovirran. Virta tallentaa mikrofonista ääntä 16 kHz:n taajuudella ja tallentaa sen 4096 tavun kokoisiin puskureihin.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Lisää seuraava koodi tämän funktion loppuun:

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

    Tämä koodi luo binääripuskurin ja kirjoittaa siihen kaiken tallennetun äänen [WAV-tiedostona](https://wikipedia.org/wiki/WAV). Tämä on vakiotapa kirjoittaa pakkaamatonta ääntä tiedostoon. Puskuri palautetaan tämän jälkeen.

1. Lisää seuraava `play_audio` funktio äänipuskurin toistamista varten:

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

    Tämä funktio avaa toisen äänivirran, tällä kertaa ulostuloa varten eli äänen toistamiseen. Se käyttää samoja asetuksia kuin sisäänmenovirta. Puskuri avataan sitten WAV-tiedostona, ja sen sisältö kirjoitetaan ulostulovirtaan 4096 tavun paloissa äänen toistamiseksi. Lopuksi virta suljetaan.

1. Lisää seuraava koodi `capture_audio` funktion alle. Se muodostaa silmukan, joka jatkuu, kunnes painiketta painetaan. Kun painiketta painetaan, ääni tallennetaan ja toistetaan.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Suorita koodi. Paina painiketta ja puhu mikrofoniin. Kun olet valmis, vapauta painike, niin kuulet tallenteen.

    PyAudio-ilmentymää luotaessa saattaa tulla ALSA-virheitä. Ne johtuvat Pi-laitteen äänilaitteiden määrityksistä, eikä sinulla ole kyseisiä laitteita. Voit ohittaa nämä virheet.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Jos saat seuraavan virheen:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    muuta sitten `rate` arvoksi joko 44100 tai 16000.

> 💁 Löydät tämän koodin kansiosta [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) -kansio.

😀 Äänentallennusohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->