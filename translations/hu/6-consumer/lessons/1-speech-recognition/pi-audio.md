# Hang rögzítése – Raspberry Pi

A lecke ezen részében kódot írsz a Raspberry Pi-n történő hangrögzítéshez. A hangrögzítést egy gomb vezérli.

## Hardver

A Raspberry Pihez szükség van egy gombra, amely vezérli a hang rögzítését.

A használni kívánt gomb egy Grove gomb. Ez egy digitális érzékelő, amely be- vagy kikapcsol egy jelet. Ezek a gombok beállíthatók úgy, hogy lenyomáskor magas, felengedett állapotban pedig alacsony jelet küldjenek, vagy lenyomáskor alacsonyat, felengedett állapotban pedig magasat.

Ha mikrofonként ReSpeaker 2-Mics Pi HAT-et használsz, nem kell gombot csatlakoztatnod, mert ez a HAT már tartalmaz egyet. Ugorj a következő szakaszra.

### A gomb csatlakoztatása

A gomb a Grove Base HAT-hez csatlakoztatható.

#### Feladat – a gomb csatlakoztatása

![Egy Grove gomb](../../../../../translated_images/hu/grove-button.a70cfbb809a85636.webp)

1. Dugd be egy Grove-kábel egyik végét a gombmodul aljzatába. Csak egy irányban illeszkedik.

1. Kikapcsolt Raspberry Pi mellett csatlakoztasd a Grove-kábel másik végét a jelölésű digitális aljzatba **D5** a Pihez csatlakoztatott Grove Base HAT-en. Ez az aljzat balról a második, a GPIO-tüskék melletti aljzatsorban.

![A D5 aljzathoz csatlakoztatott Grove gomb](../../../../../translated_images/hu/pi-button.c7a1a4f55943341c.webp)

## Hang rögzítése

Python-kóddal rögzíthetsz hangot a mikrofonból.

### Feladat – hang rögzítése

1. Kapcsold be a Pi-t, és várd meg, amíg elindul

1. Indítsd el a VS Code-ot közvetlenül a Pi-n, vagy csatlakozz a Remote SSH bővítményen keresztül.

1. A PyAudio Pip-csomag hang rögzítésére és lejátszására szolgáló függvényeket tartalmaz. Ez a csomag néhány hangkönyvtártól függ, amelyeket először telepíteni kell. Futtasd a következő parancsokat a terminálban ezek telepítéséhez:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Telepítsd a PyAudio Pip-csomagot.

    ```sh
    pip3 install pyaudio
    ```

1. Hozz létre egy új mappát `smart-timer` és adj hozzá egy ilyen nevű fájlt `app.py` ebbe a mappába.

1. Add hozzá a következő importokat a fájl elejéhez:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Ez importálja a `pyaudio` modult, néhány szabványos Python-modult a wave-fájlok kezeléséhez, valamint a `grove.factory` modult, amellyel importál egy `Factory` modult egy gombosztály létrehozásához.

1. Ez alatt adj hozzá kódot egy Grove gomb létrehozásához.

    Ha ReSpeaker 2-Mics Pi HAT-et használsz, használd a következő kódot:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Ezzel egy gombot hoz létre a **D17**, porton, amelyhez a ReSpeaker 2-Mics Pi HAT gombja csatlakozik. Ez a gomb lenyomáskor alacsony jelet küld.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Ezzel egy gombot hoz létre a **D5** porton; a gomb úgy van beállítva, hogy lenyomáskor magas jelet küldjön.

1. Ez alatt hozz létre egy példányt a PyAudio osztályból a hang kezeléséhez:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Add meg a mikrofon és a hangszóró hardverkártyájának számát. Ez annak a kártyának a száma, amelyet a `arecord -l` és a `aplay -l` parancs korábbi, a lecke során történő futtatásával találtál meg.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Cseréld le a `<microphone card number>` értéket a mikrofonkártyád számával.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Ez alatt add meg a hangrögzítéshez és -lejátszáshoz használandó mintavételi frekvenciát. Ezt a használt hardvertől függően módosítanod kellhet.

    ```python
    rate = 48000 #48KHz
    ```

    Ha a kód későbbi futtatásakor mintavételifrekvencia-hibákat kapsz, módosítsd ezt az értéket erre: `44100` vagy erre: `16000`. Minél nagyobb az érték, annál jobb a hangminőség.

1. Ez alatt hozz létre egy új, `capture_audio`nevű függvényt. Ezt a mikrofonból történő hangrögzítésre fogja meghívni:

    ```python
    def capture_audio():
    ```

1. A hang rögzítéséhez add hozzá a következőket a függvényen belül:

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

    Ez a kód a PyAudio objektummal megnyit egy hangbemeneti adatfolyamot. Ez az adatfolyam 16 kHz-en rögzíti a mikrofon hangját, 4096 bájt méretű pufferekben.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Add hozzá a következőket a függvény végéhez:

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

    Ez a kód létrehoz egy bináris puffert, és az összes rögzített hangot ebbe írja, [WAV-fájlként](https://wikipedia.org/wiki/WAV). Ez a tömörítetlen hang fájlba írásának szabványos módja. Ezt a puffert adja vissza.

1. Add hozzá a következő `play_audio` függvényt a hangpuffer lejátszásához:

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

    Ez a függvény egy másik hangadatfolyamot nyit meg, ezúttal kimenetként – a hang lejátszásához. Ugyanazokat a beállításokat használja, mint a bemeneti adatfolyam. Ezután a puffert wave-fájlként nyitja meg, és 4096 bájtos darabokban írja a kimeneti adatfolyamba, lejátszva a hangot. Ezután bezárja az adatfolyamot.

1. Add hozzá a következő kódot a `capture_audio` függvény alá, hogy a gomb megnyomásáig ismétlődjön. A gomb megnyomásakor rögzíti, majd lejátsza a hangot.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Futtasd a kódot. Nyomd meg a gombot, és beszélj a mikrofonba. Amikor végeztél, engedd fel a gombot, és hallani fogod a felvételt.

    A PyAudio példány létrehozásakor néhány ALSA-hibaüzenetet kaphatsz. Ezek oka a Pi olyan hangkészülékekre vonatkozó konfigurációja, amelyekkel nem rendelkezel. Ezeket a hibákat figyelmen kívül hagyhatod.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Ha a következő hibaüzenetet kapod:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    akkor módosítsd a `rate` értéket 44100-re vagy 16000-re.

> 💁 Ezt a kódot itt találod: [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) mappában.

😀 Sikeresen elkészítetted a hangrögzítő programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->