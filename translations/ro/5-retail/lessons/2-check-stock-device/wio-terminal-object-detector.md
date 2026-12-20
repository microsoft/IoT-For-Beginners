# Apelați detectorul de obiecte de pe dispozitivul IoT - Wio Terminal

După ce detectorul de obiecte a fost publicat, acesta poate fi utilizat de pe dispozitivul IoT.

## Copiați proiectul de clasificare a imaginilor

Majoritatea detectorului de inventar este identică cu clasificatorul de imagini pe care l-ați creat într-o lecție anterioară.

### Sarcină - copiați proiectul de clasificare a imaginilor

1. Conectați ArduCam la Wio Terminal, urmând pașii din [lecția 2 a proiectului de fabricație](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    De asemenea, poate doriți să fixați camera într-o singură poziție, de exemplu, agățând cablul peste o cutie sau o conservă ori fixând camera de o cutie cu bandă dublu adezivă.

1. Creați un proiect complet nou pentru Wio Terminal folosind PlatformIO. Denumiți acest proiect `stock-counter`.

1. Repetați pașii din [lecția 2 a proiectului de fabricație](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) pentru a captura imagini cu camera.

1. Repetați pașii din [lecția 2 a proiectului de fabricație](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) pentru a apela clasificatorul de imagini. Majoritatea acestui cod va fi reutilizată pentru detectarea obiectelor.

## Schimbați codul dintr-un clasificator într-un detector de imagini

Codul folosit pentru clasificarea imaginilor este foarte asemănător cu cel pentru detectarea obiectelor. Principala diferență constă în URL-ul apelat, pe care l-ați obținut de la Custom Vision, și în rezultatele apelului.

### Sarcină - schimbați codul dintr-un clasificator într-un detector de imagini

1. Adăugați următoarea directivă include în partea de sus a `main.cpp` fișierului:

    ```cpp
    #include <vector>
    ```

1. Redenumiți `classifyImage` funcția în `detectStock`, atât numele funcției, cât și apelul din `buttonPressed` funcție.

1. Deasupra funcției `detectStock` declarați un prag pentru a filtra toate detecțiile cu probabilitate scăzută:

    ```cpp
    const float threshold = 0.3f;
    ```

    Spre deosebire de un clasificator de imagini, care returnează un singur rezultat pentru fiecare etichetă, detectorul de obiecte returnează mai multe rezultate, așa că trebuie filtrate cele cu probabilitate scăzută.

1. Deasupra funcției `detectStock` declarați o funcție pentru procesarea predicțiilor:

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

    Aceasta preia o listă de predicții și le afișează pe monitorul serial.

1. În funcția `detectStock` înlocuiți conținutul buclei `for` care parcurge predicțiile cu următorul cod:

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

    Această buclă parcurge predicțiile și compară probabilitatea cu pragul. Toate predicțiile cu o probabilitate mai mare decât pragul sunt adăugate într-un `list` și transmise funcției `processPredictions` .

1. Încărcați și rulați codul. Îndreptați camera spre obiecte de pe un raft și apăsați butonul C. Veți vedea rezultatul în monitorul serial:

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

    > 💁 Este posibil să fie nevoie să ajustați `threshold` la o valoare potrivită pentru imaginile dvs.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ro/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Puteți găsi acest cod în dosarul [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Programul contorului de inventar a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->