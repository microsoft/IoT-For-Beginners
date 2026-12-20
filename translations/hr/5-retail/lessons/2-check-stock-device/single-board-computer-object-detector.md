# Pozivanje detektora objekata s IoT uređaja – virtualni IoT hardver i Raspberry Pi

Nakon objave detektora objekata možete ga upotrebljavati s IoT uređaja.

## Kopiranje projekta klasifikatora slika

Većina vašeg detektora zaliha jednaka je klasifikatoru slika koji ste izradili u prethodnoj lekciji.

### Zadatak – kopirajte projekt klasifikatora slika

1. Izradite mapu pod nazivom `stock-counter` na računalu ako upotrebljavate virtualni IoT uređaj ili na Raspberry Pi uređaju. Ako upotrebljavate virtualni IoT uređaj, postavite virtualno okruženje.

1. Postavite hardver kamere.

    * Ako upotrebljavate Raspberry Pi, morat ćete priključiti PiCamera. Možda ćete htjeti i učvrstiti kameru u jednom položaju, primjerice tako da kabel objesite preko kutije ili limenke ili da kameru pričvrstite na kutiju dvostranom ljepljivom trakom.
    * Ako upotrebljavate virtualni IoT uređaj, morat ćete instalirati CounterFit i shim CounterFit PyCamera. Ako ćete upotrebljavati statične slike, snimite nekoliko slika koje vaš detektor objekata još nije vidio. Ako ćete upotrebljavati web-kameru, postavite je tako da može vidjeti zalihe koje detektirate.

1. Ponovite korake iz [2. lekcije proizvodnog projekta](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) za snimanje slika kamerom.

1. Ponovite korake iz [2. lekcije proizvodnog projekta](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) za pozivanje klasifikatora slika. Većina ovog koda ponovno će se upotrijebiti za detekciju objekata.

## Promijenite kod iz klasifikatora u detektor slika

Kod koji ste upotrijebili za klasifikaciju slika vrlo je sličan kodu za detekciju objekata. Glavna je razlika u metodi koja se poziva u SDK-u za Custom Vision i rezultatima poziva.

### Zadatak – promijenite kod iz klasifikatora u detektor slika

1. Izbrišite tri retka koda koji klasificiraju sliku i obrađuju predviđanja:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Uklonite ova tri retka.

1. Dodajte sljedeći kod za detekciju objekata na slici:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ovaj kod poziva `detect_image` metodu na prediktoru da bi pokrenuo detektor objekata. Zatim prikuplja sva predviđanja čija je vjerojatnost veća od praga i ispisuje ih u konzolu.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Pokrenite ovaj kod. Snimit će sliku, poslati je detektoru objekata i ispisati otkrivene objekte. Ako upotrebljavate virtualni IoT uređaj, provjerite je li u CounterFitu postavljena odgovarajuća slika ili je odabrana web-kamera. Ako upotrebljavate Raspberry Pi, provjerite je li kamera usmjerena prema objektima na polici.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Možda ćete morati prilagoditi `threshold` na odgovarajuću vrijednost za svoje slike.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/hr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Ovaj kod možete pronaći u mapi [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) ili u mapi [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

Vaš je program za brojanje zaliha uspješno dovršen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->