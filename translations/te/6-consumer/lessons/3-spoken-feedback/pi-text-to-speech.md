# టెక్స్ట్‌ను మాటగా మార్చడం - Raspberry Pi

ఈ పాఠంలోని ఈ భాగంలో, స్పీచ్ సేవను ఉపయోగించి టెక్స్ట్‌ను మాటగా మార్చే కోడ్‌ను మీరు రాస్తారు.

## స్పీచ్ సేవను ఉపయోగించి టెక్స్ట్‌ను మాటగా మార్చండి

మీ IoT పరికరంలో ప్లే చేయగల ఆడియో ఫైల్ రూపంలో మాటను పొందడానికి, REST APIని ఉపయోగించి టెక్స్ట్‌ను స్పీచ్ సేవకు పంపవచ్చు. మాటను అభ్యర్థించేటప్పుడు, ఉపయోగించాల్సిన వాయిస్‌ను అందించాలి; ఎందుకంటే వివిధ రకాల వాయిస్‌లతో మాటను రూపొందించవచ్చు.

ప్రతి భాషకు వివిధ వాయిస్‌ల ఎంపిక ఉంటుంది. ప్రతి భాషకు మద్దతు ఉన్న వాయిస్‌ల జాబితాను పొందడానికి, స్పీచ్ సేవకు REST అభ్యర్థన చేయవచ్చు.

### పని - వాయిస్‌ను పొందండి

1. దీన్ని తెరవండి `smart-timer` ప్రాజెక్ట్‌ను VS Codeలో తెరవండి.

1. భాషకు వాయిస్‌ల జాబితాను అభ్యర్థించే ఫంక్షన్‌ను `say` ఫంక్షన్‌కు పైన ఈ కోడ్‌ను జోడించండి:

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

    ఈ కోడ్ `get_voice` అనే ఫంక్షన్‌ను నిర్వచిస్తుంది. ఇది వాయిస్‌ల జాబితాను పొందడానికి స్పీచ్ సేవను ఉపయోగిస్తుంది. ఆ తర్వాత ఉపయోగిస్తున్న భాషకు సరిపోలే మొదటి వాయిస్‌ను కనుగొంటుంది.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### పని - టెక్స్ట్‌ను మాటగా మార్చండి

1. దీని కింద, స్పీచ్ సేవల నుంచి పొందాల్సిన ఆడియో ఫార్మాట్ కోసం ఒక స్థిరాంకాన్ని నిర్వచించండి. ఆడియోను అభ్యర్థించేటప్పుడు, వివిధ ఫార్మాట్‌లలో పొందవచ్చు.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    మీ హార్డ్‌వేర్‌పై ఆధారపడి మీరు ఉపయోగించగల ఫార్మాట్ మారుతుంది. ఆడియోను ప్లే చేస్తున్నప్పుడు `Invalid sample rate` లోపాలు వస్తే, దీన్ని మరో విలువకు మార్చండి. మద్దతు ఉన్న విలువల జాబితాను ఇక్కడ చూడవచ్చు: [Microsoft Docsలో టెక్స్ట్-టు-స్పీచ్ REST API డాక్యుమెంటేషన్](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). మీరు `riff` ఫార్మాట్ ఆడియోను ఉపయోగించాలి. ప్రయత్నించాల్సిన విలువలు `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` మరియు `riff-48khz-16bit-mono-pcm`.

1. దీని కింద, `get_speech` అనే ఫంక్షన్‌ను ప్రకటించండి. ఇది స్పీచ్ సేవ REST APIని ఉపయోగించి టెక్స్ట్‌ను మాటగా మారుస్తుంది:

    ```python
    def get_speech(text):
    ```

1. ఫంక్షన్‌లో, `get_speech` కాల్ చేయాల్సిన URLను, పంపాల్సిన హెడర్‌లను నిర్వచించండి:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    ఈ హెడర్‌ల సముదాయం రూపొందించిన యాక్సెస్ టోకెన్‌ను ఉపయోగిస్తుంది, కంటెంట్‌ను SSMLగా సెట్ చేస్తుంది, అలాగే అవసరమైన ఆడియో ఫార్మాట్‌ను నిర్వచిస్తుంది.

1. దీని కింద, REST APIకి పంపాల్సిన SSMLను నిర్వచించండి:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    ఈ SSML, మార్చాల్సిన టెక్స్ట్‌తో పాటు ఉపయోగించాల్సిన భాషను, వాయిస్‌ను సెట్ చేస్తుంది.

1. చివరగా, REST అభ్యర్థన చేసి బైనరీ ఆడియో డేటాను తిరిగి ఇచ్చే కోడ్‌ను ఈ ఫంక్షన్‌లో జోడించండి:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### పని - ఆడియోను ప్లే చేయండి

1. దీని కింద `get_speech` ఫంక్షన్‌ను నిర్వచించండి. ఇది REST API కాల్ నుంచి వచ్చిన ఆడియోను ప్లే చేస్తుంది:

    ```python
    def play_speech(speech):
    ```

1. ఈ `speech` ఫంక్షన్‌కు పంపేది REST API నుంచి తిరిగి వచ్చిన బైనరీ ఆడియో డేటా. దీన్ని వేవ్ ఫైల్‌గా తెరిచి, ఆడియోను ప్లే చేయడానికి PyAudioకి పంపేందుకు ఈ కోడ్‌ను ఉపయోగించండి:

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

    ఈ కోడ్ ఆడియోను క్యాప్చర్ చేసే విధంగానే PyAudio స్ట్రీమ్‌ను ఉపయోగిస్తుంది. ఇక్కడ తేడా ఏమిటంటే, స్ట్రీమ్‌ను అవుట్‌పుట్ స్ట్రీమ్‌గా సెట్ చేసి, ఆడియో డేటా నుంచి డేటాను చదివి స్ట్రీమ్‌కు పంపుతుంది.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. దీని కంటెంట్‌ను `say` ఫంక్షన్‌లో ఈ క్రింది విధంగా మార్చండి:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    ఈ కోడ్ టెక్స్ట్‌ను బైనరీ ఆడియో డేటాగా మాటకు మారుస్తుంది, ఆపై ఆడియోను ప్లే చేస్తుంది.

1. యాప్‌ను రన్ చేసి, ఫంక్షన్ యాప్ కూడా రన్ అవుతోందని నిర్ధారించుకోండి. కొన్ని టైమర్‌లను సెట్ చేయండి. మీ టైమర్ సెట్ అయిందని చెప్పే వాయిస్ ప్రతిస్పందన వినిపిస్తుంది. టైమర్ పూర్తయినప్పుడు మరో వాయిస్ ప్రతిస్పందన వినిపిస్తుంది.

    మీకు `Invalid sample rate` లోపాలు వస్తే, పైన వివరించినట్లుగా `playback_format` ను మార్చండి.

> 💁 ఈ కోడ్‌ను ఇక్కడ కనుగొనవచ్చు: [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) ఫోల్డర్.

😀 మీ టైమర్ ప్రోగ్రామ్ విజయవంతమైంది!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->