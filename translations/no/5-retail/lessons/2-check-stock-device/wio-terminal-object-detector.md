# Kall objektdetektoren fra IoT-enheten din – Wio Terminal

Når objektdetektoren er publisert, kan den brukes fra IoT-enheten din.

## Kopier bildeklassifiseringsprosjektet

Det meste av lagerdetektoren din er lik bildeklassifisereren du laget i en tidligere leksjon.

### Oppgave – kopier bildeklassifiseringsprosjektet

1. Koble ArduCam til Wio Terminal ved å følge trinnene fra [leksjon 2 i produksjonsprosjektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Det kan også være lurt å feste kameraet i én bestemt posisjon, for eksempel ved å henge kabelen over en eske eller boks, eller feste kameraet til en eske med dobbeltsidig tape.

1. Opprett et helt nytt Wio Terminal-prosjekt med PlatformIO. Kall prosjektet `stock-counter`.

1. Følg trinnene fra [leksjon 2 i produksjonsprosjektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) for å ta bilder med kameraet.

1. Følg trinnene fra [leksjon 2 i produksjonsprosjektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) for å kalle bildeklassifisereren. Det meste av denne koden kan brukes på nytt for å oppdage objekter.

## Endre koden fra en klassifiserer til en bildedetektor

Koden du brukte til å klassifisere bilder, ligner svært på koden for å oppdage objekter. Hovedforskjellen er URL-en du henter fra Custom Vision og resultatene av kallet.

### Oppgave – endre koden fra en klassifiserer til en bildedetektor

1. Legg til følgende include-direktiv øverst i `main.cpp` filen:

    ```cpp
    #include <vector>
    ```

1. Gi `classifyImage` funksjonen nytt navn til `detectStock`, både funksjonsnavnet og kallet i `buttonPressed` funksjonen.

1. Over `detectStock` funksjonen erklærer du en terskel for å filtrere bort deteksjoner med lav sannsynlighet:

    ```cpp
    const float threshold = 0.3f;
    ```

    I motsetning til en bildeklassifiserer, som bare returnerer ett resultat per tagg, returnerer objektdetektoren flere resultater. Derfor må resultater med lav sannsynlighet filtreres bort.

1. Over `detectStock` funksjonen erklærer du en funksjon som behandler prediksjonene:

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

    Denne tar en liste over prediksjoner og skriver dem ut til seriellmonitoren.

1. I `detectStock` funksjonen erstatter du innholdet i `for` løkken som går gjennom prediksjonene, med følgende:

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

    Denne går gjennom prediksjonene og sammenligner sannsynligheten med terskelen. Alle prediksjoner med en sannsynlighet over terskelen legges til i en `list` og sendes videre til `processPredictions` funksjonen.

1. Last opp og kjør koden. Rett kameraet mot objekter på en hylle, og trykk på C-knappen. Du ser resultatet i seriellmonitoren:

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

    > 💁 Det kan hende du må justere `threshold` til en passende verdi for bildene dine.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/no/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Du finner denne koden i [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) mappen.

😀 Lageropptellingsprogrammet ditt fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->