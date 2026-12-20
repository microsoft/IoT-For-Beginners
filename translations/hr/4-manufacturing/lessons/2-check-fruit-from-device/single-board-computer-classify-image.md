# Klasificiranje slike – virtualni IoT hardver i Raspberry Pi

U ovom ćete dijelu lekcije poslati sliku snimljenu kamerom servisu Custom Vision kako biste je klasificirali.

## Slanje slika servisu Custom Vision

Servis Custom Vision ima Python SDK koji možete upotrijebiti za klasificiranje slika.

### Zadatak – slanje slika servisu Custom Vision

1. Otvorite `fruit-quality-detector` mapu u VS Codeu. Ako upotrebljavate virtualni IoT uređaj, provjerite je li virtualno okruženje pokrenuto u terminalu.

1. Python SDK za slanje slika servisu Custom Vision dostupan je kao Pip paket. Instalirajte ga sljedećom naredbom:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Dodajte sljedeće naredbe za uvoz na vrh datoteke `app.py` datoteke:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Time se učitava nekoliko modula iz biblioteka Custom Vision: jedan za provjeru autentičnosti pomoću ključa za predviđanje, a drugi za pružanje klase klijenta za predviđanje koja može pozivati Custom Vision.

1. Dodajte sljedeći kod na kraj datoteke:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Zamijenite `<prediction_url>` URL-om koji ste kopirali iz dijaloškog okvira *Prediction URL* ranije u ovoj lekciji. Zamijenite `<prediction key>` ključem za predviđanje koji ste kopirali iz istog dijaloškog okvira.

1. URL za predviđanje koji je naveden u dijaloškom okviru *Prediction URL* namijenjen je izravnom pozivanju REST krajnje točke. Python SDK upotrebljava dijelove URL-a na različitim mjestima. Dodajte sljedeći kod da biste rastavili taj URL na potrebne dijelove:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Time se URL rastavlja i izdvaja krajnja točka `https://<location>.api.cognitive.microsoft.com`, ID projekta i naziv objavljene iteracije.

1. Stvorite objekt za predviđanje pomoću sljedećeg koda:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Klase `prediction_credentials` omataju ključ za predviđanje. Zatim se upotrebljavaju za stvaranje objekta klijenta za predviđanje koji upućuje na krajnju točku.

1. Pošaljite sliku servisu Custom Vision pomoću sljedećeg koda:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Time se slika vraća na početak, a zatim šalje klijentu za predviđanje.

1. Naposljetku, prikažite rezultate sljedećim kodom:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Time će se proći kroz sva vraćena predviđanja i prikazati ih u terminalu. Vraćene vjerojatnosti brojevi su s pomičnim zarezom od 0 do 1, pri čemu 0 znači 0 % vjerojatnosti podudaranja s oznakom, a 1 znači 100 % vjerojatnosti.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Pokrenite kod tako da kameru usmjerite prema voću, odgovarajućem skupu slika ili voću vidljivom na web-kameri ako upotrebljavate virtualni IoT hardver. Izlaz ćete vidjeti u konzoli:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Vidjet ćete snimljenu sliku i ove vrijednosti na kartici **Predviđanja** u servisu Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/hr/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Ovaj kod možete pronaći u mapi [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ili [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Uspješno ste izradili program za klasifikaciju kvalitete voća!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->