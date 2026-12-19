# Pozivanje detektora objekata s IoT uređaja – Wio Terminal

Nakon objave detektora objekata možete ga koristiti sa svog IoT uređaja.

## Kopiranje projekta klasifikatora slika

Većina vašeg detektora zaliha ista je kao klasifikator slika koji ste izradili u prethodnoj lekciji.

### Zadatak – kopirajte projekt klasifikatora slika

1. Povežite ArduCam s Wio Terminalom prema koracima iz [2. lekcije projekta proizvodnje](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Možda ćete htjeti i učvrstiti kameru u jednom položaju, primjerice tako da kabel objesite preko kutije ili limenke ili da kameru pričvrstite za kutiju obostrano ljepljivom trakom.

1. Izradite potpuno novi projekt za Wio Terminal koristeći PlatformIO. Nazovite ovaj projekt `stock-counter`.

1. Ponovite korake iz [2. lekcije projekta proizvodnje](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) za snimanje slika kamerom.

1. Ponovite korake iz [2. lekcije projekta proizvodnje](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) za pozivanje klasifikatora slika. Većina ovog koda ponovno će se koristiti za otkrivanje objekata.

## Promjena koda iz klasifikatora u detektor slika

Kod koji ste upotrijebili za klasifikaciju slika vrlo je sličan kodu za otkrivanje objekata. Glavna je razlika URL koji se poziva, a koji ste dobili iz usluge Custom Vision, te rezultati poziva.

### Zadatak – promijenite kod iz klasifikatora u detektor slika

1. Dodajte sljedeću include direktivu na vrh `main.cpp` datoteke:

    ```cpp
    #include <vector>
    ```

1. Preimenujte `classifyImage` funkciju u `detectStock`, i naziv funkcije i poziv u `buttonPressed` funkciji.

1. Iznad funkcije `detectStock` , deklarirajte prag za filtriranje detekcija s niskom vjerojatnošću:

    ```cpp
    const float threshold = 0.3f;
    ```

    Za razliku od klasifikatora slika, koji vraća samo jedan rezultat po oznaci, detektor objekata vraća više rezultata, pa je potrebno filtrirati one s niskom vjerojatnošću.

1. Iznad funkcije `detectStock` deklarirajte funkciju za obradu predviđanja:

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

    Ona uzima popis predviđanja i ispisuje ih na serijski monitor.

1. U funkciji `detectStock` zamijenite sadržaj `for` petlje koja prolazi kroz predviđanja sljedećim:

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

    Ova petlja prolazi kroz predviđanja i uspoređuje vjerojatnost s pragom. Sva predviđanja čija je vjerojatnost veća od praga dodaju se u `list` i prosljeđuju se funkciji `processPredictions` .

1. Prenesite i pokrenite kod. Usmjerite kameru prema predmetima na polici i pritisnite gumb C. Izlaz ćete vidjeti na serijskom monitoru:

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

    > 💁 Možda ćete morati prilagoditi `threshold` na odgovarajuću vrijednost za svoje slike.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/hr/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Ovaj kod možete pronaći u direktoriju [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Uspješno ste izradili program za brojanje zaliha.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->