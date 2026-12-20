# Štetje zaloge z napravo IoT – navidezna strojna oprema IoT in Raspberry Pi

S kombinacijo napovedi in njihovih omejitvenih okvirjev lahko preštejete zalogo na sliki

## Prikaz omejitvenih okvirjev

Za lažje odpravljanje napak lahko omejitvene okvirje ne le izpišete, temveč jih tudi narišete na sliko, ki je bila shranjena na disk ob zajemu slike.

### Naloga – izpis omejitvenih okvirjev

1. Prepričajte se, da je `stock-counter` projekt odprt v VS Code in da je navidezno okolje aktivirano, če uporabljate navidezno napravo IoT.

1. Spremenite stavek `print` v zanki `for` tako, da bo izpisoval omejitvene okvirje v konzolo:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Zaženite aplikacijo, pri čemer naj bo kamera usmerjena proti zalogi na polici. Omejitveni okvirji bodo izpisani v konzolo; vrednosti za levo stran, vrh, širino in višino bodo v razponu od 0 do 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Naloga – risanje omejitvenih okvirjev na sliki

1. Paket Pip [Pillow](https://pypi.org/project/Pillow/) lahko uporabite za risanje po slikah. Namestite ga z naslednjim ukazom:

    ```sh
    pip3 install pillow
    ```

    Če uporabljate navidezno napravo IoT, ta ukaz zaženite znotraj aktiviranega navideznega okolja.

1. Na vrh datoteke `app.py` dodajte naslednji stavek za uvoz:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Ta stavek uvozi kodo, potrebno za urejanje slike.

1. Na konec datoteke `app.py` dodajte naslednjo kodo:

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

    Ta koda odpre prej shranjeno sliko za urejanje. Nato pregleda napovedi, pridobi omejitvene okvirje in izračuna koordinate spodnjega desnega kota z uporabo vrednosti omejitvenega okvirja v razponu od 0 do 1. Te vrednosti nato pretvori v koordinate slike tako, da jih pomnoži z ustrezno dimenzijo slike. Če bi bila na primer vrednost za levo stran 0,5 na sliki, široki 600 slikovnih pik, bi se pretvorila v 300 (0,5 × 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Zaženite aplikacijo, pri čemer naj bo kamera usmerjena proti zalogi na polici. V raziskovalcu VS Code boste videli datoteko `image.jpg` in jo lahko izberete, da si ogledate omejitvene okvirje.

    ![4 pločevinke paradižnikove mezge, vsaka obdana z omejitvenim okvirjem](../../../../../translated_images/sl/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Štetje zaloge

Na zgornji sliki se omejitveni okvirji nekoliko prekrivajo. Če bi bilo prekrivanje veliko večje, bi lahko omejitveni okvirji označevali isti predmet. Za pravilno štetje predmetov morate prezreti okvirje, ki se znatno prekrivajo.

### Naloga – štetje zaloge brez upoštevanja prekrivanj

1. Paket Pip [Shapely](https://pypi.org/project/Shapely/) lahko uporabite za izračun preseka. Če uporabljate Raspberry Pi, morate najprej namestiti odvisnost knjižnice:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Namestite paket Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Če uporabljate navidezno napravo IoT, ta ukaz zaženite znotraj aktiviranega navideznega okolja.

1. Na vrh datoteke `app.py` dodajte naslednji stavek za uvoz:

    ```python
    from shapely.geometry import Polygon
    ```

    Ta stavek uvozi kodo, potrebno za ustvarjanje mnogokotnikov za izračun prekrivanja.

1. Nad kodo, ki riše omejitvene okvirje, dodajte naslednjo kodo:

    ```python
    overlap_threshold = 0.20
    ```

    Ta določa dovoljen odstotek prekrivanja, preden se omejitveni okvirji obravnavajo kot okvirji istega predmeta. Vrednost 0,20 pomeni 20-odstotno prekrivanje.

1. Če želite s knjižnico Shapely izračunati prekrivanje, morate omejitvene okvirje pretvoriti v mnogokotnike Shapely. Dodajte naslednjo funkcijo:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Ta ustvari mnogokotnik z uporabo omejitvenega okvirja napovedi.

1. Logika za odstranjevanje prekrivajočih se predmetov primerja vse omejitvene okvirje; če se omejitvena okvirja katerega koli para napovedi prekrivata bolj, kot dovoljuje prag, se ena od napovedi izbriše. Za primerjavo vseh napovedi primerjate napoved 1 z napovedmi 2, 3, 4 itd., nato napoved 2 z napovedmi 3, 4 itd. To naredi naslednja koda:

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

    Prekrivanje se izračuna z uporabo metode Shapely `Polygon.intersection` ki vrne mnogokotnik območja prekrivanja. Nato se izračuna površina tega mnogokotnika. Prag prekrivanja ni absolutna vrednost, temveč mora biti izražen kot odstotek omejitvenega okvirja. Zato poiščemo najmanjši omejitveni okvir in s pragom prekrivanja izračunamo največjo površino prekrivanja, ki ne presega dovoljenega odstotka najmanjšega omejitvenega okvirja. Če je prekrivanje večje, se napoved označi za izbris.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Zaženite aplikacijo, pri čemer naj bo kamera usmerjena proti zalogi na polici. Izhod bo prikazal število omejitvenih okvirjev brez prekrivanj, ki presegajo prag. Poskusite spremeniti vrednost `overlap_threshold` in preverite, katere napovedi bodo prezrte.

> 💁 To kodo najdete v mapi [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ali [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Vaš program za štetje zaloge je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->