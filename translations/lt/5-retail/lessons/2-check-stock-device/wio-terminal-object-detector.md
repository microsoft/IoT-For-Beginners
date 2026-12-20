# Iškvieskite objektų detektorių iš savo IoT įrenginio – Wio Terminal

Paskelbus objektų detektorių, jį galima naudoti iš savo IoT įrenginio.

## Nukopijuokite vaizdų klasifikatoriaus projektą

Didžioji dalis atsargų detektoriaus yra tokia pati kaip vaizdų klasifikatoriaus, kurį sukūrėte ankstesnėje pamokoje.

### Užduotis – nukopijuokite vaizdų klasifikatoriaus projektą

1. Prijunkite „ArduCam“ prie „Wio Terminal“ atlikdami veiksmus, nurodytus [2-ojoje gamybos projekto pamokoje](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Taip pat galite pritvirtinti kamerą vienoje vietoje, pavyzdžiui, užkabinti laidą už dėžės ar skardinės arba pritvirtinti kamerą prie dėžės dvipuse lipnia juosta.

1. Sukurkite visiškai naują „Wio Terminal“ projektą naudodami „PlatformIO“. Pavadinkite šį projektą `stock-counter`.

1. Atkartokite veiksmus, nurodytus [2-ojoje gamybos projekto pamokoje](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) kad užfiksuotumėte vaizdus iš kameros.

1. Atkartokite veiksmus, nurodytus [2-ojoje gamybos projekto pamokoje](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) kad iškviestumėte vaizdų klasifikatorių. Didžioji šio kodo dalis bus panaudota pakartotinai objektams aptikti.

## Pakeiskite klasifikatoriaus kodą į vaizdų detektoriaus kodą

Vaizdams klasifikuoti naudotas kodas labai panašus į objektams aptikti skirtą kodą. Pagrindinis skirtumas – iš „Custom Vision“ gautas iškvietimo URL ir iškvietimo rezultatai.

### Užduotis – pakeiskite klasifikatoriaus kodą į vaizdų detektoriaus kodą

1. Failo pradžioje pridėkite šią įtraukimo direktyvą `main.cpp` failą:

    ```cpp
    #include <vector>
    ```

1. Pervadinkite `classifyImage` funkciją į `detectStock`, ir funkcijos pavadinimą, ir jos iškvietimą funkcijoje `buttonPressed` .

1. Virš funkcijos `detectStock` deklaruokite slenkstį, kad būtų galima atmesti aptikimus, kurių tikimybė maža:

    ```cpp
    const float threshold = 0.3f;
    ```

    Skirtingai nei vaizdų klasifikatorius, kuris kiekvienai žymai pateikia tik vieną rezultatą, objektų detektorius pateikia kelis rezultatus, todėl reikia atmesti visus, kurių tikimybė maža.

1. Virš funkcijos `detectStock` deklaruokite funkciją, kuri apdoros prognozes:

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

    Ši funkcija priima prognozių sąrašą ir išveda jas į nuoseklųjį monitorių.

1. Funkcijoje `detectStock` pakeiskite `for` ciklą, kuris pereina per prognozes, šiuo kodu:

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

    Šis kodas pereina per prognozes ir palygina tikimybę su slenksčiu. Visos prognozės, kurių tikimybė didesnė už slenkstį, pridedamos prie `list` ir perduodamos funkcijai `processPredictions` .

1. Įkelkite ir paleiskite kodą. Nukreipkite kamerą į lentynoje esančius objektus ir paspauskite mygtuką C. Išvestį matysite nuosekliajame monitoriuje:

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

    > 💁 Gali tekti pakoreguoti `threshold` iki jūsų vaizdams tinkamos reikšmės.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/lt/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Šį kodą rasite aplanke [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Jūsų atsargų skaičiavimo programa sėkmingai veikia!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->