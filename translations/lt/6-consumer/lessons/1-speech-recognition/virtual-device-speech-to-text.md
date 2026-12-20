# Kalbos pavertimas tekstu – virtualus IoT įrenginys

Šioje pamokos dalyje parašysite kodą, kuris, naudodamas kalbos tarnybą, pavers mikrofonu įrašytą kalbą tekstu.

## Kalbos pavertimas tekstu

Windows, Linux ir macOS sistemose kalbos tarnybų Python SDK galima naudoti mikrofono garso klausymui ir aptiktos kalbos vertimui į tekstą. Jis klausysis nuolat, stebės garso lygį ir siųs kalbą konvertuoti į tekstą, kai garso lygis sumažės, pavyzdžiui, kalbos atkarpos pabaigoje.

### Užduotis – kalbos pavertimas tekstu

1. Sukurkite kompiuteryje naują Python programėlę aplanke, pavadintame `smart-timer` su vienu failu, pavadintu `app.py` ir Python virtualiąja aplinka.

1. Įdiekite kalbos tarnybų Pip paketą. Įsitikinkite, kad diegiate jį terminale, kuriame aktyvinta virtualioji aplinka.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Jei gaunate šią klaidą:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Turėsite atnaujinti Pip. Tai atlikite šia komanda, tada bandykite paketą įdiegti dar kartą
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Pridėkite šias importavimo instrukcijas į `app.py` failą:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Taip importuojamos kelios kalbai atpažinti naudojamos klasės.

1. Pridėkite šį kodą konfigūracijos parametrams deklaruoti:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Pakeiskite `<key>` savo kalbos tarnybos API raktu. Pakeiskite `<location>` į vietą, kurią pasirinkote kurdami kalbos tarnybos išteklių.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Pridėkite šį kodą kalbos atpažinimo objektui sukurti:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Kalbos atpažinimo priemonė veikia foninėje gijoje, klausosi garso ir paverčia jame esančią kalbą tekstu. Tekstą galite gauti naudodami atgalinio iškvietimo funkciją – funkciją, kurią apibrėžiate ir perduodate atpažinimo priemonei. Kaskart aptikus kalbą, ši funkcija iškviečiama. Pridėkite šį kodą atgalinio iškvietimo funkcijai apibrėžti ir perduokite ją atpažinimo priemonei. Taip pat apibrėžkite funkciją, kuri apdoros tekstą ir išves jį į konsolę:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Atpažinimo priemonė pradeda klausytis tik tada, kai ją aiškiai paleidžiate. Pridėkite šį kodą atpažinimui paleisti. Jis veikia fone, todėl programai veikti palaikyti taip pat reikės begalinio ciklo su laukimo komanda.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Paleiskite šią programėlę. Kalbėkite į mikrofoną, o į tekstą paversta kalba bus išvedama į konsolę.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Išbandykite įvairių tipų sakinius, taip pat sakinius su vienodai skambančiais, bet skirtingas reikšmes turinčiais žodžiais. Pavyzdžiui, jei kalbate angliškai, pasakykite „I want to buy two bananas and an apple too“ ir atkreipkite dėmesį, kaip, atsižvelgiant į žodžių kontekstą, o ne vien į jų skambesį, parenkamos tinkamos „to“, „two“ ir „too“ formos.

> 💁 Šį kodą galite rasti [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) aplanke.

😀 Jūsų kalbos pavertimo tekstu programa sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->