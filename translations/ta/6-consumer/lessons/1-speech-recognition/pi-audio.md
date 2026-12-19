# ஆடியோவைப் பதிவு செய்தல் - Raspberry Pi

இந்தப் பாடப்பகுதியில், உங்கள் Raspberry Pi-யில் ஆடியோவைப் பதிவு செய்யும் குறியீட்டை எழுதுவீர்கள். ஒரு பொத்தான் மூலம் ஆடியோ பதிவு கட்டுப்படுத்தப்படும்.

## வன்பொருள்

ஆடியோ பதிவைக் கட்டுப்படுத்த Raspberry Pi-க்கு ஒரு பொத்தான் தேவை.

நீங்கள் பயன்படுத்தும் பொத்தான் Grove பொத்தான். இது சிக்னலை இயக்கும் அல்லது அணைக்கும் டிஜிட்டல் சென்சார். பொத்தானை அழுத்தும்போது உயர் சிக்னலையும், அழுத்தாதபோது தாழ் சிக்னலையும் அனுப்புமாறு இந்தப் பொத்தான்களை அமைக்கலாம்; அல்லது அழுத்தும்போது தாழ் சிக்னலையும், அழுத்தாதபோது உயர் சிக்னலையும் அனுப்புமாறு அமைக்கலாம்.

நீங்கள் ஒலிவாங்கியாக ReSpeaker 2-Mics Pi HAT-ஐப் பயன்படுத்தினால், இந்த HAT-இல் ஏற்கெனவே ஒரு பொத்தான் பொருத்தப்பட்டிருப்பதால், பொத்தானை இணைக்கத் தேவையில்லை. அடுத்த பகுதிக்குச் செல்லவும்.

### பொத்தானை இணைக்கவும்

பொத்தானை Grove base hat-உடன் இணைக்கலாம்.

#### பணி - பொத்தானை இணைக்கவும்

![ஒரு Grove பொத்தான்](../../../../../translated_images/ta/grove-button.a70cfbb809a85636.webp)

1. Grove கேபிளின் ஒரு முனையைப் பொத்தான் தொகுதியின் சாக்கெட்டில் செருகவும். அது ஒரே திசையில்தான் பொருந்தும்.

1. Raspberry Pi-யின் மின்சாரத்தை அணைத்த நிலையில், Grove கேபிளின் மறுமுனையை டிஜிட்டல் சாக்கெட்டுடன் இணைக்கவும்; அதில் **D5** என்று குறிக்கப்பட்டிருக்கும். இது Pi-யுடன் இணைக்கப்பட்டுள்ள Grove Base hat-இல், GPIO பின்களுக்கு அருகிலுள்ள சாக்கெட் வரிசையில் இடமிருந்து இரண்டாவது சாக்கெட் ஆகும்.

![D5 சாக்கெட்டுடன் இணைக்கப்பட்ட Grove பொத்தான்](../../../../../translated_images/ta/pi-button.c7a1a4f55943341c.webp)

## ஆடியோவைப் பதிவு செய்தல்

Python குறியீட்டைப் பயன்படுத்தி ஒலிவாங்கியிலிருந்து ஆடியோவைப் பதிவு செய்யலாம்.

### பணி - ஆடியோவைப் பதிவு செய்யவும்

1. Pi-யை இயக்கி, அது துவங்கும் வரை காத்திருக்கவும்

1. VS Code-ஐ Pi-யிலேயே நேரடியாகத் திறக்கவும் அல்லது Remote SSH நீட்டிப்பைப் பயன்படுத்தி இணைக்கவும்.

1. PyAudio Pip தொகுப்பில் ஆடியோவைப் பதிவுசெய்து மீண்டும் இயக்குவதற்கான செயல்பாடுகள் உள்ளன. இந்தத் தொகுப்பு முதலில் நிறுவ வேண்டிய சில ஆடியோ நூலகங்களைச் சார்ந்துள்ளது. அவற்றை நிறுவ முனையத்தில் பின்வரும் கட்டளைகளை இயக்கவும்:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip தொகுப்பை நிறுவவும்.

    ```sh
    pip3 install pyaudio
    ```

1. என்று பெயரிட்டு புதிய கோப்புறையை உருவாக்கி, `smart-timer` என்று பெயரிட்ட கோப்பைச் சேர்த்து `app.py` இந்தக் கோப்புறையில் வைக்கவும்.

1. இந்தக் கோப்பின் தொடக்கத்தில் பின்வரும் இறக்குமதிகளைச் சேர்க்கவும்:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    இது `pyaudio` தொகுதியையும், WAV கோப்புகளைக் கையாளும் சில நிலையான Python தொகுதிகளையும், `grove.factory` தொகுதியையும் இறக்குமதி செய்து ஒரு `Factory` பொத்தான் வகுப்பை உருவாக்குகிறது.

1. இதற்குக் கீழே, Grove பொத்தானை உருவாக்கும் குறியீட்டைச் சேர்க்கவும்.

    நீங்கள் ReSpeaker 2-Mics Pi HAT-ஐப் பயன்படுத்துகிறீர்கள் என்றால், பின்வரும் குறியீட்டைப் பயன்படுத்தவும்:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    இது பின்வரும் போர்ட்டில் ஒரு பொத்தானை உருவாக்குகிறது: **D17**, ReSpeaker 2-Mics Pi HAT-இல் உள்ள பொத்தான் இணைக்கப்பட்டிருக்கும் போர்ட் இது. அழுத்தும்போது தாழ் சிக்னலை அனுப்புமாறு இந்தப் பொத்தான் அமைக்கப்பட்டுள்ளது.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    இது பின்வரும் போர்ட்டில் ஒரு பொத்தானை உருவாக்குகிறது: **D5** அழுத்தும்போது உயர் சிக்னலை அனுப்புமாறு இது அமைக்கப்பட்டுள்ளது.

1. இதற்குக் கீழே, ஆடியோவைக் கையாள PyAudio வகுப்பின் நிகழ்வொன்றை உருவாக்கவும்:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. ஒலிவாங்கி மற்றும் ஒலிபெருக்கிக்கான வன்பொருள் அட்டை எண்ணை அறிவிக்கவும். இந்தப் பாடத்தில் முன்பு `arecord -l` இயக்கி, `aplay -l` கண்டறிந்த அட்டை எண்ணாக இது இருக்கும்.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    இதை `<microphone card number>` உங்கள் ஒலிவாங்கி அட்டையின் எண்ணால் மாற்றவும்.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. இதற்குக் கீழே, ஆடியோ பதிவுக்கும் மீளியக்கத்திற்கும் பயன்படுத்த வேண்டிய மாதிரி விகிதத்தை அறிவிக்கவும். நீங்கள் பயன்படுத்தும் வன்பொருளைப் பொறுத்து இதை மாற்ற வேண்டியிருக்கலாம்.

    ```python
    rate = 48000 #48KHz
    ```

    பின்னர் இந்தக் குறியீட்டை இயக்கும்போது மாதிரி விகிதப் பிழைகள் ஏற்பட்டால், இந்த மதிப்பை `44100` அல்லது `16000`என மாற்றவும். மதிப்பு அதிகமாக இருந்தால், ஒலியின் தரம் சிறப்பாக இருக்கும்.

1. இதற்குக் கீழே, `capture_audio`என்று பெயரிடப்பட்ட புதிய செயல்பாட்டை உருவாக்கவும். ஒலிவாங்கியிலிருந்து ஆடியோவைப் பதிவுசெய்ய இது அழைக்கப்படும்:

    ```python
    def capture_audio():
    ```

1. இந்தச் செயல்பாட்டுக்குள், ஆடியோவைப் பதிவுசெய்யப் பின்வருவனவற்றைச் சேர்க்கவும்:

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

    இந்தக் குறியீடு PyAudio பொருளைப் பயன்படுத்தி ஆடியோ உள்ளீட்டு ஸ்ட்ரீமைத் திறக்கிறது. இந்த ஸ்ட்ரீம் ஒலிவாங்கியிலிருந்து 16KHz-இல் ஆடியோவைப் பதிவுசெய்து, ஒவ்வொன்றும் 4096 பைட் அளவுள்ள இடையகங்களில் சேமிக்கும்.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. இந்தச் செயல்பாட்டின் முடிவில் பின்வருவனவற்றைச் சேர்க்கவும்:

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

    இந்தக் குறியீடு ஒரு பைனரி இடையகத்தை உருவாக்கி, பதிவுசெய்யப்பட்ட ஆடியோ அனைத்தையும் அதில் [WAV கோப்பாக](https://wikipedia.org/wiki/WAV)எழுதுகிறது. சுருக்கப்படாத ஆடியோவை கோப்பில் எழுதுவதற்கான பொதுவான வழி இது. பின்னர் இந்த இடையகம் திருப்பி அனுப்பப்படும்.

1. ஆடியோ இடையகத்தை மீண்டும் இயக்கப் பின்வரும் `play_audio` செயல்பாட்டைச் சேர்க்கவும்:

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

    இந்தச் செயல்பாடு மற்றொரு ஆடியோ ஸ்ட்ரீமைத் திறக்கிறது; இம்முறை வெளியீட்டிற்காக — ஆடியோவை இயக்குவதற்கு. உள்ளீட்டு ஸ்ட்ரீமில் பயன்படுத்திய அதே அமைப்புகளை இது பயன்படுத்துகிறது. பின்னர் இடையகம் WAV கோப்பாகத் திறக்கப்பட்டு, ஆடியோவை இயக்குவதற்காக 4096 பைட் துண்டுகளாக வெளியீட்டு ஸ்ட்ரீமில் எழுதப்படும். அதன் பிறகு ஸ்ட்ரீம் மூடப்படும்.

1. பின்வரும் `capture_audio` செயல்பாட்டுக்குக் கீழே, பொத்தான் அழுத்தப்படும் வரை மீண்டும் மீண்டும் இயங்கும் குறியீட்டைச் சேர்க்கவும். பொத்தான் அழுத்தப்பட்டதும், ஆடியோ பதிவு செய்யப்பட்டு பின்னர் இயக்கப்படும்.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. குறியீட்டை இயக்கவும். பொத்தானை அழுத்தி, ஒலிவாங்கியில் பேசவும். பேசி முடித்ததும் பொத்தானை விடுவித்தால், உங்கள் பதிவைக் கேட்கலாம்.

    PyAudio நிகழ்வு உருவாக்கப்படும்போது சில ALSA பிழைகள் ஏற்படலாம். உங்களிடம் இல்லாத ஆடியோ சாதனங்களுக்காக Pi-யில் செய்யப்பட்டுள்ள உள்ளமைவே இதற்குக் காரணம். இந்தப் பிழைகளைப் புறக்கணிக்கலாம்.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    பின்வரும் பிழை ஏற்பட்டால்:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    இதனை `rate` 44100 அல்லது 16000 என மாற்றவும்.

> இந்தக் குறியீட்டை [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) கோப்புறையில் காணலாம்.

😀 உங்கள் ஆடியோ பதிவு நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->