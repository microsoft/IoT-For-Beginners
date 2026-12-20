# Prevod textu na reč – Raspberry Pi

V tejto časti lekcie napíšete kód na prevod textu na reč pomocou služby reči.

## Prevod textu na reč pomocou služby reči

Text možno odoslať službe reči pomocou rozhrania REST API a získať tak zvukový súbor, ktorý možno prehrať na zariadení IoT. Pri vyžiadaní reči musíte zadať hlas, ktorý sa má použiť, pretože reč možno generovať pomocou rôznych hlasov.

Každý jazyk podporuje rôzne hlasy a môžete odoslať požiadavku REST službe reči a získať zoznam podporovaných hlasov pre každý jazyk.

### Úloha – získanie hlasu

1. Otvorte `smart-timer` projekt vo VS Code.

1. Pridajte nasledujúci kód nad `say` funkciu, ktorá vyžiada zoznam hlasov pre jazyk:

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

    Tento kód definuje funkciu s názvom `get_voice` ktorá pomocou služby reči získa zoznam hlasov. Potom nájde prvý hlas zodpovedajúci používanému jazyku.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Úloha – prevod textu na reč

1. Pod týmto definujte konštantu pre zvukový formát, ktorý sa má získať zo služieb reči. Pri vyžiadaní zvuku si môžete vybrať z rôznych formátov.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Formát, ktorý môžete použiť, závisí od vášho hardvéru. Ak sa pri prehrávaní zvuku zobrazia `Invalid sample rate` chyby, zmeňte túto hodnotu na inú. Zoznam podporovaných hodnôt nájdete v [dokumentácii REST API na prevod textu na reč na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Budete musieť použiť `riff` formát zvuku a môžete vyskúšať tieto hodnoty: `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` a `riff-48khz-16bit-mono-pcm`.

1. Pod týmto deklarujte funkciu s názvom `get_speech` ktorá prevedie text na reč pomocou REST API služby reči:

    ```python
    def get_speech(text):
    ```

1. Vo funkcii `get_speech` definujte URL, ktorú treba zavolať, a hlavičky, ktoré treba odovzdať:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Týmto sa nastavia hlavičky tak, aby sa použil vygenerovaný prístupový token, obsah sa nastavil na SSML a určil sa požadovaný zvukový formát.

1. Pod týmto definujte SSML, ktoré sa má odoslať do REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Toto SSML nastavuje jazyk a hlas, ktorý sa má použiť, ako aj text na prevod.

1. Nakoniec do tejto funkcie pridajte kód na vykonanie požiadavky REST a vrátenie binárnych zvukových údajov:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Úloha – prehratie zvuku

1. Pod funkciou `get_speech` definujte novú funkciu na prehratie zvuku vráteného volaním REST API:

    ```python
    def play_speech(speech):
    ```

1. Údaje `speech` odovzdané tejto funkcii budú binárne zvukové údaje vrátené z REST API. Pomocou nasledujúceho kódu ich otvorte ako súbor wave a odovzdajte ich knižnici PyAudio na prehratie zvuku:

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

    Tento kód používa stream PyAudio, rovnako ako pri snímaní zvuku. Rozdiel je v tom, že stream je tu nastavený ako výstupný stream a údaje sa čítajú zo zvukových údajov a odosielajú do streamu.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Nahraďte obsah funkcie `say` nasledujúcim:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Tento kód prevedie text na reč vo forme binárnych zvukových údajov a prehrá zvuk.

1. Spustite aplikáciu a uistite sa, že je spustená aj funkcia aplikácie. Nastavte niekoľko časovačov a budete počuť hovorenú odpoveď, že časovač bol nastavený, a potom ďalšiu hovorenú odpoveď po dokončení časovača.

    Ak sa zobrazia `Invalid sample rate` chyby, zmeňte `playback_format` podľa vyššie uvedeného opisu.

> 💁 Tento kód nájdete v priečinku [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Váš program časovača bol úspešný!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->