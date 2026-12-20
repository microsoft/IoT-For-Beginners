# Conversia textului în vorbire - Raspberry Pi

În această parte a lecției, vei scrie cod pentru a converti textul în vorbire folosind serviciul de vorbire.

## Convertește textul în vorbire folosind serviciul de vorbire

Textul poate fi trimis serviciului de vorbire folosind API-ul REST pentru a obține vorbirea sub forma unui fișier audio care poate fi redat pe dispozitivul IoT. Când soliciți vorbire, trebuie să specifici vocea care va fi folosită, deoarece vorbirea poate fi generată cu o varietate de voci diferite.

Fiecare limbă acceptă o varietate de voci, iar pentru a obține lista vocilor acceptate pentru fiecare limbă poți trimite o solicitare REST către serviciul de vorbire.

### Sarcină - obținerea unei voci

1. Deschide `smart-timer` proiectul în VS Code.

1. Adaugă următorul cod deasupra funcției `say` pentru a solicita lista vocilor pentru o limbă:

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

    Acest cod definește o funcție numită `get_voice` care folosește serviciul de vorbire pentru a obține o listă de voci. Apoi găsește prima voce care corespunde limbii folosite.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Sarcină - conversia textului în vorbire

1. Mai jos, definește o constantă pentru formatul audio care va fi preluat de la serviciile de vorbire. Când soliciți fișierul audio, poți alege dintre mai multe formate diferite.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Formatul pe care îl poți folosi depinde de hardware-ul tău. Dacă primești `Invalid sample rate` erori la redarea fișierului audio, schimbă această valoare cu alta. Poți găsi lista valorilor acceptate în [documentația API-ului REST pentru conversia textului în vorbire de pe Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Va trebui să folosești `riff` formatul audio, iar valorile de încercat sunt `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` și `riff-48khz-16bit-mono-pcm`.

1. Mai jos, declară o funcție numită `get_speech` care va converti textul în vorbire folosind API-ul REST al serviciului de vorbire:

    ```python
    def get_speech(text):
    ```

1. În funcția `get_speech` , definește URL-ul de apelat și anteturile de transmis:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Acesta setează anteturile astfel încât să folosească un token de acces generat, setează conținutul la SSML și definește formatul audio necesar.

1. Mai jos, definește SSML-ul care va fi trimis către API-ul REST:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Acest SSML setează limba și vocea de folosit, precum și textul de convertit.

1. În final, adaugă cod în această funcție pentru a trimite solicitarea REST și a returna datele audio binare:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Sarcină - redarea fișierului audio

1. Sub funcția `get_speech` , definește o funcție nouă pentru a reda fișierul audio returnat de apelul API-ului REST:

    ```python
    def play_speech(speech):
    ```

1. Obiectul `speech` transmis acestei funcții va fi reprezentat de datele audio binare returnate de API-ul REST. Folosește următorul cod pentru a-l deschide ca fișier wave și a-l transmite către PyAudio pentru redarea sunetului:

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

    Acest cod folosește un flux PyAudio, la fel ca în cazul capturării audio. Diferența este că fluxul este setat ca flux de ieșire, iar datele sunt citite din datele audio și trimise către flux.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Înlocuiește conținutul funcției `say` cu următorul cod:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Acest cod convertește textul în date audio binare și redă fișierul audio.

1. Rulează aplicația și asigură-te că aplicația funcțională rulează și ea. Setează câteva temporizatoare și vei auzi un răspuns rostit care spune că temporizatorul a fost setat, apoi un alt răspuns rostit când temporizatorul expiră.

    Dacă primești erori `Invalid sample rate` , schimbă `playback_format` așa cum este descris mai sus.

> 💁 Poți găsi acest cod în folderul [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Programul tău pentru temporizator a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->