# Szövegfelolvasás – Raspberry Pi

A lecke ezen részében kódot írsz, amellyel a beszédszolgáltatás segítségével szöveget alakítasz beszéddé.

## Szövegfelolvasás a beszédszolgáltatással

A szöveget a REST API-n keresztül küldheted el a beszédszolgáltatásnak, hogy a rendszer hangfájlként adja vissza. Ezt a hangfájlt lejátszhatod az IoT-eszközödön. A beszéd kérésekor meg kell adnod a használni kívánt hangot, mivel a beszéd számos különböző hangon állítható elő.

Minden nyelvhez több különböző hang tartozik, és a beszédszolgáltatás REST API-ján keresztül lekérheted az adott nyelvhez tartozó támogatott hangok listáját.

### Feladat – hang lekérése

1. Nyisd meg a `smart-timer` projektet a VS Code-ban.

1. Add hozzá az alábbi kódot a(z) `say` függvény elé, hogy lekérd egy nyelv hangjainak listáját:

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

    Ez a kód meghatároz egy `get_voice` nevű függvényt, amely a beszédszolgáltatással lekéri a hangok listáját. Ezután megkeresi az első olyan hangot, amely megfelel a használt nyelvnek.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Feladat – szövegfelolvasás

1. Ez alá határozz meg egy konstans értéket a beszédszolgáltatástól lekérendő hangformátumhoz. Hang kérésekor számos különböző formátum közül választhatsz.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    A használható formátum a hardveredtől függ. Ha `Invalid sample rate` hibákat tapasztalsz a hang lejátszásakor, módosítsd ezt egy másik értékre. A támogatott értékek listáját a [Microsoft Docs szövegfelolvasási REST API-dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)találod. A `riff` formátumú hangot kell használnod; próbáld ki a következő értékeket: `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` és `riff-48khz-16bit-mono-pcm`.

1. Ez alá deklarálj egy `get_speech` nevű függvényt, amely a beszédszolgáltatás REST API-jával szöveget alakít beszéddé:

    ```python
    def get_speech(text):
    ```

1. A(z) `get_speech` függvényben határozd meg a meghívandó URL-t és az átadandó fejléceket:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Ez a kód úgy állítja be a fejléceket, hogy azok egy létrehozott hozzáférési tokent használjanak, a tartalom SSML legyen, és meg legyen adva a szükséges hangformátum.

1. Ez alá határozd meg a REST API-nak küldendő SSML-t:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Ez az SSML megadja a használandó nyelvet és hangot, valamint a beszéddé alakítandó szöveget.

1. Végül adj hozzá kódot ebbe a függvénybe, amely végrehajtja a REST-kérést, majd visszaadja a bináris hangadatokat:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Feladat – hang lejátszása

1. A(z) `get_speech` függvény alá hozz létre egy új függvényt, amely lejátssza a REST API-hívás által visszaadott hangot:

    ```python
    def play_speech(speech):
    ```

1. A(z) `speech` értéke, amelyet ennek a függvénynek átadsz, a REST API által visszaadott bináris hangadat lesz. A következő kóddal nyisd meg hullámfájlként, majd add át a PyAudio-nak lejátszásra:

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

    Ez a kód egy PyAudio-adatfolyamot használ, ugyanúgy, mint hang rögzítésekor. A különbség az, hogy itt az adatfolyam kimeneti adatfolyamként van beállítva, a hangadatokból beolvasott adatok pedig az adatfolyamba kerülnek.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Cseréld le a(z) `say` függvény tartalmát a következőre:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Ez a kód bináris hangadatokká alakítja a szöveget, majd lejátssza a hangot.

1. Futtasd az alkalmazást, és ellenőrizd, hogy a függvényalkalmazás is fut-e. Állíts be néhány időzítőt: egy beszédhangú válaszban hallani fogod, hogy beállította az időzítőt, majd egy újabb válaszban azt, amikor az időzítő lejár.

    Ha `Invalid sample rate` hibákat tapasztalsz, módosítsd a(z) `playback_format` értékét a fent leírtak szerint.

> 💁 Ezt a kódot a(z) [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) mappában találod.

😀 Sikeresen elkészítetted az időzítőprogramot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->