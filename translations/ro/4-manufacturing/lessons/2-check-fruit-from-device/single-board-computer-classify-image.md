# Clasificarea unei imagini - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, veți trimite imaginea capturată de cameră către serviciul Custom Vision pentru a o clasifica.

## Trimiteți imagini către Custom Vision

Serviciul Custom Vision are un SDK Python pe care îl puteți folosi pentru a clasifica imagini.

### Sarcină - trimiterea imaginilor către Custom Vision

1. Deschideți `fruit-quality-detector` folderul în VS Code. Dacă folosiți un dispozitiv IoT virtual, asigurați-vă că mediul virtual rulează în terminal.

1. SDK-ul Python pentru trimiterea imaginilor către Custom Vision este disponibil ca pachet Pip. Instalați-l cu următoarea comandă:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Adăugați următoarele instrucțiuni de import la începutul fișierului `app.py` fișier:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Acestea importă câteva module din bibliotecile Custom Vision: unul pentru autentificarea cu cheia de predicție și unul care oferă o clasă de client de predicție ce poate apela Custom Vision.

1. Adăugați următorul cod la sfârșitul fișierului:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Înlocuiți `<prediction_url>` cu URL-ul copiat din caseta de dialog *Prediction URL* mai devreme în această lecție. Înlocuiți `<prediction key>` cu cheia de predicție copiată din aceeași casetă de dialog.

1. URL-ul de predicție furnizat de caseta de dialog *Prediction URL* este conceput pentru a fi folosit la apelarea directă a punctului final REST. SDK-ul Python folosește diferite părți ale URL-ului în locuri diferite. Adăugați următorul cod pentru a separa acest URL în componentele necesare:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Acesta separă URL-ul, extrăgând punctul final `https://<location>.api.cognitive.microsoft.com`, ID-ul proiectului și numele iterației publicate.

1. Creați un obiect predictor pentru a efectua predicția, folosind următorul cod:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Obiectele `prediction_credentials` încapsulează cheia de predicție. Acestea sunt apoi folosite pentru a crea un obiect client de predicție care indică spre punctul final.

1. Trimiteți imaginea către Custom Vision folosind următorul cod:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Acesta readuce imaginea la început, apoi o trimite către clientul de predicție.

1. În cele din urmă, afișați rezultatele cu următorul cod:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Acesta va parcurge toate predicțiile returnate și le va afișa în terminal. Probabilitățile returnate sunt numere în virgulă mobilă cu valori între 0 și 1: 0 înseamnă o șansă de 0% ca imaginea să corespundă etichetei, iar 1 înseamnă o șansă de 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Rulați codul cu camera îndreptată spre niște fructe, spre un set de imagini adecvat sau spre fructe vizibile pe camera web dacă folosiți hardware IoT virtual. Veți vedea rezultatul în consolă:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Veți putea vedea imaginea capturată și aceste valori în fila **Predictions** din Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ro/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Puteți găsi acest cod în folderul [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) sau în folderul [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Programul de clasificare a calității fructelor a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->