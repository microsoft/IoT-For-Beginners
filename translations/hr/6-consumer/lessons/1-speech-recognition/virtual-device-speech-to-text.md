# Pretvaranje govora u tekst – virtualni IoT uređaj

U ovom ćete dijelu lekcije napisati kod za pretvaranje govora snimljenog mikrofonom u tekst pomoću govorne usluge.

## Pretvaranje govora u tekst

U sustavima Windows, Linux i macOS, Python SDK za govorne usluge može slušati vaš mikrofon i pretvarati svaki prepoznati govor u tekst. Neprekidno će slušati, prepoznavati razine zvuka i slati govor na pretvaranje u tekst kada razina zvuka padne, primjerice na kraju govornog iskaza.

### Zadatak – pretvaranje govora u tekst

1. Stvorite novu Python aplikaciju na računalu u mapi nazvanoj `smart-timer` s jednom datotekom naziva `app.py` i Python virtualnim okruženjem.

1. Instalirajte Pip paket za govorne usluge. Instalaciju pokrenite u terminalu s aktiviranim virtualnim okruženjem.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Ako dobijete sljedeću pogrešku:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Morat ćete ažurirati Pip. Učinite to sljedećom naredbom, a zatim ponovno pokušajte instalirati paket
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Dodajte sljedeće naredbe za uvoz u `app.py` datoteku:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Time se uvozi nekoliko klasa koje se upotrebljavaju za prepoznavanje govora.

1. Dodajte sljedeći kod za definiranje konfiguracije:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Zamijenite `<key>` API ključem za svoju govornu uslugu. Zamijenite `<location>` lokacijom koju ste odabrali prilikom stvaranja resursa govorne usluge.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Dodajte sljedeći kod za stvaranje prepoznavača govora:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Prepoznavač govora radi u pozadinskoj niti, sluša zvuk i pretvara svaki govor u njemu u tekst. Tekst možete dohvatiti pomoću funkcije povratnog poziva – funkcije koju definirate i proslijedite prepoznavaču. Svaki put kada se prepozna govor, poziva se funkcija povratnog poziva. Dodajte sljedeći kod za definiranje funkcije povratnog poziva i njezino prosljeđivanje prepoznavaču, kao i za definiranje funkcije koja obrađuje tekst i zapisuje ga u konzolu:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Prepoznavač počinje slušati tek kada ga izričito pokrenete. Dodajte sljedeći kod za pokretanje prepoznavanja. Ono se izvodi u pozadini, pa aplikacija treba i beskonačnu petlju sa stankama kako bi nastavila raditi.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Pokrenite ovu aplikaciju. Govorite u mikrofon, a zvuk pretvoren u tekst prikazat će se u konzoli.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Isprobajte različite vrste rečenica, uključujući i one u kojima riječi zvuče jednako, ali imaju različita značenja. Primjerice, ako govorite engleski, izgovorite „I want to buy two bananas and an apple too” i primijetite kako će se na temelju konteksta riječi, a ne samo njezina zvuka, odabrati ispravna riječ: to, two ili too.

> 💁 Ovaj kod možete pronaći u mapi [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) folder.

😀 Vaš je program za pretvaranje govora u tekst uspješno izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->