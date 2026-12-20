# Pretvorba govora v besedilo – navidezna naprava IoT

V tem delu lekcije boste napisali kodo za pretvorbo govora, zajetega z mikrofonom, v besedilo z uporabo govorne storitve.

## Pretvorba govora v besedilo

V sistemih Windows, Linux in macOS lahko s kompletom za razvoj programske opreme Python za govorne storitve poslušate zvok iz mikrofona in pretvorite zaznani govor v besedilo. Storitev bo neprekinjeno poslušala, zaznavala ravni zvoka in poslala govor v pretvorbo v besedilo, ko se raven zvoka zniža, na primer ob koncu govornega odseka.

### Naloga – pretvorba govora v besedilo

1. V računalniku ustvarite novo aplikacijo Python v mapi z imenom `smart-timer` z eno samo datoteko z imenom `app.py` in navideznim okoljem Python.

1. Namestite paket Pip za govorne storitve. Namestitev izvedite v terminalu z aktiviranim navideznim okoljem.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Če se prikaže naslednja napaka:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Posodobiti boste morali Pip. To storite z naslednjim ukazom, nato pa poskusite znova namestiti paket
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. V datoteko dodajte naslednje stavke za uvoz `app.py` datoteko:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    S tem uvozite nekaj razredov, ki se uporabljajo za prepoznavanje govora.

1. Dodajte naslednjo kodo za določitev konfiguracije:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Zamenjajte `<key>` s ključem API za govorno storitev. Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju vira govorne storitve.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Dodajte naslednjo kodo za ustvarjanje prepoznavalnika govora:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Prepoznavalnik govora se izvaja v niti v ozadju, kjer posluša zvok in pretvarja govor v njem v besedilo. Besedilo lahko pridobite s povratno klicno funkcijo – funkcijo, ki jo določite in posredujete prepoznavalniku. Ob vsakem zaznanem govoru se pokliče povratna klicna funkcija. Dodajte naslednjo kodo za določitev povratne klicne funkcije in jo posredujte prepoznavalniku. Določite tudi funkcijo za obdelavo besedila, ki ga izpiše v konzolo:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Prepoznavalnik začne poslušati šele, ko ga izrecno zaženete. Za začetek prepoznavanja dodajte naslednjo kodo. Prepoznavanje se izvaja v ozadju, zato bo vaša aplikacija za svoje delovanje potrebovala tudi neskončno zanko, ki počiva.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Zaženite to aplikacijo. Govorite v mikrofon in zvok, pretvorjen v besedilo, se bo izpisal v konzolo.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Preizkusite različne vrste stavkov, tudi takšne, v katerih besede zvenijo enako, vendar imajo različne pomene. Če na primer govorite angleško, izgovorite »I want to buy two bananas and an apple too« in opazujte, kako bo glede na sobesedilo, ne le glede na zven besed, uporabila ustrezne besede to, two in too.

> 💁 To kodo najdete v mapi [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Vaš program za pretvorbo govora v besedilo deluje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->