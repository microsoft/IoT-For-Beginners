# Запись аудио — Raspberry Pi

В этой части урока вы напишете код для записи аудио на Raspberry Pi. Запись будет управляться кнопкой.

## Оборудование

Для управления записью аудио Raspberry Pi нужна кнопка.

Вы будете использовать кнопку Grove. Это цифровой датчик, который включает или выключает сигнал. Такие кнопки можно настроить на отправку высокого сигнала при нажатии и низкого — когда кнопка не нажата, или наоборот: низкого при нажатии и высокого, когда кнопка не нажата.

Если в качестве микрофона используется ReSpeaker 2-Mics Pi HAT, подключать кнопку не нужно, так как она уже встроена в эту плату. Перейдите к следующему разделу.

### Подключите кнопку

Кнопку можно подключить к базовой плате Grove.

#### Задание — подключите кнопку

![Кнопка Grove](../../../../../translated_images/ru/grove-button.a70cfbb809a85636.webp)

1. Вставьте один конец кабеля Grove в разъём на модуле кнопки. Кабель можно вставить только одной стороной.

1. Выключив Raspberry Pi, подключите другой конец кабеля Grove к цифровому разъёму с маркировкой **D5** на подключённой к Pi базовой плате Grove. Этот разъём — второй слева в ряду разъёмов рядом с контактами GPIO.

![Кнопка Grove, подключённая к разъёму D5](../../../../../translated_images/ru/pi-button.c7a1a4f55943341c.webp)

## Запись аудио

Записывать аудио с микрофона можно с помощью кода на Python.

### Задание — запишите аудио

1. Включите Pi и дождитесь его загрузки

1. Запустите VS Code непосредственно на Pi или подключитесь к нему с помощью расширения Remote SSH.

1. Пакет PyAudio для Pip содержит функции для записи и воспроизведения аудио. Этот пакет зависит от некоторых аудиобиблиотек, которые нужно предварительно установить. Выполните в терминале следующие команды, чтобы установить их:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Установите пакет PyAudio для Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Создайте новую папку с именем `smart-timer` и добавьте файл с именем `app.py` в эту папку.

1. Добавьте в начало этого файла следующие импорты:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Это импортирует модуль `pyaudio` , некоторые стандартные модули Python для работы с WAV-файлами, а также модуль `grove.factory` для импорта класса `Factory` для создания класса кнопки.

1. Ниже добавьте код для создания кнопки Grove.

    Если вы используете ReSpeaker 2-Mics Pi HAT, используйте следующий код:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Этот код создаёт кнопку на порту **D17**, — порту, к которому подключена кнопка на ReSpeaker 2-Mics Pi HAT. Эта кнопка настроена на отправку низкого сигнала при нажатии.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Этот код создаёт кнопку на порту **D5** , настроенную на отправку высокого сигнала при нажатии.

1. Ниже создайте экземпляр класса PyAudio для работы с аудио:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Объявите номер аппаратной карты для микрофона и динамика. Это будет номер карты, который вы нашли, выполнив команду `arecord -l` и `aplay -l` ранее в этом уроке.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Замените `<microphone card number>` номером карты вашего микрофона.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Ниже объявите частоту дискретизации для записи и воспроизведения аудио. Возможно, её потребуется изменить в зависимости от используемого оборудования.

    ```python
    rate = 48000 #48KHz
    ```

    Если при последующем запуске этого кода возникнут ошибки частоты дискретизации, измените это значение на `44100` или `16000`. Чем выше значение, тем лучше качество звука.

1. Ниже создайте новую функцию с именем `capture_audio`. Она будет использоваться для записи аудио с микрофона:

    ```python
    def capture_audio():
    ```

1. Внутри этой функции добавьте следующий код для записи аудио:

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

    Этот код открывает входной аудиопоток с помощью объекта PyAudio. Поток записывает звук с микрофона с частотой 16 кГц, считывая его блоками по 4096 байт.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Добавьте следующий код в конец этой функции:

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

    Этот код создаёт двоичный буфер и записывает в него всё захваченное аудио в виде файла [WAV](https://wikipedia.org/wiki/WAV). Это стандартный способ записи несжатого аудио в файл. Затем этот буфер возвращается.

1. Добавьте следующую `play_audio` функцию для воспроизведения аудиобуфера:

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

    Эта функция открывает другой аудиопоток — на этот раз выходной, для воспроизведения аудио. Она использует те же настройки, что и входной поток. Буфер открывается как WAV-файл и записывается в выходной поток блоками по 4096 байт, воспроизводя аудио. Затем поток закрывается.

1. Добавьте следующий код ниже функции `capture_audio` для выполнения цикла до нажатия кнопки. После нажатия кнопки аудио записывается, а затем воспроизводится.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Запустите код. Нажмите кнопку и говорите в микрофон. Закончив, отпустите кнопку — и услышите запись.

    При создании экземпляра PyAudio могут появиться некоторые ошибки ALSA. Они связаны с настройкой аудиоустройств на Pi, которых у вас нет. Эти ошибки можно игнорировать.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Если появится следующая ошибка:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    измените значение `rate` на 44100 или 16000.

> 💁 Этот код можно найти в папке [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Программа для записи аудио успешно создана!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->