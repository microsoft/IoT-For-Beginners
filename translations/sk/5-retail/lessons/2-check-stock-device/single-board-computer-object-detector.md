# Volanie detektora objektov zo zariadenia IoT – virtuálny hardvér IoT a Raspberry Pi

Po publikovaní detektora objektov ho môžete používať zo zariadenia IoT.

## Skopírovanie projektu klasifikátora obrázkov

Väčšina kódu detektora zásob je rovnaká ako kód klasifikátora obrázkov, ktorý ste vytvorili v predchádzajúcej lekcii.

### Úloha – skopírujte projekt klasifikátora obrázkov

1. Vytvorte priečinok s názvom `stock-counter` buď v počítači, ak používate virtuálne zariadenie IoT, alebo na Raspberry Pi. Ak používate virtuálne zariadenie IoT, nezabudnite nastaviť virtuálne prostredie.

1. Nastavte kamerový hardvér.

    * Ak používate Raspberry Pi, budete musieť pripojiť PiCamera. Možno budete chcieť kameru upevniť aj na jednom mieste, napríklad tak, že kábel prehodíte cez škatuľu alebo plechovku, prípadne kameru pripevníte k škatuli obojstrannou páskou.
    * Ak používate virtuálne zariadenie IoT, budete musieť nainštalovať CounterFit a shim CounterFit PyCamera. Ak budete používať statické obrázky, nasnímajte niekoľko obrázkov, ktoré váš detektor objektov ešte nevidel. Ak budete používať webovú kameru, umiestnite ju tak, aby videla zásoby, ktoré detegujete.

1. Zopakujte kroky z [lekcie 2 výrobného projektu](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) na snímanie obrázkov z kamery.

1. Zopakujte kroky z [lekcie 2 výrobného projektu](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) na volanie klasifikátora obrázkov. Väčšinu tohto kódu znova použijete na detekciu objektov.

## Zmena kódu z klasifikátora na detektor obrázkov

Kód, ktorý ste použili na klasifikáciu obrázkov, je veľmi podobný kódu na detekciu objektov. Hlavný rozdiel spočíva v metóde volanej v súprave Custom Vision SDK a vo výsledkoch volania.

### Úloha – zmeňte kód z klasifikátora na detektor obrázkov

1. Odstráňte tri riadky kódu, ktoré klasifikujú obrázok a spracúvajú predikcie:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Odstráňte tieto tri riadky.

1. Pridajte nasledujúci kód na detekciu objektov na obrázku:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Tento kód volá `detect_image` metódu prediktora na spustenie detektora objektov. Potom zhromaždí všetky predikcie s pravdepodobnosťou vyššou než stanovený prah a vypíše ich do konzoly.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Spustite tento kód. Nasníma obrázok, odošle ho detektoru objektov a vypíše zistené objekty. Ak používate virtuálne zariadenie IoT, uistite sa, že máte v CounterFit nastavený vhodný obrázok alebo že je vybratá webová kamera. Ak používate Raspberry Pi, nasmerujte kameru na predmety na poličke.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Možno bude potrebné upraviť hodnotu `threshold` na vhodnú hodnotu pre vaše obrázky.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sk/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Tento kód nájdete v priečinku [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) alebo [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Program na počítanie zásob vám úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->