# Zavolajte detektor objektov zo zariadenia IoT – Wio Terminal

Po publikovaní detektora objektov ho môžete používať zo zariadenia IoT.

## Skopírujte projekt klasifikátora obrázkov

Väčšina kódu detektora zásob je rovnaká ako kód klasifikátora obrázkov, ktorý ste vytvorili v predchádzajúcej lekcii.

### Úloha – skopírujte projekt klasifikátora obrázkov

1. Pripojte ArduCam k zariadeniu Wio Terminal podľa krokov z [lekcie 2 projektu výroby](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Možno budete chcieť upevniť kameru aj na jednom mieste, napríklad tak, že kábel prevlečiete cez škatuľu alebo plechovku, prípadne kameru pripevníte k škatuli obojstrannou páskou.

1. Vytvorte úplne nový projekt Wio Terminal v PlatformIO. Pomenujte ho `stock-counter`.

1. Zopakujte kroky z [lekcie 2 projektu výroby](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) na zachytávanie obrázkov z kamery.

1. Zopakujte kroky z [lekcie 2 projektu výroby](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) na zavolanie klasifikátora obrázkov. Väčšina tohto kódu sa znovu použije na detekciu objektov.

## Zmeňte kód klasifikátora na detektor obrázkov

Kód, ktorý ste použili na klasifikáciu obrázkov, je veľmi podobný kódu na detekciu objektov. Hlavným rozdielom je adresa URL, ktorú ste získali v aplikácii Custom Vision a na ktorú sa odosiela požiadavka, a výsledky tejto požiadavky.

### Úloha – zmeňte kód klasifikátora na detektor obrázkov

1. Na začiatok súboru pridajte nasledujúcu direktívu include: `main.cpp` súboru:

    ```cpp
    #include <vector>
    ```

1. Premenujte funkciu `classifyImage` na funkciu `detectStock`, a to jej názov aj jej volanie vo funkcii `buttonPressed` funkcii.

1. Pred funkciou `detectStock` deklarujte prahovú hodnotu, pomocou ktorej odfiltrujete detekcie s nízkou pravdepodobnosťou:

    ```cpp
    const float threshold = 0.3f;
    ```

    Na rozdiel od klasifikátora obrázkov, ktorý vracia iba jeden výsledok pre každú značku, detektor objektov vracia viacero výsledkov, takže výsledky s nízkou pravdepodobnosťou treba odfiltrovať.

1. Pred funkciou `detectStock` deklarujte funkciu na spracovanie predikcií:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    Táto funkcia prevezme zoznam predikcií a vypíše ich na sériový monitor.

1. Vo funkcii `detectStock` nahraďte obsah `for` cyklu, ktorý prechádza predikcie, nasledujúcim kódom:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    Tento kód prechádza predikcie a porovnáva pravdepodobnosť s prahovou hodnotou. Všetky predikcie s pravdepodobnosťou vyššou než prahová hodnota sa pridajú do zoznamu `list` a odovzdajú funkcii `processPredictions` .

1. Nahrajte a spustite kód. Nasmerujte kameru na objekty na polici a stlačte tlačidlo C. Výstup sa zobrazí na sériovom monitore:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 Možno bude potrebné upraviť hodnotu `threshold` na vhodnú hodnotu pre vaše obrázky.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sk/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Tento kód nájdete v priečinku [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Váš program na počítanie zásob funguje správne!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->