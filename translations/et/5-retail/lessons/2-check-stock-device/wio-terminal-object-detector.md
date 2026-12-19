# Objektituvasti kasutamine IoT-seadmest – Wio Terminal

Kui objektituvasti on avaldatud, saab seda IoT-seadmest kasutada.

## Pildiklassifikaatori projekti kopeerimine

Suurem osa laoseisu tuvastamise programmist on sama mis eelmises õppetunnis loodud pildiklassifikaatoril.

### Ülesanne – kopeeri pildiklassifikaatori projekt

1. Ühenda ArduCam oma Wio Terminaliga, järgides juhiseid, mis on toodud [tootmisprojekti 2. õppetunnis](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Samuti võid kaamera ühte asendisse fikseerida, näiteks riputades kaabli karbi või purgi kohale või kinnitades kaamera kahepoolse teibiga karbi külge.

1. Loo PlatformIO abil täiesti uus Wio Terminali projekt. Nimeta see projekt `stock-counter`.

1. Korda juhiseid [tootmisprojekti 2. õppetunnis](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) kaamerast piltide jäädvustamiseks.

1. Korda juhiseid [tootmisprojekti 2. õppetunnist](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) pildiklassifikaatori kasutamiseks. Suurem osa sellest koodist sobib taaskasutamiseks objektide tuvastamisel.

## Klassifikaatori koodi muutmine pildituvasti koodiks

Piltide klassifitseerimiseks kasutatud kood sarnaneb väga objektide tuvastamise koodiga. Peamine erinevus on Custom Visionist saadud URL, millele päring tehakse, ning päringu tulemused.

### Ülesanne – muuda klassifikaatori kood pildituvasti koodiks

1. Lisa faili järgmine kaasamisdirektiiv `main.cpp` algusesse:

    ```cpp
    #include <vector>
    ```

1. Nimeta `classifyImage` ümber nimeks `detectStock`, muutes nii funktsiooni nime kui ka funktsiooni `buttonPressed` väljakutset.

1. Deklareeri enne funktsiooni `detectStock` lävi, et filtreerida välja väikese tõenäosusega tuvastused:

    ```cpp
    const float threshold = 0.3f;
    ```

    Erinevalt pildiklassifikaatorist, mis tagastab iga sildi kohta ainult ühe tulemuse, tagastab objektituvasti mitu tulemust. Seega tuleb väikese tõenäosusega tulemused välja filtreerida.

1. Deklareeri enne funktsiooni `detectStock` ennustuste töötlemiseks funktsioon:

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

    See võtab ennustuste loendi ja väljastab need jadamonitorile.

1. Funktsioonis `detectStock` asenda ennustusi läbiva `for` tsükli sisu järgmisega:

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

    See tsükkel läbib ennustused ja võrdleb nende tõenäosust läviväärtusega. Kõik ennustused, mille tõenäosus ületab läviväärtuse, lisatakse `list` ja edastatakse `processPredictions` funktsioonile.

1. Laadi kood üles ja käivita see. Suuna kaamera riiulil olevate esemete poole ja vajuta nuppu C. Väljundit näed jadamonitoril:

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

    > 💁 Võimalik, et pead kohandama `threshold` väärtuseks sinu piltidele sobiva arvu.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/et/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Selle koodi leiad [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) kaustast.

😀 Sinu laoseisu loendamise programm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->