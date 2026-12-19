# Kutsu objektintunnistinta IoT-laitteestasi – Wio Terminal

Kun objektintunnistin on julkaistu, sitä voi käyttää IoT-laitteestasi.

## Kopioi kuvien luokitteluprojekti

Suurin osa hyllytuotteiden tunnistusohjelmasta on sama kuin aiemmalla oppitunnilla luomassasi kuvien luokittelijassa.

### Tehtävä – kopioi kuvien luokitteluprojekti

1. Liitä ArduCam Wio Terminaliin noudattamalla [valmistusprojektin oppitunnin 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    Voit myös kiinnittää kameran paikalleen esimerkiksi ripustamalla kaapelin laatikon tai tölkin yli tai kiinnittämällä kameran laatikkoon kaksipuolisella teipillä.

1. Luo uusi Wio Terminal -projekti PlatformIOlla. Nimeä projekti `stock-counter`.

1. Toista ohjeet kohdasta [valmistusprojektin oppitunti 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) kuvien ottamista varten kameralla.

1. Toista ohjeet kohdasta [valmistusprojektin oppitunti 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) kuvien luokittelijan kutsumista varten. Suurin osa tästä koodista voidaan käyttää uudelleen objektien tunnistamiseen.

## Muuta luokittelijan koodi objektintunnistimen koodiksi

Kuvien luokitteluun käyttämäsi koodi on hyvin samankaltainen kuin objektien tunnistamiseen tarvittava koodi. Tärkein ero on Custom Visionista saamasi kutsuttava URL-osoite ja kutsun tulokset.

### Tehtävä – muuta luokittelijan koodi objektintunnistimen koodiksi

1. Lisää seuraava include-direktiivi tiedoston `main.cpp` alkuun:

    ```cpp
    #include <vector>
    ```

1. Nimeä uudelleen `classifyImage` funktio muotoon `detectStock`, sekä funktion nimen että kutsun `buttonPressed` funktiossa.

1. Määritä `detectStock` funktion yläpuolelle kynnysarvo, jolla suodatetaan pois epätodennäköiset tunnistukset:

    ```cpp
    const float threshold = 0.3f;
    ```

    Toisin kuin kuvien luokittelija, joka palauttaa vain yhden tuloksen kutakin tunnistetta kohti, objektintunnistin palauttaa useita tuloksia. Siksi epätodennäköiset tulokset on suodatettava pois.

1. Määritä `detectStock` funktion yläpuolelle ennusteiden käsittelyyn tarkoitettu funktio:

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

    Tämä funktio saa ennusteluettelon ja tulostaa sen arvot sarjamonitoriin.

1. Korvaa `detectStock` funktion sisällä olevan `for` ennusteita läpikäyvän silmukan sisältö seuraavalla:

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

    Tämä käy ennusteet läpi ja vertaa todennäköisyyttä kynnysarvoon. Kaikki ennusteet, joiden todennäköisyys ylittää kynnysarvon, lisätään `list` ja välitetään `processPredictions` funktiolle.

1. Lataa koodi laitteeseen ja suorita se. Suuntaa kamera hyllyllä oleviin esineisiin ja paina C-painiketta. Tuloste näkyy sarjamonitorissa:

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

    > 💁 Sinun on ehkä säädettävä arvoa `threshold` kuvillesi sopivaksi.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/fi/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Löydät tämän koodin kansiosta [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 Varastolaskuriohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->