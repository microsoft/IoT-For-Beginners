# ഓഡിയോ പകർത്തുക - Raspberry Pi

ഈ പാഠഭാഗത്തിൽ, നിങ്ങളുടെ Raspberry Pi-യിൽ ഓഡിയോ പകർത്താനുള്ള കോഡ് എഴുതും. ഒരു ബട്ടൺ ഉപയോഗിച്ചാണ് ഓഡിയോ പകർത്തൽ നിയന്ത്രിക്കുക.

## ഹാർഡ്‌വെയർ

ഓഡിയോ പകർത്തൽ നിയന്ത്രിക്കാൻ Raspberry Pi-ക്ക് ഒരു ബട്ടൺ ആവശ്യമാണ്.

നിങ്ങൾ ഉപയോഗിക്കുന്ന ബട്ടൺ Grove ബട്ടണാണ്. സിഗ്നൽ ഓണാക്കുകയോ ഓഫാക്കുകയോ ചെയ്യുന്ന ഒരു ഡിജിറ്റൽ സെൻസറാണിത്. ബട്ടൺ അമർത്തുമ്പോൾ ഉയർന്ന സിഗ്നലും അമർത്താത്തപ്പോൾ താഴ്ന്ന സിഗ്നലും അയയ്ക്കുന്ന തരത്തിലോ, അമർത്തുമ്പോൾ താഴ്ന്ന സിഗ്നലും അമർത്താത്തപ്പോൾ ഉയർന്ന സിഗ്നലും അയയ്ക്കുന്ന തരത്തിലോ ഈ ബട്ടണുകൾ ക്രമീകരിക്കാം.

മൈക്രോഫോണായി ReSpeaker 2-Mics Pi HAT ഉപയോഗിക്കുന്നുവെങ്കിൽ, ഈ HAT-ൽ ബട്ടൺ ഇതിനകം ഘടിപ്പിച്ചിട്ടുള്ളതിനാൽ മറ്റൊരു ബട്ടൺ ബന്ധിപ്പിക്കേണ്ടതില്ല. അടുത്ത ഭാഗത്തേക്ക് പോകുക.

### ബട്ടൺ ബന്ധിപ്പിക്കുക

Grove base HAT-ലേക്ക് ബട്ടൺ ബന്ധിപ്പിക്കാം.

#### ചുമതല - ബട്ടൺ ബന്ധിപ്പിക്കുക

![ഒരു Grove ബട്ടൺ](../../../../../translated_images/ml/grove-button.a70cfbb809a85636.webp)

1. Grove കേബിളിന്റെ ഒരറ്റം ബട്ടൺ മൊഡ്യൂളിലെ സോക്കറ്റിലേക്ക് തിരുകുക. ഇത് ഒരു ദിശയിൽ മാത്രമേ കയറൂ.

1. Raspberry Pi-യുടെ പവർ ഓഫ് ചെയ്തിരിക്കുമ്പോൾ, Grove കേബിളിന്റെ മറ്റേയറ്റം **D5** എന്ന് അടയാളപ്പെടുത്തിയിരിക്കുന്ന ഡിജിറ്റൽ സോക്കറ്റിലേക്ക് ബന്ധിപ്പിക്കുക. ഇത് Pi-യിൽ ഘടിപ്പിച്ചിരിക്കുന്ന Grove Base HAT-ലാണ്. GPIO പിന്നുകൾക്കടുത്തുള്ള സോക്കറ്റുകളുടെ നിരയിൽ ഇടത്തുനിന്ന് രണ്ടാമത്തേതാണ് ഈ സോക്കറ്റ്.

![D5 സോക്കറ്റുമായി ബന്ധിപ്പിച്ച Grove ബട്ടൺ](../../../../../translated_images/ml/pi-button.c7a1a4f55943341c.webp)

## ഓഡിയോ പകർത്തുക

Python കോഡ് ഉപയോഗിച്ച് മൈക്രോഫോണിൽനിന്ന് ഓഡിയോ പകർത്താം.

### ചുമതല - ഓഡിയോ പകർത്തുക

1. Pi ഓൺ ചെയ്ത് ബൂട്ട് ആകുന്നതുവരെ കാത്തിരിക്കുക

1. Pi-യിൽ നേരിട്ട് VS Code ആരംഭിക്കുക, അല്ലെങ്കിൽ Remote SSH വിപുലീകരണം ഉപയോഗിച്ച് ബന്ധിപ്പിക്കുക.

1. ഓഡിയോ റെക്കോർഡ് ചെയ്യാനും പ്ലേബാക്ക് ചെയ്യാനും PyAudio Pip പാക്കേജിൽ ഫംഗ്ഷനുകളുണ്ട്. ഈ പാക്കേജിന് ആദ്യം ഇൻസ്റ്റാൾ ചെയ്യേണ്ട ചില ഓഡിയോ ലൈബ്രറികൾ ആവശ്യമാണ്. അവ ഇൻസ്റ്റാൾ ചെയ്യാൻ ടെർമിനലിൽ താഴെ പറയുന്ന കമാൻഡുകൾ പ്രവർത്തിപ്പിക്കുക:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip പാക്കേജ് ഇൻസ്റ്റാൾ ചെയ്യുക.

    ```sh
    pip3 install pyaudio
    ```

1. എന്ന് പേരുള്ള ഒരു പുതിയ ഫോൾഡർ സൃഷ്ടിക്കുക `smart-timer` എന്ന് പേരുള്ള ഒരു ഫയൽ ചേർക്കുക `app.py` ഈ ഫോൾഡറിലേക്ക്.

1. ഈ ഫയലിന്റെ മുകളിൽ താഴെ പറയുന്ന ഇംപോർട്ടുകൾ ചേർക്കുക:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    ഇത് `pyaudio` മൊഡ്യൂളും, വേവ് ഫയലുകൾ കൈകാര്യം ചെയ്യാനുള്ള ചില സാധാരണ Python മൊഡ്യൂളുകളും, `grove.factory` ഇംപോർട്ട് ചെയ്യാനുള്ള മൊഡ്യൂളും ഇംപോർട്ട് ചെയ്യുന്നു `Factory` ബട്ടൺ ക്ലാസ് സൃഷ്ടിക്കാൻ.

1. ഇതിന് താഴെ, Grove ബട്ടൺ സൃഷ്ടിക്കുന്നതിനുള്ള കോഡ് ചേർക്കുക.

    ReSpeaker 2-Mics Pi HAT ഉപയോഗിക്കുന്നുവെങ്കിൽ, താഴെ പറയുന്ന കോഡ് ഉപയോഗിക്കുക:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    ഇത് പോർട്ടിൽ ഒരു ബട്ടൺ സൃഷ്ടിക്കുന്നു **D17**, ReSpeaker 2-Mics Pi HAT-ലെ ബട്ടൺ ബന്ധിപ്പിച്ചിരിക്കുന്ന പോർട്ടാണിത്. അമർത്തുമ്പോൾ താഴ്ന്ന സിഗ്നൽ അയയ്ക്കുന്ന തരത്തിലാണ് ഈ ബട്ടൺ ക്രമീകരിച്ചിരിക്കുന്നത്.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    ഇത് പോർട്ടിൽ ഒരു ബട്ടൺ സൃഷ്ടിക്കുന്നു **D5** അമർത്തുമ്പോൾ ഉയർന്ന സിഗ്നൽ അയയ്ക്കുന്ന തരത്തിലാണ് ഇത് ക്രമീകരിച്ചിരിക്കുന്നത്.

1. ഇതിന് താഴെ, ഓഡിയോ കൈകാര്യം ചെയ്യാൻ PyAudio ക്ലാസിന്റെ ഒരു ഇൻസ്റ്റൻസ് സൃഷ്ടിക്കുക:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. മൈക്രോഫോണിന്റെയും സ്പീക്കറിന്റെയും ഹാർഡ്‌വെയർ കാർഡ് നമ്പർ പ്രഖ്യാപിക്കുക. പ്രവർത്തിപ്പിച്ച് കണ്ടെത്തിയ കാർഡ് നമ്പറാണിത് `arecord -l` കൂടാതെ `aplay -l` ഈ പാഠത്തിൽ നേരത്തെ.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<microphone card number>` നിങ്ങളുടെ മൈക്രോഫോൺ കാർഡിന്റെ നമ്പർ ഉപയോഗിച്ച്.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. ഇതിന് താഴെ, ഓഡിയോ പകർത്താനും പ്ലേബാക്ക് ചെയ്യാനും ഉപയോഗിക്കേണ്ട സാമ്പിൾ നിരക്ക് പ്രഖ്യാപിക്കുക. നിങ്ങൾ ഉപയോഗിക്കുന്ന ഹാർഡ്‌വെയറിനെ ആശ്രയിച്ച് ഇത് മാറ്റേണ്ടി വന്നേക്കാം.

    ```python
    rate = 48000 #48KHz
    ```

    പിന്നീട് ഈ കോഡ് പ്രവർത്തിപ്പിക്കുമ്പോൾ സാമ്പിൾ നിരക്ക് പിശകുകൾ ഉണ്ടായാൽ, ഈ മൂല്യം മാറ്റുക `44100` അല്ലെങ്കിൽ `16000`. മൂല്യം കൂടുന്തോറും ശബ്ദത്തിന്റെ ഗുണനിലവാരം മെച്ചപ്പെടും.

1. എന്ന് പേരുള്ള ഒരു പുതിയ ഫംഗ്ഷൻ സൃഷ്ടിക്കുക `capture_audio`. മൈക്രോഫോണിൽനിന്ന് ഓഡിയോ പകർത്താൻ ഇത് വിളിക്കപ്പെടും:

    ```python
    def capture_audio():
    ```

1. ഓഡിയോ പകർത്താൻ ഈ ഫംഗ്ഷനുള്ളിൽ താഴെ പറയുന്നവ ചേർക്കുക:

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

    ഈ കോഡ് PyAudio ഒബ്ജക്റ്റ് ഉപയോഗിച്ച് ഒരു ഓഡിയോ ഇൻപുട്ട് സ്ട്രീം തുറക്കുന്നു. ഈ സ്ട്രീം മൈക്രോഫോണിൽനിന്ന് 16KHz-ൽ ഓഡിയോ പകർത്തുകയും, ഓരോന്നും 4096 ബൈറ്റ് വലുപ്പമുള്ള ബഫറുകളായി സൂക്ഷിക്കുകയും ചെയ്യും.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. ഈ ഫംഗ്ഷന്റെ അവസാനം താഴെ പറയുന്നവ ചേർക്കുക:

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

    ഈ കോഡ് ഒരു ബൈനറി ബഫർ സൃഷ്ടിക്കുകയും പകർത്തിയ എല്ലാ ഓഡിയോയും അതിലേക്ക് [WAV ഫയലായി](https://wikipedia.org/wiki/WAV)എഴുതുകയും ചെയ്യുന്നു. കംപ്രസ് ചെയ്യാത്ത ഓഡിയോ ഫയലിലേക്ക് എഴുതുന്നതിനുള്ള സാധാരണ രീതിയാണിത്. തുടർന്ന് ഈ ബഫർ തിരികെ നൽകും.

1. താഴെ പറയുന്ന `play_audio` ഫംഗ്ഷൻ ഓഡിയോ ബഫർ പ്ലേബാക്ക് ചെയ്യാൻ ചേർക്കുക:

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

    ഈ ഫംഗ്ഷൻ മറ്റൊരു ഓഡിയോ സ്ട്രീം തുറക്കുന്നു; ഇത്തവണ ഓഡിയോ പ്ലേ ചെയ്യുന്നതിനുള്ള ഔട്ട്പുട്ട് സ്ട്രീമാണിത്. ഇൻപുട്ട് സ്ട്രീമിലെ അതേ ക്രമീകരണങ്ങളാണ് ഇത് ഉപയോഗിക്കുന്നത്. തുടർന്ന് ബഫർ വേവ് ഫയലായി തുറന്ന് 4096 ബൈറ്റ് വീതമുള്ള ഭാഗങ്ങളായി ഔട്ട്പുട്ട് സ്ട്രീമിലേക്ക് എഴുതുന്നു; അങ്ങനെ ഓഡിയോ പ്ലേ ചെയ്യുന്നു. പിന്നീട് സ്ട്രീം അടയ്ക്കുന്നു.

1. താഴെ പറയുന്ന കോഡ് `capture_audio` ഫംഗ്ഷനു താഴെ ചേർത്ത് ബട്ടൺ അമർത്തുന്നതുവരെ ലൂപ്പ് ചെയ്യുക. ബട്ടൺ അമർത്തിയാൽ ഓഡിയോ പകർത്തുകയും തുടർന്ന് പ്ലേ ചെയ്യുകയും ചെയ്യും.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. കോഡ് പ്രവർത്തിപ്പിക്കുക. ബട്ടൺ അമർത്തി മൈക്രോഫോണിലേക്ക് സംസാരിക്കുക. സംസാരിച്ചുകഴിഞ്ഞാൽ ബട്ടൺ വിടുക; റെക്കോർഡിംഗ് കേൾക്കാം.

    PyAudio ഇൻസ്റ്റൻസ് സൃഷ്ടിക്കുമ്പോൾ ചില ALSA പിശകുകൾ ഉണ്ടായേക്കാം. നിങ്ങളുടെ പക്കലില്ലാത്ത ഓഡിയോ ഉപകരണങ്ങൾക്കായി Pi-യിലെ ക്രമീകരണം ഉള്ളതിനാലാണിത്. ഈ പിശകുകൾ അവഗണിക്കാം.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    താഴെ പറയുന്ന പിശക് ലഭിച്ചാൽ:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    എന്നതിനെ മാറ്റുക `rate` 44100 അല്ലെങ്കിൽ 16000 ആക്കുക.

> 💁 ഈ കോഡ് കണ്ടെത്താനാകുന്നത് [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) ഫോൾഡറിലാണ്.

😀 നിങ്ങളുടെ ഓഡിയോ റെക്കോർഡിംഗ് പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->