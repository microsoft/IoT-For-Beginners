# Je objectdetector aanroepen vanaf je IoT-apparaat - Virtuele IoT-hardware en Raspberry Pi

Zodra je objectdetector is gepubliceerd, kan deze vanaf je IoT-apparaat worden gebruikt.

## Het project voor de beeldclassifier kopiëren

Het grootste deel van je voorraadobjectdetector is hetzelfde als de beeldclassifier die je in een eerdere les hebt gemaakt.

### Taak - het project voor de beeldclassifier kopiëren

1. Maak een map met de naam `stock-counter` op je computer als je een virtueel IoT-apparaat gebruikt, of op je Raspberry Pi. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat je een virtuele omgeving instelt.

1. Stel de camera-hardware in.

    * Als je een Raspberry Pi gebruikt, moet je de PiCamera installeren. Je kunt de camera ook op één plek vastzetten, bijvoorbeeld door de kabel over een doos of blikje te hangen, of door de camera met dubbelzijdige tape aan een doos te bevestigen.
    * Als je een virtueel IoT-apparaat gebruikt, moet je CounterFit en de CounterFit PyCamera-shim installeren. Als je stilstaande beelden gaat gebruiken, maak dan enkele afbeeldingen die je objectdetector nog niet heeft gezien. Als je je webcam gaat gebruiken, zorg er dan voor dat deze zo is geplaatst dat de voorraad die je detecteert zichtbaar is.

1. Herhaal de stappen uit [les 2 van het productieproject](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) om afbeeldingen van de camera vast te leggen.

1. Herhaal de stappen uit [les 2 van het productieproject](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) om de beeldclassifier aan te roepen. Het grootste deel van deze code wordt opnieuw gebruikt om objecten te detecteren.

## De code wijzigen van een classifier in een beelddetector

De code die je hebt gebruikt om afbeeldingen te classificeren, lijkt sterk op de code voor het detecteren van objecten. Het belangrijkste verschil is de methode die wordt aangeroepen in de Custom Vision-SDK en de resultaten van de aanroep.

### Taak - de code wijzigen van een classifier in een beelddetector

1. Verwijder de drie regels code die de afbeelding classificeren en de voorspellingen verwerken:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Verwijder deze drie regels.

1. Voeg de volgende code toe om objecten in de afbeelding te detecteren:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Deze code roept de `detect_image` methode aan op de predictor om de objectdetector uit te voeren. Vervolgens verzamelt de code alle voorspellingen met een waarschijnlijkheid boven een drempelwaarde en drukt deze af in de console.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Voer deze code uit. Er wordt dan een afbeelding vastgelegd, naar de objectdetector gestuurd en de gedetecteerde objecten worden weergegeven. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat er een geschikte afbeelding is ingesteld in CounterFit, of dat onze webcam is geselecteerd. Als je een Raspberry Pi gebruikt, zorg er dan voor dat je camera op objecten op een plank is gericht.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Mogelijk moet je de `threshold` aanpassen aan een geschikte waarde voor je afbeeldingen.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/nl/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Je vindt deze code in de map [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) of [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Het programma voor het tellen van je voorraad werkte!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->