# Ta en bild – virtuell IoT-maskinvara

I den här delen av lektionen lägger du till en kamerasensor till din virtuella IoT-enhet och läser bilder från den.

## Maskinvara

Den virtuella IoT-enheten använder en simulerad kamera som skickar bilder antingen från filer eller från webbkameran.

### Lägg till kameran i CounterFit

För att använda en virtuell kamera måste du lägga till en i CounterFit-appen

#### Uppgift – lägg till kameran i CounterFit

Lägg till kameran i CounterFit-appen.

1. Skapa en ny Python-app på datorn i en mapp som heter `fruit-quality-detector` med en enda fil som heter `app.py` och en virtuell Python-miljö, och lägg till CounterFit-pip-paketen.

    > ⚠️ Du kan läsa [instruktionerna för att skapa och konfigurera ett CounterFit Python-projekt i lektion 1 om det behövs](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installera ytterligare ett Pip-paket för att installera en CounterFit-shim som kan kommunicera med kamerasensorer genom att simulera några av funktionerna i [Picamera-paketet för Pip](https://pypi.org/project/picamera/). Se till att du installerar detta från en terminal där den virtuella miljön är aktiverad.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Se till att CounterFit-webbappen körs

1. Skapa en kamera:

    1. I rutan *Skapa sensor* i panelen *Sensorer* rullgardinsmenyn för *Sensortyp* och välj *Kamera*.

    1. Ange *Namn* till `Picamera`

    1. Välj knappen **Lägg till** för att skapa kameran

    ![Kamerainställningarna](../../../../../translated_images/sv/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kameran skapas och visas i sensorlistan.

    ![Den skapade kameran](../../../../../translated_images/sv/counterfit-camera.001ec52194c8ee5d.webp)

## Programmera kameran

Den virtuella IoT-enheten kan nu programmeras för att använda den virtuella kameran.

### Uppgift – programmera kameran

Programmera enheten.

1. Se till att appen `fruit-quality-detector` är öppen i VS Code

1. Öppna filen `app.py` fil

1. Lägg till följande kod högst upp i `app.py` för att ansluta appen till CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lägg till följande kod i filen `app.py` :

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Den här koden importerar några bibliotek som behövs, däribland klassen `PiCamera` från counterfit_shims_picamera biblioteket.

1. Lägg till följande kod nedan för att initiera kameran:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Den här koden skapar ett PiCamera-objekt och ställer in upplösningen på 640x480. Även om högre upplösningar stöds fungerar bildklassificeraren med mycket mindre bilder (227x227) så du behöver inte ta och skicka större bilder.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Lägg till följande kod nedan för att ta bilden som binärdata:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Den här koden skapar ett `BytesIO` objekt för att lagra binärdata. Bilden läses från kameran som en JPEG-fil och lagras i objektet. Objektet har en positionsindikator som håller reda på var i datan den befinner sig, så att mer data kan skrivas i slutet vid behov. Därför flyttar `image.seek(0)` raden tillbaka positionen till början, så att all data kan läsas senare.

1. Lägg till följande kod nedan för att spara bilden i en fil:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Den här koden öppnar en fil som heter `image.jpg` för skrivning och läser sedan all data från `BytesIO` objektet och skriver den till filen.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Konfigurera bilden som kameran i CounterFit ska ta. Du kan antingen ställa in *Källa* på *Fil*, och sedan ladda upp en bildfil, eller ställa in *Källa* på *Webbkamera*, så tas bilder från webbkameran. Se till att du väljer knappen **Ange** när du har valt en bild eller webbkameran.

    ![CounterFit med en fil inställd som bildkälla och en webbkamera vald som visar en person som håller i en banan i webbkamerans förhandsvisning](../../../../../translated_images/sv/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. En bild tas och sparas som `image.jpg` i den aktuella mappen. Filen visas i VS Code-utforskaren. Välj filen för att visa bilden. Om den behöver roteras uppdaterar du `camera.rotation = 0` raden efter behov och tar en ny bild.

> 💁 Du hittar den här koden i mappen [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Kameraprogrammet fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->