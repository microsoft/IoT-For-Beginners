# Nahrávanie zvuku – Raspberry Pi

V tejto časti lekcie napíšete kód na nahrávanie zvuku pomocou zariadenia Raspberry Pi. Nahrávanie zvuku sa bude ovládať tlačidlom.

## Hardvér

Raspberry Pi potrebuje tlačidlo na ovládanie nahrávania zvuku.

Použijete tlačidlo Grove. Ide o digitálny snímač, ktorý zapína alebo vypína signál. Tieto tlačidlá možno nastaviť tak, aby pri stlačení vysielali vysoký signál a keď nie sú stlačené, nízky signál, alebo aby pri stlačení vysielali nízky signál a keď nie sú stlačené, vysoký signál.

Ak ako mikrofón používate dosku ReSpeaker 2-Mics Pi HAT, tlačidlo nemusíte pripájať, pretože táto doska ho už má zabudované. Prejdite na ďalšiu časť.

### Pripojenie tlačidla

Tlačidlo možno pripojiť k základnej doske Grove.

#### Úloha – pripojenie tlačidla

![Tlačidlo Grove](../../../../../translated_images/sk/grove-button.a70cfbb809a85636.webp)

1. Jeden koniec kábla Grove zapojte do konektora na module tlačidla. Dá sa zapojiť iba jedným smerom.

1. Keď je Raspberry Pi vypnuté, pripojte druhý koniec kábla Grove k digitálnemu konektoru označenému **D5** na základnej doske Grove pripojenej k Pi. Tento konektor je druhý zľava v rade konektorov vedľa pinov GPIO.

![Tlačidlo Grove pripojené ku konektoru D5](../../../../../translated_images/sk/pi-button.c7a1a4f55943341c.webp)

## Nahrávanie zvuku

Zvuk z mikrofónu môžete nahrávať pomocou kódu v jazyku Python.

### Úloha – nahrávanie zvuku

1. Zapnite Pi a počkajte, kým sa spustí

1. Spustite VS Code priamo na Pi alebo sa pripojte pomocou rozšírenia Remote SSH.

1. Balík PyAudio Pip obsahuje funkcie na nahrávanie a prehrávanie zvuku. Tento balík závisí od niekoľkých zvukových knižníc, ktoré treba najskôr nainštalovať. Nainštalujte ich spustením nasledujúcich príkazov v termináli:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Nainštalujte balík PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Vytvorte nový priečinok s názvom `smart-timer` a pridajte doň súbor s názvom `app.py` .

1. Na začiatok tohto súboru pridajte nasledujúce importy:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Týmto sa importuje modul `pyaudio` , niekoľko štandardných modulov jazyka Python na prácu so súbormi wave a modul `grove.factory` na importovanie objektu `Factory` na vytvorenie triedy tlačidla.

1. Nižšie pridajte kód na vytvorenie tlačidla Grove.

    Ak používate dosku ReSpeaker 2-Mics Pi HAT, použite nasledujúci kód:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Týmto sa vytvorí tlačidlo na porte **D17**, , ku ktorému je pripojené tlačidlo na doske ReSpeaker 2-Mics Pi HAT. Toto tlačidlo je nastavené tak, aby pri stlačení vysielalo nízky signál.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Týmto sa vytvorí tlačidlo na porte **D5** , ktoré je nastavené tak, aby pri stlačení vysielalo vysoký signál.

1. Nižšie vytvorte inštanciu triedy PyAudio na spracovanie zvuku:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Deklarujte číslo hardvérovej karty pre mikrofón a reproduktor. Bude to číslo karty, ktoré ste zistili spustením príkazu `arecord -l` a príkazu `aplay -l` skôr v tejto lekcii.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Nahraďte `<microphone card number>` číslom karty mikrofónu.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Nižšie deklarujte vzorkovaciu frekvenciu, ktorá sa má použiť na nahrávanie a prehrávanie zvuku. V závislosti od používaného hardvéru možno bude potrebné túto hodnotu zmeniť.

    ```python
    rate = 48000 #48KHz
    ```

    Ak sa pri neskoršom spustení tohto kódu vyskytnú chyby vzorkovacej frekvencie, zmeňte túto hodnotu na `44100` alebo `16000`. Čím vyššia je hodnota, tým lepšia je kvalita zvuku.

1. Nižšie vytvorte novú funkciu s názvom `capture_audio`. Táto funkcia sa zavolá na nahrávanie zvuku z mikrofónu:

    ```python
    def capture_audio():
    ```

1. Do tejto funkcie pridajte nasledujúci kód na nahrávanie zvuku:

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

    Tento kód otvorí vstupný zvukový stream pomocou objektu PyAudio. Stream bude nahrávať zvuk z mikrofónu pri frekvencii 16 kHz a ukladať ho do vyrovnávacích pamätí s veľkosťou 4096 bajtov.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Na koniec tejto funkcie pridajte nasledujúci kód:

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

    Tento kód vytvorí binárnu vyrovnávaciu pamäť a zapíše do nej všetok nahratý zvuk ako súbor [WAV](https://wikipedia.org/wiki/WAV). Ide o štandardný spôsob zápisu nekomprimovaného zvuku do súboru. Táto vyrovnávacia pamäť sa potom vráti.

1. Pridajte nasledujúcu `play_audio` funkciu na prehratie zvukovej vyrovnávacej pamäte:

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

    Táto funkcia otvorí ďalší zvukový stream, tentoraz výstupný, na prehrávanie zvuku. Používa rovnaké nastavenia ako vstupný stream. Vyrovnávacia pamäť sa potom otvorí ako súbor wave a zvuk sa prehrá zápisom do výstupného streamu po 4096-bajtových blokoch. Stream sa následne zatvorí.

1. Pod funkciu `capture_audio` pridajte nasledujúci kód, ktorý bude čakať na stlačenie tlačidla. Po stlačení tlačidla sa zvuk nahrá a potom prehrá.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Spustite kód. Stlačte tlačidlo a hovorte do mikrofónu. Keď skončíte, tlačidlo uvoľnite a nahrávku budete počuť.

    Pri vytváraní inštancie PyAudio sa môžu zobraziť chyby ALSA. Spôsobuje ich konfigurácia zvukových zariadení v Pi, ktoré nemáte. Tieto chyby môžete ignorovať.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Ak sa zobrazí nasledujúca chyba:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    potom zmeňte `rate` na hodnotu 44100 alebo 16000.

> 💁 Tento kód nájdete v priečinku [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Program na nahrávanie zvuku úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->