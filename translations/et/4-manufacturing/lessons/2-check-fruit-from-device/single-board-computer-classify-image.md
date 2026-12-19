# Klassifitseeri pilt – virtuaalne IoT-riistvara ja Raspberry Pi

Selles õppetunni osas saadad kaameraga jäädvustatud pildi Custom Visioni teenusele klassifitseerimiseks.

## Piltide saatmine Custom Visionisse

Custom Visioni teenusel on Pythoni SDK, mille abil saad pilte klassifitseerida.

### Ülesanne – saada pildid Custom Visionisse

1. Ava `fruit-quality-detector` kaust VS Code'is. Kui kasutad virtuaalset IoT-seadet, veendu, et virtuaalkeskkond töötab terminalis.

1. Piltide Custom Visionisse saatmiseks mõeldud Pythoni SDK on saadaval Pipi paketina. Paigalda see järgmise käsuga:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Lisa järgmised impordilaused faili `app.py` algusesse:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    See lisab Custom Visioni teekidest mõned moodulid: ühe ennustusvõtmega autentimiseks ja teise ennustusklassi jaoks, mille klient saab Custom Visioni kutsuda.

1. Lisa faili lõppu järgmine kood:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Asenda `<prediction_url>` URL-iga, mille kopeerisid *Prediction URL* dialoogist selle õppetunni varasemast osast. Asenda `<prediction key>` samas dialoogis kopeeritud ennustusvõtmega.

1. Ennustus-URL-i, mille andis *Prediction URL* dialoog, on mõeldud kasutamiseks REST-lõpp-punkti otse kutsumisel. Pythoni SDK kasutab URL-i osi eri kohtades. Lisa järgmine kood, et eraldada sellest URL-ist vajalikud osad:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    See tükeldab URL-i ja eraldab lõpp-punkti `https://<location>.api.cognitive.microsoft.com`, projekti ID ja avaldatud iteratsiooni nime.

1. Loo ennustuse tegemiseks ennustaja objekt järgmise koodiga:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Need `prediction_credentials` kapseldavad ennustusvõtme. Seejärel kasutatakse neid ennustusklient-objekti loomiseks, mis osutab lõpp-punktile.

1. Saada pilt Custom Visionisse järgmise koodiga:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    See kerib pildi tagasi algusesse ja saadab selle seejärel ennustusklient-objektile.

1. Lõpuks kuva tulemused järgmise koodiga:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    See käib läbi kõik tagastatud ennustused ja kuvab need terminalis. Tagastatud tõenäosused on ujukomaarvud vahemikus 0–1: 0 tähendab, et silt ei sobi üldse, ja 1, et silt sobib 100% tõenäosusega.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Käivita kood nii, et kaamera oleks suunatud mõnele puuviljale, sobivale pildikomplektile või virtuaalse IoT-riistvara kasutamisel veebikaameras nähtavatele puuviljadele. Väljund kuvatakse konsoolis:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Näed jäädvustatud pilti ja neid väärtusi vahekaardil **Ennustused** Custom Visionis.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/et/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Selle koodi leiad kaustast [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) või [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) kaustast.

😀 Sinu puuviljade kvaliteedi klassifitseerimise programm töötas edukalt.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->