# Nasa sauti - Raspberry Pi

Katika sehemu hii ya somo, utaandika msimbo wa kunasa sauti kwenye Raspberry Pi yako. Kunasa sauti kutadhibitiwa kwa kitufe.

## Vifaa

Raspberry Pi inahitaji kitufe cha kudhibiti kunasa sauti.

Kitufe utakachotumia ni kitufe cha Grove. Hiki ni kihisi cha kidijitali kinachowasha au kuzima ishara. Vitufe hivi vinaweza kusanidiwa kutuma ishara ya juu kitufe kinapobonyezwa, na ya chini kisipobonyezwa, au ishara ya chini kinapobonyezwa na ya juu kisipobonyezwa.

Ikiwa unatumia ReSpeaker 2-Mics Pi HAT kama maikrofoni, huhitaji kuunganisha kitufe kwa sababu HAT hii tayari ina kitufe kilichowekwa. Ruka hadi sehemu inayofuata.

### Unganisha kitufe

Kitufe kinaweza kuunganishwa kwenye Grove base hat.

#### Kazi - unganisha kitufe

![Kitufe cha Grove](../../../../../translated_images/sw/grove-button.a70cfbb809a85636.webp)

1. Chomeka ncha moja ya kebo ya Grove kwenye soketi ya moduli ya kitufe. Inaweza kuchomekwa kwa mwelekeo mmoja tu.

1. Raspberry Pi ikiwa imezimwa, unganisha ncha nyingine ya kebo ya Grove kwenye soketi ya dijitali iliyoandikwa **D5** kwenye Grove Base hat iliyounganishwa na Pi. Soketi hii ni ya pili kutoka kushoto, katika safu ya soketi zilizo karibu na pini za GPIO.

![Kitufe cha Grove kimeunganishwa kwenye soketi ya D5](../../../../../translated_images/sw/pi-button.c7a1a4f55943341c.webp)

## Nasa sauti

Unaweza kunasa sauti kutoka kwa maikrofoni kwa kutumia msimbo wa Python.

### Kazi - nasa sauti

1. Washa Pi na usubiri iwake

1. Fungua VS Code moja kwa moja kwenye Pi, au uunganishe kupitia kiendelezi cha Remote SSH.

1. Kifurushi cha PyAudio Pip kina vitendaji vya kurekodi na kucheza sauti. Kifurushi hiki kinategemea baadhi ya maktaba za sauti zinazohitaji kusakinishwa kwanza. Tekeleza amri zifuatazo kwenye terminal ili kuzisakinisha:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Sakinisha kifurushi cha PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Unda folda mpya inayoitwa `smart-timer` na uongeze faili inayoitwa `app.py` kwenye folda hii.

1. Ongeza sehemu zifuatazo za import mwanzoni mwa faili hii:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Hii inaagiza `pyaudio` moduli, baadhi ya moduli za kawaida za Python za kushughulikia faili za wave, na `grove.factory` moduli ya kuagiza `Factory` ili kuunda darasa la kitufe.

1. Chini ya hii, ongeza msimbo wa kuunda kitufe cha Grove.

    Ikiwa unatumia ReSpeaker 2-Mics Pi HAT, tumia msimbo ufuatao:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Hii huunda kitufe kwenye porti **D17**, porti ambayo kitufe kwenye ReSpeaker 2-Mics Pi HAT kimeunganishwa. Kitufe hiki kimewekwa kutuma ishara ya chini kinapobonyezwa.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Hii huunda kitufe kwenye porti **D5** ambacho kimewekwa kutuma ishara ya juu kinapobonyezwa.

1. Chini ya hii, unda kielelezo cha darasa la PyAudio ili kushughulikia sauti:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Tangaza nambari ya kadi ya maunzi ya maikrofoni na spika. Hii itakuwa nambari ya kadi uliyopata kwa kutekeleza `arecord -l` na `aplay -l` mapema katika somo hili.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Badilisha `<microphone card number>` kwa nambari ya kadi ya maikrofoni yako.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Chini ya hii, tangaza kiwango cha sampuli kitakachotumika kunasa na kucheza sauti. Huenda ukahitaji kukibadilisha kulingana na maunzi unayotumia.

    ```python
    rate = 48000 #48KHz
    ```

    Ukipata hitilafu za kiwango cha sampuli unapoendesha msimbo huu baadaye, badilisha thamani hii iwe `44100` au `16000`. Kadiri thamani inavyokuwa kubwa, ndivyo ubora wa sauti unavyokuwa bora.

1. Chini ya hii, unda kitendaji kipya kinachoitwa `capture_audio`. Kitendaji hiki kitaitwa ili kunasa sauti kutoka kwa maikrofoni:

    ```python
    def capture_audio():
    ```

1. Ndani ya kitendaji hiki, ongeza yafuatayo ili kunasa sauti:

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

    Msimbo huu hufungua mtiririko wa ingizo la sauti kwa kutumia kitu cha PyAudio. Mtiririko huu utanasa sauti kutoka kwa maikrofoni kwa 16KHz, na kuichukua katika bafa zenye ukubwa wa baiti 4096.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Ongeza yafuatayo mwishoni mwa kitendaji hiki:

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

    Msimbo huu huunda bafa ya jozi, na kuandika sauti yote iliyonaswa ndani yake kama faili ya [WAV](https://wikipedia.org/wiki/WAV). Hii ni njia ya kawaida ya kuandika sauti isiyobanwa kwenye faili. Kisha bafa hii hurejeshwa.

1. Ongeza ifuatayo `play_audio` kitendaji cha kucheza bafa ya sauti:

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

    Kitendaji hiki hufungua mtiririko mwingine wa sauti, safari hii kwa ajili ya kutoa sauti na kuicheza. Hutumia mipangilio ileile kama mtiririko wa ingizo. Kisha bafa hufunguliwa kama faili ya wave na kuandikwa kwenye mtiririko wa towe katika vipande vya baiti 4096, na hivyo kucheza sauti. Kisha mtiririko hufungwa.

1. Ongeza msimbo ufuatao chini ya kitendaji cha `capture_audio` ili kuendelea kurudia hadi kitufe kibonyezwe. Kitufe kinapobonyezwa, sauti hunaswa kisha kuchezwa.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Endesha msimbo. Bonyeza kitufe na uzungumze kwenye maikrofoni. Achia kitufe ukimaliza, na utasikia rekodi.

    Huenda ukapata baadhi ya hitilafu za ALSA wakati kielelezo cha PyAudio kinapoundwa. Hii inasababishwa na usanidi wa vifaa vya sauti kwenye Pi ambavyo huna. Unaweza kupuuza hitilafu hizi.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Ukipata hitilafu ifuatayo:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    basi badilisha `rate` iwe 44100 au 16000.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Programu yako ya kurekodi sauti imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->