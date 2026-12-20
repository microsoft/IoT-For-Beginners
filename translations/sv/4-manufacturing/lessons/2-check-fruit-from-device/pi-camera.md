# Ta en bild – Raspberry Pi

I den här delen av lektionen lägger du till en kamerasensor till din Raspberry Pi och läser bilder från den.

## Hårdvara

Raspberry Pi behöver en kamera.

Kameran du ska använda är en [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Den här kameran är utformad för att fungera med Raspberry Pi och ansluts via en särskild kontakt på Pi-enheten.

> 💁 Den här kameran använder [Camera Serial Interface, ett protokoll från Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), känt som MIPI-CSI. Det här är ett särskilt protokoll för att skicka bilder

## Anslut kameran

Kameran kan anslutas till Raspberry Pi med en bandkabel.

### Uppgift – anslut kameran

![En Raspberry Pi-kamera](../../../../../translated_images/sv/pi-camera-module.4278753c31bd6e75.webp)

1. Stäng av Pi-enheten.

1. Anslut bandkabeln som följer med kameran till kameran. Dra försiktigt i det svarta plastclipset i hållaren så att det kommer ut en liten bit. Skjut sedan in kabeln i uttaget med den blå sidan vänd bort från linsen och metallkontakterna vända mot linsen. När kabeln är helt inskjuten trycker du tillbaka det svarta plastclipset på plats.

    Du hittar en animering som visar hur du öppnar clipset och sätter i kabeln i dokumentationen [Raspberry Pi Getting Started with the Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Bandkabeln isatt i kameramodulen](../../../../../translated_images/sv/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Ta bort Grove Base Hat från Pi-enheten.

1. För bandkabeln genom kameraöppningen i Grove Base Hat. Se till att kabelns blå sida är vänd mot de analoga portarna märkta **A0**, **A1** osv.

    ![Bandkabeln dragen genom Grove Base Hat](../../../../../translated_images/sv/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Sätt i bandkabeln i kameraporten på Pi-enheten. Dra återigen upp det svarta plastclipset, sätt i kabeln och tryck sedan tillbaka clipset. Kabelns blå sida ska vara vänd mot USB- och Ethernet-portarna.

    ![Bandkabeln ansluten till kamerauttaget på Pi-enheten](../../../../../translated_images/sv/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Sätt tillbaka Grove Base Hat

## Programmera kameran

Nu kan Raspberry Pi programmeras för att använda kameran med hjälp av [PiCamera](https://pypi.org/project/picamera/) Python-biblioteket.

### Uppgift – aktivera det äldre kameraläget

Tyvärr ändrades kameramjukvaran som följde med operativsystemet i samband med lanseringen av Raspberry Pi OS Bullseye, vilket innebär att PiCamera inte längre fungerar som standard. En ersättare, PiCamera2, håller på att utvecklas, men den är ännu inte redo att användas.

Tills vidare kan du ställa in Pi-enheten på det äldre kameraläget så att PiCamera fungerar. Kameraanslutningen är också inaktiverad som standard, men när du aktiverar den äldre kameramjukvaran aktiveras anslutningen automatiskt.

1. Starta Pi-enheten och vänta tills den har startat

1. Starta VS Code direkt på Pi-enheten eller anslut via tillägget Remote SSH.

1. Kör följande kommandon i terminalen:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Detta växlar en inställning för att aktivera den äldre kameramjukvaran och startar sedan om Pi-enheten så att ändringen börjar gälla.

1. Vänta tills Pi-enheten har startat om och starta sedan VS Code igen.

### Uppgift – programmera kameran

Programmera enheten.

1. Skapa en ny mapp i terminalen i `pi` användarens hemkatalog med namnet `fruit-quality-detector`. Skapa en fil i den här mappen med namnet `app.py`.

1. Öppna den här mappen i VS Code

1. Du kan använda Python-biblioteket PiCamera för att kommunicera med kameran. Installera Pip-paketet med följande kommando:

    ```sh
    pip3 install picamera
    ```

1. Lägg till följande kod i filen `app.py` :

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Den här koden importerar några bibliotek som behövs, däribland `PiCamera` -biblioteket.

1. Lägg till följande kod nedan för att initiera kameran:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Den här koden skapar ett PiCamera-objekt och ställer in upplösningen på 640x480. Även om högre upplösningar stöds (upp till 3280x2464), fungerar bildklassificeraren med mycket mindre bilder (227x227) så du behöver inte ta och skicka större bilder.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/sv/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Det tar några sekunder för kameran att starta, därför `time.sleep(2)`

1. Lägg till följande kod nedan för att hämta bilden som binärdata:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Den här koden skapar ett `BytesIO` -objekt för att lagra binärdata. Bilden läses från kameran som en JPEG-fil och lagras i det här objektet. Objektet har en positionsindikator som visar var i datan den befinner sig, så att mer data vid behov kan skrivas till slutet. Därför flyttar raden `image.seek(0)` den här positionen tillbaka till början så att all data kan läsas senare.

1. Lägg till följande kod nedan för att spara bilden i en fil:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Den här koden öppnar en fil med namnet `image.jpg` för skrivning och läser sedan all data från `BytesIO` -objektet och skriver den till filen.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Rikta kameran mot något och kör den här koden.

1. En bild tas och sparas som `image.jpg` i den aktuella mappen. Du ser filen i VS Codes utforskare. Välj filen för att visa bilden. Om den behöver roteras uppdaterar du raden `camera.rotation = 0` efter behov och tar en ny bild.

> 💁 Du hittar den här koden i mappen [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 Kameraprogrammet fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->