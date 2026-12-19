# Beszéd szöveggé alakítása – Raspberry Pi

A lecke ezen részében olyan kódot írsz, amely a rögzített hangban lévő beszédet szöveggé alakítja a beszédfelismerő szolgáltatás segítségével.

## Hang küldése a beszédfelismerő szolgáltatásnak

A hangot a REST API használatával lehet elküldeni a beszédfelismerő szolgáltatásnak. A szolgáltatás használatához először hozzáférési tokent kell kérned, majd ezzel a tokennel érheted el a REST API-t. Ezek a hozzáférési tokenek 10 perc után lejárnak, ezért a kódnak rendszeresen új tokent kell kérnie, hogy mindig naprakészek legyenek.

### Feladat – hozzáférési token lekérése

1. Nyisd meg a `smart-timer` projektet a Pi-n.

1. Távolítsd el a `play_audio` függvényt. Erre már nincs szükség, mivel nem szeretnéd, hogy egy okos időzítő visszajátssza neked, amit mondtál.

1. A következő importálást add hozzá a `app.py` fájlhoz:

    ```python
    import requests
    ```

1. A következő kódot add hozzá a `while True` ciklus fölé, hogy deklarálj néhány beállítást a beszédfelismerő szolgáltatáshoz:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Cseréld le a `<key>` értékét a beszédfelismerő szolgáltatás erőforrásának API-kulcsára. Cseréld le a `<location>` értékét arra a helyre, amelyet a beszédfelismerő szolgáltatás erőforrásának létrehozásakor használtál.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Ez alá add hozzá a következő függvényt a hozzáférési token lekéréséhez:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Ez meghív egy tokent kiadó végpontot, és a fejlécben átadja az API-kulcsot. A hívás egy olyan hozzáférési tokent ad vissza, amellyel meghívhatók a beszédfelismerő szolgáltatások.

1. Ez alá deklarálj egy függvényt, amely a REST API használatával a rögzített hangban lévő beszédet szöveggé alakítja:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. A függvényen belül állítsd be a REST API URL-jét és a fejléceket:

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

    Ez a beszédfelismerő szolgáltatás erőforrásának helye alapján állít össze egy URL-t. Ezután feltölti a fejléceket a `get_access_token` függvényből származó hozzáférési tokennel, valamint a hang rögzítéséhez használt mintavételi frekvenciával. Végül meghatároz néhány, az URL-lel átadandó paramétert, amelyek megadják a hangban használt nyelvet.

1. Ez alá add hozzá a következő kódot a REST API meghívásához és a visszakapott szöveg lekéréséhez:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Ez meghívja az URL-t, és dekódolja a válaszban kapott JSON-értéket. A válaszban lévő `RecognitionStatus` érték jelzi, hogy a hívás sikeresen ki tudta-e nyerni a beszédet szövegként, és ha ez `Success` akkor a szöveg visszatér a függvényből, ellenkező esetben pedig egy üres karakterlánc.

1. A `while True:` ciklus fölött deklarálj egy függvényt, amely feldolgozza a beszédből szöveggé alakító szolgáltatástól visszakapott szöveget. Ez a függvény egyelőre csak kiírja a szöveget a konzolra.

    ```python
    def process_text(text):
        print(text)
    ```

1. Végül cseréld le a(z) `play_audio` hívását a `while True` ciklusban a(z) `convert_speech_to_text` függvény meghívására, és add át a szöveget a(z) `process_text` függvénynek:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Futtasd a kódot. Nyomd meg a gombot, és beszélj a mikrofonba. Ha végeztél, engedd fel a gombot; a hang szöveggé alakul, és megjelenik a konzolon.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Próbálj ki különböző mondatokat, köztük olyanokat is, amelyekben vannak azonos hangzású, de eltérő jelentésű szavak. Ha például angolul beszélsz, mondd azt, hogy „I want to buy two bananas and an apple too”, és figyeld meg, hogyan választja ki a szövegkörnyezet alapján a megfelelő „to”, „two” és „too” szót, nem csupán a hangzásuk alapján.

> 💁 Ezt a kódot megtalálod a [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) mappában.

😀 Sikeresen elkészült a beszédet szöveggé alakító programod!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->