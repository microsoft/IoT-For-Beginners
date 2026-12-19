# Tæl lagerbeholdningen fra din IoT-enhed – virtuel IoT-hardware og Raspberry Pi

En kombination af forudsigelserne og deres afgrænsningsbokse kan bruges til at tælle varer på et billede

## Vis afgrænsningsbokse

Som et nyttigt fejlsøgningstrin kan du ikke blot udskrive afgrænsningsboksene, men også tegne dem på det billede, der blev skrevet til disken, da billedet blev taget.

### Opgave – udskriv afgrænsningsboksene

1. Sørg for, at `stock-counter` projektet er åbent i VS Code, og at det virtuelle miljø er aktiveret, hvis du bruger en virtuel IoT-enhed.

1. Ændr `print` sætningen i `for` løkken til følgende for at udskrive afgrænsningsboksene i konsollen:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Kør appen med kameraet rettet mod nogle varer på en hylde. Afgrænsningsboksene udskrives i konsollen med værdier for venstre, top, bredde og højde fra 0 til 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Opgave – tegn afgrænsningsbokse på billedet

1. Pip-pakken [Pillow](https://pypi.org/project/Pillow/) kan bruges til at tegne på billeder. Installer den med følgende kommando:

    ```sh
    pip3 install pillow
    ```

    Hvis du bruger en virtuel IoT-enhed, skal du sørge for at køre dette inde fra det aktiverede virtuelle miljø.

1. Tilføj følgende importinstruktion øverst i `app.py` filen:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Dette importerer den kode, der skal bruges til at redigere billedet.

1. Tilføj følgende kode til slutningen af `app.py` filen:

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

    Denne kode åbner det billede, der blev gemt tidligere, så det kan redigeres. Derefter gennemløber den forudsigelserne, henter afgrænsningsboksene og beregner koordinaterne for nederste højre hjørne ved hjælp af afgrænsningsboksens værdier fra 0 til 1. Disse værdier omregnes derefter til billedkoordinater ved at gange dem med billedets relevante dimension. Hvis værdien for venstre for eksempel var 0,5 på et billede, der var 600 pixels bredt, ville den blive omregnet til 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Kør appen med kameraet rettet mod nogle varer på en hylde. Du vil se `image.jpg` filen i VS Code Stifinder, og du kan vælge den for at se afgrænsningsboksene.

    ![4 dåser tomatpuré med afgrænsningsbokse omkring hver dåse](../../../../../translated_images/da/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Tæl lagerbeholdningen

På billedet ovenfor overlapper afgrænsningsboksene en smule. Hvis dette overlap var meget større, kunne afgrænsningsboksene muligvis angive det samme objekt. For at tælle objekterne korrekt skal du ignorere bokse med et betydeligt overlap.

### Opgave – tæl lagerbeholdningen uden overlap

1. Pip-pakken [Shapely](https://pypi.org/project/Shapely/) kan bruges til at beregne skæringsområdet. Hvis du bruger en Raspberry Pi, skal du først installere en biblioteksafhængighed:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Installer Pip-pakken Shapely:

    ```sh
    pip3 install shapely
    ```

    Hvis du bruger en virtuel IoT-enhed, skal du sørge for at køre dette inde fra det aktiverede virtuelle miljø.

1. Tilføj følgende importinstruktion øverst i `app.py` filen:

    ```python
    from shapely.geometry import Polygon
    ```

    Dette importerer den kode, der skal bruges til at oprette polygoner og beregne overlap.

1. Tilføj følgende kode oven over koden, der tegner afgrænsningsboksene:

    ```python
    overlap_threshold = 0.20
    ```

    Dette definerer den tilladte procentvise overlapning, før afgrænsningsboksene betragtes som det samme objekt. 0,20 angiver en overlapning på 20 %.

1. For at beregne overlap med Shapely skal afgrænsningsboksene konverteres til Shapely-polygoner. Tilføj følgende funktion for at gøre dette:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Dette opretter en polygon ved hjælp af en forudsigelses afgrænsningsboks.

1. Logikken til at fjerne overlappende objekter går ud på at sammenligne alle afgrænsningsbokse og slette en af forudsigelserne, hvis et par af dem har bokse, der overlapper mere end tærskelværdien. For at sammenligne alle forudsigelserne sammenlignes forudsigelse 1 med 2, 3, 4 osv. og derefter 2 med 3, 4 osv. Følgende kode gør dette:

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

    Overlapningen beregnes ved hjælp af Shapelys `Polygon.intersection` metode, som returnerer en polygon med overlapningen. Derefter beregnes arealet ud fra denne polygon. Overlapningstærsklen er ikke en absolut værdi, men skal angives som en procentdel af afgrænsningsboksen. Derfor findes den mindste afgrænsningsboks, og overlapningstærsklen bruges til at beregne, hvor stort overlapningsarealet kan være, uden at den procentvise overlapning overskrider tærsklen for den mindste afgrænsningsboks. Hvis overlapningen overskrider denne værdi, markeres forudsigelsen til sletning.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Kør appen med kameraet rettet mod nogle varer på en hylde. Outputtet viser antallet af afgrænsningsbokse uden overlap, der overskrider tærskelværdien. Prøv at justere `overlap_threshold` værdien for at se, hvilke forudsigelser der ignoreres.

> 💁 Du kan finde denne kode i mappen [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) eller [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) mappen.

😀 Dit program til optælling af lagerbeholdningen var en succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->