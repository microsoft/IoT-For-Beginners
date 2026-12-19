# Pildi klassifitseerimine IoT Edge'il põhineva pildiklassifikaatori abil – virtuaalne IoT-riistvara ja Raspberry Pi

Selles õppetunni osas kasutad IoT Edge'i seadmes töötavat pildiklassifikaatorit.

## IoT Edge'i klassifikaatori kasutamine

IoT-seadme saab suunata kasutama IoT Edge'i pildiklassifikaatorit. Pildiklassifikaatori URL on `http://<IP address or name>/image`, asendades `<IP address or name>` selle IoT Edge'i kasutava arvuti IP-aadressi või hostinimega.

Custom Visioni Pythoni teek töötab ainult pilves majutatud mudelitega, mitte IoT Edge'is majutatud mudelitega. Seetõttu tuleb klassifikaatori kutsumiseks kasutada REST API-t.

### Ülesanne – IoT Edge'i klassifikaatori kasutamine

1. Ava `fruit-quality-detector` projekt VS Code'is, kui see pole juba avatud. Kui kasutad virtuaalset IoT-seadet, veendu, et virtuaalkeskkond oleks aktiveeritud.

1. Ava `app.py` fail ja eemalda impordilaused alates `azure.cognitiveservices.vision.customvision.prediction` ja `msrest.authentication`.

1. Lisa faili algusse järgmine import:

    ```python
    import requests
    ```

1. Kustuta kogu kood pärast pildi faili salvestamist, alates `image_file.write(image.read())` kuni faili lõpuni.

1. Lisa faili lõppu järgmine kood:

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

    Asenda `<URL>` see oma klassifikaatori URL-iga.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Käivita kood nii, et kaamera oleks suunatud mõnele puuviljale või sobivale pildikomplektile, või kui kasutad virtuaalset IoT-riistvara, siis et veebikaameras oleks näha puuvili. Väljund kuvatakse konsoolis:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Selle koodi leiad kaustast [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) või [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Sinu puuviljade kvaliteedi klassifitseerimise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->