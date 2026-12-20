# Kall på objektdetektoren fra IoT-enheten din – virtuell IoT-maskinvare og Raspberry Pi

Når objektdetektoren er publisert, kan den brukes fra IoT-enheten din.

## Kopier bildeklassifikatorprosjektet

Det meste av lagerdetektoren din er lik bildeklassifikatoren du opprettet i en tidligere leksjon.

### Oppgave – kopier bildeklassifikatorprosjektet

1. Opprett en mappe med navnet `stock-counter` enten på datamaskinen din hvis du bruker en virtuell IoT-enhet, eller på Raspberry Pi-enheten din. Hvis du bruker en virtuell IoT-enhet, må du sørge for å konfigurere et virtuelt miljø.

1. Konfigurer kameraets maskinvare.

    * Hvis du bruker en Raspberry Pi, må du montere PiCamera. Det kan også være lurt å feste kameraet i en fast posisjon, for eksempel ved å henge kabelen over en eske eller boks, eller ved å feste kameraet til en eske med dobbeltsidig tape.
    * Hvis du bruker en virtuell IoT-enhet, må du installere CounterFit og CounterFit PyCamera-shimmen. Hvis du skal bruke stillbilder, tar du noen bilder som objektdetektoren ikke har sett før. Hvis du skal bruke webkameraet, må du sørge for at det er plassert slik at det kan se varene du skal registrere.

1. Gjenta trinnene fra [leksjon 2 i produksjonsprosjektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) for å ta bilder med kameraet.

1. Gjenta trinnene fra [leksjon 2 i produksjonsprosjektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) for å kalle bildeklassifikatoren. Det meste av denne koden kan brukes på nytt til å oppdage objekter.

## Endre koden fra en klassifikator til en objektdetektor

Koden du brukte til å klassifisere bilder, ligner svært på koden for å oppdage objekter. Hovedforskjellen er metoden som kalles på Custom Vision SDK-et, og resultatene fra kallet.

### Oppgave – endre koden fra en klassifikator til en objektdetektor

1. Slett de tre kodelinjene som klassifiserer bildet og behandler prediksjonene:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Fjern disse tre linjene.

1. Legg til følgende kode for å oppdage objekter i bildet:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Denne koden kaller `detect_image` metoden på prediktoren for å kjøre objektdetektoren. Deretter samler den alle prediksjonene med en sannsynlighet over en terskelverdi og skriver dem ut i konsollen.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Kjør denne koden for å ta et bilde, sende det til objektdetektoren og skrive ut objektene som oppdages. Hvis du bruker en virtuell IoT-enhet, må du sørge for at et passende bilde er valgt i CounterFit, eller at webkameraet vårt er valgt. Hvis du bruker en Raspberry Pi, må du sørge for at kameraet peker mot varer på en hylle.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Det kan hende du må justere `threshold` til en passende verdi for bildene dine.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/no/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Du finner denne koden i mappen [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) eller [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Lagerregistreringsprogrammet ditt fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->