# Kép osztályozása IoT Edge-alapú képosztályozóval – Virtuális IoT-hardver és Raspberry Pi

A lecke ezen részében az IoT Edge-eszközön futó képosztályozót fogja használni.

## Az IoT Edge-osztályozó használata

Az IoT-eszköz átirányítható az IoT Edge képosztályozó használatára. A Képosztályozó URL-címe: `http://<IP address or name>/image`, lecserélve `<IP address or name>` az IoT Edge-et futtató számítógép IP-címére vagy állomásnevére.

A Custom Vision Python-könyvtára csak felhőben üzemeltetett modellekkel működik, az IoT Edge-en üzemeltetettekkel nem. Ez azt jelenti, hogy az osztályozó meghívásához a REST API-t kell használnia.

### Feladat – az IoT Edge-osztályozó használata

1. Nyissa meg a `fruit-quality-detector` projektet a VS Code-ban, ha még nincs megnyitva. Ha virtuális IoT-eszközt használ, győződjön meg róla, hogy a virtuális környezet aktiválva van.

1. Nyissa meg a `app.py` fájlt, és távolítsa el az importutasításokat a `azure.cognitiveservices.vision.customvision.prediction` és `msrest.authentication`.

1. Adja hozzá a következő importálást a fájl elejéhez:

    ```python
    import requests
    ```

1. Törölje a fájlba mentett kép után következő összes kódot, ettől: `image_file.write(image.read())` a fájl végéig.

1. Adja hozzá a következő kódot a fájl végéhez:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Cserélje le a `<URL>` az osztályozó URL-címére.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Futtassa a kódot úgy, hogy a kamerát gyümölcsre vagy egy megfelelő képkészletre irányítja, vagy – virtuális IoT-hardver használata esetén – gyümölcs legyen látható a webkamerán. A kimenet megjelenik a konzolon:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Ezt a kódot a [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) vagy a [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) mappában találja meg.

😀 Sikeresen elkészítette a gyümölcsminőséget osztályozó programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->