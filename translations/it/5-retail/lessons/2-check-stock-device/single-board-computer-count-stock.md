# Conta le scorte dal tuo dispositivo IoT - Hardware IoT virtuale e Raspberry Pi

Una combinazione delle previsioni e dei relativi riquadri di delimitazione può essere usata per contare le scorte in un'immagine

## Mostra i riquadri di delimitazione

Come utile passaggio di debug, puoi non solo stampare i riquadri di delimitazione, ma anche disegnarli sull'immagine salvata su disco quando è stata acquisita.

### Attività - stampa i riquadri di delimitazione

1. Assicurati che il `stock-counter` progetto sia aperto in VS Code e che l'ambiente virtuale sia attivato, se stai usando un dispositivo IoT virtuale.

1. Modifica l'istruzione `print` nel ciclo `for` come segue per stampare i riquadri di delimitazione nella console:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Esegui l'app con la fotocamera puntata verso alcune scorte su uno scaffale. I riquadri di delimitazione verranno stampati nella console, con i valori di sinistra, alto, larghezza e altezza compresi tra 0 e 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Attività - disegna i riquadri di delimitazione sull'immagine

1. Il pacchetto Pip [Pillow](https://pypi.org/project/Pillow/) può essere usato per disegnare sulle immagini. Installalo con il seguente comando:

    ```sh
    pip3 install pillow
    ```

    Se stai usando un dispositivo IoT virtuale, assicurati di eseguire questo comando dall'ambiente virtuale attivato.

1. Aggiungi la seguente istruzione di importazione all'inizio del file `app.py` :

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Importa il codice necessario per modificare l'immagine.

1. Aggiungi il seguente codice alla fine del file `app.py` :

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

    Questo codice apre l'immagine salvata in precedenza per modificarla. Poi scorre le previsioni ottenendo i riquadri di delimitazione e calcola le coordinate dell'angolo inferiore destro usando i valori del riquadro compresi tra 0 e 1. Questi valori vengono quindi convertiti in coordinate dell'immagine moltiplicandoli per la dimensione corrispondente dell'immagine. Per esempio, se il valore sinistro fosse 0.5 in un'immagine larga 600 pixel, verrebbe convertito in 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Esegui l'app con la fotocamera puntata verso alcune scorte su uno scaffale. Vedrai il file `image.jpg` nell'Esplora risorse di VS Code e potrai selezionarlo per visualizzare i riquadri di delimitazione.

    ![4 lattine di concentrato di pomodoro, ciascuna circondata da un riquadro di delimitazione](../../../../../translated_images/it/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Conta le scorte

Nell'immagine mostrata sopra, i riquadri di delimitazione si sovrappongono leggermente. Se la sovrapposizione fosse molto più ampia, i riquadri potrebbero indicare lo stesso oggetto. Per contare correttamente gli oggetti, devi ignorare i riquadri che si sovrappongono in misura significativa.

### Attività - conta le scorte ignorando le sovrapposizioni

1. Il pacchetto Pip [Shapely](https://pypi.org/project/Shapely/) può essere usato per calcolare l'intersezione. Se usi un Raspberry Pi, dovrai prima installare una dipendenza della libreria:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Installa il pacchetto Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Se stai usando un dispositivo IoT virtuale, assicurati di eseguire questo comando dall'ambiente virtuale attivato.

1. Aggiungi la seguente istruzione di importazione all'inizio del file `app.py` :

    ```python
    from shapely.geometry import Polygon
    ```

    Importa il codice necessario per creare poligoni e calcolare la sovrapposizione.

1. Aggiungi il seguente codice prima di quello che disegna i riquadri di delimitazione:

    ```python
    overlap_threshold = 0.20
    ```

    Definisce la percentuale di sovrapposizione consentita prima che i riquadri di delimitazione vengano considerati appartenenti allo stesso oggetto. 0.20 indica una sovrapposizione del 20%.

1. Per calcolare la sovrapposizione usando Shapely, i riquadri di delimitazione devono essere convertiti in poligoni Shapely. Aggiungi la seguente funzione per farlo:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Crea un poligono usando il riquadro di delimitazione di una previsione.

1. La logica per rimuovere gli oggetti sovrapposti consiste nel confrontare tutti i riquadri di delimitazione e, se le caselle di delimitazione di una coppia di previsioni si sovrappongono oltre la soglia, eliminare una delle previsioni. Per confrontare tutte le previsioni, confronti la previsione 1 con la 2, la 3, la 4 e così via, poi la 2 con la 3, la 4 e così via. Il seguente codice esegue questa operazione:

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

    La sovrapposizione viene calcolata usando il metodo Shapely `Polygon.intersection` che restituisce un poligono corrispondente alla sovrapposizione. L'area viene quindi calcolata a partire da questo poligono. Questa soglia di sovrapposizione non è un valore assoluto: deve essere una percentuale del riquadro di delimitazione. Si individua quindi il riquadro di delimitazione più piccolo e si usa la soglia per calcolare l'area massima della sovrapposizione, in modo da non superare la percentuale consentita rispetto al riquadro più piccolo. Se la sovrapposizione supera questo valore, la previsione viene contrassegnata per l'eliminazione.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Esegui l'app con la fotocamera puntata verso alcune scorte su uno scaffale. L'output indicherà il numero di riquadri di delimitazione senza sovrapposizioni che superano la soglia. Prova a modificare il valore `overlap_threshold` per vedere quali previsioni vengono ignorate.

> 💁 Puoi trovare questo codice nella cartella [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) oppure [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Il tuo programma per contare le scorte ha funzionato!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->