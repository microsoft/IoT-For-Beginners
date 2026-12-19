# Razvrščanje slike – navidezna strojna oprema IoT in Raspberry Pi

V tem delu lekcije boste sliko, ki jo je zajela kamera, poslali storitvi Custom Vision, da jo razvrsti.

## Pošiljanje slik v Custom Vision

Storitev Custom Vision ima SDK za Python, ki ga lahko uporabite za razvrščanje slik.

### Opravilo – pošiljanje slik v Custom Vision

1. Odprite `fruit-quality-detector` mapo v VS Code. Če uporabljate navidezno napravo IoT, se prepričajte, da se v terminalu izvaja navidezno okolje.

1. SDK za Python za pošiljanje slik v Custom Vision je na voljo kot paket Pip. Namestite ga z naslednjim ukazom:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. Na vrh `app.py` datoteke dodajte naslednje uvozne stavke:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    S tem uvozite nekaj modulov iz knjižnic Custom Vision: enega za preverjanje pristnosti s ključem za napovedi in drugega, ki zagotavlja razred odjemalca za napovedi, s katerim lahko pokličete Custom Vision.

1. Na konec datoteke dodajte naslednjo kodo:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    Zamenjajte `<prediction_url>` z URL-jem, ki ste ga kopirali iz pogovornega okna *URL napovedi* v tej lekciji. Zamenjajte `<prediction key>` s ključem za napovedi, ki ste ga kopirali iz istega pogovornega okna.

1. URL napovedi iz pogovornega okna *URL napovedi* je zasnovan za uporabo pri neposrednem klicanju končne točke REST. SDK za Python uporablja različne dele URL-ja na različnih mestih. Dodajte naslednjo kodo, da URL razčlenite na potrebne dele:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    S tem razčlenite URL in iz njega izluščite končno točko `https://<location>.api.cognitive.microsoft.com`, ID projekta in ime objavljene iteracije.

1. S to kodo ustvarite objekt za izvajanje napovedi:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    Razred `prediction_credentials` ovije ključ za napovedi. Nato se uporabijo za ustvarjanje objekta odjemalca za napovedi, ki kaže na končno točko.

1. S to kodo pošljite sliko v Custom Vision:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    S tem se slika premakne nazaj na začetek, nato pa se pošlje odjemalcu za napovedi.

1. Na koncu prikažite rezultate z naslednjo kodo:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    Ta koda se bo sprehodila skozi vse vrnjene napovedi in jih prikazala v terminalu. Vrnjene verjetnosti so števila s plavajočo vejico od 0 do 1, pri čemer 0 pomeni 0-odstotno verjetnost ujemanja z oznako, 1 pa 100-odstotno.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. Zaženite kodo, pri čemer kamero usmerite v sadje ali ustrezno zbirko slik, oziroma uporabite sadje, ki je vidno s spletno kamero, če uporabljate navidezno strojno opremo IoT. Izhod bo prikazan v konzoli:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    Videli boste posneto sliko in te vrednosti na zavihku **Napovedi** v storitvi Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/sl/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 To kodo najdete v mapi [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ali [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) mapi.

😀 Program za razvrščanje kakovosti sadja je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->