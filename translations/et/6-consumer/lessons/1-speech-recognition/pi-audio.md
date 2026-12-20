# Heli salvestamine – Raspberry Pi

Selles tunni osas kirjutad koodi, et Raspberry Pi abil heli salvestada. Heli salvestamist juhitakse nupuga.

## Riistvara

Raspberry Pi vajab heli salvestamise juhtimiseks nuppu.

Kasutad Grove'i nuppu. See on digitaalne andur, mis lülitab signaali sisse või välja. Nuppe saab seadistada saatma vajutamisel kõrget signaali ja muul ajal madalat signaali või vajutamisel madalat ja muul ajal kõrget signaali.

Kui kasutad mikrofonina ReSpeaker 2-Mics Pi HAT-i, pole nuppu vaja ühendada, sest see HAT on juba nupuga varustatud. Jäta järgmise jaotise juurde.

### Nupu ühendamine

Nupu saab ühendada Grove'i baas-HAT-iga.

#### Ülesanne – nupu ühendamine

![Grove'i nupp](../../../../../translated_images/et/grove-button.a70cfbb809a85636.webp)

1. Ühenda Grove'i kaabli üks ots nupumooduli pesasse. Kaabli saab sisestada ainult ühtpidi.

1. Kui Raspberry Pi on välja lülitatud, ühenda Grove'i kaabli teine ots digitaalsesse pesasse, millel on märge **D5** Pi külge kinnitatud Grove Base HAT-il. See pesa on GPIO-viikude kõrval asuvas pesareas vasakult teine.

![Grove'i nupp ühendatuna pesasse D5](../../../../../translated_images/et/pi-button.c7a1a4f55943341c.webp)

## Heli salvestamine

Mikrofonist saab heli salvestada Pythoni koodiga.

### Ülesanne – heli salvestamine

1. Lülita Pi sisse ja oota, kuni see käivitub

1. Käivita VS Code otse Pi-s või loo ühendus Remote SSH laienduse kaudu.

1. PyAudio Pipi paketis on heli salvestamise ja taasesitamise funktsioonid. See pakett sõltub mõnest heliteegist, mis tuleb esmalt installida. Käivita nende installimiseks terminalis järgmised käsud:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Installi PyAudio Pipi pakett.

    ```sh
    pip3 install pyaudio
    ```

1. Loo uus kaust nimega `smart-timer` ja lisa sellesse kausta fail nimega `app.py` .

1. Lisa selle faili algusesse järgmised impordilaused:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    See impordib `pyaudio` mooduli, mõned Pythoni standardmoodulid WAV-failide käsitlemiseks ja `grove.factory` mooduli, et importida `Factory` nupuklassi loomiseks.

1. Lisa selle alla kood Grove'i nupu loomiseks.

    Kui kasutad ReSpeaker 2-Mics Pi HAT-i, kasuta järgmist koodi:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    See loob nupu pordile **D17**, mis on port, millega on ühendatud ReSpeaker 2-Mics Pi HAT-i nupp. Nupp on seadistatud vajutamisel madalat signaali saatma.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    See loob nupu pordile **D5** mis on seadistatud vajutamisel kõrget signaali saatma.

1. Loo selle alla PyAudio klassi eksemplar heli käsitlemiseks:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Määra mikrofoni ja kõlari riistvarakaardi number. Selle numbri leidsid selle tunni varasemas osas käsu `arecord -l` ja `aplay -l` käivitamisel.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Asenda `<microphone card number>` mikrofonikaardi numbriga.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Määra selle alla heli salvestamiseks ja taasesitamiseks kasutatav diskreetimissagedus. Olenevalt kasutatavast riistvarast võib olla vaja seda muuta.

    ```python
    rate = 48000 #48KHz
    ```

    Kui koodi hiljem käivitades ilmnevad diskreetimissageduse vead, muuda see väärtuseks `44100` või `16000`. Mida suurem väärtus, seda parem helikvaliteet.

1. Loo selle alla uus funktsioon nimega `capture_audio`. Seda kutsutakse mikrofonist heli salvestamiseks:

    ```python
    def capture_audio():
    ```

1. Lisa selle funktsiooni sisse heli salvestamiseks järgmine kood:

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

    See kood avab PyAudio objekti abil heli sisendvoo. Voog salvestab mikrofonist heli sagedusel 16 kHz ja salvestab selle 4096-baidistesse puhvritesse.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Lisa selle funktsiooni lõppu järgmine kood:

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

    See kood loob binaarpuhvri ja kirjutab kogu salvestatud heli sellesse [WAV-failina](https://wikipedia.org/wiki/WAV). See on standardne viis pakkimata heli faili kirjutamiseks. Seejärel tagastatakse puhver.

1. Lisa järgmine `play_audio` funktsioon helipuhvri taasesitamiseks:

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

    See funktsioon avab veel ühe helivoo, seekord väljundi jaoks, et heli esitada. See kasutab samu sätteid nagu sisendvoog. Seejärel avatakse puhver WAV-failina ja kirjutatakse heli esitamiseks 4096-baidiste tükkidena väljundvoogu. Lõpuks voog suletakse.

1. Lisa järgmine kood `capture_audio` funktsiooni alla, et käivitada tsükkel, kuni nuppu vajutatakse. Kui nuppu vajutatakse, salvestatakse heli ja esitatakse see seejärel ette.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Käivita kood. Vajuta nuppu ja räägi mikrofoni. Kui oled lõpetanud, vabasta nupp – kuuled oma salvestist.

    PyAudio eksemplari loomisel võib ilmneda mõningaid ALSA vigu. Need tulenevad Pi heliseadmete konfiguratsioonist seadmete jaoks, mida sul pole. Võid neid vigu eirata.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Kui ilmneb järgmine viga:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    muuda siis `rate` väärtuseks kas 44100 või 16000.

> 💁 Selle koodi leiad kaustast [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Sinu heli salvestamise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->