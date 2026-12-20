# Pokličite detektor predmetov iz naprave IoT – navidezna strojna oprema IoT in Raspberry Pi

Ko je detektor predmetov objavljen, ga lahko uporabljate v napravi IoT.

## Kopiranje projekta klasifikatorja slik

Večina vašega detektorja zalog je enaka klasifikatorju slik, ki ste ga ustvarili v prejšnji lekciji.

### Naloga – kopirajte projekt klasifikatorja slik

1. Ustvarite mapo z imenom `stock-counter` v računalniku, če uporabljate navidezno napravo IoT, ali v napravi Raspberry Pi. Če uporabljate navidezno napravo IoT, ne pozabite nastaviti navideznega okolja.

1. Nastavite strojno opremo kamere.

    * Če uporabljate Raspberry Pi, boste morali namestiti PiCamera. Morda boste želeli kamero tudi namestiti v fiksni položaj, na primer tako, da kabel obesite čez škatlo ali pločevinko, ali pa kamero pritrdite na škatlo z obojestranskim lepilnim trakom.
    * Če uporabljate navidezno napravo IoT, boste morali namestiti CounterFit in vmesnik CounterFit PyCamera. Če boste uporabljali fotografije, posnemite nekaj slik, ki jih vaš detektor predmetov še ni videl; če boste uporabljali spletno kamero, poskrbite, da bo nameščena tako, da bo zajemala zalogo, ki jo zaznavate.

1. Ponovite korake iz [2. lekcije projekta proizvodnje](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) za zajemanje slik s kamero.

1. Ponovite korake iz [2. lekcije projekta proizvodnje](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) za klicanje klasifikatorja slik. Večino te kode boste ponovno uporabili za zaznavanje predmetov.

## Sprememba kode iz klasifikatorja v detektor slik

Koda, ki ste jo uporabili za klasifikacijo slik, je zelo podobna kodi za zaznavanje predmetov. Glavna razlika je v metodi, ki jo pokličete v SDK-ju Custom Vision, in rezultatih klica.

### Naloga – spremenite kodo iz klasifikatorja v detektor slik

1. Izbrišite tri vrstice kode, ki klasificirajo sliko in obdelajo napovedi:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Odstranite te tri vrstice.

1. Dodajte to kodo za zaznavanje predmetov na sliki:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ta koda pokliče `detect_image` metodo napovedovalnika za zagon detektorja predmetov. Nato zbere vse napovedi z verjetnostjo, večjo od praga, in jih izpiše v konzolo.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. Zaženite to kodo; zajela bo sliko, jo poslala detektorju predmetov in izpisala zaznane predmete. Če uporabljate navidezno napravo IoT, v CounterFit nastavite ustrezno sliko ali izberite spletno kamero. Če uporabljate Raspberry Pi, poskrbite, da bo kamera usmerjena v predmete na polici.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 Morda boste morali vrednost `threshold` prilagoditi svojim slikam.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/sl/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 To kodo najdete v mapi [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) ali [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) .

😀 Program za štetje zalog je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->