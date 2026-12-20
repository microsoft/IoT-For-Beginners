# Przechwytywanie dźwięku — Raspberry Pi

W tej części lekcji napiszesz kod do przechwytywania dźwięku na Raspberry Pi. Przechwytywanie dźwięku będzie sterowane przyciskiem.

## Sprzęt

Do sterowania przechwytywaniem dźwięku Raspberry Pi potrzebuje przycisku.

Użyjesz przycisku Grove. Jest to czujnik cyfrowy, który włącza lub wyłącza sygnał. Przyciski te można skonfigurować tak, aby wysyłały sygnał wysoki po naciśnięciu i niski, gdy nie są naciśnięte, albo sygnał niski po naciśnięciu i wysoki, gdy nie są naciśnięte.

Jeśli używasz ReSpeaker 2-Mics Pi HAT jako mikrofonu, nie musisz podłączać przycisku, ponieważ ten HAT ma już wbudowany przycisk. Przejdź do następnej sekcji.

### Podłącz przycisk

Przycisk można podłączyć do nakładki bazowej Grove.

#### Zadanie — podłącz przycisk

![Przycisk Grove](../../../../../translated_images/pl/grove-button.a70cfbb809a85636.webp)

1. Włóż jeden koniec przewodu Grove do gniazda w module przycisku. Można go włożyć tylko w jeden sposób.

1. Gdy Raspberry Pi jest wyłączone, podłącz drugi koniec przewodu Grove do gniazda cyfrowego oznaczonego **D5** na nakładce Grove Base podłączonej do Pi. To drugie gniazdo od lewej w rzędzie gniazd obok pinów GPIO.

![Przycisk Grove podłączony do gniazda D5](../../../../../translated_images/pl/pi-button.c7a1a4f55943341c.webp)

## Przechwytywanie dźwięku

Dźwięk z mikrofonu można przechwytywać za pomocą kodu w Pythonie.

### Zadanie — przechwyć dźwięk

1. Włącz Pi i poczekaj na uruchomienie systemu

1. Uruchom VS Code bezpośrednio na Pi albo połącz się za pomocą rozszerzenia Remote SSH.

1. Pakiet PyAudio Pip zawiera funkcje do nagrywania i odtwarzania dźwięku. Zależy on od bibliotek audio, które trzeba najpierw zainstalować. Uruchom w terminalu następujące polecenia, aby je zainstalować:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Zainstaluj pakiet PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Utwórz nowy folder o nazwie `smart-timer` i dodaj do niego plik o nazwie `app.py` .

1. Dodaj następujące instrukcje importu na początku tego pliku:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Importuje to moduł `pyaudio` moduł, kilka standardowych modułów Pythona do obsługi plików wave oraz moduł `grove.factory` do zaimportowania `Factory` w celu utworzenia klasy przycisku.

1. Poniżej dodaj kod tworzący przycisk Grove.

    Jeśli używasz ReSpeaker 2-Mics Pi HAT, użyj następującego kodu:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Tworzy on przycisk na porcie **D17**, czyli porcie, do którego podłączony jest przycisk w ReSpeaker 2-Mics Pi HAT. Przycisk ten skonfigurowano tak, aby po naciśnięciu wysyłał sygnał niski.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Tworzy on przycisk na porcie **D5** skonfigurowany tak, aby po naciśnięciu wysyłał sygnał wysoki.

1. Poniżej utwórz instancję klasy PyAudio do obsługi dźwięku:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Zadeklaruj numer karty sprzętowej mikrofonu i głośnika. Będzie to numer karty znaleziony po uruchomieniu polecenia `arecord -l` oraz `aplay -l` wcześniej w tej lekcji.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Zastąp `<microphone card number>` numerem karty mikrofonu.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Poniżej zadeklaruj częstotliwość próbkowania używaną do przechwytywania i odtwarzania dźwięku. Może być konieczna jej zmiana w zależności od używanego sprzętu.

    ```python
    rate = 48000 #48KHz
    ```

    Jeśli podczas późniejszego uruchamiania tego kodu wystąpią błędy częstotliwości próbkowania, zmień tę wartość na `44100` lub `16000`. Im wyższa wartość, tym lepsza jakość dźwięku.

1. Poniżej utwórz nową funkcję o nazwie `capture_audio`. Będzie ona wywoływana do przechwytywania dźwięku z mikrofonu:

    ```python
    def capture_audio():
    ```

1. Wewnątrz tej funkcji dodaj poniższy kod, aby przechwytywać dźwięk:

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

    Ten kod otwiera strumień wejściowy audio za pomocą obiektu PyAudio. Strumień będzie przechwytywał dźwięk z mikrofonu z częstotliwością 16 kHz, zapisując go w buforach o rozmiarze 4096 bajtów.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Dodaj poniższy kod na końcu tej funkcji:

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

    Ten kod tworzy bufor binarny i zapisuje w nim cały przechwycony dźwięk jako plik [WAV](https://wikipedia.org/wiki/WAV). Jest to standardowy sposób zapisywania nieskompresowanego dźwięku w pliku. Następnie ten bufor jest zwracany.

1. Dodaj poniższą `play_audio` funkcję, aby odtworzyć bufor dźwięku:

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

    Ta funkcja otwiera kolejny strumień audio, tym razem wyjściowy — do odtwarzania dźwięku. Używa tych samych ustawień co strumień wejściowy. Bufor jest następnie otwierany jako plik wave i zapisywany do strumienia wyjściowego w porcjach po 4096 bajtów, co powoduje odtwarzanie dźwięku. Następnie strumień zostaje zamknięty.

1. Dodaj poniższy kod pod funkcją `capture_audio` aby w pętli czekać na naciśnięcie przycisku. Po naciśnięciu przycisku dźwięk zostanie przechwycony, a następnie odtworzony.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Uruchom kod. Naciśnij przycisk i mów do mikrofonu. Gdy skończysz, zwolnij przycisk, a usłyszysz nagranie.

    Podczas tworzenia instancji PyAudio mogą pojawić się błędy ALSA. Wynikają one z konfiguracji urządzeń audio na Pi, których nie masz. Możesz je zignorować.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Jeśli pojawi się następujący błąd:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    zmień wartość `rate` na 44100 lub 16000.

> 💁 Ten kod znajdziesz w folderze [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Program do nagrywania dźwięku działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->