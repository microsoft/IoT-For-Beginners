# Pretvorba besedila v govor – Raspberry Pi

V tem delu lekcije boste napisali kodo za pretvorbo besedila v govor s storitvijo za govor.

## Pretvorba besedila v govor s storitvijo za govor

Besedilo lahko pošljete storitvi za govor prek API-ja REST in prejmete zvočno datoteko, ki jo lahko predvajate v napravi IoT. Ko zahtevate govor, morate navesti glas, ki naj se uporabi, saj je govor mogoče ustvariti z različnimi glasovi.

Vsak jezik podpira več različnih glasov, seznam podprtih glasov za posamezen jezik pa lahko pridobite z zahtevo REST za storitev za govor.

### Naloga – pridobite glas

1. Odprite `smart-timer` projekt v VS Code.

1. Nad funkcijo dodajte naslednjo kodo, da zahtevate seznam glasov za jezik: `say` funkcijo, da zahtevate seznam glasov za jezik:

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

    Ta koda določa funkcijo z imenom `get_voice` ki s storitvijo za govor pridobi seznam glasov. Nato poišče prvi glas, ki ustreza uporabljenemu jeziku.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Naloga – pretvorite besedilo v govor

1. Spodaj določite konstanto za zvočni format, ki ga želite pridobiti iz storitev za govor. Ko zahtevate zvok, lahko izbirate med različnimi formati.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Format, ki ga lahko uporabite, je odvisen od vaše strojne opreme. Če se pri predvajanju zvoka pojavijo `Invalid sample rate` napake, to spremenite v drugo vrednost. Seznam podprtih vrednosti najdete v [dokumentaciji za REST API za pretvorbo besedila v govor na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Uporabiti boste morali `riff` format audio, vrednosti, ki jih lahko poskusite, pa so `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` in `riff-48khz-16bit-mono-pcm`.

1. Spodaj deklarirajte funkcijo z imenom `get_speech` ki bo besedilo pretvorila v govor s pomočjo API-ja REST storitve za govor:

    ```python
    def get_speech(text):
    ```

1. V funkciji `get_speech` določite URL, ki ga želite poklicati, in glave, ki jih želite posredovati:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Ta koda nastavi glave za uporabo ustvarjenega žetona za dostop, nastavi vsebino na SSML in določi potreben zvočni format.

1. Spodaj določite SSML, ki ga želite poslati API-ju REST:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Ta SSML določa jezik in glas, ki naj se uporabita, ter besedilo, ki ga želite pretvoriti.

1. Nazadnje v to funkcijo dodajte kodo za izvedbo zahteve REST in vračilo binarnih zvočnih podatkov:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Naloga – predvajajte zvok

1. Pod funkcijo `get_speech` določite novo funkcijo za predvajanje zvoka, ki ga vrne klic API-ja REST:

    ```python
    def play_speech(speech):
    ```

1. Vrednost `speech` posredovana tej funkciji, bodo binarni zvočni podatki, vrnjeni iz API-ja REST. Uporabite naslednjo kodo, da jih odprete kot datoteko wave in jih posredujete PyAudio za predvajanje zvoka:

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

    Ta koda uporablja tok PyAudio, enako kot pri zajemanju zvoka. Razlika je v tem, da je tok nastavljen kot izhodni tok, podatki pa se berejo iz zvočnih podatkov in pošiljajo v tok.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Vsebino funkcije `say` zamenjajte z naslednjo:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Ta koda pretvori besedilo v binarne zvočne podatke in predvaja zvok.

1. Zaženite aplikacijo in preverite, ali se izvaja tudi aplikacija funkcije. Nastavite nekaj časovnikov in slišali boste govorni odziv, da je bil časovnik nastavljen, nato pa še en govorni odziv, ko se časovnik izteče.

    Če se pojavijo `Invalid sample rate` napake, spremenite `playback_format` kot je opisano zgoraj.

> 💁 To kodo najdete v mapi [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) folder.

😀 Vaš program s časovnikom je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->