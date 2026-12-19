# Kald din objektdetektor fra din IoT-enhed – Wio Terminal

Når din objektdetektor er blevet publiceret, kan den bruges fra din IoT-enhed.

## Kopiér billedklassifikatorprojektet

Størstedelen af din lagerdetektor er den samme som den billedklassifikator, du oprettede i en tidligere lektion.

### Opgave – kopiér billedklassifikatorprojektet

1. Tilslut dit ArduCam til din Wio Terminal ved at følge trinnene fra [lektion 2 i produktionsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Du kan også fastgøre kameraet i en bestemt position, for eksempel ved at hænge kablet over en kasse eller dåse eller fastgøre kameraet til en kasse med dobbeltklæbende tape.

1. Opret et helt nyt Wio Terminal-projekt med PlatformIO. Kald projektet `stock-counter`.

1. Gentag trinnene fra [lektion 2 i produktionsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) for at tage billeder med kameraet.

1. Gentag trinnene fra [lektion 2 i produktionsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) for at kalde billedklassifikatoren. Størstedelen af denne kode genbruges til at registrere objekter.

## Lav koden om fra en klassifikator til en billeddetektor

Den kode, du brugte til at klassificere billeder, minder meget om koden til at registrere objekter. Den væsentligste forskel er den URL, der kaldes, og som du har fået fra Custom Vision, samt resultaterne af kaldet.

### Opgave – lav koden om fra en klassifikator til en billeddetektor

1. Tilføj følgende include-direktiv øverst i `main.cpp` filen:

    ```cpp
    #include <vector>
    ```

1. Omdøb `classifyImage` funktionen til `detectStock`, både funktionens navn og kaldet i `buttonPressed` funktionen.

1. Over `detectStock` funktionen skal du erklære en tærskel for at filtrere registreringer med lav sandsynlighed fra:

    ```cpp
    const float threshold = 0.3f;
    ```

    I modsætning til en billedklassifikator, der kun returnerer ét resultat pr. mærkat, returnerer objektdetektoren flere resultater, så resultater med lav sandsynlighed skal filtreres fra.

1. Over `detectStock` funktionen skal du erklære en funktion til at behandle forudsigelserne:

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

    Denne funktion tager en liste over forudsigelser og udskriver dem til den serielle monitor.

1. I `detectStock` funktionen skal du erstatte indholdet af `for` løkken, der gennemløber forudsigelserne, med følgende:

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

    Dette gennemløber forudsigelserne og sammenligner sandsynligheden med tærsklen. Alle forudsigelser med en sandsynlighed, der er højere end tærsklen, føjes til en `list` og sendes videre til `processPredictions` funktionen.

1. Upload og kør din kode. Ret kameraet mod objekter på en hylde, og tryk på C-knappen. Du kan se outputtet i den serielle monitor:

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

    > 💁 Du skal muligvis justere `threshold` til en passende værdi for dine billeder.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/da/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Du kan finde denne kode i mappen [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Dit lageroptællingsprogram fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->