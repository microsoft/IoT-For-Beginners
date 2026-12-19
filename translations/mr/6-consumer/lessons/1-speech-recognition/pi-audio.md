# ऑडिओ रेकॉर्ड करा - Raspberry Pi

या धड्याच्या या भागात, तुम्ही Raspberry Pi वर ऑडिओ रेकॉर्ड करण्यासाठी कोड लिहाल. ऑडिओ रेकॉर्डिंग एका बटणाद्वारे नियंत्रित केले जाईल.

## हार्डवेअर

ऑडिओ रेकॉर्डिंग नियंत्रित करण्यासाठी Raspberry Pi ला एका बटणाची आवश्यकता आहे.

तुम्ही वापरणार असलेले बटण Grove बटण आहे. हा एक डिजिटल सेन्सर आहे, जो सिग्नल चालू किंवा बंद करतो. बटण दाबल्यावर उच्च सिग्नल आणि न दाबल्यावर निम्न सिग्नल पाठवण्यासाठी, किंवा दाबल्यावर निम्न आणि न दाबल्यावर उच्च सिग्नल पाठवण्यासाठी ही बटणे कॉन्फिगर करता येतात.

मायक्रोफोन म्हणून ReSpeaker 2-Mics Pi HAT वापरत असल्यास, बटण जोडण्याची आवश्यकता नाही, कारण या HAT मध्ये बटण आधीपासूनच बसवलेले आहे. पुढील विभागाकडे जा.

### बटण जोडा

बटण Grove बेस HAT ला जोडता येते.

#### कार्य - बटण जोडा

![Grove बटण](../../../../../translated_images/mr/grove-button.a70cfbb809a85636.webp)

1. Grove केबलचे एक टोक बटण मॉड्यूलवरील सॉकेटमध्ये घाला. ते केवळ एका दिशेनेच बसेल.

1. Raspberry Pi बंद असताना, Grove केबलचे दुसरे टोक डिजिटल सॉकेटला जोडा. त्यावर **D5** अशी खूण आहे आणि ते Pi ला जोडलेल्या Grove Base HAT वर आहे. GPIO पिनच्या शेजारी असलेल्या सॉकेट्सच्या रांगेत हे सॉकेट डावीकडून दुसरे आहे.

![D5 सॉकेटला जोडलेले Grove बटण](../../../../../translated_images/mr/pi-button.c7a1a4f55943341c.webp)

## ऑडिओ रेकॉर्ड करा

Python कोड वापरून तुम्ही मायक्रोफोनमधून ऑडिओ रेकॉर्ड करू शकता.

### कार्य - ऑडिओ रेकॉर्ड करा

1. Pi सुरू करा आणि बूट होण्याची प्रतीक्षा करा

1. VS Code थेट Pi वर सुरू करा किंवा Remote SSH extension द्वारे कनेक्ट करा.

1. PyAudio Pip पॅकेजमध्ये ऑडिओ रेकॉर्ड आणि प्ले बॅक करण्यासाठी फंक्शन्स आहेत. हे पॅकेज काही ऑडिओ लायब्ररींवर अवलंबून आहे, ज्या आधी स्थापित करणे आवश्यक आहे. त्या स्थापित करण्यासाठी टर्मिनलमध्ये पुढील कमांड चालवा:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip पॅकेज स्थापित करा.

    ```sh
    pip3 install pyaudio
    ```

1. नावाचे नवीन फोल्डर तयार करा `smart-timer` आणि नावाची फाइल जोडा `app.py` या फोल्डरमध्ये.

1. या फाइलच्या सुरुवातीला पुढील imports जोडा:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    यामुळे `pyaudio` मॉड्यूल, wave फाइल हाताळण्यासाठी काही मानक Python मॉड्यूल्स आणि `grove.factory` मॉड्यूल import होते, ज्यामुळे `Factory` बटण क्लास तयार करता येतो.

1. याखाली, Grove बटण तयार करण्यासाठी कोड जोडा.

    तुम्ही ReSpeaker 2-Mics Pi HAT वापरत असल्यास, पुढील कोड वापरा:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    यामुळे पोर्टवर बटण तयार होते **D17**, हा तो पोर्ट आहे ज्याला ReSpeaker 2-Mics Pi HAT वरील बटण जोडलेले आहे. दाबल्यावर निम्न सिग्नल पाठवण्यासाठी हे बटण सेट केले आहे.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    यामुळे पोर्टवर बटण तयार होते **D5** दाबल्यावर उच्च सिग्नल पाठवण्यासाठी ते सेट केले आहे.

1. याखाली, ऑडिओ हाताळण्यासाठी PyAudio क्लासचा एक instance तयार करा:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. मायक्रोफोन आणि स्पीकरसाठी हार्डवेअर कार्ड क्रमांक घोषित करा. हा तो क्रमांक असेल जो तुम्हाला चालवून मिळाला `arecord -l` आणि `aplay -l` या धड्याच्या आधी.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    याऐवजी `<microphone card number>` तुमच्या मायक्रोफोन कार्डचा क्रमांक द्या.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. याखाली, ऑडिओ रेकॉर्डिंग आणि प्लेबॅकसाठी वापरायचा सॅम्पल रेट घोषित करा. तुम्ही वापरत असलेल्या हार्डवेअरनुसार तो बदलावा लागू शकतो.

    ```python
    rate = 48000 #48KHz
    ```

    हा कोड नंतर चालवताना सॅम्पल रेटशी संबंधित त्रुटी आल्यास, हे मूल्य बदला `44100` किंवा `16000`. मूल्य जितके जास्त, तितकी ध्वनीची गुणवत्ता चांगली.

1. याखाली, नावाचे नवीन फंक्शन तयार करा `capture_audio`. मायक्रोफोनमधून ऑडिओ रेकॉर्ड करण्यासाठी हे फंक्शन कॉल केले जाईल:

    ```python
    def capture_audio():
    ```

1. ऑडिओ रेकॉर्ड करण्यासाठी या फंक्शनमध्ये पुढील कोड जोडा:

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

    हा कोड PyAudio ऑब्जेक्ट वापरून ऑडिओ इनपुट स्ट्रीम उघडतो. ही स्ट्रीम मायक्रोफोनमधून 16KHz वर ऑडिओ रेकॉर्ड करते आणि तो 4096 बाइट आकाराच्या बफर्समध्ये साठवते.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. या फंक्शनच्या शेवटी पुढील कोड जोडा:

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

    हा कोड बायनरी बफर तयार करतो आणि रेकॉर्ड केलेला सर्व ऑडिओ त्यात [WAV फाइल](https://wikipedia.org/wiki/WAV)म्हणून लिहितो. ऑडिओ फाइलमध्ये असंपीडित स्वरूपात लिहिण्याची ही एक मानक पद्धत आहे. त्यानंतर हा बफर परत केला जातो.

1. पुढील `play_audio` फंक्शन ऑडिओ बफर प्ले बॅक करण्यासाठी जोडा:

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

    हे फंक्शन दुसरी ऑडिओ स्ट्रीम उघडते; यावेळी आउटपुटसाठी, म्हणजे ऑडिओ प्ले करण्यासाठी. यात इनपुट स्ट्रीमसारखीच सेटिंग्ज वापरली आहेत. त्यानंतर बफर wave फाइल म्हणून उघडला जातो आणि 4096 बाइटच्या तुकड्यांमध्ये आउटपुट स्ट्रीमवर लिहिला जातो, त्यामुळे ऑडिओ प्ले होतो. त्यानंतर स्ट्रीम बंद केली जाते.

1. पुढील कोड `capture_audio` फंक्शनच्या खाली जोडा. बटण दाबेपर्यंत हा कोड लूपमध्ये चालतो. बटण दाबल्यावर ऑडिओ रेकॉर्ड केला जातो आणि नंतर प्ले केला जातो.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. कोड चालवा. बटण दाबून मायक्रोफोनमध्ये बोला. बोलून झाल्यावर बटण सोडा; तुम्हाला केलेले रेकॉर्डिंग ऐकू येईल.

    PyAudio instance तयार होताना तुम्हाला काही ALSA त्रुटी दिसू शकतात. तुमच्याकडे नसलेल्या ऑडिओ डिव्हाइसेससाठी Pi वरील कॉन्फिगरेशनमुळे या त्रुटी येतात. तुम्ही त्यांच्याकडे दुर्लक्ष करू शकता.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    पुढील त्रुटी आल्यास:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    तर `rate` 44100 किंवा 16000 पैकी एक करा.

> 💁 हा कोड तुम्हाला [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) फोल्डरमध्ये मिळेल.

😀 तुमचा ऑडिओ रेकॉर्डिंग प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->