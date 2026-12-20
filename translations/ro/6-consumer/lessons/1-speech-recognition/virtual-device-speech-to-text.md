# Conversia vorbirii în text - dispozitiv IoT virtual

În această parte a lecției, veți scrie cod pentru a converti în text vorbirea captată de microfon, folosind serviciul de recunoaștere vocală.

## Convertirea vorbirii în text

Pe Windows, Linux și macOS, SDK-ul Python pentru serviciile de recunoaștere vocală poate fi folosit pentru a asculta microfonul și a converti în text orice vorbire detectată. Acesta va asculta continuu, detectând nivelurile audio și trimițând vorbirea pentru conversia în text atunci când nivelul audio scade, de exemplu la sfârșitul unui fragment de vorbire.

### Sarcină - convertirea vorbirii în text

1. Creați o aplicație Python nouă pe computer, într-un folder numit `smart-timer` cu un singur fișier numit `app.py` și un mediu virtual Python.

1. Instalați pachetul Pip pentru serviciile de recunoaștere vocală. Asigurați-vă că îl instalați dintr-un terminal cu mediul virtual activat.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Dacă primiți următoarea eroare:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Va trebui să actualizați Pip. Faceți acest lucru cu următoarea comandă, apoi încercați să instalați din nou pachetul
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Adăugați următoarele instrucțiuni de import în fișierul `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Acestea importă câteva clase folosite pentru recunoașterea vorbirii.

1. Adăugați următorul cod pentru a declara câteva setări de configurare:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Înlocuiți `<key>` cu cheia API pentru serviciul de recunoaștere vocală. Înlocuiți `<location>` cu locația pe care ați folosit-o când ați creat resursa serviciului de recunoaștere vocală.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Adăugați următorul cod pentru a crea un recunoscător vocal:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Recunoscătorul vocal rulează într-un fir de execuție în fundal, ascultând semnalul audio și convertind în text orice vorbire detectată. Puteți obține textul folosind o funcție callback — o funcție pe care o definiți și o transmiteți recunoscătorului. De fiecare dată când este detectată vorbirea, funcția callback este apelată. Adăugați următorul cod pentru a defini o funcție callback și a o transmite recunoscătorului, precum și pentru a defini o funcție care să proceseze textul și să îl scrie în consolă:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Recunoscătorul începe să asculte numai atunci când îl porniți în mod explicit. Adăugați următorul cod pentru a începe recunoașterea. Acesta rulează în fundal, așa că aplicația dvs. va avea nevoie și de o buclă infinită care să intre în repaus pentru a menține aplicația în execuție.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Rulați această aplicație. Vorbiți în microfon, iar sunetul convertit în text va fi afișat în consolă.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Încercați diferite tipuri de propoziții, inclusiv propoziții în care cuvintele sună la fel, dar au sensuri diferite. De exemplu, dacă vorbiți în engleză, spuneți „I want to buy two bananas and an apple too” și observați cum vor fi alese formele corecte to, two și too în funcție de contextul cuvântului, nu doar de pronunția lui.

> 💁 Puteți găsi acest cod în folderul [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Programul dvs. de conversie a vorbirii în text a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->