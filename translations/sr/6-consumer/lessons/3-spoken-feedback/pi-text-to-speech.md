# Текст у говор — Raspberry Pi

У овом делу лекције написаћете код за претварање текста у говор помоћу услуге за говор.

## Претварање текста у говор помоћу услуге за говор

Текст се може послати услузи за говор помоћу REST API-ја да би се добио аудио фајл који може да се репродукује на вашем IoT уређају. Када тражите генерисање говора, морате да наведете глас који желите да користите, јер се говор може генерисати разним гласовима.

Сваки језик подржава низ различитих гласова, а услузи за говор можете послати REST захтев да бисте добили листу подржаних гласова за сваки језик.

### Задатак — добављање гласа

1. Отворите `smart-timer` пројекат у VS Code-у.

1. Додајте следећи код изнад функције `say` да бисте затражили листу гласова за неки језик:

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

    Овај код дефинише функцију под називом `get_voice` која користи услугу за говор да би добила листу гласова. Затим проналази први глас који одговара језику који се користи.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Задатак — претварање текста у говор

1. Испод овога дефинишите константу за аудио формат који ће бити преузет из услуга за говор. Када захтевате аудио, можете да изаберете неки од различитих формата.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Формат који можете да користите зависи од вашег хардвера. Ако добијете `Invalid sample rate` грешке приликом репродукције звука, промените ово у другу вредност. Листу подржаних вредности можете да пронађете у [документацији за REST API за претварање текста у говор на Microsoft Docs-у](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Треба да користите `riff` аудио формат, а вредности које треба испробати су `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` и `riff-48khz-16bit-mono-pcm`.

1. Испод овога декларишите функцију под називом `get_speech` која ће претворити текст у говор помоћу REST API-ја услуге за говор:

    ```python
    def get_speech(text):
    ```

1. У функцији `get_speech` дефинишите URL који треба позвати и заглавља која треба проследити:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Овим се постављају заглавља за коришћење генерисаног приступног токена, поставља се садржај на SSML и дефинише се потребан аудио формат.

1. Испод овога дефинишите SSML који треба послати REST API-ју:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Овај SSML поставља језик и глас који ће се користити, као и текст који треба претворити.

1. На крају, додајте код у ову функцију који ће послати REST захтев и вратити бинарне аудио податке:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Задатак — репродукција звука

1. Испод функције `get_speech` дефинишите нову функцију за репродукцију звука добијеног REST API позивом:

    ```python
    def play_speech(speech):
    ```

1. Бинарни аудио подаци `speech` прослеђени овој функцији биће бинарни аудио подаци добијени од REST API-ја. Користите следећи код да бисте их отворили као wave фајл и проследили PyAudio-у ради репродукције звука:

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

    Овај код користи PyAudio ток, као и приликом снимања звука. Разлика је у томе што је ток овде постављен као излазни ток, а подаци се читају из аудио података и шаљу у ток.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Замените садржај функције `say` следећим:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Овај код претвара текст у говор као бинарне аудио податке и репродукује звук.

1. Покрените апликацију и проверите да ли је покренута и апликација функције. Подесите неколико тајмера и чућете гласовну поруку да је тајмер подешен, а затим још једну гласовну поруку када се тајмер заврши.

    Ако добијете `Invalid sample rate` грешке, промените `playback_format` као што је описано изнад.

> 💁 Овај код можете да пронађете у фасцикли [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Ваш програм за тајмер успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->