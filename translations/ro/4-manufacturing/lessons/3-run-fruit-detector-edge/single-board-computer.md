# Clasificarea unei imagini folosind un clasificator de imagini bazat pe IoT Edge - Hardware IoT virtual și Raspberry Pi

În această parte a lecției, veți folosi clasificatorul de imagini care rulează pe dispozitivul IoT Edge.

## Folosiți clasificatorul IoT Edge

Dispozitivul IoT poate fi reconfigurat pentru a folosi clasificatorul de imagini IoT Edge. Adresa URL pentru Image Classifier este `http://<IP address or name>/image`, înlocuind `<IP address or name>` cu adresa IP sau numele de gazdă al computerului pe care rulează IoT Edge.

Biblioteca Python pentru Custom Vision funcționează numai cu modele găzduite în cloud, nu și cu modele găzduite pe IoT Edge. Aceasta înseamnă că va trebui să folosiți API-ul REST pentru a apela clasificatorul.

### Activitate - folosiți clasificatorul IoT Edge

1. Deschideți `fruit-quality-detector` proiectul în VS Code, dacă nu este deja deschis. Dacă folosiți un dispozitiv IoT virtual, asigurați-vă că mediul virtual este activat.

1. Deschideți `app.py` fișierul și eliminați instrucțiunile de import din `azure.cognitiveservices.vision.customvision.prediction` și `msrest.authentication`.

1. Adăugați următorul import la începutul fișierului:

    ```python
    import requests
    ```

1. Ștergeți tot codul de după salvarea imaginii într-un fișier, de la `image_file.write(image.read())` până la sfârșitul fișierului.

1. Adăugați următorul cod la sfârșitul fișierului:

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

    Înlocuiți `<URL>` cu adresa URL a clasificatorului.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Rulați codul cu camera îndreptată spre fructe, spre un set de imagini adecvat sau spre fructe vizibile pe camera web, dacă folosiți hardware IoT virtual. Veți vedea rezultatul în consolă:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Puteți găsi acest cod în folderul [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) sau [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

Programul de clasificare a calității fructelor a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->