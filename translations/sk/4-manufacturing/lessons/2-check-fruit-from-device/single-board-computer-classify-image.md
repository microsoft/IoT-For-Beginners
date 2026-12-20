# Klasifikácia obrázka – virtuálny hardvér IoT a Raspberry Pi

V tejto časti lekcie odošlete obrázok zachytený kamerou do služby Custom Vision, aby ste ho klasifikovali.

## Odosielanie obrázkov do služby Custom Vision

Služba Custom Vision má súpravu Python SDK, ktorú môžete použiť na klasifikáciu obrázkov.

### Úloha – odoslanie obrázkov do služby Custom Vision

1. Otvorte priečinok `fruit-quality-detector` v aplikácii VS Code. Ak používate virtuálne zariadenie IoT, uistite sa, že virtuálne prostredie je spustené v termináli.

1. Súprava Python SDK na odosielanie obrázkov do služby Custom Vision je k dispozícii ako balík Pip. Nainštalujte ju pomocou nasledujúceho príkazu:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Na začiatok súboru pridajte nasledujúce príkazy import `app.py` súboru:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Týmto sa importuje niekoľko modulov z knižníc Custom Vision: jeden na overenie pomocou predikčného kľúča a druhý na poskytnutie triedy predikčného klienta, ktorá dokáže volať službu Custom Vision.

1. Na koniec súboru pridajte nasledujúci kód:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Nahraďte `<prediction_url>` adresou URL, ktorú ste skopírovali z dialógového okna *Prediction URL* skôr v tejto lekcii. Nahraďte `<prediction key>` predikčným kľúčom, ktorý ste skopírovali z toho istého dialógového okna.

1. Adresa URL predikcie poskytnutá dialógovým oknom *Prediction URL* je určená na priame volanie koncového bodu REST. Súprava Python SDK používa jednotlivé časti adresy URL na rôznych miestach. Pridajte nasledujúci kód, ktorý túto adresu URL rozdelí na potrebné časti:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Týmto sa rozdelí adresa URL a extrahuje sa koncový bod `https://<location>.api.cognitive.microsoft.com`, ID projektu a názov publikovanej iterácie.

1. Vytvorte objekt prediktora na vykonanie predikcie pomocou nasledujúceho kódu:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Objekty `prediction_credentials` obaľujú predikčný kľúč. Potom sa použijú na vytvorenie objektu predikčného klienta, ktorý smeruje na koncový bod.

1. Odošlite obrázok do služby Custom Vision pomocou nasledujúceho kódu:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Týmto sa vráti kurzor obrázka na začiatok a potom sa obrázok odošle predikčnému klientovi.

1. Nakoniec zobrazte výsledky pomocou nasledujúceho kódu:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Týmto sa prejde všetkými vrátenými predikciami a zobrazia sa v termináli. Vrátené pravdepodobnosti sú čísla s pohyblivou rádovou čiarkou od 0 do 1, pričom 0 znamená 0 % pravdepodobnosť zhody so značkou a 1 znamená 100 % pravdepodobnosť.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Spustite kód s kamerou namierenou na ovocie, s vhodnou sadou obrázkov alebo s ovocím viditeľným na webovej kamere, ak používate virtuálny hardvér IoT. Výstup sa zobrazí v konzole:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Uvidíte zachytený obrázok a tieto hodnoty na karte **Predikcie** v službe Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/sk/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Tento kód nájdete v jednom z priečinkov [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) alebo [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Váš program na klasifikáciu kvality ovocia funguje!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->