# Klasifikace obrázku – virtuální hardware IoT a Raspberry Pi

V této části lekce odešlete obrázek pořízený kamerou do služby Custom Vision, aby ho klasifikovala.

## Odesílání obrázků do služby Custom Vision

Služba Custom Vision má sadu Python SDK, kterou můžete použít ke klasifikaci obrázků.

### Úloha – odeslání obrázků do služby Custom Vision

1. Otevřete složku `fruit-quality-detector` ve VS Code. Pokud používáte virtuální zařízení IoT, ujistěte se, že je v terminálu spuštěné virtuální prostředí.

1. Sada Python SDK pro odesílání obrázků do služby Custom Vision je dostupná jako balíček Pip. Nainstalujte ji následujícím příkazem:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Na začátek souboru `app.py` přidejte následující příkazy import:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    Tím se načtou některé moduly z knihoven Custom Vision: jeden pro ověření pomocí predikčního klíče a druhý, který poskytuje třídu klienta pro predikci, jež může volat službu Custom Vision.

1. Na konec souboru přidejte následující kód:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Nahraďte `<prediction_url>` adresou URL, kterou jste zkopírovali z dialogového okna *Adresa URL predikce* dříve v této lekci. Nahraďte `<prediction key>` predikčním klíčem, který jste zkopírovali ze stejného dialogového okna.

1. Adresa URL predikce uvedená v dialogovém okně *Adresa URL predikce* je určena k použití při přímém volání koncového bodu REST. Sada Python SDK používá různé části adresy URL na různých místech. Přidejte následující kód, který tuto adresu URL rozdělí na potřebné části:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    Tím se adresa URL rozdělí a získá se koncový bod `https://<location>.api.cognitive.microsoft.com`, ID projektu a název publikované iterace.

1. Vytvořte objekt prediktoru, který provede predikci, pomocí následujícího kódu:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Třída `prediction_credentials` zabalí predikční klíč. Tyto údaje se pak použijí k vytvoření objektu klienta pro predikci, který odkazuje na koncový bod.

1. Odešlete obrázek do služby Custom Vision pomocí následujícího kódu:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    Tím se pozice v obrázku vrátí na začátek a obrázek se poté odešle klientovi pro predikci.

1. Nakonec zobrazte výsledky pomocí následujícího kódu:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Tento kód projde všechny vrácené predikce a zobrazí je v terminálu. Vrácené pravděpodobnosti jsou desetinná čísla od 0 do 1, kde 0 znamená 0% pravděpodobnost shody se značkou a 1 znamená 100% pravděpodobnost.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Spusťte kód a namiřte kameru na nějaké ovoce, vhodnou sadu obrázků nebo na ovoce viditelné na webové kameře, pokud používáte virtuální hardware IoT. Výstup uvidíte v konzoli:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Uvidíte pořízený obrázek a tyto hodnoty na kartě **Predikce** v aplikaci Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/cs/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Tento kód najdete ve složce [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) nebo [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 Program pro klasifikaci kvality ovoce úspěšně funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->