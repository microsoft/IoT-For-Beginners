# Ota kuva – virtuaalinen IoT-laitteisto

Tässä oppitunnin osassa lisäät virtuaaliseen IoT-laitteeseesi kameratunnistimen ja luet siitä kuvia.

## Laitteisto

Virtuaalinen IoT-laite käyttää simuloitua kameraa, joka lähettää joko tiedostoista tai verkkokamerastasi peräisin olevia kuvia.

### Lisää kamera CounterFitiin

Virtuaalikameran käyttäminen edellyttää, että lisäät sellaisen CounterFit-sovellukseen.

#### Tehtävä – kameran lisääminen CounterFitiin

Lisää kamera CounterFit-sovellukseen.

1. Luo tietokoneellesi uusi Python-sovellus kansioon nimeltä `fruit-quality-detector` ja yhteen tiedostoon nimeltä `app.py` sekä Python-virtuaaliympäristö ja lisää CounterFitin pip-paketit.

    > ⚠️ Voit tarvittaessa katsoa [oppitunnin 1 ohjeita CounterFit-Python-projektin luomiseen ja määrittämiseen](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Asenna ylimääräinen pip-paketti, joka asentaa CounterFit-shimmin. Shim voi keskustella kamerasensorien kanssa simuloimalla osaa [Picamera-pip-paketista](https://pypi.org/project/picamera/). Varmista, että asennat sen terminaalissa, jossa virtuaaliympäristö on aktivoituna.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. Varmista, että CounterFit-verkkosovellus on käynnissä

1. Luo kamera:

    1. Valitse *Luo anturi* -ruudussa *Anturit* -paneelissa avattavasta *Anturityyppi* -ruudusta *Kamera*.

    1. Aseta *Nimi* arvoksi `Picamera`

    1. Valitse **Lisää** -painike kameran luomiseksi

    ![Kameran asetukset](../../../../../translated_images/fi/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    Kamera luodaan, ja se näkyy anturiluettelossa.

    ![Luotu kamera](../../../../../translated_images/fi/counterfit-camera.001ec52194c8ee5d.webp)

## Ohjelmoi kamera

Virtuaalinen IoT-laite voidaan nyt ohjelmoida käyttämään virtuaalikameraa.

### Tehtävä – kameran ohjelmointi

Ohjelmoi laite.

1. Varmista, että `fruit-quality-detector` -sovellus on avoinna VS Codessa

1. Avaa `app.py` -tiedosto

1. Lisää seuraava koodi tiedoston `app.py` alkuun, jotta sovellus yhdistyy CounterFitiin:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Lisää seuraava koodi `app.py` -tiedostoon:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    Tämä koodi tuo tarvittavia kirjastoja, mukaan lukien `PiCamera` -luokan counterfit_shims_picamera -kirjastosta.

1. Lisää seuraava koodi tämän alle kameran alustamista varten:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    Tämä koodi luo PiCamera-olion ja asettaa tarkkuudeksi 640x480. Vaikka suurempiakin tarkkuuksia tuetaan, kuvantunnistin toimii paljon pienemmillä kuvilla (227x227) joten suurempia kuvia ei tarvitse ottaa ja lähettää.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. Lisää seuraava koodi tämän alle kuvan tallentamiseksi binaaridatana:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Tämä koodi luo `BytesIO` -olion binaaridatan tallentamista varten. Kuva luetaan kamerasta JPEG-tiedostona ja tallennetaan tähän olioon. Oliossa on sijaintiosoitin, joka kertoo sen kohdan datassa, jossa ollaan, jotta loppuun voidaan tarvittaessa kirjoittaa lisää dataa. Siksi `image.seek(0)` -rivi siirtää osoittimen takaisin alkuun, jotta kaikki data voidaan lukea myöhemmin.

1. Lisää tämän alle seuraava koodi kuvan tallentamiseksi tiedostoon:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Tämä koodi avaa tiedoston nimeltä `image.jpg` kirjoitusta varten, lukee sitten kaiken datan `BytesIO` -oliosta ja kirjoittaa sen tiedostoon.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Määritä, minkä kuvan CounterFitin kamera ottaa. Voit joko asettaa *Lähteen* arvoksi *Tiedosto*, ja ladata kuvatiedoston tai asettaa *Lähteen* arvoksi *Verkkokamera*, jolloin kuvat otetaan verkkokamerallasi. Muista valita **Aseta** -painike kuvan tai verkkokameran valitsemisen jälkeen.

    ![CounterFit, jossa kuvan lähteeksi on asetettu tiedosto ja verkkokameran esikatselussa näkyy banaania pitelevä henkilö](../../../../../translated_images/fi/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. Kuva otetaan ja tallennetaan nykyiseen kansioon nimellä `image.jpg` . Näet tämän tiedoston VS Coden Resurssienhallinnassa. Valitse tiedosto nähdäksesi kuvan. Jos sitä täytyy kiertää, päivitä `camera.rotation = 0` -rivi tarpeen mukaan ja ota uusi kuva.

> 💁 Löydät tämän koodin kansiosta [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 Kameraohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->