# Pagkuha ng audio - Raspberry Pi

Sa bahaging ito ng aralin, magsusulat ka ng code para kumuha ng audio gamit ang Raspberry Pi mo. Kokontrolin ng isang button ang pagkuha ng audio.

## Hardware

Kailangan ng Raspberry Pi ng button para kontrolin ang pagkuha ng audio.

Grove button ang gagamitin mo. Isa itong digital sensor na nag-o-on o nag-o-off ng signal. Maaaring i-configure ang mga button na ito para magpadala ng high signal kapag pinindot at low kapag hindi, o low kapag pinindot at high kapag hindi.

Kung gumagamit ka ng ReSpeaker 2-Mics Pi HAT bilang mikropono, hindi mo na kailangang magkabit ng button dahil mayroon nang nakakabit na button sa HAT na ito. Lumaktaw sa susunod na seksyon.

### Ikabit ang button

Maaaring ikabit ang button sa Grove base hat.

#### Gawain - ikabit ang button

![Isang Grove button](../../../../../translated_images/tl/grove-button.a70cfbb809a85636.webp)

1. Ipasok ang isang dulo ng Grove cable sa socket ng button module. Iisa lang ang tamang direksiyon ng pagkakakabit nito.

1. Habang nakapatay ang Raspberry Pi, ikabit ang kabilang dulo ng Grove cable sa digital socket na may markang **D5** sa Grove Base hat na nakakabit sa Pi. Ito ang pangalawang socket mula sa kaliwa, sa hanay ng mga socket sa tabi ng mga GPIO pin.

![Nakakabit ang Grove button sa socket D5](../../../../../translated_images/tl/pi-button.c7a1a4f55943341c.webp)

## Pagkuha ng audio

Maaari kang kumuha ng audio mula sa mikropono gamit ang Python code.

### Gawain - kumuha ng audio

1. Buksan ang Pi at hintaying mag-boot ito

1. Buksan ang VS Code, direkta man sa Pi o sa pamamagitan ng pagkonekta gamit ang Remote SSH extension.

1. May mga function ang PyAudio Pip package para mag-record at mag-play back ng audio. Nakadepende ang package na ito sa ilang audio library na kailangang i-install muna. Patakbuhin ang mga sumusunod na command sa terminal para i-install ang mga ito:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. I-install ang PyAudio Pip package.

    ```sh
    pip3 install pyaudio
    ```

1. Gumawa ng bagong folder na tinatawag na `smart-timer` at magdagdag ng file na tinatawag na `app.py` sa folder na ito.

1. Idagdag ang mga sumusunod na import sa itaas ng file na ito:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Ini-import nito ang `pyaudio` module, ang ilang karaniwang Python module para pangasiwaan ang mga wave file, at ang `grove.factory` module para mag-import ng `Factory` upang gumawa ng button class.

1. Sa ibaba nito, magdagdag ng code para gumawa ng Grove button.

    Kung gumagamit ka ng ReSpeaker 2-Mics Pi HAT, gamitin ang sumusunod na code:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Gumagawa ito ng button sa port **D17**, ang port kung saan nakakabit ang button sa ReSpeaker 2-Mics Pi HAT. Naka-set ang button na ito para magpadala ng low signal kapag pinindot.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Gumagawa ito ng button sa port **D5** na naka-set para magpadala ng high signal kapag pinindot.

1. Sa ibaba nito, gumawa ng instance ng PyAudio class para pangasiwaan ang audio:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Idineklara rito ang numero ng hardware card para sa mikropono at speaker. Ito ang numerong nahanap mo nang patakbuhin ang `arecord -l` at `aplay -l` kanina sa araling ito.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Palitan ang `<microphone card number>` ng numero ng card ng mga mikropono mo.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Sa ibaba nito, ideklara ang sample rate na gagamitin sa pagkuha at pag-playback ng audio. Maaaring kailanganin mong baguhin ito depende sa hardware na ginagamit mo.

    ```python
    rate = 48000 #48KHz
    ```

    Kung magkaroon ng mga error sa sample rate kapag pinatakbo mo ang code na ito mamaya, palitan ang halagang ito ng `44100` o `16000`. Habang tumataas ang halaga, gumaganda ang kalidad ng tunog.

1. Sa ibaba nito, gumawa ng bagong function na tinatawag na `capture_audio`. Tatawagin ito para kumuha ng audio mula sa mikropono:

    ```python
    def capture_audio():
    ```

1. Sa loob ng function na ito, idagdag ang sumusunod para kumuha ng audio:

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

    Binubuksan ng code na ito ang audio input stream gamit ang PyAudio object. Kukuha ang stream na ito ng audio mula sa mikropono sa 16KHz, at itatala ito sa mga buffer na tig-4096 byte.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Idagdag ang sumusunod sa dulo ng function na ito:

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

    Gumagawa ang code na ito ng binary buffer at isinusulat dito ang lahat ng nakuhang audio bilang isang [WAV file](https://wikipedia.org/wiki/WAV). Karaniwang paraan ito ng pagsulat ng hindi naka-compress na audio sa isang file. Pagkatapos, ibinabalik ang buffer na ito.

1. Idagdag ang sumusunod na `play_audio` function para i-play back ang audio buffer:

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

    Nagbubukas ang function na ito ng isa pang audio stream, sa pagkakataong ito ay para sa output—para i-play ang audio. Pareho ang mga setting nito sa input stream. Pagkatapos, binubuksan ang buffer bilang wave file at isinusulat ito sa output stream nang tig-4096 byte para patugtugin ang audio. Pagkatapos ay isinasara ang stream.

1. Idagdag ang sumusunod na code sa ibaba ng `capture_audio` function para paulit-ulit na maghintay hanggang mapindot ang button. Kapag napindot na ang button, kukunin ang audio at pagkatapos ay ipe-play ito.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Patakbuhin ang code. Pindutin ang button at magsalita sa mikropono. Bitawan ang button kapag tapos ka na, at maririnig mo ang recording.

    Maaaring makakita ka ng ilang ALSA error kapag ginawa ang PyAudio instance. Dulot ito ng configuration ng mga audio device sa Pi na wala sa iyo. Maaari mong balewalain ang mga error na ito.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Kung makita mo ang sumusunod na error:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    palitan ang `rate` ng alinman sa 44100 o 16000.

> 💁 Mahahanap mo ang code na ito sa folder na [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Tagumpay ang programa mo sa pag-record ng audio!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->