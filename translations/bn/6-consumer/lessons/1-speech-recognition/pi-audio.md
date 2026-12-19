# অডিও ধারণ — Raspberry Pi

এই পাঠের এই অংশে, আপনি আপনার Raspberry Pi-তে অডিও ধারণ করার জন্য কোড লিখবেন। একটি বোতাম দিয়ে অডিও ধারণ নিয়ন্ত্রণ করা হবে।

## হার্ডওয়্যার

অডিও ধারণ নিয়ন্ত্রণ করার জন্য Raspberry Pi-তে একটি বোতাম দরকার।

আপনি যে বোতামটি ব্যবহার করবেন সেটি Grove বোতাম। এটি একটি ডিজিটাল সেন্সর, যা একটি সংকেত চালু বা বন্ধ করে। বোতাম চাপলে উচ্চ সংকেত এবং না চাপলে নিম্ন সংকেত পাঠানোর জন্য এই বোতামগুলো কনফিগার করা যায়; অথবা চাপলে নিম্ন সংকেত এবং না চাপলে উচ্চ সংকেত পাঠানোর জন্যও কনফিগার করা যায়।

আপনি যদি মাইক্রোফোন হিসেবে ReSpeaker 2-Mics Pi HAT ব্যবহার করেন, তাহলে বোতাম সংযোগ করার দরকার নেই, কারণ এই HAT-এ একটি বোতাম আগে থেকেই লাগানো আছে। পরের বিভাগে যান।

### বোতামটি সংযুক্ত করুন

বোতামটি Grove বেস HAT-এর সঙ্গে সংযুক্ত করা যায়।

#### কাজ — বোতামটি সংযুক্ত করুন

![একটি Grove বোতাম](../../../../../translated_images/bn/grove-button.a70cfbb809a85636.webp)

1. Grove কেবলের এক প্রান্ত বোতাম মডিউলের সকেটে ঢোকান। এটি কেবল এক দিক দিয়েই ঢুকবে।

1. Raspberry Pi বন্ধ থাকা অবস্থায়, Grove কেবলের অপর প্রান্তটি Pi-তে লাগানো Grove Base HAT-এর GPIO পিনগুলোর পাশের সকেটের সারিতে বাঁ দিক থেকে দ্বিতীয়, **D5** চিহ্নিত ডিজিটাল সকেটে সংযুক্ত করুন।

![D5 সকেটে সংযুক্ত Grove বোতাম](../../../../../translated_images/bn/pi-button.c7a1a4f55943341c.webp)

## অডিও ধারণ করুন

Python কোড ব্যবহার করে আপনি মাইক্রোফোন থেকে অডিও ধারণ করতে পারেন।

### কাজ — অডিও ধারণ করুন

1. Pi চালু করুন এবং বুট হওয়া পর্যন্ত অপেক্ষা করুন

1. VS Code চালু করুন—সরাসরি Pi-তে, অথবা Remote SSH এক্সটেনশনের মাধ্যমে সংযোগ করে।

1. PyAudio Pip প্যাকেজে অডিও রেকর্ড ও প্লেব্যাক করার ফাংশন রয়েছে। এই প্যাকেজটি কিছু অডিও লাইব্রেরির ওপর নির্ভরশীল, যেগুলো আগে ইনস্টল করতে হবে। এগুলো ইনস্টল করতে টার্মিনালে নিচের কমান্ডগুলো চালান:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip প্যাকেজটি ইনস্টল করুন।

    ```sh
    pip3 install pyaudio
    ```

1. নামে একটি নতুন ফোল্ডার তৈরি করুন `smart-timer` এবং নামে একটি ফাইল যোগ করুন `app.py` এই ফোল্ডারে।

1. এই ফাইলের শুরুতে নিচের ইমপোর্টগুলো যোগ করুন:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    এটি `pyaudio` মডিউলটি, WAV ফাইল পরিচালনার জন্য কিছু স্ট্যান্ডার্ড Python মডিউল এবং `grove.factory` মডিউলটি ইমপোর্ট করে, যা দিয়ে একটি `Factory` বোতাম ক্লাস তৈরি করা যায়।

1. এর নিচে, একটি Grove বোতাম তৈরি করার কোড যোগ করুন।

    আপনি যদি ReSpeaker 2-Mics Pi HAT ব্যবহার করেন, তাহলে নিচের কোডটি ব্যবহার করুন:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    এটি পোর্ট **D17**, -এ একটি বোতাম তৈরি করে। ReSpeaker 2-Mics Pi HAT-এর বোতামটি এই পোর্টের সঙ্গে সংযুক্ত। চাপলে নিম্ন সংকেত পাঠানোর জন্য এই বোতামটি সেট করা আছে।

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    এটি পোর্ট **D5** -এ একটি বোতাম তৈরি করে, যেটি চাপলে উচ্চ সংকেত পাঠানোর জন্য সেট করা আছে।

1. এর নিচে, অডিও পরিচালনার জন্য PyAudio ক্লাসের একটি ইনস্ট্যান্স তৈরি করুন:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. মাইক্রোফোন ও স্পিকারের হার্ডওয়্যার কার্ড নম্বর ঘোষণা করুন। এটি হবে চালিয়ে যে কার্ড নম্বরটি পেয়েছিলেন `arecord -l` এবং `aplay -l` এই পাঠের আগে।

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    প্রতিস্থাপন করুন `<microphone card number>` আপনার মাইক্রোফোন কার্ডের নম্বর দিয়ে।

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. এর নিচে, অডিও ধারণ ও প্লেব্যাকের জন্য ব্যবহৃত স্যাম্পল রেট ঘোষণা করুন। আপনি যে হার্ডওয়্যার ব্যবহার করছেন তার ওপর নির্ভর করে এটি পরিবর্তন করতে হতে পারে।

    ```python
    rate = 48000 #48KHz
    ```

    পরে এই কোড চালানোর সময় স্যাম্পল রেট-সংক্রান্ত ত্রুটি পেলে, এই মানটি পরিবর্তন করে `44100` অথবা `16000`করুন। মান যত বেশি হবে, শব্দের মান তত ভালো হবে।

1. এর নিচে, নামে একটি নতুন ফাংশন তৈরি করুন `capture_audio`। মাইক্রোফোন থেকে অডিও ধারণ করতে এটি কল করা হবে:

    ```python
    def capture_audio():
    ```

1. এই ফাংশনের ভেতরে, অডিও ধারণ করার জন্য নিচের কোডটি যোগ করুন:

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

    এই কোডটি PyAudio অবজেক্ট ব্যবহার করে একটি অডিও ইনপুট স্ট্রিম খোলে। এই স্ট্রিমটি 16KHz-এ মাইক্রোফোন থেকে অডিও ধারণ করবে এবং 4096 বাইট আকারের বাফারে তা সংগ্রহ করবে।

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. এই ফাংশনের শেষে নিচের কোডটি যোগ করুন:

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

    এই কোডটি একটি বাইনারি বাফার তৈরি করে এবং ধারণ করা সমস্ত অডিও তাতে একটি [WAV ফাইল](https://wikipedia.org/wiki/WAV)হিসেবে লেখে। ফাইলে অসংকুচিত অডিও লেখার এটি একটি স্ট্যান্ডার্ড পদ্ধতি। এরপর এই বাফারটি ফেরত দেওয়া হয়।

1. নিচের `play_audio` ফাংশনটি যোগ করে অডিও বাফারটি প্লে করুন:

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

    এই ফাংশনটি আরেকটি অডিও স্ট্রিম খোলে, এবার আউটপুটের জন্য—অডিও প্লে করতে। এটি ইনপুট স্ট্রিমের একই সেটিংস ব্যবহার করে। এরপর বাফারটি WAV ফাইল হিসেবে খোলা হয় এবং 4096 বাইটের খণ্ডে আউটপুট স্ট্রিমে লেখা হয়, ফলে অডিও প্লে হয়। এরপর স্ট্রিমটি বন্ধ করা হয়।

1. এর `capture_audio` ফাংশনের নিচে বোতাম চাপা না হওয়া পর্যন্ত লুপ চালানোর জন্য নিচের কোডটি যোগ করুন। বোতাম চাপলে অডিও ধারণ করা হবে, তারপর প্লে করা হবে।

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. কোডটি চালান। বোতামটি চেপে ধরে মাইক্রোফোনে কথা বলুন। শেষ হলে বোতামটি ছেড়ে দিন; আপনি রেকর্ডিং শুনতে পাবেন।

    PyAudio ইনস্ট্যান্স তৈরি করার সময় কিছু ALSA ত্রুটি দেখা যেতে পারে। আপনার কাছে নেই এমন অডিও ডিভাইসগুলোর জন্য Pi-তে থাকা কনফিগারেশনের কারণে এগুলো হয়। এই ত্রুটিগুলো উপেক্ষা করতে পারেন।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    নিচের ত্রুটিটি পেলে:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    তাহলে `rate` 44100 অথবা 16000-এ পরিবর্তন করুন।

> 💁 এই কোডটি খুঁজে পাবেন [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) ফোল্ডারে।

😀 আপনার অডিও রেকর্ডিং প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->