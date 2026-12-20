# Conversia vorbirii în text - Raspberry Pi

În această parte a lecției, vei scrie cod pentru a converti în text vorbirea din sunetul înregistrat, folosind serviciul de recunoaștere vocală.

## Trimite sunetul către serviciul de recunoaștere vocală

Sunetul poate fi trimis către serviciul de recunoaștere vocală folosind API-ul REST. Pentru a utiliza serviciul, trebuie mai întâi să soliciți un token de acces, apoi să folosești acel token pentru a accesa API-ul REST. Aceste tokenuri de acces expiră după 10 minute, așadar codul tău ar trebui să le solicite periodic, pentru a te asigura că sunt mereu actualizate.

### Sarcină - obține un token de acces

1. Deschide `smart-timer` proiectul pe Pi.

1. Elimină `play_audio` funcția. Aceasta nu mai este necesară, deoarece nu vrei ca un temporizator inteligent să repete ceea ce ai spus.

1. Adaugă următorul import la începutul fișierului `app.py` :

    ```python
    import requests
    ```

1. Adaugă următorul cod deasupra buclei `while True` pentru a declara câteva setări pentru serviciul de recunoaștere vocală:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Înlocuiește `<key>` cu cheia API pentru resursa serviciului de recunoaștere vocală. Înlocuiește `<location>` cu locația pe care ai folosit-o când ai creat resursa serviciului de recunoaștere vocală.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Dedesubt, adaugă următoarea funcție pentru a obține un token de acces:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Aceasta apelează un punct final care emite tokenuri și transmite cheia API ca antet. Apelul returnează un token de acces care poate fi folosit pentru a apela serviciile de recunoaștere vocală.

1. Dedesubt, declară o funcție care să convertească în text vorbirea din sunetul înregistrat folosind API-ul REST:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. În interiorul acestei funcții, configurează adresa URL și antetele API-ului REST:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Aceasta construiește o adresă URL folosind locația resursei serviciilor de recunoaștere vocală. Apoi completează antetele cu tokenul de acces din funcția `get_access_token` , precum și cu rata de eșantionare folosită pentru înregistrarea sunetului. În cele din urmă, definește câțiva parametri care vor fi transmiși împreună cu adresa URL, incluzând limba vorbită în înregistrare.

1. Dedesubt, adaugă următorul cod pentru a apela API-ul REST și a obține textul rezultat:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Acesta apelează adresa URL și decodează valoarea JSON primită în răspuns. Valoarea `RecognitionStatus` din răspuns indică dacă apelul a reușit să transforme vorbirea în text, iar dacă această valoare este `Success` atunci textul este returnat de funcție; în caz contrar, se returnează un șir gol.

1. Deasupra buclei `while True:` , definește o funcție care să proceseze textul returnat de serviciul de conversie a vorbirii în text. Deocamdată, această funcție va afișa textul în consolă.

    ```python
    def process_text(text):
        print(text)
    ```

1. În cele din urmă, înlocuiește apelul la `play_audio` din bucla `while True` cu un apel la funcția `convert_speech_to_text` , transmițând textul funcției `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Rulează codul. Apasă butonul și vorbește în microfon. Eliberează butonul când ai terminat, iar înregistrarea audio va fi convertită în text și afișată în consolă.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Încearcă diferite tipuri de propoziții, inclusiv propoziții în care cuvintele sună la fel, dar au sensuri diferite. De exemplu, dacă vorbești în engleză, spune „I want to buy two bananas and an apple too” și observă cum serviciul alege formele corecte „to”, „two” și „too” în funcție de contextul cuvântului, nu doar de sunetul acestuia.

> 💁 Poți găsi acest cod în folderul [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Programul tău de conversie a vorbirii în text a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->