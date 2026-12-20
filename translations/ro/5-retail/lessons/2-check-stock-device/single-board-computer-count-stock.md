# Numărați stocul de pe dispozitivul IoT - Hardware IoT virtual și Raspberry Pi

O combinație a predicțiilor și a casetelor lor de delimitare poate fi folosită pentru a număra stocul dintr-o imagine

## Afișarea casetelor de delimitare

Ca pas util de depanare, nu numai că puteți afișa casetele de delimitare, ci le puteți și desena pe imaginea salvată pe disc atunci când a fost capturată o imagine.

### Sarcină - afișați casetele de delimitare

1. Asigurați-vă că `stock-counter` proiectul este deschis în VS Code și că mediul virtual este activat dacă folosiți un dispozitiv IoT virtual.

1. Schimbați `print` instrucțiunea din `for` buclă cu următoarea, pentru a afișa casetele de delimitare în consolă:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Rulați aplicația cu camera îndreptată spre niște produse de pe un raft. Casetele de delimitare vor fi afișate în consolă, cu valori pentru stânga, sus, lățime și înălțime cuprinse între 0 și 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Sarcină - desenați casetele de delimitare pe imagine

1. Pachetul Pip [Pillow](https://pypi.org/project/Pillow/) poate fi folosit pentru a desena pe imagini. Instalați-l cu următoarea comandă:

    ```sh
    pip3 install pillow
    ```

    Dacă folosiți un dispozitiv IoT virtual, asigurați-vă că executați această comandă din mediul virtual activat.

1. Adăugați următoarea instrucțiune de import la începutul fișierului `app.py` fișierului:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Aceasta importă codul necesar pentru editarea imaginii.

1. Adăugați următorul cod la sfârșitul fișierului `app.py` fișierului:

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

    Acest cod deschide pentru editare imaginea salvată anterior. Apoi parcurge predicțiile pentru a obține casetele de delimitare și calculează coordonata din dreapta jos folosind valorile casetei de delimitare cuprinse între 0 și 1. Acestea sunt apoi convertite în coordonate ale imaginii prin înmulțirea cu dimensiunea corespunzătoare a imaginii. De exemplu, dacă valoarea pentru stânga ar fi 0,5 într-o imagine cu lățimea de 600 de pixeli, aceasta s-ar converti în 300 (0,5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Rulați aplicația cu camera îndreptată spre niște produse de pe un raft. Veți vedea fișierul `image.jpg` în exploratorul VS Code și îl veți putea selecta pentru a vedea casetele de delimitare.

    ![4 cutii de pastă de tomate, fiecare încadrată de o casetă de delimitare](../../../../../translated_images/ro/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Numărarea stocului

În imaginea de mai sus, casetele de delimitare se suprapun puțin. Dacă suprapunerea ar fi mult mai mare, casetele ar putea indica același obiect. Pentru a număra corect obiectele, trebuie să ignorați casetele care se suprapun semnificativ.

### Sarcină - numărați stocul ignorând suprapunerile

1. Pachetul Pip [Shapely](https://pypi.org/project/Shapely/) poate fi folosit pentru a calcula intersecția. Dacă folosiți un Raspberry Pi, va trebui mai întâi să instalați o dependență de bibliotecă:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Instalați pachetul Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Dacă folosiți un dispozitiv IoT virtual, asigurați-vă că executați această comandă din mediul virtual activat.

1. Adăugați următoarea instrucțiune de import la începutul fișierului `app.py` fișierului:

    ```python
    from shapely.geometry import Polygon
    ```

    Aceasta importă codul necesar pentru a crea poligoane cu care se calculează suprapunerea.

1. Adăugați următorul cod înaintea codului care desenează casetele de delimitare:

    ```python
    overlap_threshold = 0.20
    ```

    Acesta definește procentul de suprapunere permis înainte ca respectivele casete de delimitare să fie considerate același obiect. 0.20 definește o suprapunere de 20%.

1. Pentru a calcula suprapunerea folosind Shapely, casetele de delimitare trebuie convertite în poligoane Shapely. Adăugați următoarea funcție pentru a face acest lucru:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Aceasta creează un poligon folosind caseta de delimitare a unei predicții.

1. Logica pentru eliminarea obiectelor suprapuse presupune compararea tuturor casetelor de delimitare și, dacă unele perechi de predicții au casete care se suprapun peste prag, eliminarea uneia dintre predicții. Pentru a compara toate predicțiile, comparați predicția 1 cu 2, 3, 4 etc., apoi 2 cu 3, 4 etc. Următorul cod face acest lucru:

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

    Suprapunerea este calculată folosind metoda `Polygon.intersection` Shapely, care returnează un poligon al zonei de suprapunere. Apoi, aria este calculată pe baza acestui poligon. Pragul de suprapunere nu este o valoare absolută, ci trebuie să fie un procent din caseta de delimitare; prin urmare, se identifică cea mai mică casetă de delimitare, iar pragul de suprapunere este folosit pentru a calcula aria maximă permisă a suprapunerii, astfel încât să nu depășească procentul pragului de suprapunere pentru cea mai mică casetă. Dacă suprapunerea depășește această valoare, predicția este marcată pentru ștergere.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Rulați aplicația cu camera îndreptată spre niște produse de pe un raft. Rezultatul va indica numărul casetelor de delimitare fără suprapuneri care depășesc pragul. Încercați să ajustați valoarea `overlap_threshold` pentru a vedea predicțiile ignorate.

> 💁 Puteți găsi acest cod în dosarul [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) sau în dosarul [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Programul de numărare a stocului a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->