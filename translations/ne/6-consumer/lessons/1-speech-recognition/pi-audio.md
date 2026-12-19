# अडियो सङ्कलन - Raspberry Pi

यस पाठको यस भागमा, तपाईं Raspberry Pi मा अडियो सङ्कलन गर्न कोड लेख्नुहुनेछ। अडियो सङ्कलन बटनद्वारा नियन्त्रण गरिनेछ।

## हार्डवेयर

अडियो सङ्कलन नियन्त्रण गर्न Raspberry Pi मा एउटा बटन चाहिन्छ।

तपाईंले प्रयोग गर्ने बटन Grove बटन हो। यो एउटा डिजिटल सेन्सर हो, जसले सिग्नल अन वा अफ गर्छ। यी बटनहरूलाई बटन थिच्दा उच्च सिग्नल र नथिच्दा न्यून सिग्नल पठाउने, वा थिच्दा न्यून सिग्नल र नथिच्दा उच्च सिग्नल पठाउने गरी कन्फिगर गर्न सकिन्छ।

यदि तपाईंले माइक्रोफोनका रूपमा ReSpeaker 2-Mics Pi HAT प्रयोग गर्दै हुनुहुन्छ भने, बटन जडान गर्न आवश्यक छैन, किनकि यो HAT मा पहिले नै बटन जडान गरिएको हुन्छ। अर्को खण्डमा जानुहोस्।

### बटन जडान गर्नुहोस्

बटनलाई Grove base hat मा जडान गर्न सकिन्छ।

#### कार्य - बटन जडान गर्नुहोस्

![एउटा Grove बटन](../../../../../translated_images/ne/grove-button.a70cfbb809a85636.webp)

1. Grove केबलको एउटा छेउ बटन मोड्युलको सकेटमा घुसाउनुहोस्। यो एकतर्फी तरिकाले मात्र घुस्छ।

1. Raspberry Pi को पावर बन्द भएको अवस्थामा, Grove केबलको अर्को छेउ डिजिटल सकेटमा जडान गर्नुहोस्, जसमा यो चिन्ह लगाइएको छ **D5** Pi मा जोडिएको Grove Base hat मा। यो सकेट GPIO पिनहरूको छेउको सकेटहरूको पङ्क्तिमा बायाँबाट दोस्रो हो।

![D5 सकेटमा जडान गरिएको Grove बटन](../../../../../translated_images/ne/pi-button.c7a1a4f55943341c.webp)

## अडियो सङ्कलन गर्नुहोस्

तपाईं Python कोड प्रयोग गरेर माइक्रोफोनबाट अडियो सङ्कलन गर्न सक्नुहुन्छ।

### कार्य - अडियो सङ्कलन गर्नुहोस्

1. Pi लाई पावरमा जोड्नुहोस् र बुट हुन पर्खनुहोस्

1. VS Code सिधै Pi मा खोल्नुहोस् वा Remote SSH extension मार्फत जडान गर्नुहोस्।

1. PyAudio Pip प्याकेजमा अडियो रेकर्ड गर्ने र प्लेब्याक गर्ने फङ्सनहरू छन्। यो प्याकेज केही अडियो लाइब्रेरीहरूमा निर्भर हुन्छ, जुन पहिले इन्स्टल गर्नुपर्छ। तिनलाई इन्स्टल गर्न टर्मिनलमा निम्न कमान्डहरू चलाउनुहोस्:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip प्याकेज इन्स्टल गर्नुहोस्।

    ```sh
    pip3 install pyaudio
    ```

1. नयाँ फोल्डर बनाउनुहोस्, जसको नाम `smart-timer` राख्नुहोस्, र यस फोल्डरमा `app.py` नामको फाइल थप्नुहोस्।

1. यस फाइलको माथिल्लो भागमा निम्न आयातहरू थप्नुहोस्:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    यसले `pyaudio` मोड्युल, wave फाइलहरू सम्हाल्ने केही मानक Python मोड्युलहरू, र `grove.factory` मोड्युलबाट एउटा `Factory` बटन क्लास बनाउन आयात गर्छ।

1. यसको तल, Grove बटन बनाउने कोड थप्नुहोस्।

    यदि तपाईं ReSpeaker 2-Mics Pi HAT प्रयोग गर्दै हुनुहुन्छ भने, निम्न कोड प्रयोग गर्नुहोस्:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    यसले पोर्ट **D17**, मा बटन बनाउँछ। ReSpeaker 2-Mics Pi HAT को बटन यही पोर्टमा जडान गरिएको हुन्छ। यो बटन थिच्दा न्यून सिग्नल पठाउने गरी सेट गरिएको छ।

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    यसले पोर्ट **D5** मा बटन बनाउँछ, जुन थिच्दा उच्च सिग्नल पठाउने गरी सेट गरिएको हुन्छ।

1. यसको तल, अडियो सम्हाल्न PyAudio क्लासको एउटा instance बनाउनुहोस्:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. माइक्रोफोन र स्पिकरका लागि हार्डवेयर कार्ड नम्बर घोषणा गर्नुहोस्। यस पाठमा पहिले `arecord -l` र `aplay -l` चलाएर पत्ता लगाएको कार्ड नम्बर यही हुनेछ।

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    यसलाई बदल्नुहोस् `<microphone card number>` आफ्नो माइक्रोफोन कार्डको नम्बरले।

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. यसको तल, अडियो सङ्कलन र प्लेब्याकका लागि प्रयोग हुने sample rate घोषणा गर्नुहोस्। तपाईंले प्रयोग गरिरहनुभएको हार्डवेयरअनुसार यसलाई परिवर्तन गर्नुपर्ने हुन सक्छ।

    ```python
    rate = 48000 #48KHz
    ```

    पछि यो कोड चलाउँदा sample rate सम्बन्धी त्रुटि आएमा, यो मानलाई `44100` वा `16000`मा परिवर्तन गर्नुहोस्। मान जति उच्च हुन्छ, ध्वनिको गुणस्तर त्यति राम्रो हुन्छ।

1. यसको तल, नामको नयाँ फङ्सन बनाउनुहोस् `capture_audio`. माइक्रोफोनबाट अडियो सङ्कलन गर्न यो फङ्सन बोलाइनेछ:

    ```python
    def capture_audio():
    ```

1. अडियो सङ्कलन गर्न यस फङ्सनभित्र निम्न कोड थप्नुहोस्:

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

    यो कोडले PyAudio वस्तु प्रयोग गरी अडियो इनपुट स्ट्रिम खोल्छ। यो स्ट्रिमले माइक्रोफोनबाट 16KHz मा अडियो सङ्कलन गर्छ र त्यसलाई 4096 बाइट आकारका बफरहरूमा राख्छ।

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. यस फङ्सनको अन्त्यमा निम्न कोड थप्नुहोस्:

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

    यो कोडले बाइनरी बफर बनाउँछ र सङ्कलन गरिएको सबै अडियोलाई [WAV फाइल](https://wikipedia.org/wiki/WAV)का रूपमा त्यसमा लेख्छ। फाइलमा असङ्कुचित अडियो लेख्ने यो एउटा मानक तरिका हो। त्यसपछि यो बफर फर्काइन्छ।

1. निम्न `play_audio` फङ्सन अडियो बफर प्लेब्याक गर्न थप्नुहोस्:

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

    यो फङ्सनले अर्को अडियो स्ट्रिम खोल्छ, यसपटक आउटपुटका लागि—अडियो बजाउन। यसले इनपुट स्ट्रिमकै सेटिङहरू प्रयोग गर्छ। त्यसपछि बफरलाई wave फाइलका रूपमा खोलिन्छ र 4096 बाइटका टुक्राहरूमा आउटपुट स्ट्रिममा लेखेर अडियो बजाइन्छ। त्यसपछि स्ट्रिम बन्द गरिन्छ।

1. यसको तल निम्न कोड थप्नुहोस् `capture_audio` बटन नथिचिएसम्म लुप चलाउनका लागि फङ्सन। बटन थिचेपछि अडियो सङ्कलन हुन्छ र त्यसपछि प्ले गरिन्छ।

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. कोड चलाउनुहोस्। बटन थिचेर माइक्रोफोनमा बोल्नुहोस्। काम सकिएपछि बटन छोड्नुहोस्, त्यसपछि तपाईंले रेकर्डिङ सुन्नुहुनेछ।

    PyAudio instance बनाउँदा केही ALSA त्रुटिहरू आउन सक्छन्। तपाईंले प्रयोग नगरेका अडियो उपकरणहरूका लागि Pi मा गरिएको कन्फिगरेसनका कारण यस्तो हुन्छ। यी त्रुटिहरूलाई बेवास्ता गर्न सक्नुहुन्छ।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    यदि निम्न त्रुटि आएमा:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    त्यसपछि `rate` लाई 44100 वा 16000 मध्ये कुनै एकमा परिवर्तन गर्नुहोस्।

> 💁 तपाईंले यो कोड [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको अडियो रेकर्डिङ प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->