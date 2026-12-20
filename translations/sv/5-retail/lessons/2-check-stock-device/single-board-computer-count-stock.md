# Räkna lagret från din IoT-enhet – virtuell IoT-maskinvara och Raspberry Pi

En kombination av förutsägelserna och deras avgränsningsrutor kan användas för att räkna varor i en bild

## Visa avgränsningsrutor

Som ett hjälpsamt felsökningssteg kan du inte bara skriva ut avgränsningsrutorna, utan också rita dem på bilden som sparades på disken när en bild togs.

### Uppgift – skriv ut avgränsningsrutorna

1. Kontrollera att `stock-counter` projektet är öppet i VS Code och att den virtuella miljön är aktiverad om du använder en virtuell IoT-enhet.

1. Ändra `print` satsen i `for` loopen till följande för att skriva ut avgränsningsrutorna i konsolen:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Kör appen med kameran riktad mot varor på en hylla. Avgränsningsrutorna skrivs ut i konsolen, med värden för vänster, överkant, bredd och höjd från 0 till 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Uppgift – rita avgränsningsrutor på bilden

1. Pip-paketet [Pillow](https://pypi.org/project/Pillow/) kan användas för att rita på bilder. Installera det med följande kommando:

    ```sh
    pip3 install pillow
    ```

    Om du använder en virtuell IoT-enhet ska du se till att köra detta inifrån den aktiverade virtuella miljön.

1. Lägg till följande importsats högst upp i `app.py` filen:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Detta importerar kod som behövs för att redigera bilden.

1. Lägg till följande kod i slutet av `app.py` filen:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Den här koden öppnar bilden som sparades tidigare för redigering. Sedan går den igenom förutsägelserna, hämtar avgränsningsrutorna och beräknar det nedre högra hörnets koordinater med hjälp av avgränsningsrutornas värden från 0 till 1. Dessa omvandlas sedan till bildkoordinater genom att multipliceras med bildens motsvarande dimension. Om till exempel värdet för vänsterkanten var 0,5 i en bild som var 600 pixlar bred skulle det omvandlas till 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Kör appen med kameran riktad mot varor på en hylla. Du kommer att se `image.jpg` filen i VS Code-utforskaren, och du kan markera den för att se avgränsningsrutorna.

    ![4 burkar tomatpuré med avgränsningsrutor runt varje burk](../../../../../translated_images/sv/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Räkna lagret

På bilden ovan överlappar avgränsningsrutorna varandra en aning. Om överlappningen var mycket större skulle avgränsningsrutorna kunna visa samma objekt. För att räkna objekten korrekt måste du ignorera rutor med en betydande överlappning.

### Uppgift – räkna lagret utan överlappningar

1. Pip-paketet [Shapely](https://pypi.org/project/Shapely/) kan användas för att beräkna skärningsområdet. Om du använder en Raspberry Pi måste du först installera ett biblioteksberoende:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Installera Pip-paketet Shapely:

    ```sh
    pip3 install shapely
    ```

    Om du använder en virtuell IoT-enhet ska du se till att köra detta inifrån den aktiverade virtuella miljön.

1. Lägg till följande importsats högst upp i `app.py` filen:

    ```python
    from shapely.geometry import Polygon
    ```

    Detta importerar kod som behövs för att skapa polygoner och beräkna överlappningar.

1. Lägg till följande kod ovanför koden som ritar avgränsningsrutorna:

    ```python
    overlap_threshold = 0.20
    ```

    Detta anger den procentuella överlappning som tillåts innan avgränsningsrutorna betraktas som samma objekt. 0.20 motsvarar en överlappning på 20 %.

1. För att beräkna överlappningar med Shapely måste avgränsningsrutorna omvandlas till Shapely-polygoner. Lägg till följande funktion för att göra detta:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Detta skapar en polygon med hjälp av en förutsägelses avgränsningsruta.

1. Logiken för att ta bort överlappande objekt går ut på att jämföra alla avgränsningsrutor och ta bort en av förutsägelserna om något par av förutsägelser har avgränsningsrutor som överlappar mer än tröskelvärdet. För att jämföra alla förutsägelser jämför du förutsägelse 1 med 2, 3, 4 och så vidare, och sedan 2 med 3, 4 och så vidare. Följande kod gör detta:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    Överlappningen beräknas med Shapelys `Polygon.intersection` metod som returnerar en polygon som motsvarar överlappningen. Därefter beräknas arean utifrån denna polygon. Tröskelvärdet för överlappningen är inte ett absolut värde, utan måste vara en procentandel av avgränsningsrutan. Därför hittar man den minsta avgränsningsrutan och använder tröskelvärdet för överlappningen för att beräkna hur stor area överlappningen kan ha utan att överskrida den procentuella överlappningströskeln för den minsta avgränsningsrutan. Om överlappningen överskrider detta markeras förutsägelsen för borttagning.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Kör appen med kameran riktad mot varor på en hylla. Utdata visar antalet avgränsningsrutor utan överlappningar som överskrider tröskelvärdet. Prova att justera `overlap_threshold` värdet för att se vilka förutsägelser som ignoreras.

> 💁 Du hittar den här koden i mappen [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) eller [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Ditt program för att räkna lagret fungerar!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->