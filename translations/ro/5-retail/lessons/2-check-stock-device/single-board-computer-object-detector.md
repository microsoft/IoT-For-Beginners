# Apelați detectorul de obiecte de pe dispozitivul IoT - hardware IoT virtual și Raspberry Pi

După ce detectorul de obiecte a fost publicat, acesta poate fi utilizat de pe dispozitivul IoT.

## Copiați proiectul de clasificare a imaginilor

Cea mai mare parte a detectorului de stocuri este identică cu clasificatorul de imagini pe care l-ați creat într-o lecție anterioară.

### Sarcină - copiați proiectul de clasificare a imaginilor

1. Creați un folder numit `stock-counter` fie pe computer, dacă utilizați un dispozitiv IoT virtual, fie pe Raspberry Pi. Dacă utilizați un dispozitiv IoT virtual, asigurați-vă că configurați un mediu virtual.

1. Configurați hardware-ul camerei.

    * Dacă utilizați un Raspberry Pi, va trebui să montați PiCamera. De asemenea, poate doriți să fixați camera într-o singură poziție, de exemplu, agățând cablul peste o cutie sau o doză ori fixând camera de o cutie cu bandă dublu adezivă.
    * Dacă utilizați un dispozitiv IoT virtual, va trebui să instalați CounterFit și componenta shim CounterFit PyCamera. Dacă veți utiliza imagini statice, capturați câteva imagini pe care detectorul de obiecte nu le-a mai văzut. Dacă veți utiliza camera web, asigurați-vă că este poziționată astfel încât să poată vedea stocul pe care îl detectați.

1. Repetați pașii din [lecția 2 a proiectului de fabricație](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) pentru a captura imagini de la cameră.

1. Repetați pașii din [lecția 2 a proiectului de fabricație](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) pentru a apela clasificatorul de imagini. Cea mai mare parte a acestui cod va fi reutilizată pentru a detecta obiecte.

## Modificați codul dintr-un clasificator într-un detector de imagini

Codul folosit pentru clasificarea imaginilor este foarte asemănător cu cel folosit pentru detectarea obiectelor. Principala diferență constă în metoda apelată din SDK-ul Custom Vision și în rezultatele apelului.

### Sarcină - modificați codul dintr-un clasificator într-un detector de imagini

1. Ștergeți cele trei linii de cod care clasifică imaginea și procesează predicțiile:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Eliminați aceste trei linii.

1. Adăugați codul următor pentru a detecta obiecte în imagine:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Acest cod apelează metoda `detect_image` a predictorului pentru a rula detectorul de obiecte. Apoi colectează toate predicțiile cu o probabilitate peste un prag și le afișează în consolă.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Rulați acest cod; acesta va captura o imagine, o va trimite detectorului de obiecte și va afișa obiectele detectate. Dacă utilizați un dispozitiv IoT virtual, asigurați-vă că ați selectat o imagine potrivită în CounterFit sau că este selectată camera web. Dacă utilizați un Raspberry Pi, asigurați-vă că aparatul foto este îndreptat spre obiectele de pe un raft.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Poate fi necesar să ajustați valoarea `threshold` la una potrivită pentru imaginile dvs.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ro/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Puteți găsi acest cod în folderul [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) sau în folderul [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Programul de numărare a stocurilor a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->