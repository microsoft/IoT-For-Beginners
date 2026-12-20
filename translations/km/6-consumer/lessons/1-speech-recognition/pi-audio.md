# ថតសំឡេង - Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីថតសំឡេងនៅលើ Raspberry Pi របស់អ្នក។ ការថតសំឡេងនឹងត្រូវបានគ្រប់គ្រងដោយប៊ូតុងមួយ។

## ផ្នែករឹង

Raspberry Pi ត្រូវការប៊ូតុងមួយដើម្បីគ្រប់គ្រងការថតសំឡេង។

ប៊ូតុងដែលអ្នកនឹងប្រើគឺប៊ូតុង Grove។ វាជាឧបករណ៍ចាប់សញ្ញាឌីជីថលដែលបើក ឬបិទសញ្ញា។ ប៊ូតុងទាំងនេះអាចត្រូវបានកំណត់រចនាសម្ព័ន្ធឱ្យបញ្ជូនសញ្ញាខ្ពស់នៅពេលចុច ហើយសញ្ញាទាបនៅពេលមិនចុច ឬបញ្ជូនសញ្ញាទាបនៅពេលចុច និងសញ្ញាខ្ពស់នៅពេលមិនចុច។

ប្រសិនបើអ្នកកំពុងប្រើ ReSpeaker 2-Mics Pi HAT ជាមីក្រូហ្វូន នោះមិនចាំបាច់ភ្ជាប់ប៊ូតុងទេ ព្រោះ HAT នេះមានប៊ូតុងភ្ជាប់មកជាមួយរួចហើយ។ រំលងទៅផ្នែកបន្ទាប់។

### ភ្ជាប់ប៊ូតុង

ប៊ូតុងអាចត្រូវបានភ្ជាប់ទៅ Grove base hat។

#### កិច្ចការ - ភ្ជាប់ប៊ូតុង

![ប៊ូតុង Grove មួយ](../../../../../translated_images/km/grove-button.a70cfbb809a85636.webp)

1. ដោតចុងម្ខាងនៃខ្សែ Grove ទៅក្នុងរន្ធនៅលើម៉ូឌុលប៊ូតុង។ វាអាចដោតចូលបានតែមួយទិសប៉ុណ្ណោះ។

1. នៅពេល Raspberry Pi បិទ សូមភ្ជាប់ចុងម្ខាងទៀតនៃខ្សែ Grove ទៅនឹងរន្ធឌីជីថលដែលមានស្លាក **D5** នៅលើ Grove Base hat ដែលភ្ជាប់ទៅនឹង Pi។ រន្ធនេះស្ថិតនៅទីពីរពីខាងឆ្វេង ក្នុងជួររន្ធដែលនៅជាប់នឹង GPIO pins។

![ប៊ូតុង Grove ដែលភ្ជាប់ទៅនឹងរន្ធ D5](../../../../../translated_images/km/pi-button.c7a1a4f55943341c.webp)

## ថតសំឡេង

អ្នកអាចថតសំឡេងពីមីក្រូហ្វូនដោយប្រើកូដ Python។

### កិច្ចការ - ថតសំឡេង

1. បើក Pi ហើយរង់ចាំឱ្យវាចាប់ផ្ដើម

1. បើក VS Code ដោយផ្ទាល់នៅលើ Pi ឬភ្ជាប់តាមរយៈផ្នែកបន្ថែម Remote SSH។

1. កញ្ចប់ PyAudio Pip មានមុខងារសម្រាប់ថត និងចាក់សំឡេងឡើងវិញ។ កញ្ចប់នេះអាស្រ័យលើបណ្ណាល័យសំឡេងមួយចំនួនដែលត្រូវដំឡើងជាមុន។ ដំណើរការពាក្យបញ្ជាខាងក្រោមនៅក្នុងស្ថានីយ ដើម្បីដំឡើងវា៖

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. ដំឡើងកញ្ចប់ PyAudio Pip។

    ```sh
    pip3 install pyaudio
    ```

1. បង្កើតថតថ្មីមួយឈ្មោះ `smart-timer` ហើយបន្ថែមឯកសារមួយឈ្មោះ `app.py` ទៅក្នុងថតនេះ។

1. បន្ថែមការនាំចូលខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារនេះ៖

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    វានាំចូល `pyaudio` ម៉ូឌុល ម៉ូឌុល Python ស្តង់ដារមួយចំនួនសម្រាប់គ្រប់គ្រងឯកសារ wave និង `grove.factory` ម៉ូឌុលដើម្បីនាំចូល `Factory` សម្រាប់បង្កើតថ្នាក់ប៊ូតុង។

1. នៅខាងក្រោមនេះ បន្ថែមកូដដើម្បីបង្កើតប៊ូតុង Grove។

    ប្រសិនបើអ្នកកំពុងប្រើ ReSpeaker 2-Mics Pi HAT សូមប្រើកូដខាងក្រោម៖

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    វាបង្កើតប៊ូតុងមួយនៅលើច្រក **D17**, ដែលជាច្រកដែលប៊ូតុងនៅលើ ReSpeaker 2-Mics Pi HAT ត្រូវបានភ្ជាប់ទៅ។ ប៊ូតុងនេះត្រូវបានកំណត់ឱ្យបញ្ជូនសញ្ញាទាបនៅពេលចុច។

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    វាបង្កើតប៊ូតុងមួយនៅលើច្រក **D5** ដែលត្រូវបានកំណត់ឱ្យបញ្ជូនសញ្ញាខ្ពស់នៅពេលចុច។

1. នៅខាងក្រោមនេះ បង្កើត instance នៃថ្នាក់ PyAudio ដើម្បីគ្រប់គ្រងសំឡេង៖

    ```python
    audio = pyaudio.PyAudio()
    ```

1. ប្រកាសលេខកាតផ្នែករឹងសម្រាប់មីក្រូហ្វូន និងឧបករណ៍បំពងសំឡេង។ នេះជាលេខកាតដែលអ្នកបានរកឃើញដោយដំណើរការ `arecord -l` និង `aplay -l` ពីមុនក្នុងមេរៀននេះ។

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    ជំនួស `<microphone card number>` ដោយលេខកាតមីក្រូហ្វូនរបស់អ្នក។

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. នៅខាងក្រោមនេះ ប្រកាសអត្រាគំរូដែលត្រូវប្រើសម្រាប់ការថត និងចាក់សំឡេងឡើងវិញ។ អ្នកប្រហែលជាត្រូវផ្លាស់ប្តូរវា អាស្រ័យលើផ្នែករឹងដែលអ្នកកំពុងប្រើ។

    ```python
    rate = 48000 #48KHz
    ```

    ប្រសិនបើអ្នកទទួលបានកំហុសអត្រាគំរូនៅពេលដំណើរការកូដនេះនៅពេលក្រោយ សូមប្ដូរតម្លៃនេះទៅជា `44100` ឬ `16000`។ តម្លៃកាន់តែខ្ពស់ គុណភាពសំឡេងកាន់តែល្អ។

1. នៅខាងក្រោមនេះ បង្កើតមុខងារថ្មីមួយឈ្មោះ `capture_audio`។ មុខងារនេះនឹងត្រូវបានហៅដើម្បីថតសំឡេងពីមីក្រូហ្វូន៖

    ```python
    def capture_audio():
    ```

1. នៅក្នុងមុខងារនេះ បន្ថែមកូដខាងក្រោមដើម្បីថតសំឡេង៖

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

    កូដនេះបើកស្ទ្រីមបញ្ចូលសំឡេងដោយប្រើវត្ថុ PyAudio។ ស្ទ្រីមនេះនឹងថតសំឡេងពីមីក្រូហ្វូននៅ 16KHz ដោយចាប់យកជាបណ្ដុំនីមួយៗដែលមានទំហំ 4096 បៃ។

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. បន្ថែមកូដខាងក្រោមទៅចុងបញ្ចប់នៃមុខងារនេះ៖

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

    កូដនេះបង្កើតបណ្ដោះអាសន្នគោលពីរ ហើយសរសេរសំឡេងដែលបានថតទាំងអស់ទៅក្នុងនោះជា [ឯកសារ WAV](https://wikipedia.org/wiki/WAV)។ នេះជាវិធីស្តង់ដារមួយសម្រាប់សរសេរសំឡេងដែលមិនបានបង្ហាប់ទៅក្នុងឯកសារ។ បន្ទាប់មកបណ្ដោះអាសន្ននេះត្រូវបានត្រឡប់មកវិញ។

1. បន្ថែមមុខងារ `play_audio` ខាងក្រោម ដើម្បីចាក់បណ្ដោះអាសន្នសំឡេងឡើងវិញ៖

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

    មុខងារនេះបើកស្ទ្រីមសំឡេងមួយទៀត ដែលលើកនេះសម្រាប់បញ្ចេញសំឡេង ដើម្បីចាក់សំឡេង។ វាប្រើការកំណត់ដូចគ្នានឹងស្ទ្រីមបញ្ចូល។ បន្ទាប់មកបណ្ដោះអាសន្នត្រូវបានបើកជាឯកសារ wave ហើយសរសេរទៅកាន់ស្ទ្រីមបញ្ចេញជាបណ្ដុំនៃ 4096 បៃ ដើម្បីចាក់សំឡេង។ បន្ទាប់មកស្ទ្រីមត្រូវបានបិទ។

1. បន្ថែមកូដខាងក្រោមមុខងារ `capture_audio` ដើម្បីធ្វើរង្វិលជុំរហូតដល់ចុចប៊ូតុង។ នៅពេលចុចប៊ូតុង សំឡេងនឹងត្រូវបានថត រួចចាក់ឡើងវិញ។

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. ដំណើរការកូដ។ ចុចប៊ូតុង ហើយនិយាយទៅកាន់មីក្រូហ្វូន។ លែងប៊ូតុងនៅពេលអ្នករួចរាល់ នោះអ្នកនឹងឮសំឡេងដែលបានថត។

    អ្នកអាចទទួលបានកំហុស ALSA មួយចំនួននៅពេលបង្កើត instance PyAudio។ នេះបណ្តាលមកពីការកំណត់រចនាសម្ព័ន្ធលើ Pi សម្រាប់ឧបករណ៍សំឡេងដែលអ្នកមិនមាន។ អ្នកអាចមិនអើពើនឹងកំហុសទាំងនេះបាន។

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    ប្រសិនបើអ្នកទទួលបានកំហុសខាងក្រោម៖

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    បន្ទាប់មកប្ដូរ `rate` ទៅជា 44100 ឬ 16000។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) ។

😀 កម្មវិធីថតសំឡេងរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->