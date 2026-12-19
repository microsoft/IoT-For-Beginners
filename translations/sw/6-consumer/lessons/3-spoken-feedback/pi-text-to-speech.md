# Maandishi hadi matamshi - Raspberry Pi

Katika sehemu hii ya somo, utaandika msimbo wa kubadilisha maandishi kuwa matamshi kwa kutumia huduma ya matamshi.

## Badilisha maandishi kuwa matamshi kwa kutumia huduma ya matamshi

Maandishi yanaweza kutumwa kwa huduma ya matamshi kupitia REST API ili kupata sauti kama faili inayoweza kuchezwa kwenye kifaa chako cha IoT. Unapoomba matamshi, unahitaji kubainisha sauti ya kutumia, kwa kuwa matamshi yanaweza kuzalishwa kwa sauti mbalimbali.

Kila lugha ina sauti mbalimbali zinazoweza kutumika, na unaweza kutuma ombi la REST kwa huduma ya matamshi ili kupata orodha ya sauti zinazotumika kwa kila lugha.

### Kazi - pata sauti

1. Fungua `smart-timer` mradi katika VS Code.

1. Ongeza msimbo ufuatao juu ya `say` function ili kuomba orodha ya sauti za lugha:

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

    Msimbo huu unafafanua function inayoitwa `get_voice` ambayo hutumia huduma ya matamshi kupata orodha ya sauti. Kisha hupata sauti ya kwanza inayolingana na lugha inayotumika.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Kazi - badilisha maandishi kuwa matamshi

1. Hapa chini, fafanua constant ya umbizo la sauti litakalopatikana kutoka kwa huduma za matamshi. Unapoomba sauti, unaweza kuchagua kati ya umbizo mbalimbali.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Umbizo unaloweza kutumia hutegemea maunzi yako. Ukipata `Invalid sample rate` makosa wakati wa kucheza sauti, badilisha thamani hii iwe nyingine. Unaweza kupata orodha ya thamani zinazotumika katika [Nyaraka za REST API ya maandishi hadi matamshi kwenye Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Utahitaji kutumia `riff` umbizo la sauti, na thamani za kujaribu ni `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` na `riff-48khz-16bit-mono-pcm`.

1. Hapa chini, tangaza function inayoitwa `get_speech` itakayobadilisha maandishi kuwa matamshi kwa kutumia REST API ya huduma ya matamshi:

    ```python
    def get_speech(text):
    ```

1. Katika `get_speech` function, fafanua URL ya kupiga na vichwa vya ombi vya kutuma:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Hii huweka vichwa vya ombi ili kutumia tokeni ya ufikiaji iliyozalishwa, huweka maudhui kuwa SSML na kufafanua umbizo la sauti linalohitajika.

1. Hapa chini, fafanua SSML ya kutuma kwa REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    SSML hii huweka lugha na sauti ya kutumia, pamoja na maandishi ya kubadilisha.

1. Hatimaye, ongeza msimbo kwenye function hii ili kutuma ombi la REST na kurejesha data ya sauti ya mfumo wa jozi:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Kazi - cheza sauti

1. Chini ya `get_speech` function, fafanua function mpya ya kucheza sauti iliyorejeshwa na ombi la REST API:

    ```python
    def play_speech(speech):
    ```

1. Data ya `speech` inayopitishwa kwenye function hii itakuwa data ya sauti ya mfumo wa jozi iliyorejeshwa kutoka kwa REST API. Tumia msimbo ufuatao kuifungua kama faili ya wave na kuipitisha kwa PyAudio ili kucheza sauti:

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

    Msimbo huu hutumia mtiririko wa PyAudio, sawa na ule wa kunasa sauti. Tofauti hapa ni kwamba mtiririko umewekwa kuwa mtiririko wa matokeo, na data husomwa kutoka kwenye data ya sauti na kutumwa kwenye mtiririko.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Badilisha maudhui ya `say` function yawe kama ifuatavyo:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Msimbo huu hubadilisha maandishi kuwa data ya sauti ya mfumo wa jozi, kisha hucheza sauti hiyo.

1. Endesha programu, na uhakikishe kuwa programu ya function pia inaendeshwa. Weka vipima muda, na utasikia jibu la sauti likisema kuwa kipima muda chako kimewekwa, kisha jibu jingine la sauti kipima muda kinapokamilika.

    Ukipata `Invalid sample rate` makosa, badilisha `playback_format` kama ilivyoelezwa hapo juu.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Programu yako ya kipima muda imefanikiwa!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->