# Захоплення аудіо — Raspberry Pi

У цій частині уроку ви напишете код для захоплення аудіо на Raspberry Pi. Захоплення аудіо керуватиметься кнопкою.

## Обладнання

Для керування захопленням аудіо Raspberry Pi потрібна кнопка.

Кнопка, яку ви використовуватимете, — Grove button. Це цифровий датчик, який вмикає або вимикає сигнал. Ці кнопки можна налаштувати на надсилання високого сигналу під час натискання та низького, коли її не натиснуто, або низького під час натискання та високого, коли її не натиснуто.

Якщо ви використовуєте ReSpeaker 2-Mics Pi HAT як мікрофон, підключати кнопку не потрібно, адже вона вже вбудована в цей модуль. Перейдіть до наступного розділу.

### Підключіть кнопку

Кнопку можна підключити до базового модуля Grove.

#### Завдання — підключіть кнопку

![Кнопка Grove](../../../../../translated_images/uk/grove-button.a70cfbb809a85636.webp)

1. Вставте один кінець кабелю Grove у роз'єм модуля кнопки. Його можна вставити лише одним боком.

1. Коли Raspberry Pi вимкнений, підключіть інший кінець кабелю Grove до цифрового роз'єму з позначенням **D5** на базовому модулі Grove, під'єднаному до Pi. Цей роз'єм — другий зліва в ряду роз'ємів поруч із контактами GPIO.

![Кнопка Grove, підключена до роз'єму D5](../../../../../translated_images/uk/pi-button.c7a1a4f55943341c.webp)

## Захоплення аудіо

Ви можете захоплювати аудіо з мікрофона за допомогою коду Python.

### Завдання — захопіть аудіо

1. Увімкніть Pi і зачекайте, доки він завантажиться

1. Запустіть VS Code безпосередньо на Pi або підключіться через розширення Remote SSH.

1. Пакет PyAudio для Pip містить функції для запису та відтворення аудіо. Цей пакет залежить від деяких аудіобібліотек, які потрібно спочатку встановити. Виконайте в терміналі такі команди, щоб установити їх:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Установіть пакет PyAudio для Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Створіть нову папку з назвою `smart-timer` і додайте файл із назвою `app.py` у цю папку.

1. Додайте такі імпорти на початок цього файлу:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Цей код імпортує `pyaudio` модуль, кілька стандартних модулів Python для роботи з WAV-файлами, а також модуль `grove.factory` для імпорту `Factory` для створення класу кнопки.

1. Нижче додайте код для створення кнопки Grove.

    Якщо ви використовуєте ReSpeaker 2-Mics Pi HAT, скористайтеся таким кодом:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Цей код створює кнопку на порту **D17**, — порту, до якого підключена кнопка на ReSpeaker 2-Mics Pi HAT. Ця кнопка налаштована на надсилання низького сигналу під час натискання.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Цей код створює кнопку на порту **D5** який налаштовано на надсилання високого сигналу під час натискання.

1. Нижче створіть екземпляр класу PyAudio для роботи з аудіо:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Оголосіть номер апаратної карти для мікрофона та динаміка. Це буде номер карти, який ви знайшли, виконавши `arecord -l` і `aplay -l` раніше в цьому уроці.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Замініть `<microphone card number>` номером карти вашого мікрофона.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Нижче оголосіть частоту дискретизації для захоплення та відтворення аудіо. Можливо, її потрібно буде змінити залежно від обладнання, яке ви використовуєте.

    ```python
    rate = 48000 #48KHz
    ```

    Якщо під час подальшого запуску цього коду виникнуть помилки частоти дискретизації, змініть це значення на `44100` або `16000`. Чим вище значення, тим краща якість звуку.

1. Нижче створіть нову функцію з назвою `capture_audio`. Вона викликатиметься для захоплення аудіо з мікрофона:

    ```python
    def capture_audio():
    ```

1. Усередині цієї функції додайте такий код для захоплення аудіо:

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

    Цей код відкриває аудіопотік введення за допомогою об'єкта PyAudio. Потік захоплюватиме аудіо з мікрофона з частотою 16 кГц, записуючи його в буфери розміром 4096 байтів.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Додайте такий код у кінець цієї функції:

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

    Цей код створює двійковий буфер і записує в нього все захоплене аудіо як файл [WAV](https://wikipedia.org/wiki/WAV). Це стандартний спосіб записування нестисненого аудіо у файл. Потім цей буфер повертається.

1. Додайте наведену нижче `play_audio` функцію для відтворення аудіобуфера:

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

    Ця функція відкриває ще один аудіопотік, цього разу для виведення — відтворення аудіо. У ній використовуються ті самі налаштування, що й для потоку введення. Потім буфер відкривається як WAV-файл і записується в потік виведення частинами по 4096 байтів, відтворюючи аудіо. Після цього потік закривається.

1. Додайте наведений нижче код після функції `capture_audio` щоб створити цикл, який працює, доки не буде натиснуто кнопку. Після натискання кнопки аудіо захоплюється, а потім відтворюється.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Запустіть код. Натисніть кнопку та говоріть у мікрофон. Коли закінчите, відпустіть кнопку — і почуєте запис.

    Під час створення екземпляра PyAudio можуть з'явитися помилки ALSA. Це пов'язано з конфігурацією аудіопристроїв на Pi, яких у вас немає. Ці помилки можна ігнорувати.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Якщо виникне така помилка:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    змініть `rate` на 44100 або 16000.

> 💁 Цей код можна знайти в папці [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Вашу програму для запису аудіо успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->