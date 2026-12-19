# Kõne tekstiks – virtuaalne IoT-seade

Selles õppetunni osas kirjutate koodi, mis teisendab mikrofoniga salvestatud kõne kõneteenuse abil tekstiks.

## Kõne teisendamine tekstiks

Windowsis, Linuxis ja macOS-is saab kõneteenuste Pythoni SDK-d kasutada mikrofoni kuulamiseks ja tuvastatud kõne tekstiks teisendamiseks. See kuulab pidevalt, tuvastab helitugevuse ja saadab kõne tekstiks teisendamiseks siis, kui helitugevus langeb, näiteks kõnelõigu lõpus.

### Ülesanne – kõne teisendamine tekstiks

1. Looge arvutis uus Pythoni rakendus kaustas nimega `smart-timer` ühe failiga, mille nimi on `app.py` ja Pythoni virtuaalkeskkonnaga.

1. Installige kõneteenuste Pip-pakett. Veenduge, et installite selle terminalist, kus virtuaalkeskkond on aktiveeritud.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Kui kuvatakse järgmine tõrge:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Peate Pipi värskendama. Tehke seda järgmise käsuga ja proovige seejärel pakett uuesti installida
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Lisage järgmised impordid faili `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    See impordib mõned kõne tuvastamiseks kasutatavad klassid.

1. Lisage konfiguratsiooni määratlemiseks järgmine kood:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Asendage `<key>` oma kõneteenuse API-võtmega. Asendage `<location>` asukohaga, mida kasutasite kõneteenuse ressursi loomisel.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Lisage kõnetuvasti loomiseks järgmine kood:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Kõnetuvasti töötab taustalõimes, kuulab heli ja teisendab selles sisalduva kõne tekstiks. Teksti saamiseks saate kasutada tagasikutsefunktsiooni – funktsiooni, mille ise määratlete ja kõnetuvastile edastate. Iga kord, kui kõne tuvastatakse, kutsutakse tagasikutsefunktsioon välja. Lisage järgmine kood tagasikutsefunktsiooni määratlemiseks ja edastage see kõnetuvastile. Määratlege ka funktsioon teksti töötlemiseks ja konsooli kirjutamiseks:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Kõnetuvasti hakkab kuulama alles siis, kui käivitate selle selgesõnaliselt. Lisage tuvastamise käivitamiseks järgmine kood. See töötab taustal, seega peab teie rakenduses olema ka lõpmatu tsükkel, mis rakenduse töös hoidmiseks ootab.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Käivitage see rakendus. Rääkige mikrofoni ja kõne tekstiks teisendatud tulemus kuvatakse konsoolis.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Proovige eri tüüpi lauseid, sealhulgas lauseid, kus sõnad kõlavad ühtemoodi, kuid on erineva tähendusega. Näiteks kui räägite inglise keeles, öelge „I want to buy two bananas and an apple too“ ning pange tähele, kuidas süsteem valib konteksti, mitte ainult sõnade kõla põhjal õiged sõnad to, two ja too.

> 💁 Selle koodi leiate kaustast [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Kõne tekstiks teisendamise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->