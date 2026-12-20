# Zliczanie zapasów za pomocą urządzenia IoT — wirtualny sprzęt IoT i Raspberry Pi

Połączenie predykcji i odpowiadających im ramek ograniczających można wykorzystać do zliczania zapasów na obrazie

## Wyświetlanie ramek ograniczających

Jako pomocny krok w debugowaniu możesz nie tylko wypisać ramki ograniczające, ale także narysować je na obrazie zapisanym na dysku podczas jego przechwytywania.

### Zadanie — wyświetl ramki ograniczające

1. Upewnij się, że `stock-counter` projekt jest otwarty w VS Code, a środowisko wirtualne jest aktywowane, jeśli używasz wirtualnego urządzenia IoT.

1. Zmień `print` instrukcję w `for` pętli na następującą, aby wyświetlić ramki ograniczające w konsoli:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Uruchom aplikację, kierując kamerę na zapasy na półce. Ramki ograniczające zostaną wyświetlone w konsoli wraz z wartościami left, top, width i height z zakresu 0–1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Zadanie — narysuj ramki ograniczające na obrazie

1. Pakiet Pip [Pillow](https://pypi.org/project/Pillow/) można wykorzystać do rysowania na obrazach. Zainstaluj go za pomocą następującego polecenia:

    ```sh
    pip3 install pillow
    ```

    Jeśli używasz wirtualnego urządzenia IoT, pamiętaj, aby uruchomić to polecenie w aktywowanym środowisku wirtualnym.

1. Dodaj następującą instrukcję import na początku pliku `app.py` :

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Importuje ona kod potrzebny do edycji obrazu.

1. Dodaj następujący kod na końcu pliku `app.py` :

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

    Ten kod otwiera do edycji wcześniej zapisany obraz. Następnie przechodzi przez predykcje, pobiera ramki ograniczające i oblicza współrzędne prawego dolnego rogu na podstawie wartości ramki z zakresu 0–1. Wartości te są następnie przeliczane na współrzędne obrazu przez pomnożenie ich przez odpowiedni wymiar obrazu. Na przykład, jeśli wartość left wynosiła 0,5, a obraz miał 600 pikseli szerokości, otrzymalibyśmy 300 (0,5 × 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Uruchom aplikację, kierując kamerę na zapasy na półce. Zobaczysz plik `image.jpg` w eksploratorze VS Code. Możesz go wybrać, aby zobaczyć ramki ograniczające.

    ![4 puszki koncentratu pomidorowego, każda otoczona ramką ograniczającą](../../../../../translated_images/pl/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Zliczanie zapasów

Na pokazanym powyżej obrazie ramki ograniczające nieznacznie na siebie nachodzą. Gdyby to nakładanie było znacznie większe, ramki mogłyby wskazywać ten sam obiekt. Aby poprawnie zliczyć obiekty, należy pominąć ramki, które w znacznym stopniu na siebie nachodzą.

### Zadanie — zlicz zapasy, pomijając nakładające się ramki

1. Pakiet Pip [Shapely](https://pypi.org/project/Shapely/) można wykorzystać do obliczania części wspólnej. Jeśli używasz Raspberry Pi, musisz najpierw zainstalować zależność biblioteki:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Zainstaluj pakiet Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Jeśli używasz wirtualnego urządzenia IoT, pamiętaj, aby uruchomić to polecenie w aktywowanym środowisku wirtualnym.

1. Dodaj następującą instrukcję import na początku pliku `app.py` :

    ```python
    from shapely.geometry import Polygon
    ```

    Importuje ona kod potrzebny do tworzenia wielokątów i obliczania nakładania.

1. Dodaj następujący kod nad kodem rysującym ramki ograniczające:

    ```python
    overlap_threshold = 0.20
    ```

    Definiuje on dopuszczalny procent nakładania, po przekroczeniu którego ramki ograniczające są uznawane za ten sam obiekt. Wartość 0,20 oznacza nakładanie wynoszące 20%.

1. Aby obliczyć nakładanie za pomocą Shapely, ramki ograniczające trzeba przekształcić w wielokąty Shapely. Dodaj następującą funkcję:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Tworzy ona wielokąt na podstawie ramki ograniczającej predykcji.

1. Logika usuwania nakładających się obiektów polega na porównaniu wszystkich ramek ograniczających i usunięciu jednej z predykcji w każdej parze, której ramki nachodzą na siebie w stopniu przekraczającym próg. Aby porównać wszystkie predykcje, porównujesz predykcję 1 z 2, 3, 4 itd., a następnie 2 z 3, 4 itd. Poniższy kod to robi:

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

    Nakładanie oblicza się za pomocą metody Shapely `Polygon.intersection` , która zwraca wielokąt reprezentujący część wspólną. Następnie obliczane jest pole tego wielokąta. Próg nakładania nie jest wartością bezwzględną — musi być wyrażony jako procent ramki ograniczającej. W tym celu znajduje się najmniejszą ramkę, a następnie na podstawie progu nakładania oblicza się maksymalne pole części wspólnej, które nie przekracza określonego procentu najmniejszej ramki. Jeśli nakładanie przekracza tę wartość, predykcja jest oznaczana do usunięcia.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Uruchom aplikację, kierując kamerę na zapasy na półce. Wynik pokaże liczbę ramek ograniczających, które nie nakładają się na siebie w stopniu przekraczającym próg. Spróbuj zmienić `overlap_threshold` wartość, aby zobaczyć, które predykcje są pomijane.

> 💁 Ten kod znajdziesz w folderze [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) lub [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Program do zliczania zapasów działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->