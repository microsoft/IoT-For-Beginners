# টেক্সট থেকে স্পিচ - Raspberry Pi

এই পাঠের এই অংশে, স্পিচ সার্ভিস ব্যবহার করে টেক্সটকে স্পিচে রূপান্তর করার জন্য কোড লিখবেন।

## স্পিচ সার্ভিস ব্যবহার করে টেক্সটকে স্পিচে রূপান্তর করুন

IoT ডিভাইসে চালানো যায় এমন অডিও ফাইল হিসেবে স্পিচ পেতে REST API ব্যবহার করে স্পিচ সার্ভিসে টেক্সট পাঠানো যায়। স্পিচের অনুরোধ করার সময়, কোন ভয়েস ব্যবহার করতে হবে তা জানাতে হবে, কারণ বিভিন্ন ভয়েস ব্যবহার করে স্পিচ তৈরি করা যায়।

প্রতিটি ভাষার জন্য বিভিন্ন ভয়েসের একটি পরিসর সমর্থিত, এবং প্রতিটি ভাষার জন্য সমর্থিত ভয়েসের তালিকা পেতে স্পিচ সার্ভিসে REST অনুরোধ পাঠাতে পারেন।

### কাজ - একটি ভয়েস সংগ্রহ করুন

1. খুলুন `smart-timer` প্রজেক্টটি VS Code-এ।

1. ভয়েসের তালিকা অনুরোধ করার জন্য নিম্নলিখিত কোডটি যোগ করুন `say` ফাংশনের উপরে:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    এই কোডটি একটি ফাংশন সংজ্ঞায়িত করে, যার নাম `get_voice` যেটি স্পিচ সার্ভিস ব্যবহার করে ভয়েসের একটি তালিকা সংগ্রহ করে। এরপর এটি ব্যবহৃত ভাষার সঙ্গে মেলে এমন প্রথম ভয়েসটি খুঁজে বের করে।

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### কাজ - টেক্সটকে স্পিচে রূপান্তর করুন

1. এর নিচে, স্পিচ সার্ভিস থেকে যে অডিও ফরম্যাটটি সংগ্রহ করা হবে তার জন্য একটি ধ্রুবক সংজ্ঞায়িত করুন। অডিওর অনুরোধ করার সময়, আপনি বিভিন্ন ফরম্যাটের মধ্যে থেকে বেছে নিতে পারেন।

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    আপনি যে ফরম্যাটটি ব্যবহার করতে পারবেন তা আপনার হার্ডওয়্যারের ওপর নির্ভর করে। অডিও চালানোর সময় যদি `Invalid sample rate` ত্রুটি পান, তাহলে এটি অন্য একটি মানে পরিবর্তন করুন। সমর্থিত মানগুলোর তালিকা পাওয়া যাবে [Microsoft Docs-এর টেক্সট-টু-স্পিচ REST API ডকুমেন্টেশনে](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)। আপনাকে ব্যবহার করতে হবে `riff` ফরম্যাটের অডিও, এবং চেষ্টা করে দেখার মতো মানগুলো হলো `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` এবং `riff-48khz-16bit-mono-pcm`.

1. এর নিচে, নামের একটি ফাংশন ঘোষণা করুন `get_speech` যেটি স্পিচ সার্ভিস REST API ব্যবহার করে টেক্সটকে স্পিচে রূপান্তর করবে:

    ```python
    def get_speech(text):
    ```

1. ফাংশনে `get_speech` কল করার URL এবং পাঠানোর হেডারগুলো নির্ধারণ করুন:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    এই সেটিংটি তৈরি করা অ্যাক্সেস টোকেন ব্যবহারের জন্য হেডার নির্ধারণ করে, কনটেন্টকে SSML হিসেবে সেট করে এবং প্রয়োজনীয় অডিও ফরম্যাট নির্দিষ্ট করে।

1. এর নিচে, REST API-তে পাঠানোর জন্য SSML নির্ধারণ করুন:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    এই SSML-এ ভাষা ও ব্যবহারের জন্য ভয়েস নির্ধারণ করা হয়, সঙ্গে রূপান্তর করার টেক্সটও থাকে।

1. সবশেষে, REST অনুরোধ পাঠানোর এবং বাইনারি অডিও ডেটা ফেরত দেওয়ার জন্য এই ফাংশনে কোড যোগ করুন:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### কাজ - অডিও চালান

1. এর নিচে `get_speech` ফাংশনে, REST API কল থেকে ফেরত পাওয়া অডিও চালানোর জন্য একটি নতুন ফাংশন নির্ধারণ করুন:

    ```python
    def play_speech(speech):
    ```

1. এই ফাংশনে পাঠানো `speech` হবে REST API থেকে ফেরত পাওয়া বাইনারি অডিও ডেটা। এটিকে ওয়েভ ফাইল হিসেবে খুলে অডিও চালানোর জন্য PyAudio-তে পাঠাতে নিচের কোডটি ব্যবহার করুন:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    এই কোডে অডিও ধারণ করার মতোই একটি PyAudio স্ট্রিম ব্যবহার করা হয়েছে। এখানে পার্থক্য হলো, স্ট্রিমটি আউটপুট স্ট্রিম হিসেবে সেট করা হয় এবং অডিও ডেটা থেকে ডেটা পড়ে স্ট্রিমে পাঠানো হয়।

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. এর বিষয়বস্তু প্রতিস্থাপন করুন `say` ফাংশনটি নিচের কোড দিয়ে:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    এই কোড টেক্সটকে বাইনারি অডিও ডেটায় রূপান্তর করে এবং অডিওটি চালায়।

1. অ্যাপটি চালান এবং নিশ্চিত করুন যে ফাংশন অ্যাপটিও চলছে। কয়েকটি টাইমার সেট করুন; আপনি একটি কথ্য প্রতিক্রিয়া শুনতে পাবেন, যেখানে বলা হবে আপনার টাইমার সেট করা হয়েছে, এবং টাইমার শেষ হলে আরেকটি কথ্য প্রতিক্রিয়া শুনবেন।

    যদি `Invalid sample rate` ত্রুটি পান, তাহলে `playback_format` উপরে বর্ণনা অনুযায়ী পরিবর্তন করুন।

> 💁 এই কোডটি পাবেন [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) ফোল্ডারে।

😀 আপনার টাইমার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->