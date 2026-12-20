# Garso įrašymas – Raspberry Pi

Šioje pamokos dalyje parašysite kodą garsui įrašyti Raspberry Pi. Garso įrašymą valdys mygtukas.

## Aparatinė įranga

Raspberry Pi reikia mygtuko garso įrašymui valdyti.

Naudosite Grove mygtuką. Tai skaitmeninis jutiklis, kuris įjungia arba išjungia signalą. Šiuos mygtukus galima sukonfigūruoti taip, kad paspaudus būtų siunčiamas aukštas signalas, o nepaspaudus – žemas, arba paspaudus – žemas, o nepaspaudus – aukštas.

Jei kaip mikrofoną naudojate ReSpeaker 2-Mics Pi HAT, mygtuko prijungti nereikia, nes šiame HAT jau yra įmontuotas mygtukas. Pereikite prie kito skyriaus.

### Prijunkite mygtuką

Mygtuką galima prijungti prie Grove pagrindo HAT.

#### Užduotis – prijunkite mygtuką

![Grove mygtukas](../../../../../translated_images/lt/grove-button.a70cfbb809a85636.webp)

1. Vieną Grove kabelio galą įkiškite į mygtuko modulio lizdą. Jį galima įkišti tik viena kryptimi.

1. Išjungę Raspberry Pi, kitą Grove kabelio galą prijunkite prie skaitmeninio lizdo, pažymėto **D5** Grove Base HAT, prijungto prie Pi. Šis lizdas yra antras iš kairės, lizdų eilėje šalia GPIO kontaktų.

![Grove mygtukas, prijungtas prie D5 lizdo](../../../../../translated_images/lt/pi-button.c7a1a4f55943341c.webp)

## Garso įrašymas

Garsą iš mikrofono galite įrašyti Python kodu.

### Užduotis – įrašykite garsą

1. Įjunkite Pi ir palaukite, kol jis pasileis

1. Paleiskite VS Code tiesiogiai Pi arba prisijunkite naudodami Remote SSH plėtinį.

1. PyAudio Pip pakete yra garso įrašymo ir atkūrimo funkcijų. Šis paketas priklauso nuo kelių garso bibliotekų, kurias pirmiausia reikia įdiegti. Paleiskite terminale šias komandas, kad jas įdiegtumėte:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Įdiekite PyAudio Pip paketą.

    ```sh
    pip3 install pyaudio
    ```

1. Sukurkite naują aplanką pavadinimu `smart-timer` ir į šį aplanką įtraukite failą pavadinimu `app.py` .

1. Šio failo viršuje pridėkite šias importavimo eilutes:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Tai importuoja `pyaudio` modulį, kelis standartinius Python modulius WAV failams tvarkyti ir `grove.factory` modulį, kad būtų galima importuoti `Factory` ir sukurti mygtuko klasę.

1. Po juo pridėkite kodą Grove mygtukui sukurti.

    Jei naudojate ReSpeaker 2-Mics Pi HAT, naudokite šį kodą:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Taip sukuriamas mygtukas prievade **D17**, prie kurio prijungtas ReSpeaker 2-Mics Pi HAT mygtukas. Šis mygtukas sukonfigūruotas siųsti žemą signalą, kai paspaudžiamas.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Taip sukuriamas mygtukas prievade **D5** sukonfigūruotas siųsti aukštą signalą, kai paspaudžiamas.

1. Po juo sukurkite PyAudio klasės egzempliorių garsui apdoroti:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Nurodykite mikrofono ir garsiakalbio aparatinės įrangos plokštės numerį. Tai bus numeris plokštės, kurį anksčiau šioje pamokoje radote paleidę `arecord -l` ir `aplay -l` anksčiau šioje pamokoje.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Pakeiskite `<microphone card number>` mikrofono plokštės numeriu.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Po juo nurodykite garso įrašymo ir atkūrimo diskretizavimo dažnį. Jį gali reikėti pakeisti, atsižvelgiant į naudojamą aparatinę įrangą.

    ```python
    rate = 48000 #48KHz
    ```

    Jei vėliau paleidę šį kodą gausite diskretizavimo dažnio klaidų, pakeiskite šią reikšmę į `44100` arba `16000`. Kuo didesnė reikšmė, tuo geresnė garso kokybė.

1. Po juo sukurkite naują funkciją, pavadintą `capture_audio`. Ji bus iškviesta garsui iš mikrofono įrašyti:

    ```python
    def capture_audio():
    ```

1. Šios funkcijos viduje pridėkite toliau pateiktą kodą garsui įrašyti:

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

    Šis kodas naudodamas PyAudio objektą atidaro garso įvesties srautą. Šis srautas įrašys garsą iš mikrofono 16 kHz dažniu, įrašydamas jį į 4096 baitų dydžio buferius.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Šios funkcijos pabaigoje pridėkite:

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

    Šis kodas sukuria dvejetainį buferį ir įrašo į jį visą užfiksuotą garsą kaip [WAV failą](https://wikipedia.org/wiki/WAV). Tai įprastas būdas įrašyti nesuspaustą garsą į failą. Tada šis buferis grąžinamas.

1. Pridėkite toliau pateiktą `play_audio` funkciją, kad būtų atkuriamas garso buferis:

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

    Ši funkcija atidaro kitą garso srautą – šįkart išvesties, kad būtų galima atkurti garsą. Ji naudoja tuos pačius nustatymus kaip ir įvesties srautas. Tada buferis atidaromas kaip WAV failas ir įrašomas į išvesties srautą 4096 baitų dalimis, atkuriant garsą. Tada srautas uždaromas.

1. Po `capture_audio` funkcija pridėkite toliau pateiktą kodą, kad būtų kartojama tol, kol paspaudžiamas mygtukas. Paspaudus mygtuką, garsas įrašomas ir tada atkuriamas.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Paleiskite kodą. Paspauskite mygtuką ir kalbėkite į mikrofoną. Baigę atleiskite mygtuką ir išgirsite įrašą.

    Kuriant PyAudio egzempliorių gali būti pateikta ALSA klaidų. Taip nutinka dėl Pi garso įrenginių konfigūracijos, nors šių įrenginių neturite. Šių klaidų galite nepaisyti.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Jei gaunate šią klaidą:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    pakeiskite `rate` į 44100 arba 16000.

> 💁 Šį kodą rasite [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) aplanke.

😀 Garso įrašymo programa sėkmingai parengta!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->