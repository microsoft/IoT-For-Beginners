# Zavolejte svůj detektor objektů ze zařízení IoT – virtuální hardware IoT a Raspberry Pi

Po publikování lze detektor objektů používat ze zařízení IoT.

## Zkopírování projektu klasifikátoru obrázků

Většina vašeho detektoru zásob je stejná jako klasifikátor obrázků, který jste vytvořili v předchozí lekci.

### Úkol – zkopírujte projekt klasifikátoru obrázků

1. Vytvořte složku s názvem `stock-counter` buď ve svém počítači, pokud používáte virtuální zařízení IoT, nebo na Raspberry Pi. Pokud používáte virtuální zařízení IoT, nezapomeňte nastavit virtuální prostředí.

1. Nastavte hardware kamery.

    * Pokud používáte Raspberry Pi, budete muset připojit kameru PiCamera. Možná také budete chtít kameru upevnit v jedné poloze, například zavěšením kabelu přes krabici nebo plechovku, případně připevněním kamery ke krabici oboustrannou páskou.
    * Pokud používáte virtuální zařízení IoT, budete muset nainstalovat CounterFit a shim CounterFit PyCamera. Pokud budete používat statické obrázky, pořiďte několik snímků, které váš detektor objektů ještě neviděl. Pokud budete používat webkameru, ujistěte se, že je umístěna tak, aby viděla zásoby, které detekujete.

1. Zopakujte kroky z [lekce 2 projektu zaměřeného na výrobu](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) pro pořízení snímků z kamery.

1. Zopakujte kroky z [lekce 2 projektu zaměřeného na výrobu](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) pro zavolání klasifikátoru obrázků. Většina tohoto kódu se znovu použije k detekci objektů.

## Změna kódu z klasifikátoru na detektor obrázků

Kód, který jste použili ke klasifikaci obrázků, je velmi podobný kódu pro detekci objektů. Hlavním rozdílem je metoda volaná v sadě SDK Custom Vision a výsledky tohoto volání.

### Úkol – změňte kód z klasifikátoru na detektor obrázků

1. Odstraňte tři řádky kódu, které klasifikují obrázek a zpracovávají predikce:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Tyto tři řádky odstraňte.

1. Přidejte následující kód pro detekci objektů v obrázku:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Tento kód volá metodu `detect_image` prediktoru ke spuštění detektoru objektů. Poté shromáždí všechny predikce s pravděpodobností vyšší než zadaný práh a vypíše je do konzole.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Spusťte tento kód. Pořídí snímek, odešle ho detektoru objektů a vypíše detekované objekty. Pokud používáte virtuální zařízení IoT, ujistěte se, že máte v CounterFit nastavený vhodný obrázek nebo vybranou webkameru. Pokud používáte Raspberry Pi, nasměrujte kameru na objekty na polici.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Možná budete muset upravit hodnotu `threshold` na vhodnou hodnotu pro vaše obrázky.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/cs/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Tento kód najdete ve složce [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) nebo [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Váš program pro počítání zásob byl úspěšný!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->