# Снимање звука — Raspberry Pi

У овом делу лекције написаћете код за снимање звука на Raspberry Pi-ју. Снимањем звука управљаће дугме.

## Хардвер

Raspberry Pi-ју је потребно дугме за управљање снимањем звука.

Дугме које ћете користити је Grove дугме. То је дигитални сензор који укључује или искључује сигнал. Ова дугмад се могу подесити да шаљу висок сигнал када је дугме притиснуто, а низак када није, или низак када је притиснуто и висок када није.

Ако као микрофон користите ReSpeaker 2-Mics Pi HAT, не морате да повезујете дугме јер је оно већ уграђено у овај HAT. Пређите на следећи одељак.

### Повезивање дугмета

Дугме се може повезати са Grove основним HAT-ом.

#### Задатак — повежите дугме

![Grove дугме](../../../../../translated_images/sr/grove-button.a70cfbb809a85636.webp)

1. Уметните један крај Grove кабла у утичницу на модулу дугмета. Може да се уметне само на један начин.

1. Када је Raspberry Pi искључен, повежите други крај Grove кабла са дигиталном утичницом означеном **D5** на Grove Base HAT-у прикљученом на Pi. Ова утичница је друга слева, у реду утичница поред GPIO пинова.

![Grove дугме повезано са утичницом D5](../../../../../translated_images/sr/pi-button.c7a1a4f55943341c.webp)

## Снимање звука

Звук са микрофона можете снимати помоћу Python кода.

### Задатак — снимите звук

1. Укључите Pi и сачекајте да се покрене

1. Покрените VS Code, директно на Pi-ју или повезивањем преко додатка Remote SSH.

1. PyAudio Pip пакет садржи функције за снимање и репродукцију звука. Овај пакет зависи од неколико аудио библиотека које прво треба инсталирати. Покрените следеће команде у терминалу да бисте их инсталирали:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Инсталирајте PyAudio Pip пакет.

    ```sh
    pip3 install pyaudio
    ```

1. Направите нову фасциклу под називом `smart-timer` и додајте датотеку под називом `app.py` у ову фасциклу.

1. Додајте следеће наредбе за увоз на почетак ове датотеке:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Ово увози `pyaudio` модул, неколико стандардних Python модула за рад са wave датотекама и `grove.factory` модул за увоз `Factory` ради прављења класе дугмета.

1. Испод овога додајте код за креирање Grove дугмета.

    Ако користите ReSpeaker 2-Mics Pi HAT, употребите следећи код:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Овим се креира дугме на порту **D17**, порту на који је повезано дугме на ReSpeaker 2-Mics Pi HAT-у. Ово дугме је подешено да шаље низак сигнал када се притисне.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Овим се креира дугме на порту **D5** које је подешено да шаље висок сигнал када се притисне.

1. Испод овога креирајте инстанцу класе PyAudio за обраду звука:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Декларишите број хардверске картице за микрофон и звучник. То ће бити број картице који сте пронашли покретањем `arecord -l` и `aplay -l` раније у овој лекцији.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Замените `<microphone card number>` бројем картице микрофона.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Испод овога декларишите брзину узорковања која ће се користити за снимање и репродукцију звука. Можда ћете морати да је промените у зависности од хардвера који користите.

    ```python
    rate = 48000 #48KHz
    ```

    Ако касније при покретању овог кода добијете грешке у вези са брзином узорковања, промените ову вредност на `44100` или `16000`. Што је вредност већа, то је квалитет звука бољи.

1. Испод овога направите нову функцију под називом `capture_audio`. Она ће се позивати за снимање звука са микрофона:

    ```python
    def capture_audio():
    ```

1. Унутар ове функције додајте следеће за снимање звука:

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

    Овај код отвара улазни аудио ток помоћу објекта PyAudio. Овај ток снима звук са микрофона на фреквенцији од 16 KHz, у баферима величине 4096 бајтова.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Додајте следеће на крај ове функције:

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

    Овај код креира бинарни бафер и у њега уписује сав снимљени звук као [WAV датотеку](https://wikipedia.org/wiki/WAV). Ово је уобичајени начин уписивања некомпримованог звука у датотеку. Затим се овај бафер враћа.

1. Додајте следећу `play_audio` функцију за репродукцију аудио бафера:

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

    Ова функција отвара још један аудио ток, овог пута излазни, ради репродукције звука. Користи иста подешавања као и улазни ток. Бафер се затим отвара као wave датотека и уписује у излазни ток у деловима од 4096 бајтова, чиме се звук репродукује. Ток се затим затвара.

1. Додајте следећи код испод функције `capture_audio` да би се петља понављала док се дугме не притисне. Када притиснете дугме, звук се снима, а затим репродукује.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Покрените код. Притисните дугме и говорите у микрофон. Отпустите дугме када завршите и чућете снимак.

    Можда ћете добити неке ALSA грешке када се креира инстанца PyAudio. До њих долази због конфигурације аудио уређаја на Pi-ју које немате. Ове грешке можете занемарити.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Ако добијете следећу грешку:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    промените `rate` на 44100 или 16000.

> 💁 Овај код можете пронаћи у фасцикли [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Ваш програм за снимање звука успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->