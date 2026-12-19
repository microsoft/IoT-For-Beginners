# Record audio - Raspberry Pi

For dis part of di lesson, you go write code to record audio for your Raspberry Pi. Button go control di audio recording.

## Hardware

Di Raspberry Pi need button to control di audio recording.

Di button wey you go use na Grove button. Na digital sensor wey dey switch signal on or off. You fit set dese buttons to send high signal when person press am, and low when dem no press am, or low when dem press am and high when dem no press am.

If you dey use ReSpeaker 2-Mics Pi HAT as microphone, you no need connect button because dis hat don already get one. Skip go di next section.

### Connect di button

You fit connect di button to di Grove base hat.

#### Task - connect di button

![One Grove button](../../../../../translated_images/pcm/grove-button.a70cfbb809a85636.webp)

1. Put one end of Grove cable inside di socket for di button module. E go enter only one way.

1. As Raspberry Pi dey off, connect di other end of di Grove cable to di digital socket wey get mark **D5** for di Grove Base hat wey dey attached to di Pi. Dis socket na di second one from di left, for di row of sockets wey dey beside di GPIO pins.

![Di Grove button wey connect to socket D5](../../../../../translated_images/pcm/pi-button.c7a1a4f55943341c.webp)

## Record audio

You fit record audio from di microphone with Python code.

### Task - record audio

1. Power up di Pi and wait make e boot

1. Open VS Code, either directly for di Pi, or connect through di Remote SSH extension.

1. Di PyAudio Pip package get functions to record and play audio. Dis package depend on some audio libraries wey you need install first. Run dese commands for terminal to install dem:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Install di PyAudio Pip package.

    ```sh
    pip3 install pyaudio
    ```

1. Create new folder wey dem call `smart-timer` and add file wey dem call `app.py` to dis folder.

1. Add dese imports for di top of dis file:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Dis one dey import di `pyaudio` module, some standard Python modules to handle wave files, and di `grove.factory` module to import one `Factory` to create button class.

1. Under dis, add code to create Grove button.

    If you dey use ReSpeaker 2-Mics Pi HAT, use dis code:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Dis one dey create button for port **D17**, di port wey di button for ReSpeaker 2-Mics Pi HAT connect to. Dis button dey set to send low signal when person press am.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Dis one dey create button for port **D5** wey dem set to send high signal when person press am.

1. Under dis, create one instance of di PyAudio class to handle audio:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Declare di hardware card number for di microphone and speaker. Na di number wey you find when you run `arecord -l` and `aplay -l` earlier for dis lesson.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Change `<microphone card number>` to di number of your microphone card.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Under dis, declare di sample rate wey you go use for audio recording and playback. You fit need change am, e depend on di hardware wey you dey use.

    ```python
    rate = 48000 #48KHz
    ```

    If sample rate errors show when you run dis code later, change dis value to `44100` or `16000`. Di higher di value, di better di sound quality.

1. Under dis, create new function wey dem call `capture_audio`. Dem go call am to record audio from di microphone:

    ```python
    def capture_audio():
    ```

1. Inside dis function, add dis code to record di audio:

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

    Dis code dey open audio input stream with di PyAudio object. Dis stream go record audio from di microphone for 16KHz, and e go capture am inside buffers wey each one big reach 4096 bytes.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Add dis code for di end of dis function:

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

    Dis code dey create binary buffer, and write all di audio wey dem record inside am as one [WAV file](https://wikipedia.org/wiki/WAV). Na standard way to write uncompressed audio to file. After dat, e go return dis buffer.

1. Add dis one `play_audio` function to play di audio buffer:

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

    Dis function dey open another audio stream, dis time na for output - to play di audio. E dey use di same settings as di input stream. After dat, e go open di buffer as wave file and write am to di output stream in chunks of 4096 bytes, as e dey play di audio. Den e go close di stream.

1. Add dis code under di `capture_audio` function to keep looping until person press di button. Once person press am, e go record di audio, den play am.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Run di code. Press di button and talk into di microphone. Release di button when you don finish, and you go hear di recording.

    You fit see some ALSA errors when e create di PyAudio instance. Dis one happen because of settings for audio devices wey you no get on di Pi. You fit ignore dese errors.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    If you see dis error:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    den change di `rate` to either 44100 or 16000.

> 💁 You fit find dis code inside di [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) folder.

😀 Your audio recording program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->