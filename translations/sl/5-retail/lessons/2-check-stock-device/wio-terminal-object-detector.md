# Klicanje detektorja predmetov iz naprave IoT – Wio Terminal

Ko je detektor predmetov objavljen, ga lahko uporabljate iz naprave IoT.

## Kopiranje projekta klasifikatorja slik

Večina detektorja zalog je enaka klasifikatorju slik, ki ste ga ustvarili v prejšnji lekciji.

### Naloga – kopirajte projekt klasifikatorja slik

1. Povežite ArduCam z napravo Wio Terminal po navodilih iz [2. lekcije projekta izdelave](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Morda boste želeli tudi pritrditi kamero v enem položaju, na primer tako, da kabel obesite čez škatlo ali pločevinko, ali pa kamero pritrdite na škatlo z obojestranskim lepilnim trakom.

1. Ustvarite povsem nov projekt Wio Terminal z uporabo PlatformIO. Projekt poimenujte `stock-counter`.

1. Ponovite korake iz [2. lekcije projekta izdelave](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) za zajemanje slik s kamero.

1. Ponovite korake iz [2. lekcije projekta izdelave](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) za klicanje klasifikatorja slik. Večino te kode boste znova uporabili za zaznavanje predmetov.

## Spremenite kodo iz klasifikatorja v detektor slik

Koda, ki ste jo uporabili za razvrščanje slik, je zelo podobna kodi za zaznavanje predmetov. Glavna razlika sta URL, ki ga pokličete in ste ga pridobili v storitvi Custom Vision, ter rezultati klica.

### Naloga – spremenite kodo iz klasifikatorja v detektor slik

1. Na vrh dodajte naslednjo direktivo include v datoteko `main.cpp` datoteke:

    ```cpp
    #include <vector>
    ```

1. Preimenujte `classifyImage` funkcijo v `detectStock`, tako ime funkcije kot tudi klic v `buttonPressed` funkciji.

1. Nad funkcijo `detectStock` deklarirajte prag za filtriranje zaznav z nizko verjetnostjo:

    ```cpp
    const float threshold = 0.3f;
    ```

    Za razliko od klasifikatorja slik, ki vrne samo en rezultat za vsako oznako, detektor predmetov vrne več rezultatov, zato je treba filtrirati tiste z nizko verjetnostjo.

1. Nad funkcijo `detectStock` deklarirajte funkcijo za obdelavo napovedi:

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

    Ta funkcija sprejme seznam napovedi in jih izpiše na serijski monitor.

1. V funkciji `detectStock` zamenjajte vsebino `for` zanke, ki prehaja skozi napovedi, z naslednjo kodo:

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

    Ta koda prehaja skozi napovedi in primerja verjetnost s pragom. Vse napovedi z verjetnostjo, višjo od praga, se dodajo v `list` in posredujejo funkciji `processPredictions` .

1. Naložite in zaženite kodo. Usmerite kamero proti predmetom na polici in pritisnite gumb C. Izhod boste videli na serijskem monitorju:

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

    > 💁 Morda boste morali prilagoditi vrednost `threshold` na ustrezno vrednost za svoje slike.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sl/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 To kodo najdete v mapi [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Vaš program za štetje zalog je uspešno deloval!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->