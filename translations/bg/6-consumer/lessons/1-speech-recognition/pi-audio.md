# Заснемане на аудио – Raspberry Pi

В тази част на урока ще напишете код за заснемане на аудио на своя Raspberry Pi. Заснемането на аудио ще се управлява с бутон.

## Хардуер

За да управлявате заснемането на аудио, Raspberry Pi се нуждае от бутон.

Ще използвате бутон Grove. Това е цифров сензор, който включва или изключва сигнал. Тези бутони могат да бъдат конфигурирани да подават високо ниво при натискане и ниско, когато не са натиснати, или ниско ниво при натискане и високо, когато не са натиснати.

Ако използвате ReSpeaker 2-Mics Pi HAT като микрофон, няма нужда да свързвате бутон, тъй като този HAT вече има вграден бутон. Преминете към следващия раздел.

### Свързване на бутона

Бутонът може да бъде свързан към Grove Base HAT.

#### Задача – свързване на бутона

![Бутон Grove](../../../../../translated_images/bg/grove-button.a70cfbb809a85636.webp)

1. Поставете единия край на кабел Grove в гнездото на модула с бутона. Кабелът може да бъде поставен само в една посока.

1. При изключен Raspberry Pi свържете другия край на кабела Grove към цифровото гнездо с обозначение **D5** на Grove Base HAT, свързан към Pi. Това гнездо е второто отляво, в редицата гнезда до GPIO изводите.

![Бутонът Grove, свързан към гнездо D5](../../../../../translated_images/bg/pi-button.c7a1a4f55943341c.webp)

## Заснемане на аудио

Можете да заснемате аудио от микрофона с код на Python.

### Задача – заснемане на аудио

1. Включете Pi и изчакайте да се зареди

1. Стартирайте VS Code директно на Pi или се свържете чрез разширението Remote SSH.

1. Пакетът PyAudio Pip съдържа функции за записване и възпроизвеждане на аудио. Този пакет зависи от няколко аудио библиотеки, които трябва да бъдат инсталирани предварително. Изпълнете следните команди в терминала, за да ги инсталирате:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Инсталирайте пакета PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Създайте нова папка с име `smart-timer` и добавете файл с име `app.py` в тази папка.

1. Добавете следните команди за импортиране в началото на този файл:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Това импортира модула `pyaudio` , няколко стандартни модула на Python за работа с WAV файлове и модула `grove.factory` за импортиране на `Factory` с цел създаване на клас за бутон.

1. Под това добавете код за създаване на бутон Grove.

    Ако използвате ReSpeaker 2-Mics Pi HAT, използвайте следния код:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Това създава бутон на порт **D17**, , към който е свързан бутонът на ReSpeaker 2-Mics Pi HAT. Този бутон е настроен да подава ниско ниво при натискане.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Това създава бутон на порт **D5** , който е настроен да подава високо ниво при натискане.

1. Под това създайте екземпляр на класа PyAudio за работа с аудио:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Обявете номера на хардуерната карта за микрофона и високоговорителя. Това е номерът на картата, който сте открили с изпълнението на `arecord -l` и `aplay -l` по-рано в този урок.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Заменете `<microphone card number>` с номера на картата на микрофоните си.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Под това задайте честотата на дискретизация за заснемане и възпроизвеждане на аудио. Може да се наложи да я промените в зависимост от използвания хардуер.

    ```python
    rate = 48000 #48KHz
    ```

    Ако по-късно при изпълнение на този код получите грешки за честотата на дискретизация, променете тази стойност на `44100` или `16000`. Колкото по-висока е стойността, толкова по-добро е качеството на звука.

1. Под това създайте нова функция с име `capture_audio`. Тя ще бъде извиквана за заснемане на аудио от микрофона:

    ```python
    def capture_audio():
    ```

1. Във функцията добавете следния код за заснемане на аудио:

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

    Този код отваря входящ аудио поток чрез обекта PyAudio. Потокът ще заснема аудио от микрофона с честота 16 KHz, като го съхранява в буфери с размер 4096 байта.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Добавете следния код в края на тази функция:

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

    Този код създава двоичен буфер и записва в него цялото заснето аудио като файл [WAV](https://wikipedia.org/wiki/WAV). Това е стандартен начин за записване на некомпресирано аудио във файл. След това буферът се връща.

1. Добавете следната `play_audio` функция за възпроизвеждане на аудио буфера:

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

    Тази функция отваря друг аудио поток, този път за изход, за да възпроизведе аудиото. Тя използва същите настройки като входящия поток. След това буферът се отваря като WAV файл и се записва в изходящия поток на части от по 4096 байта, за да се възпроизведе аудиото. След това потокът се затваря.

1. Добавете следния код под функцията `capture_audio` за цикъл, който продължава, докато бутонът бъде натиснат. След натискането му аудиото се заснема и след това се възпроизвежда.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Изпълнете кода. Натиснете бутона и говорете в микрофона. Когато приключите, отпуснете бутона и ще чуете записа.

    При създаването на екземпляра на PyAudio може да получите някои грешки от ALSA. Те се дължат на конфигурацията на аудиоустройствата в Pi за устройства, които нямате. Можете да пренебрегнете тези грешки.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Ако получите следната грешка:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    променете `rate` на 44100 или 16000.

> 💁 Можете да намерите този код в папката [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Програмата ви за аудиозапис работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->