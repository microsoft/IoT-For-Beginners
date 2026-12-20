# Kald din objektdetektor fra din IoT-enhed – virtuel IoT-hardware og Raspberry Pi

Når din objektdetektor er blevet publiceret, kan den bruges fra din IoT-enhed.

## Kopiér billedklassificeringsprojektet

Det meste af din lagerdetektor er det samme som den billedklassificering, du oprettede i en tidligere lektion.

### Opgave – kopiér billedklassificeringsprojektet

1. Opret en mappe med navnet `stock-counter` enten på din computer, hvis du bruger en virtuel IoT-enhed, eller på din Raspberry Pi. Hvis du bruger en virtuel IoT-enhed, skal du sørge for at konfigurere et virtuelt miljø.

1. Konfigurer kameraets hardware.

    * Hvis du bruger en Raspberry Pi, skal du montere PiCamera. Du kan også fastgøre kameraet i en bestemt position, for eksempel ved at hænge kablet over en kasse eller dåse eller ved at fastgøre kameraet til en kasse med dobbeltklæbende tape.
    * Hvis du bruger en virtuel IoT-enhed, skal du installere CounterFit og CounterFit PyCamera-shimmet. Hvis du vil bruge stillbilleder, skal du tage nogle billeder, som din objektdetektor ikke har set før. Hvis du vil bruge dit webkamera, skal du sørge for, at det er placeret, så det kan se det lager, du registrerer.

1. Gentag trinnene fra [lektion 2 i fremstillingsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) for at tage billeder med kameraet.

1. Gentag trinnene fra [lektion 2 i fremstillingsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) for at kalde billedklassificeringen. Det meste af denne kode vil blive genbrugt til at registrere objekter.

## Ændr koden fra en klassificering til en billeddetektor

Koden, du brugte til at klassificere billeder, ligner meget koden til at registrere objekter. Den største forskel er den metode, der kaldes i Custom Vision SDK'et, og resultatet af kaldet.

### Opgave – ændr koden fra en klassificering til en billeddetektor

1. Slet de tre kodelinjer, der klassificerer billedet og behandler forudsigelserne:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Fjern disse tre linjer.

1. Tilføj følgende kode for at registrere objekter på billedet:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Denne kode kalder `detect_image` metoden på prædiktoren for at køre objektdetektoren. Derefter samler den alle forudsigelser med en sandsynlighed over en tærskelværdi og udskriver dem i konsollen.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Kør denne kode. Den tager et billede, sender det til objektdetektoren og udskriver de registrerede objekter. Hvis du bruger en virtuel IoT-enhed, skal du sørge for, at der er valgt et passende billede i CounterFit, eller at vores webkamera er valgt. Hvis du bruger en Raspberry Pi, skal du sørge for, at kameraet peger mod objekter på en hylde.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Du skal muligvis ændre `threshold` til en passende værdi for dine billeder.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/da/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Du kan finde denne kode i mappen [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) eller [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Dit program til lageroptælling fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->