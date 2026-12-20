# Volání detektoru objektů ze zařízení IoT – Wio Terminal

Po publikování detektoru objektů jej můžete používat ze zařízení IoT.

## Zkopírování projektu klasifikátoru obrázků

Většina detektoru zásob je stejná jako klasifikátor obrázků, který jste vytvořili v předchozí lekci.

### Úkol – zkopírujte projekt klasifikátoru obrázků

1. Připojte ArduCam k zařízení Wio Terminal podle kroků z [lekce 2 projektu výroby](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Možná budete chtít kameru také upevnit na jednom místě, například zavěšením kabelu přes krabici nebo plechovku, případně připevněním kamery ke krabici oboustrannou lepicí páskou.

1. Vytvořte zcela nový projekt Wio Terminal pomocí PlatformIO. Pojmenujte tento projekt `stock-counter`.

1. Zopakujte kroky z [lekce 2 projektu výroby](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) pro pořizování snímků kamerou.

1. Zopakujte kroky z [lekce 2 projektu výroby](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) pro volání klasifikátoru obrázků. Většinu tohoto kódu znovu použijete k detekci objektů.

## Změna kódu z klasifikátoru na detektor obrázků

Kód, který jste použili ke klasifikaci obrázků, je velmi podobný kódu pro detekci objektů. Hlavním rozdílem je adresa URL, kterou voláte a kterou jste získali v Custom Vision, a výsledky volání.

### Úkol – změňte kód z klasifikátoru na detektor obrázků

1. Na začátek souboru přidejte následující direktivu include `main.cpp` souboru:

    ```cpp
    #include <vector>
    ```

1. Přejmenujte funkci `classifyImage` na `detectStock`, a to jak název funkce, tak její volání ve funkci `buttonPressed` .

1. Nad funkcí `detectStock` deklarujte prahovou hodnotu pro odfiltrování detekcí s nízkou pravděpodobností:

    ```cpp
    const float threshold = 0.3f;
    ```

    Na rozdíl od klasifikátoru obrázků, který vrací pouze jeden výsledek pro každý tag, detektor objektů vrací více výsledků, takže ty s nízkou pravděpodobností je třeba odfiltrovat.

1. Nad funkcí `detectStock` deklarujte funkci pro zpracování predikcí:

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

    Tato funkce přijímá seznam predikcí a vypisuje je na sériový monitor.

1. Ve funkci `detectStock` nahraďte obsah `for` cyklu, který prochází predikce, následujícím kódem:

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

    Tento kód prochází predikce a porovnává pravděpodobnost s prahovou hodnotou. Všechny predikce s pravděpodobností vyšší než prahová hodnota se přidají do proměnné `list` a předají funkci `processPredictions` .

1. Nahrajte a spusťte kód. Namiřte kameru na objekty na polici a stiskněte tlačítko C. Výstup se zobrazí na sériovém monitoru:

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

    > 💁 Možná bude potřeba upravit hodnotu `threshold` na vhodnou hodnotu pro vaše snímky.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/cs/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Tento kód najdete ve složce [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Program pro počítání zásob byl úspěšně dokončen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->