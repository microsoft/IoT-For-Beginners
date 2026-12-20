# အသံဖမ်းယူခြင်း - Raspberry Pi

ဤသင်ခန်းစာ၏ အပိုင်းတွင် Raspberry Pi ပေါ်၌ အသံဖမ်းယူရန် ကုဒ်ရေးသားပါမည်။ အသံဖမ်းယူခြင်းကို ခလုတ်တစ်ခုဖြင့် ထိန်းချုပ်ပါမည်။

## ဟာ့ဒ်ဝဲ

အသံဖမ်းယူခြင်းကို ထိန်းချုပ်ရန် Raspberry Pi တွင် ခလုတ်တစ်ခု လိုအပ်သည်။

အသုံးပြုမည့်ခလုတ်မှာ Grove ခလုတ်ဖြစ်သည်။ ၎င်းသည် အချက်ပြမှုကို ဖွင့်ခြင်း သို့မဟုတ် ပိတ်ခြင်း ပြုလုပ်ပေးသည့် ဒစ်ဂျစ်တယ်အာရုံခံကိရိယာဖြစ်သည်။ ခလုတ်ကို နှိပ်ထားသည့်အခါ အမြင့်အချက်ပြမှု၊ မနှိပ်ထားသည့်အခါ အနိမ့်အချက်ပြမှု ပေးပို့ရန် သို့မဟုတ် နှိပ်ထားသည့်အခါ အနိမ့်အချက်ပြမှု၊ မနှိပ်ထားသည့်အခါ အမြင့်အချက်ပြမှု ပေးပို့ရန် ဤခလုတ်များကို ပြင်ဆင်သတ်မှတ်နိုင်သည်။

မိုက်ခရိုဖုန်းအဖြစ် ReSpeaker 2-Mics Pi HAT ကို အသုံးပြုနေပါက၊ ဤ HAT တွင် ခလုတ်တစ်ခု တပ်ဆင်ပြီးသားဖြစ်သောကြောင့် ခလုတ်တစ်ခု ထပ်မံချိတ်ဆက်ရန် မလိုအပ်ပါ။ နောက်အပိုင်းသို့ ကျော်သွားပါ။

### ခလုတ်ကို ချိတ်ဆက်ပါ

ခလုတ်ကို Grove base HAT နှင့် ချိတ်ဆက်နိုင်သည်။

#### လုပ်ဆောင်ရန် - ခလုတ်ကို ချိတ်ဆက်ပါ

![Grove ခလုတ်တစ်ခု](../../../../../translated_images/my/grove-button.a70cfbb809a85636.webp)

1. Grove ကြိုး၏ အဆုံးတစ်ဖက်ကို ခလုတ်မော်ဂျူးရှိ ပေါက်ထဲသို့ ထည့်ပါ။ တစ်ဖက်တည်းသာ ထည့်နိုင်သည်။

1. Raspberry Pi ကို ပါဝါပိတ်ထားစဉ် Grove ကြိုး၏ အခြားတစ်ဖက်ကို ဒစ်ဂျစ်တယ်ပေါက်ဖြစ်ပြီး အမှတ်အသားပြုထားသည့် **D5** Pi တွင် တပ်ဆင်ထားသော Grove Base HAT ပေါ်ရှိ ပေါက်နှင့် ချိတ်ဆက်ပါ။ ဤပေါက်သည် GPIO ပင်များဘေးရှိ ပေါက်တန်း၏ ဘယ်ဘက်မှ ဒုတိယပေါက်ဖြစ်သည်။

![D5 ပေါက်နှင့် ချိတ်ဆက်ထားသော Grove ခလုတ်](../../../../../translated_images/my/pi-button.c7a1a4f55943341c.webp)

## အသံဖမ်းယူခြင်း

Python ကုဒ်ကို အသုံးပြု၍ မိုက်ခရိုဖုန်းမှ အသံဖမ်းယူနိုင်သည်။

### လုပ်ဆောင်ရန် - အသံဖမ်းယူပါ

1. Pi ကို ပါဝါဖွင့်ပြီး စတင်တက်လာသည်အထိ စောင့်ပါ

1. Pi ပေါ်တွင် တိုက်ရိုက်ဖြစ်စေ၊ Remote SSH extension မှတစ်ဆင့် ချိတ်ဆက်၍ဖြစ်စေ VS Code ကို ဖွင့်ပါ။

1. PyAudio Pip ပက်ကေ့ချ်တွင် အသံကို မှတ်တမ်းတင်ရန်နှင့် ပြန်ဖွင့်ရန် လုပ်ဆောင်ချက်များ ပါဝင်သည်။ ဤပက်ကေ့ချ်သည် ဦးစွာ ထည့်သွင်းထားရန် လိုအပ်သည့် အသံစာကြည့်တိုက်အချို့အပေါ် မူတည်သည်။ ၎င်းတို့ကို ထည့်သွင်းရန် terminal တွင် အောက်ပါ command များကို လုပ်ဆောင်ပါ။

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip ပက်ကေ့ချ်ကို ထည့်သွင်းပါ။

    ```sh
    pip3 install pyaudio
    ```

1. အမည်ကို `smart-timer` ဟုထားသည့် ဖိုင်တစ်ခုကို ဖန်တီးပြီး `app.py` ဤဖိုလ်ဒါထဲသို့ ထည့်ပါ။

1. ဤဖိုင်၏ အပေါ်ဆုံးတွင် အောက်ပါ import များကို ထည့်ပါ။

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    ဤသည် `pyaudio` မော်ဂျူး၊ wave ဖိုင်များကို ကိုင်တွယ်ရန် Python ၏ ပုံမှန်မော်ဂျူးအချို့နှင့် `grove.factory` မော်ဂျူးကို import လုပ်ကာ `Factory` ခလုတ်အတန်းတစ်ခု ဖန်တီးရန် ဖြစ်သည်။

1. ၎င်းအောက်တွင် Grove ခလုတ်တစ်ခု ဖန်တီးရန် ကုဒ်ကို ထည့်ပါ။

    ReSpeaker 2-Mics Pi HAT ကို အသုံးပြုနေပါက အောက်ပါကုဒ်ကို အသုံးပြုပါ။

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    ဤသည် ပေါက် **D17**, ပေါ်ရှိ ခလုတ်တစ်ခုကို ဖန်တီးပေးသည်။ ReSpeaker 2-Mics Pi HAT ရှိ ခလုတ်ကို ဤပေါက်နှင့် ချိတ်ဆက်ထားသည်။ နှိပ်သည့်အခါ အနိမ့်အချက်ပြမှု ပေးပို့ရန် ဤခလုတ်ကို သတ်မှတ်ထားသည်။

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    ဤသည် ပေါက် **D5** ပေါ်ရှိ ခလုတ်တစ်ခုကို ဖန်တီးပေးပြီး နှိပ်သည့်အခါ အမြင့်အချက်ပြမှု ပေးပို့ရန် သတ်မှတ်ထားသည်။

1. ၎င်းအောက်တွင် အသံကို ကိုင်တွယ်ရန် PyAudio အတန်း၏ instance တစ်ခုကို ဖန်တီးပါ။

    ```python
    audio = pyaudio.PyAudio()
    ```

1. မိုက်ခရိုဖုန်းနှင့် စပီကာအတွက် ဟာ့ဒ်ဝဲကတ်နံပါတ်ကို သတ်မှတ်ပါ။ ဤသင်ခန်းစာအစောပိုင်းတွင် `arecord -l` နှင့် `aplay -l` ကို လုပ်ဆောင်ခြင်းဖြင့် ရှာတွေ့ခဲ့သည့် ကတ်နံပါတ် ဖြစ်ရပါမည်။

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    အစားထိုးပါ `<microphone card number>` မိုက်ခရိုဖုန်းကတ်၏ နံပါတ်ဖြင့်။

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. ၎င်းအောက်တွင် အသံဖမ်းယူခြင်းနှင့် ပြန်ဖွင့်ခြင်းအတွက် အသုံးပြုမည့် နမူနာနှုန်းကို သတ်မှတ်ပါ။ အသုံးပြုနေသည့် ဟာ့ဒ်ဝဲပေါ်မူတည်၍ ဤတန်ဖိုးကို ပြောင်းလဲရန် လိုအပ်နိုင်သည်။

    ```python
    rate = 48000 #48KHz
    ```

    ဤကုဒ်ကို နောက်ပိုင်းတွင် လုပ်ဆောင်သည့်အခါ နမူနာနှုန်းဆိုင်ရာ အမှားများ ပေါ်လာပါက ဤတန်ဖိုးကို `44100` သို့မဟုတ် `16000`သို့ ပြောင်းပါ။ တန်ဖိုးမြင့်လေလေ အသံအရည်အသွေး ပိုကောင်းလေလေ ဖြစ်သည်။

1. ၎င်းအောက်တွင် အမည်ကို `capture_audio`ဟုထားသည့် လုပ်ဆောင်ချက်အသစ်တစ်ခုကို ဖန်တီးပါ။ ၎င်းကို မိုက်ခရိုဖုန်းမှ အသံဖမ်းယူရန် ခေါ်ယူအသုံးပြုပါမည်။

    ```python
    def capture_audio():
    ```

1. ဤလုပ်ဆောင်ချက်အတွင်း အသံဖမ်းယူရန် အောက်ပါတို့ကို ထည့်ပါ။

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

    ဤကုဒ်သည် PyAudio အရာဝတ္ထုကို အသုံးပြု၍ အသံအဝင် stream တစ်ခုကို ဖွင့်ပေးသည်။ ဤ stream သည် မိုက်ခရိုဖုန်းမှ 16KHz ဖြင့် အသံဖမ်းယူပြီး တစ်ကြိမ်လျှင် 4096 byte အရွယ်အစားရှိသော buffer များထဲသို့ သိမ်းဆည်းပေးသည်။

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. ဤလုပ်ဆောင်ချက်၏ အဆုံးတွင် အောက်ပါတို့ကို ထည့်ပါ။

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

    ဤကုဒ်သည် binary buffer တစ်ခုကို ဖန်တီးပြီး ဖမ်းယူထားသော အသံအားလုံးကို ၎င်းထဲသို့ [WAV file](https://wikipedia.org/wiki/WAV)အဖြစ် ရေးသွင်းပေးသည်။ ၎င်းသည် ချုံ့မထားသော အသံကို ဖိုင်တစ်ခုထဲသို့ ရေးသွင်းရန် အသုံးပြုသည့် စံနည်းလမ်းဖြစ်သည်။ ထို့နောက် ဤ buffer ကို ပြန်ပေးသည်။

1. အောက်ပါ `play_audio` အသံ buffer ကို ပြန်ဖွင့်ရန် လုပ်ဆောင်ချက်ကို ထည့်ပါ။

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

    ဤလုပ်ဆောင်ချက်သည် အသံထွက်ရန် (အသံကို ပြန်ဖွင့်ရန်) အခြားအသံ stream တစ်ခုကို ဖွင့်ပေးသည်။ ၎င်းသည် အဝင် stream နှင့် တူညီသော ဆက်တင်များကို အသုံးပြုသည်။ ထို့နောက် buffer ကို wave ဖိုင်အဖြစ် ဖွင့်ပြီး 4096 byte အပိုင်းများဖြင့် အသံထွက် stream ထဲသို့ ရေးသွင်းကာ အသံကို ပြန်ဖွင့်ပေးသည်။ ထို့နောက် stream ကို ပိတ်သည်။

1. အောက်ပါတို့ကို `capture_audio` လုပ်ဆောင်ချက်အောက်တွင် ထည့်ပြီး ခလုတ်ကို နှိပ်သည်အထိ ထပ်ခါတလဲလဲ လုပ်ဆောင်ပါ။ ခလုတ်ကို နှိပ်လိုက်သည်နှင့် အသံကို ဖမ်းယူပြီးနောက် ပြန်ဖွင့်ပါမည်။

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. ကုဒ်ကို လုပ်ဆောင်ပါ။ ခလုတ်ကို နှိပ်ပြီး မိုက်ခရိုဖုန်းထဲသို့ စကားပြောပါ။ ပြီးသွားသည့်အခါ ခလုတ်ကို လွှတ်လိုက်ပါ၊ ထို့နောက် အသံဖမ်းယူထားသည်ကို ကြားရပါမည်။

    PyAudio instance ကို ဖန်တီးသည့်အခါ ALSA အမှားအချို့ ပေါ်လာနိုင်သည်။ သင့်တွင်မရှိသော အသံစက်များအတွက် Pi ၏ ဖွဲ့စည်းသတ်မှတ်မှုကြောင့် ဖြစ်သည်။ ဤအမှားများကို လျစ်လျူရှုနိုင်သည်။

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    အောက်ပါအမှား ပေါ်လာပါက၊

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    ကို `rate` 44100 သို့မဟုတ် 16000 သို့ ပြောင်းပါ။

> 💁 ဤကုဒ်ကို [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) ဖိုလ်ဒါထဲတွင် ရှာတွေ့နိုင်သည်။

😀 သင့်အသံဖမ်းယူသည့် ပရိုဂရမ် အောင်မြင်စွာ အလုပ်လုပ်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->