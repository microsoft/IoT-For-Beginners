# ਆਡੀਓ ਕੈਪਚਰ ਕਰੋ - Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Raspberry Pi ਉੱਤੇ ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਲਈ ਕੋਡ ਲਿਖੋਗੇ। ਆਡੀਓ ਕੈਪਚਰ ਨੂੰ ਇੱਕ ਬਟਨ ਨਾਲ ਨਿਯੰਤਰਿਤ ਕੀਤਾ ਜਾਵੇਗਾ।

## ਹਾਰਡਵੇਅਰ

ਆਡੀਓ ਕੈਪਚਰ ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰਨ ਲਈ Raspberry Pi ਨੂੰ ਇੱਕ ਬਟਨ ਦੀ ਲੋੜ ਹੈ।

ਤੁਸੀਂ Grove ਬਟਨ ਵਰਤੋਗੇ। ਇਹ ਇੱਕ ਡਿਜ਼ਿਟਲ ਸੈਂਸਰ ਹੈ ਜੋ ਸਿਗਨਲ ਨੂੰ ਚਾਲੂ ਜਾਂ ਬੰਦ ਕਰਦਾ ਹੈ। ਇਨ੍ਹਾਂ ਬਟਨਾਂ ਨੂੰ ਇਸ ਤਰ੍ਹਾਂ ਕੌਂਫਿਗਰ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ ਕਿ ਬਟਨ ਦਬਾਉਣ ਵੇਲੇ ਉੱਚਾ ਸਿਗਨਲ ਅਤੇ ਨਾ ਦਬਾਉਣ ਵੇਲੇ ਨੀਵਾਂ ਸਿਗਨਲ ਭੇਜਣ, ਜਾਂ ਦਬਾਉਣ ਵੇਲੇ ਨੀਵਾਂ ਅਤੇ ਨਾ ਦਬਾਉਣ ਵੇਲੇ ਉੱਚਾ ਸਿਗਨਲ ਭੇਜਣ।

ਜੇਕਰ ਤੁਸੀਂ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਵਜੋਂ ReSpeaker 2-Mics Pi HAT ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਬਟਨ ਜੋੜਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ ਕਿਉਂਕਿ ਇਸ HAT ਵਿੱਚ ਪਹਿਲਾਂ ਤੋਂ ਹੀ ਬਟਨ ਲੱਗਾ ਹੋਇਆ ਹੈ। ਅਗਲੇ ਭਾਗ ’ਤੇ ਜਾਓ।

### ਬਟਨ ਜੋੜੋ

ਬਟਨ ਨੂੰ Grove ਬੇਸ HAT ਨਾਲ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।

#### ਕੰਮ - ਬਟਨ ਜੋੜੋ

![ਇੱਕ Grove ਬਟਨ](../../../../../translated_images/pa/grove-button.a70cfbb809a85636.webp)

1. Grove ਕੇਬਲ ਦਾ ਇੱਕ ਸਿਰਾ ਬਟਨ ਮੋਡੀਊਲ ਦੇ ਸਾਕਟ ਵਿੱਚ ਲਗਾਓ। ਇਹ ਸਿਰਫ਼ ਇੱਕ ਹੀ ਪਾਸੇ ਤੋਂ ਲੱਗੇਗੀ।

1. Raspberry Pi ਦੀ ਪਾਵਰ ਬੰਦ ਹੋਣ ’ਤੇ, Grove ਕੇਬਲ ਦਾ ਦੂਜਾ ਸਿਰਾ ਉਸ ਡਿਜ਼ਿਟਲ ਸਾਕਟ ਨਾਲ ਜੋੜੋ ਜਿਸ ’ਤੇ ਇਹ ਨਿਸ਼ਾਨ ਲੱਗਾ ਹੈ **D5** Pi ਨਾਲ ਜੁੜੇ Grove Base HAT ਉੱਤੇ। ਇਹ ਸਾਕਟ ਖੱਬੇ ਪਾਸੇ ਤੋਂ ਦੂਜਾ ਹੈ ਅਤੇ GPIO ਪਿਨਾਂ ਦੇ ਨਾਲ ਵਾਲੀ ਕਤਾਰ ਵਿੱਚ ਹੈ।

![D5 ਸਾਕਟ ਨਾਲ ਜੁੜਿਆ Grove ਬਟਨ](../../../../../translated_images/pa/pi-button.c7a1a4f55943341c.webp)

## ਆਡੀਓ ਕੈਪਚਰ ਕਰੋ

ਤੁਸੀਂ Python ਕੋਡ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਆਡੀਓ ਕੈਪਚਰ ਕਰ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਆਡੀਓ ਕੈਪਚਰ ਕਰੋ

1. Pi ਚਾਲੂ ਕਰੋ ਅਤੇ ਇਸਦੇ ਬੂਟ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰੋ

1. VS Code ਖੋਲ੍ਹੋ—ਜਾਂ ਤਾਂ ਸਿੱਧਾ Pi ਉੱਤੇ, ਜਾਂ Remote SSH ਐਕਸਟੈਂਸ਼ਨ ਰਾਹੀਂ ਜੁੜ ਕੇ।

1. PyAudio Pip ਪੈਕੇਜ ਵਿੱਚ ਆਡੀਓ ਰਿਕਾਰਡ ਕਰਨ ਅਤੇ ਚਲਾਉਣ ਲਈ ਫੰਕਸ਼ਨ ਹਨ। ਇਹ ਪੈਕੇਜ ਕੁਝ ਆਡੀਓ ਲਾਇਬ੍ਰੇਰੀਆਂ ’ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਨੂੰ ਪਹਿਲਾਂ ਇੰਸਟਾਲ ਕਰਨਾ ਲਾਜ਼ਮੀ ਹੈ। ਇਨ੍ਹਾਂ ਨੂੰ ਇੰਸਟਾਲ ਕਰਨ ਲਈ ਟਰਮੀਨਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਕਮਾਂਡਾਂ ਚਲਾਓ:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ।

    ```sh
    pip3 install pyaudio
    ```

1. ਇੱਕ ਨਵਾਂ ਫੋਲਡਰ ਬਣਾਓ ਜਿਸਦਾ ਨਾਮ `smart-timer` ਹੋਵੇ ਅਤੇ ਇਸ ਫੋਲਡਰ ਵਿੱਚ `app.py` ਨਾਮ ਦੀ ਇੱਕ ਫਾਈਲ ਜੋੜੋ।

1. ਇਸ ਫਾਈਲ ਦੇ ਸ਼ੁਰੂ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੇ ਇੰਪੋਰਟ ਜੋੜੋ:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    ਇਹ `pyaudio` ਮੋਡੀਊਲ, ਵੇਵ ਫਾਈਲਾਂ ਨੂੰ ਸੰਭਾਲਣ ਲਈ ਕੁਝ ਮਿਆਰੀ Python ਮੋਡੀਊਲ, ਅਤੇ `grove.factory` ਮੋਡੀਊਲ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ ਤਾਂ ਜੋ ਇੱਕ `Factory` ਬਟਨ ਕਲਾਸ ਬਣਾਈ ਜਾ ਸਕੇ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, Grove ਬਟਨ ਬਣਾਉਣ ਲਈ ਕੋਡ ਜੋੜੋ।

    ਜੇਕਰ ਤੁਸੀਂ ReSpeaker 2-Mics Pi HAT ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਵਰਤੋ:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    ਇਹ ਪੋਰਟ **D17**, ਉੱਤੇ ਇੱਕ ਬਟਨ ਬਣਾਉਂਦਾ ਹੈ; ReSpeaker 2-Mics Pi HAT ਦਾ ਬਟਨ ਇਸ ਪੋਰਟ ਨਾਲ ਜੁੜਿਆ ਹੁੰਦਾ ਹੈ। ਇਸ ਬਟਨ ਨੂੰ ਦਬਾਉਣ ’ਤੇ ਨੀਵਾਂ ਸਿਗਨਲ ਭੇਜਣ ਲਈ ਸੈੱਟ ਕੀਤਾ ਗਿਆ ਹੈ।

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    ਇਹ ਪੋਰਟ **D5** ਉੱਤੇ ਇੱਕ ਬਟਨ ਬਣਾਉਂਦਾ ਹੈ, ਜਿਸਨੂੰ ਦਬਾਉਣ ’ਤੇ ਉੱਚਾ ਸਿਗਨਲ ਭੇਜਣ ਲਈ ਸੈੱਟ ਕੀਤਾ ਗਿਆ ਹੈ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਆਡੀਓ ਸੰਭਾਲਣ ਲਈ PyAudio ਕਲਾਸ ਦੀ ਇੱਕ ਇਕਾਈ ਬਣਾਓ:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਅਤੇ ਸਪੀਕਰ ਲਈ ਹਾਰਡਵੇਅਰ ਕਾਰਡ ਨੰਬਰ ਐਲਾਨੋ। ਇਹ ਉਹੀ ਨੰਬਰ ਹੋਵੇਗਾ ਜੋ ਤੁਹਾਨੂੰ ਇਸ ਪਾਠ ਵਿੱਚ ਪਹਿਲਾਂ `arecord -l` ਅਤੇ `aplay -l` ਚਲਾ ਕੇ ਮਿਲਿਆ ਸੀ।

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    ਨੂੰ ਆਪਣੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਕਾਰਡ ਦੇ ਨੰਬਰ ਨਾਲ ਬਦਲੋ। `<microphone card number>` ਨੂੰ ਆਪਣੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਕਾਰਡ ਦੇ ਨੰਬਰ ਨਾਲ ਬਦਲੋ।

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਅਤੇ ਚਲਾਉਣ ਲਈ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਸੈਂਪਲ ਰੇਟ ਐਲਾਨੋ। ਤੁਹਾਡੇ ਵਰਤੇ ਜਾ ਰਹੇ ਹਾਰਡਵੇਅਰ ਦੇ ਆਧਾਰ ’ਤੇ ਤੁਹਾਨੂੰ ਇਸਨੂੰ ਬਦਲਣ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ।

    ```python
    rate = 48000 #48KHz
    ```

    ਜੇਕਰ ਬਾਅਦ ਵਿੱਚ ਇਹ ਕੋਡ ਚਲਾਉਣ ਵੇਲੇ ਸੈਂਪਲ ਰੇਟ ਦੀਆਂ ਗ਼ਲਤੀਆਂ ਆਉਣ, ਤਾਂ ਇਸ ਮੁੱਲ ਨੂੰ `44100` ਜਾਂ `16000`ਕਰ ਦਿਓ। ਮੁੱਲ ਜਿੰਨਾ ਵੱਧ ਹੋਵੇਗਾ, ਆਵਾਜ਼ ਦੀ ਗੁਣਵੱਤਾ ਉੱਨੀ ਹੀ ਬਿਹਤਰ ਹੋਵੇਗੀ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, `capture_audio`ਨਾਮ ਦਾ ਨਵਾਂ ਫੰਕਸ਼ਨ ਬਣਾਓ। ਇਸਨੂੰ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਲਈ ਬੁਲਾਇਆ ਜਾਵੇਗਾ:

    ```python
    def capture_audio():
    ```

1. ਇਸ ਫੰਕਸ਼ਨ ਦੇ ਅੰਦਰ, ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

    ਇਹ ਕੋਡ PyAudio ਆਬਜੈਕਟ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ ਆਡੀਓ ਇਨਪੁੱਟ ਸਟ੍ਰੀਮ ਖੋਲ੍ਹਦਾ ਹੈ। ਇਹ ਸਟ੍ਰੀਮ 16KHz ’ਤੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਆਡੀਓ ਕੈਪਚਰ ਕਰੇਗੀ ਅਤੇ ਇਸਨੂੰ 4096 ਬਾਈਟ ਆਕਾਰ ਦੇ ਬਫ਼ਰਾਂ ਵਿੱਚ ਰੱਖੇਗੀ।

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. ਇਸ ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

    ਇਹ ਕੋਡ ਇੱਕ ਬਾਈਨਰੀ ਬਫ਼ਰ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਕੈਪਚਰ ਕੀਤੇ ਸਾਰੇ ਆਡੀਓ ਨੂੰ ਇਸ ਵਿੱਚ [WAV ਫਾਈਲ](https://wikipedia.org/wiki/WAV)ਦੇ ਰੂਪ ਵਿੱਚ ਲਿਖਦਾ ਹੈ। ਇਹ ਬਿਨਾਂ ਕੰਪਰੈੱਸ ਕੀਤੇ ਆਡੀਓ ਨੂੰ ਫਾਈਲ ਵਿੱਚ ਲਿਖਣ ਦਾ ਇੱਕ ਮਿਆਰੀ ਤਰੀਕਾ ਹੈ। ਇਸ ਤੋਂ ਬਾਅਦ ਇਹ ਬਫ਼ਰ ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤਾ `play_audio` ਫੰਕਸ਼ਨ ਆਡੀਓ ਬਫ਼ਰ ਨੂੰ ਚਲਾਉਣ ਲਈ ਜੋੜੋ:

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

    ਇਹ ਫੰਕਸ਼ਨ ਇੱਕ ਹੋਰ ਆਡੀਓ ਸਟ੍ਰੀਮ ਖੋਲ੍ਹਦਾ ਹੈ, ਇਸ ਵਾਰ ਆਉਟਪੁੱਟ ਲਈ—ਆਡੀਓ ਚਲਾਉਣ ਵਾਸਤੇ। ਇਹ ਇਨਪੁੱਟ ਸਟ੍ਰੀਮ ਵਾਲੀਆਂ ਹੀ ਸੈਟਿੰਗਾਂ ਵਰਤਦਾ ਹੈ। ਇਸ ਤੋਂ ਬਾਅਦ ਬਫ਼ਰ ਨੂੰ ਵੇਵ ਫਾਈਲ ਵਜੋਂ ਖੋਲ੍ਹਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ 4096 ਬਾਈਟ ਦੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ਆਉਟਪੁੱਟ ਸਟ੍ਰੀਮ ’ਤੇ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਆਡੀਓ ਚੱਲਦਾ ਹੈ। ਫਿਰ ਸਟ੍ਰੀਮ ਬੰਦ ਕਰ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `capture_audio` ਫੰਕਸ਼ਨ ਦੇ ਹੇਠਾਂ ਜੋੜੋ ਤਾਂ ਜੋ ਬਟਨ ਦਬਾਏ ਜਾਣ ਤੱਕ ਲੂਪ ਚੱਲੇ। ਬਟਨ ਦਬਾਉਣ ’ਤੇ ਆਡੀਓ ਕੈਪਚਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ ਫਿਰ ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ।

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. ਕੋਡ ਚਲਾਓ। ਬਟਨ ਦਬਾਓ ਅਤੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਵਿੱਚ ਬੋਲੋ। ਜਦੋਂ ਤੁਸੀਂ ਮੁਕੰਮਲ ਹੋਵੋ ਤਾਂ ਬਟਨ ਛੱਡ ਦਿਓ, ਫਿਰ ਤੁਹਾਨੂੰ ਰਿਕਾਰਡਿੰਗ ਸੁਣਾਈ ਦੇਵੇਗੀ।

    PyAudio ਇਕਾਈ ਬਣਾਉਣ ਵੇਲੇ ਤੁਹਾਨੂੰ ਕੁਝ ALSA ਗ਼ਲਤੀਆਂ ਆ ਸਕਦੀਆਂ ਹਨ। ਇਹ Pi ਉੱਤੇ ਉਹਨਾਂ ਆਡੀਓ ਡਿਵਾਈਸਾਂ ਲਈ ਕੀਤੀ ਗਈ ਕੌਂਫਿਗਰੇਸ਼ਨ ਕਾਰਨ ਹੁੰਦਾ ਹੈ ਜੋ ਤੁਹਾਡੇ ਕੋਲ ਨਹੀਂ ਹਨ। ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਗ਼ਲਤੀਆਂ ਨੂੰ ਅਣਡਿੱਠਾ ਕਰ ਸਕਦੇ ਹੋ।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    ਜੇਕਰ ਤੁਹਾਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਗ਼ਲਤੀ ਆਵੇ:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    ਤਾਂ `rate` ਨੂੰ 44100 ਜਾਂ 16000 ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ’ਤੇ ਬਦਲੋ।

> ਤੁਸੀਂ ਇਹ ਕੋਡ [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਆਡੀਓ ਰਿਕਾਰਡਿੰਗ ਪ੍ਰੋਗਰਾਮ ਸਫ਼ਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->