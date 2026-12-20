# ఆడియోను క్యాప్చర్ చేయండి - Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, మీ Raspberry Piలో ఆడియోను క్యాప్చర్ చేయడానికి కోడ్ రాస్తారు. ఆడియో క్యాప్చర్‌ను ఒక బటన్ నియంత్రిస్తుంది.

## హార్డ్‌వేర్

ఆడియో క్యాప్చర్‌ను నియంత్రించడానికి Raspberry Piకి ఒక బటన్ అవసరం.

మీరు ఉపయోగించేది Grove బటన్. ఇది సిగ్నల్‌ను ఆన్ లేదా ఆఫ్ చేసే డిజిటల్ సెన్సార్. బటన్‌ను నొక్కినప్పుడు హై సిగ్నల్, నొక్కనప్పుడు లో సిగ్నల్ పంపేలా లేదా నొక్కినప్పుడు లో సిగ్నల్, నొక్కనప్పుడు హై సిగ్నల్ పంపేలా ఈ బటన్‌లను కాన్ఫిగర్ చేయవచ్చు.

మీరు మైక్రోఫోన్‌గా ReSpeaker 2-Mics Pi HATను ఉపయోగిస్తుంటే, ఈ HATలో బటన్ ఇప్పటికే అమర్చబడి ఉంటుంది కాబట్టి మరో బటన్‌ను కనెక్ట్ చేయాల్సిన అవసరం లేదు. తదుపరి విభాగానికి వెళ్లండి.

### బటన్‌ను కనెక్ట్ చేయండి

బటన్‌ను Grove బేస్ HATకు కనెక్ట్ చేయవచ్చు.

#### పని - బటన్‌ను కనెక్ట్ చేయండి

![ఒక Grove బటన్](../../../../../translated_images/te/grove-button.a70cfbb809a85636.webp)

1. Grove కేబుల్ యొక్క ఒక చివరను బటన్ మాడ్యూల్‌లోని సాకెట్‌కు చొప్పించండి. అది ఒక వైపు నుంచే లోపలికి వెళ్తుంది.

1. Raspberry Pi ఆఫ్‌లో ఉన్నప్పుడు, Grove కేబుల్ యొక్క మరొక చివరను డిజిటల్ సాకెట్‌కు కనెక్ట్ చేయండి. దానిపై **D5** అని గుర్తు ఉంటుంది. ఇది Piకు జోడించిన Grove Base HATలో ఉంటుంది. GPIO పిన్‌ల పక్కన ఉన్న సాకెట్ల వరుసలో, ఎడమవైపు నుంచి రెండవ సాకెట్ ఇదే.

![D5 సాకెట్‌కు కనెక్ట్ చేసిన Grove బటన్](../../../../../translated_images/te/pi-button.c7a1a4f55943341c.webp)

## ఆడియోను క్యాప్చర్ చేయండి

Python కోడ్‌ను ఉపయోగించి మైక్రోఫోన్ నుంచి ఆడియోను క్యాప్చర్ చేయవచ్చు.

### పని - ఆడియోను క్యాప్చర్ చేయండి

1. Piని ఆన్ చేసి, అది బూట్ అయ్యే వరకు వేచి ఉండండి

1. VS Codeను నేరుగా Piలో ప్రారంభించండి లేదా Remote SSH ఎక్స్‌టెన్షన్ ద్వారా కనెక్ట్ చేయండి.

1. PyAudio Pip ప్యాకేజీలో ఆడియోను రికార్డ్ చేయడానికి, తిరిగి ప్లే చేయడానికి ఫంక్షన్‌లు ఉన్నాయి. ఈ ప్యాకేజీకి కొన్ని ఆడియో లైబ్రరీలు అవసరం; వాటిని ముందుగా ఇన్‌స్టాల్ చేయాలి. వాటిని ఇన్‌స్టాల్ చేయడానికి టెర్మినల్‌లో కింది ఆదేశాలను అమలు చేయండి:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip ప్యాకేజీని ఇన్‌స్టాల్ చేయండి.

    ```sh
    pip3 install pyaudio
    ```

1. అనే పేరుతో కొత్త ఫోల్డర్‌ను సృష్టించి `smart-timer` అనే ఫైల్‌ను జోడించి `app.py` ఈ ఫోల్డర్‌లో ఉంచండి.

1. ఈ ఫైల్ పైభాగంలో కింది importsను జోడించండి:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    ఇది `pyaudio` మాడ్యూల్‌ను, WAV ఫైళ్లను నిర్వహించడానికి కొన్ని ప్రామాణిక Python మాడ్యూళ్లను, అలాగే `grove.factory` ఒక `Factory` ను దిగుమతి చేసుకునే మాడ్యూల్‌ను దిగుమతి చేస్తుంది; దీనితో బటన్ క్లాస్‌ను సృష్టించవచ్చు.

1. దీని కింద, Grove బటన్‌ను సృష్టించే కోడ్‌ను జోడించండి.

    మీరు ReSpeaker 2-Mics Pi HATను ఉపయోగిస్తుంటే, కింది కోడ్‌ను ఉపయోగించండి:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    ఇది పోర్ట్ **D17**, పై బటన్‌ను సృష్టిస్తుంది. ReSpeaker 2-Mics Pi HATలోని బటన్ ఈ పోర్ట్‌కు కనెక్ట్ చేయబడి ఉంటుంది. నొక్కినప్పుడు లో సిగ్నల్ పంపేలా ఈ బటన్ సెట్ చేయబడుతుంది.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    ఇది పోర్ట్ **D5** పై బటన్‌ను సృష్టిస్తుంది; నొక్కినప్పుడు హై సిగ్నల్ పంపేలా అది సెట్ చేయబడుతుంది.

1. దీని కింద, ఆడియోను నిర్వహించడానికి PyAudio క్లాస్‌కు ఒక instanceను సృష్టించండి:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. మైక్రోఫోన్ మరియు స్పీకర్ కోసం హార్డ్‌వేర్ కార్డ్ నంబర్‌ను ప్రకటించండి. దీన్ని అమలు చేయడం ద్వారా మీరు కనుగొన్న కార్డ్ నంబర్ ఇదే `arecord -l` మరియు `aplay -l` ఈ పాఠంలో ముందుగా.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    దీన్ని `<microphone card number>` మీ మైక్రోఫోన్ కార్డ్ నంబర్‌తో భర్తీ చేయండి.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. దీని కింద, ఆడియో క్యాప్చర్ మరియు ప్లేబ్యాక్ కోసం ఉపయోగించాల్సిన sample rateను ప్రకటించండి. మీరు ఉపయోగిస్తున్న హార్డ్‌వేర్‌ను బట్టి దీన్ని మార్చాల్సి రావచ్చు.

    ```python
    rate = 48000 #48KHz
    ```

    తర్వాత ఈ కోడ్‌ను అమలు చేసినప్పుడు sample rate లోపాలు వస్తే, ఈ విలువను `44100` లేదా `16000`కు మార్చండి. విలువ ఎంత ఎక్కువగా ఉంటే, ధ్వని నాణ్యత అంత మెరుగ్గా ఉంటుంది.

1. దీని కింద, కొత్త ఫంక్షన్‌ను సృష్టించి దానికి `capture_audio`అని పేరు పెట్టండి. మైక్రోఫోన్ నుంచి ఆడియోను క్యాప్చర్ చేయడానికి దీన్ని పిలుస్తారు:

    ```python
    def capture_audio():
    ```

1. ఈ ఫంక్షన్‌లో, ఆడియోను క్యాప్చర్ చేయడానికి కింది కోడ్‌ను జోడించండి:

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

    ఈ కోడ్ PyAudio ఆబ్జెక్ట్‌ను ఉపయోగించి ఆడియో ఇన్‌పుట్ స్ట్రీమ్‌ను తెరుస్తుంది. ఈ స్ట్రీమ్ మైక్రోఫోన్ నుంచి 16KHz వద్ద ఆడియోను క్యాప్చర్ చేసి, 4096 బైట్ల పరిమాణం గల బఫర్‌లలో నిల్వ చేస్తుంది.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. ఈ ఫంక్షన్ చివరలో కింది కోడ్‌ను జోడించండి:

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

    ఈ కోడ్ బైనరీ బఫర్‌ను సృష్టించి, క్యాప్చర్ చేసిన ఆడియో మొత్తాన్ని అందులో [WAV ఫైల్‌గా](https://wikipedia.org/wiki/WAV)రాస్తుంది. కంప్రెస్ చేయని ఆడియోను ఫైల్‌లో రాయడానికి ఇది ప్రామాణిక పద్ధతి. ఆ తర్వాత ఈ బఫర్ తిరిగి ఇవ్వబడుతుంది.

1. కింది `play_audio` ఆడియో బఫర్‌ను తిరిగి ప్లే చేసే ఫంక్షన్‌ను జోడించండి:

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

    ఈ ఫంక్షన్ మరో ఆడియో స్ట్రీమ్‌ను తెరుస్తుంది; ఈసారి ఆడియోను ప్లే చేయడానికి అవుట్‌పుట్ స్ట్రీమ్‌ను తెరుస్తుంది. ఇన్‌పుట్ స్ట్రీమ్‌లో ఉన్న సెట్టింగ్‌లనే ఇది ఉపయోగిస్తుంది. ఆ తర్వాత బఫర్‌ను WAV ఫైల్‌గా తెరిచి, 4096 బైట్ల చొప్పున అవుట్‌పుట్ స్ట్రీమ్‌లో రాస్తూ ఆడియోను ప్లే చేస్తుంది. ఆ తర్వాత స్ట్రీమ్ మూసివేయబడుతుంది.

1. కింది కోడ్‌ను `capture_audio` ఫంక్షన్ కింద జోడించి, బటన్ నొక్కే వరకు లూప్ అయ్యేలా చేయండి. బటన్ నొక్కిన తర్వాత ఆడియో క్యాప్చర్ చేసి, ఆపై ప్లే చేస్తుంది.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. కోడ్‌ను అమలు చేయండి. బటన్‌ను నొక్కి, మైక్రోఫోన్‌లో మాట్లాడండి. పూర్తయ్యాక బటన్‌ను వదిలేయండి; మీరు రికార్డింగ్‌ను వినగలుగుతారు.

    PyAudio instance సృష్టించినప్పుడు కొన్ని ALSA లోపాలు రావచ్చు. మీ వద్ద లేని ఆడియో పరికరాల కోసం Piలో ఉన్న కాన్ఫిగరేషన్ వల్ల ఇవి వస్తాయి. ఈ లోపాలను పట్టించుకోనవసరం లేదు.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    కింది లోపం వస్తే:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    అప్పుడు `rate` ను 44100 లేదా 16000కు మార్చండి.

> ఈ కోడ్‌ను [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) ఫోల్డర్‌లో కనుగొనవచ్చు.

😀 మీ ఆడియో రికార్డింగ్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->