# Text-to-speech - Raspberry Pi

Sa bahaging ito ng aralin, magsusulat ka ng code para i-convert ang text sa speech gamit ang speech service.

## I-convert ang text sa speech gamit ang speech service

Maaaring ipadala ang text sa speech service gamit ang REST API para makakuha ng speech bilang audio file na maaaring patugtugin sa iyong IoT device. Kapag humihiling ng speech, kailangan mong tukuyin ang boses na gagamitin dahil maaaring bumuo ng speech gamit ang iba’t ibang boses.

Sinusuportahan ng bawat wika ang iba’t ibang boses, at maaari kang magpadala ng REST request sa speech service para makuha ang listahan ng mga sinusuportahang boses para sa bawat wika.

### Gawain - kumuha ng boses

1. Buksan ang `smart-timer` proyekto sa VS Code.

1. Idagdag ang sumusunod na code sa itaas ng `say` function para humiling ng listahan ng mga boses para sa isang wika:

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

    Tinutukoy ng code na ito ang isang function na tinatawag na `get_voice` na gumagamit sa speech service para kumuha ng listahan ng mga boses. Pagkatapos, hinahanap nito ang unang boses na tumutugma sa wikang ginagamit.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Gawain - i-convert ang text sa speech

1. Sa ibaba nito, tumukoy ng constant para sa format ng audio na kukunin mula sa speech services. Kapag humihiling ka ng audio, maaari kang pumili mula sa iba’t ibang format.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Nakadepende sa iyong hardware ang format na maaari mong gamitin. Kung makakuha ka ng `Invalid sample rate` mga error kapag pinapatugtog ang audio, palitan ito ng ibang value. Makikita mo ang listahan ng mga sinusuportahang value sa [dokumentasyon ng Text to speech REST API sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Kakailanganin mong gumamit ng `riff` format na audio, at ang mga value na susubukan ay `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` at `riff-48khz-16bit-mono-pcm`.

1. Sa ibaba nito, magdeklara ng function na tinatawag na `get_speech` na magko-convert ng text sa speech gamit ang REST API ng speech service:

    ```python
    def get_speech(text):
    ```

1. Sa `get_speech` function, tukuyin ang URL na tatawagin at ang mga header na ipapasa:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Itinatakda ng mga header na ito na gumamit ng nabuong access token, itakda ang content bilang SSML, at tukuyin ang kinakailangang format ng audio.

1. Sa ibaba nito, tukuyin ang SSML na ipapadala sa REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Itinatakda ng SSML na ito ang wika at boses na gagamitin, kasama ang text na iko-convert.

1. Panghuli, magdagdag ng code sa function na ito para gawin ang REST request at ibalik ang binary audio data:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Gawain - patugtugin ang audio

1. Sa ibaba ng `get_speech` function, tumukoy ng bagong function para patugtugin ang audio na ibinalik ng REST API call:

    ```python
    def play_speech(speech):
    ```

1. Ang `speech` na ipinasa sa function na ito ay ang binary audio data na ibinalik mula sa REST API. Gamitin ang sumusunod na code para buksan ito bilang wave file at ipasa ito sa PyAudio para patugtugin ang audio:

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

    Gumagamit ang code na ito ng PyAudio stream, gaya rin ng pagkuha ng audio. Ang kaibahan dito ay nakatakda ang stream bilang output stream, at binabasa ang data mula sa audio data at ipinapadala sa stream.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Palitan ang laman ng `say` function ng sumusunod:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Kino-convert ng code na ito ang text sa speech bilang binary audio data at pinapatugtog ang audio.

1. Patakbuhin ang app, at tiyaking tumatakbo rin ang function app. Magtakda ng ilang timer, at makaririnig ka ng binibigkas na tugon na nagsasabing naitakda na ang timer mo, at pagkatapos ay isa pang binibigkas na tugon kapag tapos na ang timer.

    Kung makakuha ka ng `Invalid sample rate` mga error, palitan ang `playback_format` gaya ng inilarawan sa itaas.

> 💁 Makikita mo ang code na ito sa folder na [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Matagumpay ang programa mo ng timer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->