# Záznam zvuku – Raspberry Pi

V této části lekce napíšete kód pro záznam zvuku na Raspberry Pi. Záznam zvuku bude ovládán tlačítkem.

## Hardware

Raspberry Pi potřebuje tlačítko pro ovládání záznamu zvuku.

Použijete tlačítko Grove. Jedná se o digitální senzor, který zapíná nebo vypíná signál. Tato tlačítka lze nastavit tak, aby při stisknutí odesílala vysoký signál a při uvolnění nízký, nebo naopak nízký při stisknutí a vysoký při uvolnění.

Pokud jako mikrofon používáte ReSpeaker 2-Mics Pi HAT, tlačítko není třeba připojovat, protože tento HAT už jedno obsahuje. Přejděte k další části.

### Připojení tlačítka

Tlačítko lze připojit k základní desce Grove.

#### Úkol – připojte tlačítko

![Tlačítko Grove](../../../../../translated_images/cs/grove-button.a70cfbb809a85636.webp)

1. Zasuňte jeden konec kabelu Grove do konektoru na modulu tlačítka. Lze jej zasunout pouze jedním směrem.

1. Vypněte Raspberry Pi a připojte druhý konec kabelu Grove k digitálnímu konektoru označenému **D5** na základní desce Grove připojené k Pi. Tento konektor je druhý zleva v řadě konektorů vedle pinů GPIO.

![Tlačítko Grove připojené ke konektoru D5](../../../../../translated_images/cs/pi-button.c7a1a4f55943341c.webp)

## Záznam zvuku

Zvuk z mikrofonu můžete zaznamenávat pomocí kódu v Pythonu.

### Úkol – zaznamenejte zvuk

1. Zapněte Pi a počkejte, než se spustí

1. Spusťte VS Code přímo na Pi nebo se připojte pomocí rozšíření Remote SSH.

1. Balíček PyAudio pro Pip obsahuje funkce pro nahrávání a přehrávání zvuku. Tento balíček závisí na některých zvukových knihovnách, které je třeba nejprve nainstalovat. Nainstalujte je spuštěním následujících příkazů v terminálu:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Nainstalujte balíček PyAudio pro Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Vytvořte novou složku s názvem `smart-timer` a přidejte do ní soubor s názvem `app.py` .

1. Na začátek tohoto souboru přidejte následující importy:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Tím se importuje modul `pyaudio` , několik standardních modulů Pythonu pro práci se soubory wave a modul `grove.factory` pro import objektu `Factory` a vytvoření třídy tlačítka.

1. Pod tento kód přidejte kód pro vytvoření tlačítka Grove.

    Pokud používáte ReSpeaker 2-Mics Pi HAT, použijte následující kód:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Tím se vytvoří tlačítko na portu **D17**, , ke kterému je připojeno tlačítko na ReSpeaker 2-Mics Pi HAT. Toto tlačítko je nastaveno tak, aby při stisknutí odesílalo nízký signál.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Tím se vytvoří tlačítko na portu **D5** , které je nastaveno tak, aby při stisknutí odesílalo vysoký signál.

1. Pod tento kód vytvořte instanci třídy PyAudio pro práci se zvukem:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Deklarujte číslo hardwarové karty pro mikrofon a reproduktor. Bude to číslo karty, které jste zjistili spuštěním příkazu `arecord -l` a `aplay -l` dříve v této lekci.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Nahraďte `<microphone card number>` číslem karty mikrofonů.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Pod tento kód deklarujte vzorkovací frekvenci pro záznam a přehrávání zvuku. V závislosti na používaném hardwaru ji možná budete muset změnit.

    ```python
    rate = 48000 #48KHz
    ```

    Pokud se při pozdějším spuštění tohoto kódu objeví chyby vzorkovací frekvence, změňte tuto hodnotu na `44100` nebo `16000`. Čím vyšší je tato hodnota, tím lepší je kvalita zvuku.

1. Pod tento kód vytvořte novou funkci s názvem `capture_audio`. Tato funkce bude sloužit k záznamu zvuku z mikrofonu:

    ```python
    def capture_audio():
    ```

1. Do této funkce přidejte následující kód pro záznam zvuku:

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

    Tento kód otevře pomocí objektu PyAudio vstupní zvukový proud. Proud bude zaznamenávat zvuk z mikrofonu se vzorkovací frekvencí 16 kHz a ukládat jej do vyrovnávacích pamětí o velikosti 4096 bajtů.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Na konec této funkce přidejte následující kód:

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

    Tento kód vytvoří binární vyrovnávací paměť a zapíše do ní veškerý zaznamenaný zvuk jako soubor [WAV](https://wikipedia.org/wiki/WAV). Jde o standardní způsob zápisu nekomprimovaného zvuku do souboru. Tato vyrovnávací paměť se pak vrátí.

1. Přidejte následující `play_audio` funkci pro přehrání zvukové vyrovnávací paměti:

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

    Tato funkce otevře další zvukový proud, tentokrát výstupní, pro přehrávání zvuku. Používá stejné nastavení jako vstupní proud. Vyrovnávací paměť se pak otevře jako soubor wave a zapíše se do výstupního proudu po 4096 bajtech, čímž se zvuk přehraje. Proud se poté zavře.

1. Pod funkci `capture_audio` přidejte následující kód, který bude čekat na stisknutí tlačítka. Po jeho stisknutí se zaznamená zvuk a následně se přehraje.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Spusťte kód. Stiskněte tlačítko a mluvte do mikrofonu. Až budete hotovi, tlačítko uvolněte a uslyšíte nahrávku.

    Při vytváření instance PyAudio se mohou zobrazit chyby ALSA. Způsobuje je konfigurace zvukových zařízení v Pi pro zařízení, která nemáte. Tyto chyby můžete ignorovat.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Pokud se zobrazí následující chyba:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    změňte hodnotu `rate` na 44100 nebo 16000.

> 💁 Tento kód najdete ve složce [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Váš program pro záznam zvuku úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->