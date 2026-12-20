# Anropa din objektdetektor från din IoT-enhet – virtuell IoT-hårdvara och Raspberry Pi

När din objektdetektor har publicerats kan den användas från din IoT-enhet.

## Kopiera bildklassificeringsprojektet

Det mesta av din lagerdetektor är samma som bildklassificeraren som du skapade i en tidigare lektion.

### Uppgift – kopiera bildklassificeringsprojektet

1. Skapa en mapp som heter `stock-counter` antingen på datorn om du använder en virtuell IoT-enhet eller på din Raspberry Pi. Om du använder en virtuell IoT-enhet ska du se till att konfigurera en virtuell miljö.

1. Konfigurera kamerans maskinvara.

    * Om du använder en Raspberry Pi behöver du montera PiCamera. Du kanske också vill fästa kameran i ett fast läge, till exempel genom att hänga kabeln över en låda eller burk eller fästa kameran på en låda med dubbelhäftande tejp.
    * Om du använder en virtuell IoT-enhet behöver du installera CounterFit och CounterFit PyCamera-shimmet. Om du ska använda stillbilder tar du några bilder som objektdetektorn inte har sett tidigare. Om du ska använda webbkameran ska du se till att den är placerad så att den kan se lagret som du identifierar.

1. Upprepa stegen från [lektion 2 i tillverkningsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) för att ta bilder med kameran.

1. Upprepa stegen från [lektion 2 i tillverkningsprojektet](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) för att anropa bildklassificeraren. Det mesta av den här koden kommer att återanvändas för att identifiera objekt.

## Ändra koden från en klassificerare till en objektdetektor

Koden du använde för att klassificera bilder liknar mycket koden för att identifiera objekt. Den största skillnaden är metoden som anropas i Custom Vision SDK och resultatet av anropet.

### Uppgift – ändra koden från en klassificerare till en objektdetektor

1. Ta bort de tre kodraderna som klassificerar bilden och bearbetar förutsägelserna:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ta bort de här tre raderna.

1. Lägg till följande kod för att identifiera objekt i bilden:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Den här koden anropar `detect_image` metoden på prediktorn för att köra objektdetektorn. Därefter samlar den in alla förutsägelser med en sannolikhet över en tröskel och skriver ut dem i konsolen.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Kör den här koden så tar den en bild, skickar den till objektdetektorn och skriver ut de identifierade objekten. Om du använder en virtuell IoT-enhet ska du se till att en lämplig bild har valts i CounterFit eller att webbkameran är vald. Om du använder en Raspberry Pi ska du se till att kameran är riktad mot objekt på en hylla.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Du kan behöva justera `threshold` till ett lämpligt värde för dina bilder.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sv/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Du hittar den här koden i mappen [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) eller [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Ditt program för att räkna lagervaror fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->