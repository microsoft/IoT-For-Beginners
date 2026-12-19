# Tell lagerbeholdningen fra IoT-enheten din – virtuell IoT-maskinvare og Raspberry Pi

En kombinasjon av prediksjonene og avgrensningsboksene deres kan brukes til å telle varer i et bilde

## Vis avgrensningsbokser

Som et nyttig feilsøkingstrinn kan du ikke bare skrive ut avgrensningsboksene, men også tegne dem på bildet som ble skrevet til disk da bildet ble tatt.

### Oppgave – skriv ut avgrensningsboksene

1. Sørg for at `stock-counter` prosjektet er åpent i VS Code, og at det virtuelle miljøet er aktivert hvis du bruker en virtuell IoT-enhet.

1. Endre `print` setningen i `for` løkken til følgende for å skrive ut avgrensningsboksene til konsollen:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Kjør appen med kameraet rettet mot noen varer i en hylle. Avgrensningsboksene skrives ut til konsollen med verdier for venstre, topp, bredde og høyde fra 0 til 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Oppgave – tegn avgrensningsbokser på bildet

1. Pip-pakken [Pillow](https://pypi.org/project/Pillow/) kan brukes til å tegne på bilder. Installer den med følgende kommando:

    ```sh
    pip3 install pillow
    ```

    Hvis du bruker en virtuell IoT-enhet, må du sørge for å kjøre dette fra det aktiverte virtuelle miljøet.

1. Legg til følgende importsetning øverst i `app.py` filen:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Dette importerer kode som trengs for å redigere bildet.

1. Legg til følgende kode på slutten av `app.py` filen:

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

    Denne koden åpner bildet som ble lagret tidligere, for redigering. Deretter går den gjennom prediksjonene, henter avgrensningsboksene og beregner koordinatene nederst til høyre ved hjelp av verdiene fra 0 til 1 i avgrensningsboksene. Disse konverteres deretter til bildepikselkoordinater ved å multiplisere med den aktuelle bildedimensjonen. Hvis for eksempel venstreverdien var 0,5 i et bilde som var 600 piksler bredt, ville den bli konvertert til 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Kjør appen med kameraet rettet mot noen varer i en hylle. Du vil se `image.jpg` filen i VS Code-utforskeren, og du kan velge den for å se avgrensningsboksene.

    ![4 bokser med tomatpuré med avgrensningsbokser rundt hver boks](../../../../../translated_images/no/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Tell lagerbeholdningen

På bildet ovenfor overlapper avgrensningsboksene litt. Hvis denne overlappingen var mye større, kunne avgrensningsboksene vise til det samme objektet. For å telle objektene riktig må du ignorere bokser med betydelig overlapping.

### Oppgave – tell lagerbeholdningen uten å ta med overlapping

1. Pip-pakken [Shapely](https://pypi.org/project/Shapely/) kan brukes til å beregne skjæringsområdet. Hvis du bruker en Raspberry Pi, må du først installere en bibliotekavhengighet:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Installer Pip-pakken Shapely:

    ```sh
    pip3 install shapely
    ```

    Hvis du bruker en virtuell IoT-enhet, må du sørge for å kjøre dette fra det aktiverte virtuelle miljøet.

1. Legg til følgende importsetning øverst i `app.py` filen:

    ```python
    from shapely.geometry import Polygon
    ```

    Dette importerer kode som trengs for å opprette polygoner og beregne overlapping.

1. Legg til følgende kode over koden som tegner avgrensningsboksene:

    ```python
    overlap_threshold = 0.20
    ```

    Dette definerer hvor stor prosentvis overlapping som tillates før avgrensningsboksene regnes som det samme objektet. 0.20 tilsvarer 20 % overlapping.

1. For å beregne overlapping med Shapely må avgrensningsboksene konverteres til Shapely-polygoner. Legg til følgende funksjon for å gjøre dette:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Dette oppretter et polygon ved hjelp av avgrensningsboksen til en prediksjon.

1. Logikken for å fjerne overlappende objekter går ut på å sammenligne alle avgrensningsboksene og slette én av prediksjonene hvis et prediksjonspar har avgrensningsbokser som overlapper mer enn terskelverdien. For å sammenligne alle prediksjonene sammenligner du prediksjon 1 med 2, 3, 4 osv., deretter 2 med 3, 4 osv. Følgende kode gjør dette:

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

    Overlappingen beregnes ved hjelp av Shapely- `Polygon.intersection` metoden, som returnerer et polygon som dekker overlappingen. Deretter beregnes arealet ut fra dette polygonet. Denne overlappingsterskelen er ikke en absolutt verdi, men må være en prosentandel av avgrensningsboksen. Derfor finner man den minste avgrensningsboksen og bruker overlappingsterskelen til å beregne hvilket areal overlappingen kan ha uten å overskride prosentgrensen for den minste avgrensningsboksen. Hvis overlappingen overskrider denne grensen, markeres prediksjonen for sletting.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Kjør appen med kameraet rettet mot noen varer i en hylle. Resultatet viser antallet avgrensningsbokser uten overlapping som overskrider terskelverdien. Prøv å justere `overlap_threshold` verdien for å se hvilke prediksjoner som ignoreres.

> 💁 Du finner denne koden i mappen [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) eller [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Lagerbeholdningstelleren din fungerer som den skal!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->