# Prebrojite zalihe s pomoću svojeg IoT uređaja – virtualni IoT hardver i Raspberry Pi

Kombinacija predviđanja i njihovih graničnih okvira može se upotrijebiti za prebrojavanje zaliha na slici

## Prikaz graničnih okvira

Kao koristan korak za otklanjanje pogrešaka, granične okvire možete ne samo ispisati nego ih i nacrtati na slici koja je zapisana na disk prilikom snimanja slike.

### Zadatak – ispis graničnih okvira

1. Provjerite je li `stock-counter` projekt otvoren u VS Codeu i je li virtualno okruženje aktivirano ako upotrebljavate virtualni IoT uređaj.

1. Promijenite `print` naredbu u `for` petlji na sljedeću kako bi se granični okviri ispisali u konzolu:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Pokrenite aplikaciju tako da kamera bude usmjerena prema zalihama na polici. Granični okviri ispisat će se u konzolu, s vrijednostima lijevo, gore, širina i visina u rasponu od 0 do 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Zadatak – crtanje graničnih okvira na slici

1. Pip paket [Pillow](https://pypi.org/project/Pillow/) može se upotrijebiti za crtanje po slikama. Instalirajte ga sljedećom naredbom:

    ```sh
    pip3 install pillow
    ```

    Ako upotrebljavate virtualni IoT uređaj, svakako pokrenite ovo iz aktiviranog virtualnog okruženja.

1. Dodajte sljedeću naredbu za uvoz na početak `app.py` datoteke:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Time se uvozi kod potreban za uređivanje slike.

1. Dodajte sljedeći kod na kraj `app.py` datoteke:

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

    Ovaj kod otvara prethodno spremljenu sliku radi uređivanja. Zatim prolazi kroz predviđanja, dohvaća granične okvire i izračunava koordinate donjeg desnog kuta na temelju vrijednosti graničnog okvira u rasponu od 0 do 1. Te se koordinate zatim pretvaraju u koordinate na slici množenjem odgovarajućom dimenzijom slike. Na primjer, ako je vrijednost lijevog ruba bila 0,5 na slici širokoj 600 piksela, pretvorila bi se u 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Pokrenite aplikaciju tako da kamera bude usmjerena prema zalihama na polici. U istraživaču datoteka u VS Codeu vidjet ćete `image.jpg` datoteku, a moći ćete je odabrati kako biste vidjeli granične okvire.

    ![4 limenke koncentrata rajčice s graničnim okvirom oko svake limenke](../../../../../translated_images/hr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Prebrojavanje zaliha

Na gornjoj slici granični se okviri malo preklapaju. Kad bi to preklapanje bilo mnogo veće, granični okviri mogli bi označavati isti objekt. Da biste ispravno prebrojili objekte, morate zanemariti okvire koji se znatno preklapaju.

### Zadatak – prebrojavanje zaliha uz zanemarivanje preklapanja

1. Pip paket [Shapely](https://pypi.org/project/Shapely/) može se upotrijebiti za izračun presjeka. Ako upotrebljavate Raspberry Pi, najprije ćete morati instalirati ovisnost o biblioteci:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Instalirajte Pip paket Shapely:

    ```sh
    pip3 install shapely
    ```

    Ako upotrebljavate virtualni IoT uređaj, svakako pokrenite ovo iz aktiviranog virtualnog okruženja.

1. Dodajte sljedeću naredbu za uvoz na početak `app.py` datoteke:

    ```python
    from shapely.geometry import Polygon
    ```

    Time se uvozi kod potreban za stvaranje poligona za izračun preklapanja.

1. Iznad koda koji crta granične okvire dodajte sljedeći kod:

    ```python
    overlap_threshold = 0.20
    ```

    Time se određuje dopušteni postotak preklapanja prije nego što se granični okviri smatraju oznakama istog objekta. Vrijednost 0.20 označava preklapanje od 20 %.

1. Za izračun preklapanja pomoću Shapelyja potrebno je pretvoriti granične okvire u Shapelyjeve poligone. Dodajte sljedeću funkciju:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Time se stvara poligon na temelju graničnog okvira predviđanja.

1. Logika za uklanjanje preklapajućih objekata podrazumijeva usporedbu svih graničnih okvira te brisanje jednog predviđanja ako se granični okviri nekog para predviđanja preklapaju više od zadanog praga. Za usporedbu svih predviđanja uspoređujete predviđanje 1 s predviđanjima 2, 3, 4 itd., a zatim predviđanje 2 s predviđanjima 3, 4 itd. Sljedeći kod to radi:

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

    Preklapanje se izračunava pomoću metode `Polygon.intersection` Shapelyja koja vraća poligon preklapanja. Zatim se izračunava površina tog poligona. Ovaj prag preklapanja nije apsolutna vrijednost, već mora biti postotak graničnog okvira, pa se pronalazi najmanji granični okvir, a prag preklapanja upotrebljava se za izračun površine koju preklapanje ne smije premašiti kako bi ostalo unutar zadanog postotnog praga preklapanja najmanjeg graničnog okvira. Ako preklapanje premaši tu vrijednost, predviđanje se označava za brisanje.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Pokrenite aplikaciju tako da kamera bude usmjerena prema zalihama na polici. Izlaz će prikazati broj graničnih okvira bez preklapanja koje premašuje zadani prag. Pokušajte prilagoditi vrijednost `overlap_threshold` kako biste vidjeli koja se predviđanja zanemaruju.

> 💁 Ovaj kod možete pronaći u mapi [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) ili [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Uspješno ste izradili program za prebrojavanje zaliha!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->