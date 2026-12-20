# ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವುದು - Raspberry Pi

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Raspberry Pi ನಲ್ಲಿ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲು ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ. ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವಿಕೆಯನ್ನು ಒಂದು ಬಟನ್ ನಿಯಂತ್ರಿಸುತ್ತದೆ.

## ಹಾರ್ಡ್‌ವೇರ್

ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವಿಕೆಯನ್ನು ನಿಯಂತ್ರಿಸಲು Raspberry Pi ಗೆ ಒಂದು ಬಟನ್ ಅಗತ್ಯವಿದೆ.

ನೀವು ಬಳಸುವ ಬಟನ್ Grove ಬಟನ್. ಇದು ಸಿಗ್ನಲ್ ಅನ್ನು ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡುವ ಡಿಜಿಟಲ್ ಸೆನ್ಸರ್ ಆಗಿದೆ. ಬಟನ್ ಒತ್ತಿದಾಗ ಹೈ ಸಿಗ್ನಲ್ ಮತ್ತು ಒತ್ತದೇ ಇದ್ದಾಗ ಲೋ ಸಿಗ್ನಲ್ ಕಳುಹಿಸುವಂತೆ, ಅಥವಾ ಒತ್ತಿದಾಗ ಲೋ ಸಿಗ್ನಲ್ ಮತ್ತು ಒತ್ತದೇ ಇದ್ದಾಗ ಹೈ ಸಿಗ್ನಲ್ ಕಳುಹಿಸುವಂತೆ ಈ ಬಟನ್‌ಗಳನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಬಹುದು.

ನೀವು ಮೈಕ್ರೊಫೋನ್ ಆಗಿ ReSpeaker 2-Mics Pi HAT ಬಳಸುತ್ತಿದ್ದರೆ, ಬಟನ್ ಸಂಪರ್ಕಿಸುವ ಅಗತ್ಯವಿಲ್ಲ, ಏಕೆಂದರೆ ಈ HAT ನಲ್ಲಿ ಈಗಾಗಲೇ ಬಟನ್ ಅಳವಡಿಸಲಾಗಿದೆ. ಮುಂದಿನ ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ.

### ಬಟನ್ ಸಂಪರ್ಕಿಸಿ

ಬಟನ್ ಅನ್ನು Grove ಬೇಸ್ HAT ಗೆ ಸಂಪರ್ಕಿಸಬಹುದು.

#### ಕಾರ್ಯ - ಬಟನ್ ಸಂಪರ್ಕಿಸಿ

![ಒಂದು Grove ಬಟನ್](../../../../../translated_images/kn/grove-button.a70cfbb809a85636.webp)

1. Grove ಕೇಬಲ್‌ನ ಒಂದು ತುದಿಯನ್ನು ಬಟನ್ ಮಾಡ್ಯೂಲ್‌ನ ಸಾಕೆಟ್‌ಗೆ ಸೇರಿಸಿ. ಅದನ್ನು ಒಂದೇ ದಿಕ್ಕಿನಲ್ಲಿ ಮಾತ್ರ ಸೇರಿಸಲು ಸಾಧ್ಯ.

1. Raspberry Pi ಯ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ, Grove ಕೇಬಲ್‌ನ ಇನ್ನೊಂದು ತುದಿಯನ್ನು ಗುರುತಿಸಿರುವ ಡಿಜಿಟಲ್ ಸಾಕೆಟ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ **D5** Pi ಗೆ ಜೋಡಿಸಲಾದ Grove Base HAT ನಲ್ಲಿರುವ. ಈ ಸಾಕೆಟ್ GPIO ಪಿನ್‌ಗಳ ಪಕ್ಕದ ಸಾಕೆಟ್‌ಗಳ ಸಾಲಿನಲ್ಲಿ ಎಡದಿಂದ ಎರಡನೆಯದು.

![D5 ಸಾಕೆಟ್‌ಗೆ ಸಂಪರ್ಕಗೊಂಡಿರುವ Grove ಬಟನ್](../../../../../translated_images/kn/pi-button.c7a1a4f55943341c.webp)

## ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವುದು

Python ಕೋಡ್ ಬಳಸಿ ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಬಹುದು.

### ಕಾರ್ಯ - ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಿರಿ

1. Pi ಗೆ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ನೀಡಿ, ಅದು ಬೂಟ್ ಆಗುವವರೆಗೆ ಕಾಯಿರಿ

1. VS Code ಅನ್ನು ನೇರವಾಗಿ Pi ಯಲ್ಲಿ ತೆರೆಯಿರಿ ಅಥವಾ Remote SSH ವಿಸ್ತರಣೆಯ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.

1. PyAudio Pip ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ ಆಡಿಯೊ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಮತ್ತು ಪ್ಲೇಬ್ಯಾಕ್ ಮಾಡಲು ಫಂಕ್ಷನ್‌ಗಳಿವೆ. ಈ ಪ್ಯಾಕೇಜ್ ಬಳಸಲು ಮೊದಲು ಸ್ಥಾಪಿಸಬೇಕಾದ ಕೆಲವು ಆಡಿಯೊ ಲೈಬ್ರರಿಗಳ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿದೆ. ಅವುಗಳನ್ನು ಸ್ಥಾಪಿಸಲು ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಗಳನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip ಪ್ಯಾಕೇಜ್ ಸ್ಥಾಪಿಸಿ.

    ```sh
    pip3 install pyaudio
    ```

1. ಎಂಬ ಹೊಸ ಫೋಲ್ಡರ್ ರಚಿಸಿ `smart-timer` ಎಂಬ ಫೈಲ್ ಸೇರಿಸಿ `app.py` ಈ ಫೋಲ್ಡರ್‌ಗೆ.

1. ಈ ಫೈಲ್‌ನ ಆರಂಭಕ್ಕೆ ಕೆಳಗಿನ ಆಮದುಗಳನ್ನು ಸೇರಿಸಿ:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    ಇದು `pyaudio` ಮಾಡ್ಯೂಲ್, WAV ಫೈಲ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಕೆಲವು ಪ್ರಮಾಣಿತ Python ಮಾಡ್ಯೂಲ್‌ಗಳು ಮತ್ತು `grove.factory` ಮಾಡ್ಯೂಲ್ ಅನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ; ಇದು `Factory` ಬಟನ್ ಕ್ಲಾಸ್ ರಚಿಸಲು.

1. ಇದರ ಕೆಳಗೆ, Grove ಬಟನ್ ರಚಿಸುವ ಕೋಡ್ ಸೇರಿಸಿ.

    ನೀವು ReSpeaker 2-Mics Pi HAT ಬಳಸುತ್ತಿದ್ದರೆ, ಈ ಕೆಳಗಿನ ಕೋಡ್ ಬಳಸಿ:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    ಇದು ಪೋರ್ಟ್‌ನಲ್ಲಿ ಒಂದು ಬಟನ್ ರಚಿಸುತ್ತದೆ **D17**, ಇದು ReSpeaker 2-Mics Pi HAT ನಲ್ಲಿನ ಬಟನ್ ಸಂಪರ್ಕಗೊಂಡಿರುವ ಪೋರ್ಟ್. ಒತ್ತಿದಾಗ ಲೋ ಸಿಗ್ನಲ್ ಕಳುಹಿಸುವಂತೆ ಈ ಬಟನ್ ಅನ್ನು ಹೊಂದಿಸಲಾಗಿದೆ.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    ಇದು ಪೋರ್ಟ್‌ನಲ್ಲಿ ಒಂದು ಬಟನ್ ರಚಿಸುತ್ತದೆ **D5** ಒತ್ತಿದಾಗ ಹೈ ಸಿಗ್ನಲ್ ಕಳುಹಿಸುವಂತೆ ಅದನ್ನು ಹೊಂದಿಸಲಾಗಿದೆ.

1. ಇದರ ಕೆಳಗೆ, ಆಡಿಯೊ ನಿರ್ವಹಿಸಲು PyAudio ಕ್ಲಾಸ್‌ನ ಒಂದು ಇನ್‌ಸ್ಟನ್ಸ್ ರಚಿಸಿ:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. ಮೈಕ್ರೊಫೋನ್ ಮತ್ತು ಸ್ಪೀಕರ್‌ಗಾಗಿ ಹಾರ್ಡ್‌ವೇರ್ ಕಾರ್ಡ್ ಸಂಖ್ಯೆಯನ್ನು ಘೋಷಿಸಿ. ಈ ಪಾಠದಲ್ಲಿ ಮೊದಲೇ `arecord -l` ಚಲಾಯಿಸಿ ನೀವು ಕಂಡುಕೊಂಡ `aplay -l` ಕಾರ್ಡ್ ಸಂಖ್ಯೆಯೇ ಇದಾಗಿರುತ್ತದೆ.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    ಇದನ್ನು `<microphone card number>` ನಿಮ್ಮ ಮೈಕ್ರೊಫೋನ್ ಕಾರ್ಡ್ ಸಂಖ್ಯೆಯಿಂದ ಬದಲಾಯಿಸಿ.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. ಇದರ ಕೆಳಗೆ, ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲು ಮತ್ತು ಪ್ಲೇಬ್ಯಾಕ್ ಮಾಡಲು ಬಳಸಬೇಕಾದ ಸ್ಯಾಂಪಲ್ ದರವನ್ನು ಘೋಷಿಸಿ. ನೀವು ಬಳಸುತ್ತಿರುವ ಹಾರ್ಡ್‌ವೇರ್‌ಗೆ ಅನುಗುಣವಾಗಿ ಇದನ್ನು ಬದಲಾಯಿಸಬೇಕಾಗಬಹುದು.

    ```python
    rate = 48000 #48KHz
    ```

    ನಂತರ ಈ ಕೋಡ್ ಚಲಾಯಿಸುವಾಗ ಸ್ಯಾಂಪಲ್ ದರದ ದೋಷಗಳು ಬಂದರೆ, ಈ ಮೌಲ್ಯವನ್ನು `44100` ಅಥವಾ `16000`ಗೆ ಬದಲಾಯಿಸಿ. ಮೌಲ್ಯ ಹೆಚ್ಚಾದಷ್ಟೂ ಧ್ವನಿಯ ಗುಣಮಟ್ಟ ಉತ್ತಮವಾಗಿರುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, ಎಂಬ ಹೊಸ ಫಂಕ್ಷನ್ ರಚಿಸಿ `capture_audio`. ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲು ಇದನ್ನು ಕರೆಯಲಾಗುತ್ತದೆ:

    ```python
    def capture_audio():
    ```

1. ಈ ಫಂಕ್ಷನ್‌ನೊಳಗೆ, ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ PyAudio ಆಬ್ಜೆಕ್ಟ್ ಬಳಸಿ ಆಡಿಯೊ ಇನ್‌ಪುಟ್ ಸ್ಟ್ರೀಮ್ ತೆರೆಯುತ್ತದೆ. ಈ ಸ್ಟ್ರೀಮ್ ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ 16KHz ನಲ್ಲಿ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುತ್ತದೆ ಮತ್ತು ಅದನ್ನು 4096 ಬೈಟ್ ಗಾತ್ರದ ಬಫರ್‌ಗಳಲ್ಲಿ ದಾಖಲಿಸುತ್ತದೆ.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. ಈ ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ ಬೈನರಿ ಬಫರ್ ರಚಿಸಿ, ಸೆರೆಹಿಡಿದ ಆಡಿಯೊವನ್ನು ಅದಕ್ಕೆ [WAV ಫೈಲ್](https://wikipedia.org/wiki/WAV)ಆಗಿ ಬರೆಯುತ್ತದೆ. ಸಂಕ್ಷೇಪಿಸದ ಆಡಿಯೊವನ್ನು ಫೈಲ್‌ಗೆ ಬರೆಯುವ ಸಾಮಾನ್ಯ ವಿಧಾನ ಇದಾಗಿದೆ. ನಂತರ ಈ ಬಫರ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ.

1. ಆಡಿಯೊ ಬಫರ್ ಪ್ಲೇಬ್ಯಾಕ್ ಮಾಡಲು ಈ ಕೆಳಗಿನ `play_audio` ಫಂಕ್ಷನ್ ಸೇರಿಸಿ:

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

    ಈ ಫಂಕ್ಷನ್ ಮತ್ತೊಂದು ಆಡಿಯೊ ಸ್ಟ್ರೀಮ್ ತೆರೆಯುತ್ತದೆ; ಈ ಬಾರಿ ಆಡಿಯೊ ಪ್ಲೇ ಮಾಡಲು ಔಟ್‌ಪುಟ್‌ಗಾಗಿ. ಇದು ಇನ್‌ಪುಟ್ ಸ್ಟ್ರೀಮ್‌ನಂತೆಯೇ ಅದೇ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಬಳಸುತ್ತದೆ. ನಂತರ ಬಫರ್ ಅನ್ನು WAV ಫೈಲ್ ಆಗಿ ತೆರೆಯಲಾಗುತ್ತದೆ ಮತ್ತು 4096 ಬೈಟ್ ತುಣುಕುಗಳಲ್ಲಿ ಔಟ್‌ಪುಟ್ ಸ್ಟ್ರೀಮ್‌ಗೆ ಬರೆಯಲಾಗುತ್ತದೆ; ಹೀಗೆ ಆಡಿಯೊ ಪ್ಲೇ ಆಗುತ್ತದೆ. ಬಳಿಕ ಸ್ಟ್ರೀಮ್ ಮುಚ್ಚಲ್ಪಡುತ್ತದೆ.

1. ಕೆಳಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ `capture_audio` ಬಟನ್ ಒತ್ತುವವರೆಗೆ ಪುನರಾವರ್ತಿಸಲು ಫಂಕ್ಷನ್. ಬಟನ್ ಒತ್ತಿದ ನಂತರ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲ್ಪಟ್ಟು, ಬಳಿಕ ಪ್ಲೇ ಆಗುತ್ತದೆ.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. ಕೋಡ್ ಚಲಾಯಿಸಿ. ಬಟನ್ ಒತ್ತಿ ಮೈಕ್ರೊಫೋನ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ. ಮುಗಿದಾಗ ಬಟನ್ ಬಿಡಿ; ನಿಮ್ಮ ರೆಕಾರ್ಡಿಂಗ್ ಕೇಳಿಸುತ್ತದೆ.

    PyAudio ಇನ್‌ಸ್ಟನ್ಸ್ ರಚಿಸಿದಾಗ ನಿಮಗೆ ಕೆಲವು ALSA ದೋಷಗಳು ಕಾಣಿಸಬಹುದು. ನಿಮ್ಮಲ್ಲಿ ಇಲ್ಲದ ಆಡಿಯೊ ಸಾಧನಗಳಿಗಾಗಿ Pi ಯಲ್ಲಿರುವ ಕಾನ್ಫಿಗರೇಶನ್‌ನಿಂದಾಗಿ ಇದು ಸಂಭವಿಸುತ್ತದೆ. ಈ ದೋಷಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸಬಹುದು.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    ನಿಮಗೆ ಈ ಕೆಳಗಿನ ದೋಷ ಬಂದರೆ:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    ಆಗ `rate` ಅನ್ನು 44100 ಅಥವಾ 16000 ಗೆ ಬದಲಾಯಿಸಿ.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಆಡಿಯೊ ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->