# Převod textu na řeč – Raspberry Pi

V této části lekce napíšete kód pro převod textu na řeč pomocí služby Speech.

## Převod textu na řeč pomocí služby Speech

Text lze odeslat do služby Speech pomocí REST API a získat tak řeč jako zvukový soubor, který lze přehrát na zařízení IoT. Při vyžádání řeči je třeba zadat hlas, který se má použít, protože řeč lze generovat pomocí různých hlasů.

Každý jazyk podporuje řadu různých hlasů. Požadavkem REST na službu Speech můžete získat seznam podporovaných hlasů pro každý jazyk.

### Úkol – získání hlasu

1. Otevřete `smart-timer` projekt ve VS Code.

1. Přidejte následující kód nad `say` funkci pro vyžádání seznamu hlasů pro daný jazyk:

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

    Tento kód definuje funkci s názvem `get_voice` která pomocí služby Speech získá seznam hlasů. Poté najde první hlas odpovídající používanému jazyku.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Úkol – převod textu na řeč

1. Pod tím definujte konstantu pro formát zvuku, který se má získat ze služby Speech. Při vyžádání zvuku si můžete vybrat z řady různých formátů.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Formát, který můžete použít, závisí na vašem hardwaru. Pokud se při přehrávání zvuku objeví `Invalid sample rate` chyby, změňte tuto hodnotu na jinou. Seznam podporovaných hodnot najdete v [dokumentaci k REST API pro převod textu na řeč na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Budete muset použít `riff` formát zvuku a vyzkoušet můžete hodnoty `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` a `riff-48khz-16bit-mono-pcm`.

1. Pod tím deklarujte funkci s názvem `get_speech` která převede text na řeč pomocí REST API služby Speech:

    ```python
    def get_speech(text):
    ```

1. Ve funkci `get_speech` definujte URL, na kterou se má volat, a hlavičky, které se mají předat:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Tím se nastaví hlavičky pro použití vygenerovaného přístupového tokenu, obsah se označí jako SSML a určí se požadovaný formát zvuku.

1. Pod tím definujte SSML, které se odešle do REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Toto SSML nastavuje jazyk a hlas, který se má použít, spolu s textem určeným k převodu.

1. Nakonec do této funkce přidejte kód, který provede požadavek REST a vrátí binární zvuková data:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Úkol – přehrání zvuku

1. Pod funkcí `get_speech` definujte novou funkci, která přehraje zvuk vrácený voláním REST API:

    ```python
    def play_speech(speech):
    ```

1. Hodnota `speech` předaná této funkci představuje binární zvuková data vrácená z REST API. Pomocí následujícího kódu je otevřete jako soubor wave a předejte je knihovně PyAudio k přehrání:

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

    Tento kód používá stream PyAudio stejně jako při zachytávání zvuku. Rozdíl je v tom, že zde je stream nastaven jako výstupní a data se načítají ze zvukových dat a odesílají do streamu.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Nahraďte obsah funkce `say` následujícím kódem:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Tento kód převede text na řeč ve formě binárních zvukových dat a zvuk přehraje.

1. Spusťte aplikaci a ujistěte se, že běží také aplikace funkce. Nastavte několik časovačů. Uslyšíte hlasovou odpověď oznamující, že byl nastaven časovač, a poté další hlasovou odpověď, až časovač doběhne.

    Pokud se objeví `Invalid sample rate` chyby, změňte `playback_format` podle výše uvedeného popisu.

> 💁 Tento kód najdete ve složce [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Váš program s časovačem byl úspěšný!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->