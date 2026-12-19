# Beszédből szöveg – virtuális IoT-eszköz

A lecke ezen részében olyan kódot írsz, amely a mikrofonoddal rögzített beszédet szöveggé alakítja a beszédszolgáltatás segítségével.

## Beszéd átalakítása szöveggé

Windows, Linux és macOS rendszeren a Speech Services Python SDK-val figyelheted a mikrofonodat, és az észlelt beszédet szöveggé alakíthatod. A rendszer folyamatosan figyel, észleli a hangerő szintjét, majd akkor küldi el a beszédet szöveggé alakításra, amikor a hangerő lecsökken, például egy beszédblokk végén.

### Feladat – beszéd átalakítása szöveggé

1. Hozz létre egy új Python-alkalmazást a számítógépeden egy `smart-timer` nevű mappában, egyetlen `app.py` nevű fájllal és egy Python virtuális környezettel.

1. Telepítsd a Speech Services Pip-csomagját. Ügyelj arra, hogy a telepítést olyan terminálból végezd, amelyben aktiváltad a virtuális környezetet.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Ha a következő hibaüzenetet kapod:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Frissítened kell a Pipet. Futtasd a következő parancsot, majd próbáld meg újra telepíteni a csomagot.
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Add hozzá a következő importokat a `app.py` fájlhoz:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Ezekkel importálhatók a beszédfelismeréshez használt osztályok.

1. Add hozzá a következő kódot néhány beállítás megadásához:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Cseréld le a `<key>` részt a beszédszolgáltatásod API-kulcsára. Cseréld le a `<location>` részt arra a helyre, amelyet a beszédszolgáltatás-erőforrás létrehozásakor használtál.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Add hozzá a következő kódot egy beszédfelismerő létrehozásához:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. A beszédfelismerő egy háttérszálon fut, figyeli a hangot, és a benne hallható beszédet szöveggé alakítja. A szöveget egy visszahívási függvény segítségével kérheted le: ezt a függvényt te határozod meg, és átadod a felismerőnek. A visszahívás minden alkalommal lefut, amikor a rendszer beszédet észlel. Add hozzá a következő kódot a visszahívás meghatározásához és a felismerőnek való átadásához, valamint egy függvény létrehozásához, amely feldolgozza a szöveget, és kiírja a konzolra:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. A felismerő csak akkor kezd figyelni, ha ezt kifejezetten elindítod. Add hozzá a következő kódot a felismerés elindításához. Ez a háttérben fut, ezért az alkalmazás futva tartásához egy végtelen ciklusra is szükséged lesz, amely várakozik.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Futtasd ezt az alkalmazást. Beszélj a mikrofonodba, és a szöveggé alakított hang a konzolra íródik ki.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Próbálj ki különböző típusú mondatokat, köztük olyanokat is, amelyekben a szavak hangzása azonos, de a jelentésük eltér. Ha például angolul beszélsz, mondd ezt: 'I want to buy two bananas and an apple too', és figyeld meg, hogyan választja ki a szövegkörnyezet alapján a megfelelő to, two és too alakot, nem csupán a hangzásuk alapján.

> 💁 Ezt a kódot megtalálod a [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) mappában.

😀 Sikeresen elkészítetted a beszédet szöveggé alakító programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->