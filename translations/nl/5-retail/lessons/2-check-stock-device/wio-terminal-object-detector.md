# Je objectdetector aanroepen vanaf je IoT-apparaat - Wio Terminal

Zodra je objectdetector is gepubliceerd, kun je deze gebruiken vanaf je IoT-apparaat.

## Het afbeeldingsclassificatieproject kopiëren

Het grootste deel van je voorraadendetector is hetzelfde als de afbeeldingsclassificatie die je in een eerdere les hebt gemaakt.

### Taak - het afbeeldingsclassificatieproject kopiëren

1. Sluit je ArduCam aan op je Wio Terminal volgens de stappen uit [les 2 van het productieproject](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Je kunt de camera ook op een vaste plek bevestigen, bijvoorbeeld door de kabel over een doos of blikje te hangen, of de camera met dubbelzijdige tape aan een doos vast te maken.

1. Maak een volledig nieuw Wio Terminal-project met PlatformIO. Noem dit project `stock-counter`.

1. Herhaal de stappen uit [les 2 van het productieproject](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) om afbeeldingen met de camera vast te leggen.

1. Herhaal de stappen uit [les 2 van het productieproject](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) om de afbeeldingsclassifier aan te roepen. Het grootste deel van deze code kan opnieuw worden gebruikt om objecten te detecteren.

## De code aanpassen van een classifier naar een beelddetector

De code die je hebt gebruikt om afbeeldingen te classificeren, lijkt sterk op de code voor objectdetectie. Het belangrijkste verschil is de URL die wordt aangeroepen en die je van Custom Vision hebt gekregen, en de resultaten van die aanroep.

### Taak - de code aanpassen van een classifier naar een beelddetector

1. Voeg de volgende include-richtlijn toe bovenaan het `main.cpp` bestand:

    ```cpp
    #include <vector>
    ```

1. Hernoem de `classifyImage` functie naar `detectStock`, zowel de naam van de functie als de aanroep in de `buttonPressed` functie.

1. Boven de `detectStock` functie declareer je een drempelwaarde om detecties met een lage waarschijnlijkheid eruit te filteren:

    ```cpp
    const float threshold = 0.3f;
    ```

    In tegenstelling tot een afbeeldingsclassifier die slechts één resultaat per tag retourneert, retourneert de objectdetector meerdere resultaten. Resultaten met een lage waarschijnlijkheid moeten dus worden gefilterd.

1. Boven de `detectStock` functie declareer je een functie om de voorspellingen te verwerken:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Deze functie neemt een lijst met voorspellingen en drukt deze af op de seriële monitor.

1. Vervang in de `detectStock` functie de inhoud van de `for` lus die de voorspellingen doorloopt door het volgende:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Deze code doorloopt de voorspellingen en vergelijkt de waarschijnlijkheid met de drempelwaarde. Alle voorspellingen met een waarschijnlijkheid boven de drempelwaarde worden toegevoegd aan een `list` en doorgegeven aan de `processPredictions` functie.

1. Upload en voer je code uit. Richt de camera op objecten op een plank en druk op de knop C. Je ziet de uitvoer op de seriële monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Mogelijk moet je de `threshold` aanpassen aan een geschikte waarde voor je afbeeldingen.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/nl/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Je vindt deze code in de [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) map.

😀 Je voorraadentellerprogramma is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->