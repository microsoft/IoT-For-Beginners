# Tekstistä puheeksi – Raspberry Pi

Tässä oppitunnin osassa kirjoitat koodia, jolla teksti muunnetaan puheeksi puhepalvelun avulla.

## Tekstin muuntaminen puheeksi puhepalvelun avulla

Teksti voidaan lähettää puhepalveluun REST-rajapinnan kautta, jolloin saadaan äänitiedosto, jonka voi toistaa IoT-laitteessa. Puhetta pyydettäessä on annettava käytettävä ääni, sillä puhe voidaan luoda useilla eri äänillä.

Kukin kieli tukee useita eri ääniä, ja voit tehdä puhepalveluun REST-pyynnön saadaksesi luettelon kullekin kielelle tuetuista äänistä.

### Tehtävä – äänen hakeminen

1. Avaa `smart-timer` -projekti VS Codessa.

1. Lisää seuraava koodi `say` funktion yläpuolelle, jotta voit pyytää kielen ääniluettelon:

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

    Tämä koodi määrittää funktion nimeltä `get_voice` , joka hakee puhepalvelusta ääniluettelon. Sen jälkeen se etsii ensimmäisen käytettävää kieltä vastaavan äänen.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Tehtävä – tekstin muuntaminen puheeksi

1. Määritä tämän alle vakio äänimuodolle, jonka haluat hakea puhepalvelusta. Ääntä pyytäessäsi voit valita useista eri muodoista.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Käytettävissä oleva muoto riippuu laitteistostasi. Jos saat `Invalid sample rate` virheitä ääntä toistettaessa, vaihda arvoksi jokin toinen vaihtoehto. Tuettujen arvojen luettelo löytyy [Microsoft Docsin tekstin puheeksi muuntamisen REST-rajapinnan ohjeista](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Sinun on käytettävä `riff` muotoista ääntä, ja kokeiltavia arvoja ovat `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` ja `riff-48khz-16bit-mono-pcm`.

1. Määritä tämän alle funktio nimeltä `get_speech` , joka muuntaa tekstin puheeksi puhepalvelun REST-rajapinnan avulla:

    ```python
    def get_speech(text):
    ```

1. Määritä `get_speech` funktiossa kutsuttava URL-osoite ja välitettävät otsakkeet:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Tässä määritetään otsakkeet, joilla käytetään luotua käyttöoikeustunnusta, asetetaan sisältö SSML-muotoon ja määritetään tarvittava äänimuoto.

1. Määritä tämän alle REST-rajapintaan lähetettävä SSML:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Tässä SSML:ssä määritetään käytettävä kieli ja ääni sekä muunnettava teksti.

1. Lisää lopuksi tähän funktioon koodi, joka tekee REST-pyynnön ja palauttaa binaariset äänitiedot:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Tehtävä – äänen toistaminen

1. Määritä funktion `get_speech` alapuolelle uusi funktio, joka toistaa REST-rajapintakutsun palauttaman äänen:

    ```python
    def play_speech(speech):
    ```

1. Funktiolle `speech` välitetään REST-rajapinnasta palautetut binaariset äänitiedot. Avaa tiedot aaltotiedostona seuraavan koodin avulla ja välitä ne PyAudiolle äänen toistamista varten:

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

    Tässä koodissa käytetään PyAudio-virtaa samalla tavalla kuin ääntä tallennettaessa. Erona on, että virta määritetään tulostusvirraksi ja äänitiedot luetaan ja syötetään virtaan.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Korvaa funktion `say` sisältö seuraavalla:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Tämä koodi muuntaa tekstin binaarisiksi äänitiedoiksi ja toistaa äänen.

1. Suorita sovellus ja varmista, että myös funktiosovellus on käynnissä. Aseta ajastimia, niin kuulet puhutun ilmoituksen ajastimen asettamisesta ja toisen ilmoituksen ajastimen päättyessä.

    Jos saat `Invalid sample rate` virheitä, vaihda `playback_format` yllä kuvatulla tavalla.

> 💁 Löydät tämän koodin [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) -kansiosta.

😀 Ajastinohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->