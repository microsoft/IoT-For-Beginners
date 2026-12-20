# Voorraad tellen met je IoT-apparaat - Virtuele IoT-hardware en Raspberry Pi

Een combinatie van de voorspellingen en hun begrenzingskaders kan worden gebruikt om voorraad op een afbeelding te tellen

## Begrenzingskaders weergeven

Als handige stap bij het opsporen van fouten kun je de begrenzingskaders niet alleen afdrukken, maar ze ook tekenen op de afbeelding die bij het vastleggen van een afbeelding naar de schijf is geschreven.

### Taak - de begrenzingskaders afdrukken

1. Zorg dat de `stock-counter` project is geopend in VS Code en dat de virtuele omgeving is geactiveerd als je een virtueel IoT-apparaat gebruikt.

1. Wijzig de `print` instructie in de `for` lus in het volgende om de begrenzingskaders naar de console af te drukken:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Voer de app uit met de camera gericht op voorraad op een plank. De begrenzingskaders worden naar de console afgedrukt, met waarden voor links, boven, breedte en hoogte van 0 tot 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Taak - begrenzingskaders op de afbeelding tekenen

1. Het Pip-pakket [Pillow](https://pypi.org/project/Pillow/) kan worden gebruikt om op afbeeldingen te tekenen. Installeer het met de volgende opdracht:

    ```sh
    pip3 install pillow
    ```

    Als je een virtueel IoT-apparaat gebruikt, voer dit dan uit vanuit de geactiveerde virtuele omgeving.

1. Voeg de volgende importinstructie toe bovenaan het `app.py` bestand:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Hiermee wordt code geïmporteerd die nodig is om de afbeelding te bewerken.

1. Voeg de volgende code toe aan het einde van het `app.py` bestand:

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

    Deze code opent de afbeelding die eerder is opgeslagen om deze te bewerken. Vervolgens doorloopt de code de voorspellingen om de begrenzingskaders op te halen en berekent de coördinaat rechtsonder met behulp van de waarden van het begrenzingskader tussen 0 en 1. Deze waarden worden vervolgens omgezet naar afbeeldingscoördinaten door ze te vermenigvuldigen met de desbetreffende afmeting van de afbeelding. Als de waarde voor links bijvoorbeeld 0,5 was op een afbeelding van 600 pixels breed, wordt deze omgezet naar 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Voer de app uit met de camera gericht op voorraad op een plank. Je ziet het `image.jpg` bestand in de VS Code-verkenner en kunt het selecteren om de begrenzingskaders te zien.

    ![4 blikjes tomatenpuree met een begrenzingskader rond elk blikje](../../../../../translated_images/nl/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Voorraad tellen

In de afbeelding hierboven overlappen de begrenzingskaders elkaar een beetje. Als deze overlap veel groter was, zouden de begrenzingskaders mogelijk hetzelfde object aanduiden. Om de objecten correct te tellen, moet je kaders met een aanzienlijke overlap negeren.

### Taak - voorraad tellen zonder overlappende kaders

1. Het Pip-pakket [Shapely](https://pypi.org/project/Shapely/) kan worden gebruikt om de doorsnede te berekenen. Als je een Raspberry Pi gebruikt, moet je eerst een bibliotheekafhankelijkheid installeren:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Installeer het Pip-pakket Shapely:

    ```sh
    pip3 install shapely
    ```

    Als je een virtueel IoT-apparaat gebruikt, voer dit dan uit vanuit de geactiveerde virtuele omgeving.

1. Voeg de volgende importinstructie toe bovenaan het `app.py` bestand:

    ```python
    from shapely.geometry import Polygon
    ```

    Hiermee wordt code geïmporteerd die nodig is om polygonen te maken en de overlap te berekenen.

1. Voeg de volgende code toe boven de code die de begrenzingskaders tekent:

    ```python
    overlap_threshold = 0.20
    ```

    Hiermee wordt het toegestane overlappercentage ingesteld voordat de begrenzingskaders als hetzelfde object worden beschouwd. 0,20 staat voor een overlap van 20%.

1. Om de overlap met Shapely te berekenen, moeten de begrenzingskaders worden omgezet in Shapely-polygonen. Voeg de volgende functie toe om dit te doen:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Hiermee wordt een polygoon gemaakt met behulp van het begrenzingskader van een voorspelling.

1. De logica voor het verwijderen van overlappende objecten vergelijkt alle begrenzingskaders. Als de begrenzingskaders van een paar voorspellingen meer overlappen dan de drempelwaarde, wordt een van de voorspellingen verwijderd. Om alle voorspellingen te vergelijken, vergelijk je voorspelling 1 met 2, 3, 4 enzovoort, en vervolgens 2 met 3, 4 enzovoort. De volgende code doet dit:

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

    De overlap wordt berekend met de Shapely- `Polygon.intersection` methode die een polygoon met de overlap teruggeeft. Vervolgens wordt de oppervlakte van deze polygoon berekend. Deze overlappingsdrempel is geen absolute waarde, maar moet een percentage van het begrenzingskader zijn. Daarom wordt het kleinste begrenzingskader bepaald en wordt de overlappingsdrempel gebruikt om te berekenen hoe groot de oppervlakte van de overlap mag zijn zonder het toegestane overlappercentage van het kleinste begrenzingskader te overschrijden. Als de overlap groter is, wordt de voorspelling gemarkeerd voor verwijdering.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Voer de app uit met de camera gericht op voorraad op een plank. De uitvoer geeft het aantal begrenzingskaders aan zonder overlap die de drempelwaarde overschrijdt. Probeer de waarde `overlap_threshold` aan te passen om te zien welke voorspellingen worden genegeerd.

> 💁 Je vindt deze code in de map [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) of [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Je voorraadtelprogramma is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->