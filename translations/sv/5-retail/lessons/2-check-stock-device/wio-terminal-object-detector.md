# Anropa din objektdetektor från din IoT-enhet – Wio Terminal

När din objektdetektor har publicerats kan den användas från din IoT-enhet.

## Kopiera bildklassificeringsprojektet

Det mesta av din lagerdetektor är samma som bildklassificeraren du skapade i en tidigare lektion.

### Uppgift – kopiera bildklassificeringsprojektet

1. Anslut din ArduCam till din Wio Terminal genom att följa stegen i [lektion 2 i tillverkningsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Du kanske också vill fästa kameran i ett enda läge, till exempel genom att hänga kabeln över en låda eller burk, eller fästa kameran på en låda med dubbelhäftande tejp.

1. Skapa ett helt nytt Wio Terminal-projekt med PlatformIO. Döp projektet till `stock-counter`.

1. Upprepa stegen från [lektion 2 i tillverkningsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) för att ta bilder med kameran.

1. Upprepa stegen från [lektion 2 i tillverkningsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) för att anropa bildklassificeraren. Större delen av den här koden kommer att återanvändas för att upptäcka objekt.

## Ändra koden från en klassificerare till en objektdetektor

Koden du använde för att klassificera bilder liknar mycket koden för att upptäcka objekt. Den största skillnaden är URL:en som anropas, som du hämtade från Custom Vision, samt resultatet av anropet.

### Uppgift – ändra koden från en klassificerare till en objektdetektor

1. Lägg till följande include-direktiv högst upp i `main.cpp` filen:

    ```cpp
    #include <vector>
    ```

1. Byt namn på `classifyImage` funktionen till `detectStock`, både funktionsnamnet och anropet i `buttonPressed` funktionen.

1. Ovanför `detectStock` funktionen deklarerar du en tröskel för att filtrera bort detektioner med låg sannolikhet:

    ```cpp
    const float threshold = 0.3f;
    ```

    Till skillnad från en bildklassificerare, som bara returnerar ett resultat per tagg, returnerar objektdetektorn flera resultat. Därför måste resultat med låg sannolikhet filtreras bort.

1. Ovanför `detectStock` funktionen deklarerar du en funktion som bearbetar prediktionerna:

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

    Den här funktionen tar en lista med prediktioner och skriver ut dem på seriellmonitorn.

1. I `detectStock` funktionen ersätter du innehållet i `for` loopen som går igenom prediktionerna med följande:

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

    Den här loopen går igenom prediktionerna och jämför sannolikheten med tröskelvärdet. Alla prediktioner med en sannolikhet som överstiger tröskelvärdet läggs till i en `list` och skickas till `processPredictions` funktionen.

1. Ladda upp och kör koden. Rikta kameran mot föremål på en hylla och tryck på C-knappen. Utdata visas på seriellmonitorn:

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

    > 💁 Du kan behöva justera `threshold` till ett lämpligt värde för dina bilder.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sv/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Du hittar den här koden i mappen [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Ditt program för lagerräkning fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->