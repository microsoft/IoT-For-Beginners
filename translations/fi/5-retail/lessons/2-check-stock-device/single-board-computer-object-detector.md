# Kutsu objektintunnistinta IoT-laitteestasi – virtuaalinen IoT-laitteisto ja Raspberry Pi

Kun objektintunnistin on julkaistu, sitä voi käyttää IoT-laitteestasi.

## Kopioi kuvaluokittimen projekti

Suurin osa varastontunnistimestasi on sama kuin aiemmalla oppitunnilla luomasi kuvaluokitin.

### Tehtävä – kopioi kuvaluokittimen projekti

1. Luo kansio nimeltä `stock-counter` joko tietokoneellesi, jos käytät virtuaalista IoT-laitetta, tai Raspberry Pi -laitteellesi. Jos käytät virtuaalista IoT-laitetta, varmista, että olet määrittänyt virtuaaliympäristön.

1. Asenna kameran laitteisto.

    * Jos käytät Raspberry Pi -laitetta, sinun on asennettava PiCamera. Kamera kannattaa ehkä myös kiinnittää yhteen paikkaan esimerkiksi ripustamalla kaapeli laatikon tai tölkin yli tai kiinnittämällä kamera laatikkoon kaksipuolisella teipillä.
    * Jos käytät virtuaalista IoT-laitetta, sinun on asennettava CounterFit ja CounterFit PyCamera -sovitin. Jos käytät yksittäiskuvia, ota joitakin kuvia, joita objektintunnistin ei ole vielä nähnyt. Jos käytät verkkokameraa, varmista, että se on suunnattu niin, että se näkee tunnistettavan varaston.

1. Toista vaiheet kohdasta [valmistusprojektin oppitunti 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) kameralla otettavien kuvien kaappaamiseksi.

1. Toista vaiheet kohdasta [valmistusprojektin oppitunti 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) kuvaluokittimen kutsumiseksi. Suurin osa tästä koodista käytetään uudelleen objektien tunnistamiseen.

## Muuta luokittimen koodi objektintunnistimen koodiksi

Kuvien luokitteluun käyttämäsi koodi muistuttaa hyvin paljon objektien tunnistamiseen tarvittavaa koodia. Suurin ero on Custom Vision SDK:sta kutsuttava metodi ja kutsun tulokset.

### Tehtävä – muuta luokittimen koodi objektintunnistimen koodiksi

1. Poista kolme koodiriviä, jotka luokittelevat kuvan ja käsittelevät ennusteet:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Poista nämä kolme riviä.

1. Lisää seuraava koodi kuvassa olevien objektien tunnistamiseen:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Tämä koodi kutsuu `detect_image` metodia ennustajassa objektintunnistimen suorittamiseksi. Sen jälkeen se kerää kaikki ennusteet, joiden todennäköisyys ylittää kynnysarvon, ja tulostaa ne konsoliin.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Suorita tämä koodi. Se ottaa kuvan, lähettää sen objektintunnistimelle ja tulostaa tunnistetut objektit. Jos käytät virtuaalista IoT-laitetta, varmista, että CounterFitissä on valittuna sopiva kuva tai että verkkokamerasi on valittuna. Jos käytät Raspberry Pi -laitetta, varmista, että kamera osoittaa hyllyllä olevia kohteita.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Saatat joutua säätämään arvoa `threshold` kuvillesi sopivaksi.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/fi/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 Löydät tämän koodin kansiosta [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) tai [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) kansio.

😀 Varastolaskuriohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->