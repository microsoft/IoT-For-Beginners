# ऑडियो कैप्चर करें - Raspberry Pi

इस पाठ के इस भाग में, आप अपने Raspberry Pi पर ऑडियो कैप्चर करने के लिए कोड लिखेंगे। ऑडियो कैप्चर को एक बटन से नियंत्रित किया जाएगा।

## हार्डवेयर

ऑडियो कैप्चर को नियंत्रित करने के लिए Raspberry Pi को एक बटन की आवश्यकता है।

आप जिस बटन का उपयोग करेंगे, वह Grove बटन है। यह एक डिजिटल सेंसर है जो सिग्नल को चालू या बंद करता है। इन बटनों को इस तरह कॉन्फ़िगर किया जा सकता है कि बटन दबाने पर हाई सिग्नल और न दबाने पर लो सिग्नल भेजें, या दबाने पर लो और न दबाने पर हाई सिग्नल भेजें।

यदि आप माइक्रोफ़ोन के रूप में ReSpeaker 2-Mics Pi HAT का उपयोग कर रहे हैं, तो बटन कनेक्ट करने की आवश्यकता नहीं है, क्योंकि इस HAT में पहले से एक बटन लगा है। अगले अनुभाग पर जाएँ।

### बटन कनेक्ट करें

बटन को Grove बेस HAT से कनेक्ट किया जा सकता है।

#### कार्य - बटन कनेक्ट करें

![एक Grove बटन](../../../../../translated_images/hi/grove-button.a70cfbb809a85636.webp)

1. Grove केबल का एक सिरा बटन मॉड्यूल के सॉकेट में लगाएँ। यह केवल एक ही दिशा में लगेगा।

1. Raspberry Pi की बिजली बंद होने पर, Grove केबल का दूसरा सिरा उस डिजिटल सॉकेट से कनेक्ट करें जिस पर यह निशान है **D5** Pi से जुड़े Grove Base HAT पर। यह सॉकेट, GPIO पिनों के पास वाली सॉकेट की पंक्ति में बाईं ओर से दूसरा है।

![सॉकेट D5 से कनेक्ट किया गया Grove बटन](../../../../../translated_images/hi/pi-button.c7a1a4f55943341c.webp)

## ऑडियो कैप्चर करें

आप Python कोड का उपयोग करके माइक्रोफ़ोन से ऑडियो कैप्चर कर सकते हैं।

### कार्य - ऑडियो कैप्चर करें

1. Pi को चालू करें और उसके बूट होने तक प्रतीक्षा करें

1. VS Code को सीधे Pi पर खोलें, या Remote SSH एक्सटेंशन के ज़रिए कनेक्ट करें।

1. PyAudio Pip पैकेज में ऑडियो रिकॉर्ड करने और वापस चलाने के फ़ंक्शन हैं। यह पैकेज कुछ ऑडियो लाइब्रेरी पर निर्भर करता है, जिन्हें पहले इंस्टॉल करना आवश्यक है। इन्हें इंस्टॉल करने के लिए टर्मिनल में निम्नलिखित कमांड चलाएँ:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip पैकेज इंस्टॉल करें।

    ```sh
    pip3 install pyaudio
    ```

1. नाम का एक नया फ़ोल्डर बनाएँ `smart-timer` और उसमें नाम की एक फ़ाइल जोड़ें `app.py` ।

1. इस फ़ाइल के सबसे ऊपर निम्नलिखित imports जोड़ें:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    यह imports करता है `pyaudio` मॉड्यूल, WAV फ़ाइलों को संभालने के लिए कुछ मानक Python मॉड्यूल और `grove.factory` मॉड्यूल, ताकि एक `Factory` बटन क्लास बनाई जा सके।

1. इसके नीचे, Grove बटन बनाने के लिए कोड जोड़ें।

    यदि आप ReSpeaker 2-Mics Pi HAT का उपयोग कर रहे हैं, तो निम्नलिखित कोड का उपयोग करें:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    यह पोर्ट पर एक बटन बनाता है **D17**, यानी वह पोर्ट जिससे ReSpeaker 2-Mics Pi HAT का बटन कनेक्ट है। इस बटन को दबाने पर लो सिग्नल भेजने के लिए सेट किया गया है।

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    यह पोर्ट पर एक बटन बनाता है **D5** जिसे दबाने पर हाई सिग्नल भेजने के लिए सेट किया गया है।

1. इसके नीचे, ऑडियो संभालने के लिए PyAudio क्लास का एक इंस्टेंस बनाएँ:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. माइक्रोफ़ोन और स्पीकर के लिए हार्डवेयर कार्ड नंबर घोषित करें। यह वही नंबर होगा जो आपको इस पाठ में पहले `arecord -l` और `aplay -l` चलाकर मिला था।

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    इसे बदलें `<microphone card number>` अपने माइक्रोफ़ोन कार्ड के नंबर से।

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. इसके नीचे, ऑडियो कैप्चर और प्लेबैक के लिए उपयोग की जाने वाली सैंपल रेट घोषित करें। उपयोग किए जा रहे हार्डवेयर के आधार पर आपको इसे बदलना पड़ सकता है।

    ```python
    rate = 48000 #48KHz
    ```

    यदि बाद में इस कोड को चलाते समय सैंपल रेट से जुड़ी त्रुटियाँ मिलें, तो इस मान को बदलकर `44100` या `16000`. कर दें। मान जितना अधिक होगा, ध्वनि की गुणवत्ता उतनी ही बेहतर होगी।

1. इसके नीचे, नाम का एक नया फ़ंक्शन बनाएँ `capture_audio`. इसे माइक्रोफ़ोन से ऑडियो कैप्चर करने के लिए कॉल किया जाएगा:

    ```python
    def capture_audio():
    ```

1. ऑडियो कैप्चर करने के लिए, इस फ़ंक्शन के भीतर निम्नलिखित जोड़ें:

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

    यह कोड PyAudio ऑब्जेक्ट का उपयोग करके एक ऑडियो इनपुट स्ट्रीम खोलता है। यह स्ट्रीम 16KHz पर माइक्रोफ़ोन से ऑडियो कैप्चर करेगी और उसे 4096 बाइट आकार के बफ़र में रिकॉर्ड करेगी।

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. इस फ़ंक्शन के अंत में निम्नलिखित जोड़ें:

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

    यह कोड एक बाइनरी बफ़र बनाता है और कैप्चर किए गए सभी ऑडियो को उसमें [WAV फ़ाइल](https://wikipedia.org/wiki/WAV)के रूप में लिखता है। असंपीड़ित ऑडियो को फ़ाइल में लिखने का यह एक मानक तरीका है। इसके बाद यह बफ़र लौटाया जाता है।

1. निम्नलिखित `play_audio` फ़ंक्शन जोड़ें, ताकि ऑडियो बफ़र वापस चलाया जा सके:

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

    यह फ़ंक्शन एक और ऑडियो स्ट्रीम खोलता है, इस बार आउटपुट के लिए—ऑडियो चलाने हेतु। यह इनपुट स्ट्रीम जैसी ही सेटिंग का उपयोग करता है। इसके बाद बफ़र को WAV फ़ाइल के रूप में खोला जाता है और 4096 बाइट के खंडों में आउटपुट स्ट्रीम पर लिखा जाता है, जिससे ऑडियो चलता है। फिर स्ट्रीम बंद कर दी जाती है।

1. निम्नलिखित कोड `capture_audio` फ़ंक्शन के नीचे जोड़ें, ताकि बटन दबाए जाने तक लूप चलता रहे। बटन दबाए जाने पर ऑडियो कैप्चर किया जाएगा और फिर चलाया जाएगा।

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. कोड चलाएँ। बटन दबाकर माइक्रोफ़ोन में बोलें। बोलना समाप्त होने पर बटन छोड़ दें; आपको रिकॉर्डिंग सुनाई देगी।

    PyAudio इंस्टेंस बनाते समय आपको कुछ ALSA त्रुटियाँ मिल सकती हैं। ऐसा Pi में उन ऑडियो डिवाइसों के कॉन्फ़िगरेशन के कारण होता है जो आपके पास नहीं हैं। आप इन त्रुटियों को अनदेखा कर सकते हैं।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    यदि आपको निम्नलिखित त्रुटि मिले:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    तो इसे बदलें `rate` 44100 या 16000 में से किसी एक पर।

> 💁 यह कोड आपको [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) फ़ोल्डर में मिल सकता है।

😀 आपका ऑडियो रिकॉर्डिंग प्रोग्राम सफलतापूर्वक बन गया!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->