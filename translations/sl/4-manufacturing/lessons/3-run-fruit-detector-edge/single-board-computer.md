# Razvrščanje slike s klasifikatorjem slik na osnovi IoT Edge – navidezna strojna oprema IoT in Raspberry Pi

V tem delu lekcije boste uporabili klasifikator slik, ki se izvaja v napravi IoT Edge.

## Uporaba klasifikatorja IoT Edge

Napravo IoT je mogoče preusmeriti tako, da uporablja klasifikator slik IoT Edge. URL klasifikatorja slik je `http://<IP address or name>/image`, pri čemer `<IP address or name>` zamenjajte z naslovom IP ali imenom gostitelja računalnika, v katerem se izvaja IoT Edge.

Knjižnica Python za Custom Vision deluje samo z modeli, gostovanimi v oblaku, ne pa z modeli, gostovanimi v IoT Edge. Zato boste morali za klic klasifikatorja uporabiti REST API.

### Naloga – uporaba klasifikatorja IoT Edge

1. Odprite `fruit-quality-detector` projekt v VS Code, če še ni odprt. Če uporabljate navidezno napravo IoT, poskrbite, da bo navidezno okolje aktivirano.

1. Odprite `app.py` datoteko in odstranite stavke za uvoz iz `azure.cognitiveservices.vision.customvision.prediction` in `msrest.authentication`.

1. Na vrh datoteke dodajte naslednji uvoz:

    ```python
    import requests
    ```

1. Izbrišite vso kodo za mestom, kjer se slika shrani v datoteko, od `image_file.write(image.read())` do konca datoteke.

1. Na konec datoteke dodajte naslednjo kodo:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    Zamenjajte `<URL>` z URL-jem svojega klasifikatorja.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. Zaženite kodo, kamero usmerite v nekaj sadežev ali ustrezno zbirko slik oziroma, če uporabljate navidezno strojno opremo IoT, poskrbite, da bodo sadeži vidni v spletni kameri. Rezultat bo prikazan v konzoli:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 To kodo najdete v mapi [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ali [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 Program za razvrščanje kakovosti sadežev je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->