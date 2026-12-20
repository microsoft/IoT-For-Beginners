# Pretvaranje teksta u govor – Raspberry Pi

U ovom dijelu lekcije napisat ćete kod za pretvaranje teksta u govor pomoću govorne usluge.

## Pretvaranje teksta u govor pomoću govorne usluge

Tekst se može poslati govornoj usluzi putem REST API-ja kako bi se dobila audiodatoteka koju je moguće reproducirati na vašem IoT uređaju. Prilikom zahtjeva za govor trebate navesti glas koji želite upotrijebiti jer se govor može generirati različitim glasovima.

Svaki jezik podržava niz različitih glasova, a govornoj usluzi možete poslati REST zahtjev da biste dobili popis podržanih glasova za svaki jezik.

### Zadatak – dohvaćanje glasa

1. Otvorite `smart-timer` projekt u VS Codeu.

1. Dodajte sljedeći kod iznad `say` funkcije da biste zatražili popis glasova za jezik:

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

    Ovaj kod definira funkciju naziva `get_voice` koja koristi govornu uslugu za dohvaćanje popisa glasova. Zatim pronalazi prvi glas koji odgovara jeziku koji se upotrebljava.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Zadatak – pretvaranje teksta u govor

1. Ispod toga definirajte konstantu za format zvuka koji će se dohvatiti iz govorne usluge. Prilikom zahtjeva za zvuk možete odabrati neki od različitih formata.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Format koji možete upotrijebiti ovisi o vašem hardveru. Ako se pojave `Invalid sample rate` pogreške pri reprodukciji zvuka, promijenite ovo u drugu vrijednost. Popis podržanih vrijednosti možete pronaći u [dokumentaciji REST API-ja za pretvaranje teksta u govor na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Trebat ćete upotrijebiti `riff` format audio, a vrijednosti koje možete isprobati su `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` i `riff-48khz-16bit-mono-pcm`.

1. Ispod toga deklarirajte funkciju naziva `get_speech` koja će pretvoriti tekst u govor pomoću REST API-ja govorne usluge:

    ```python
    def get_speech(text):
    ```

1. U funkciji `get_speech` definirajte URL koji treba pozvati i zaglavlja koja treba proslijediti:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Ovim se zaglavlja postavljaju tako da koriste generirani pristupni token, sadržaj se postavlja na SSML, a definira se i potreban format zvuka.

1. Ispod toga definirajte SSML koji ćete poslati REST API-ju:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Ovaj SSML postavlja jezik i glas koji treba upotrijebiti, kao i tekst za pretvorbu.

1. Na kraju dodajte kod u ovu funkciju za slanje REST zahtjeva i vraćanje binarnih audio podataka:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Zadatak – reprodukcija zvuka

1. Ispod funkcije `get_speech` definirajte novu funkciju za reprodukciju zvuka koji vraća poziv REST API-ja:

    ```python
    def play_speech(speech):
    ```

1. Vrijednost `speech` proslijeđena ovoj funkciji bit će binarni audio podaci koje vraća REST API. Upotrijebite sljedeći kod da biste ih otvorili kao wave datoteku i proslijedili PyAudiou radi reprodukcije zvuka:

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

    Ovaj kod koristi tok PyAudio, kao i kod snimanja zvuka. Razlika je u tome što je ovdje tok postavljen kao izlazni tok, a podaci se čitaju iz audio podataka i šalju u tok.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Zamijenite sadržaj funkcije `say` sljedećim:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Ovaj kod pretvara tekst u govor u obliku binarnih audio podataka i reproducira zvuk.

1. Pokrenite aplikaciju i provjerite je li pokrenuta i aplikacija funkcije. Postavite nekoliko mjerača vremena i čut ćete izgovoreni odgovor da je mjerač vremena postavljen, a zatim još jedan izgovoreni odgovor kada vrijeme istekne.

    Ako se pojave `Invalid sample rate` pogreške, promijenite `playback_format` kako je opisano gore.

> 💁 Ovaj kod možete pronaći u mapi [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) mapu.

😀 Vaš je program za mjerenje vremena uspješno izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->