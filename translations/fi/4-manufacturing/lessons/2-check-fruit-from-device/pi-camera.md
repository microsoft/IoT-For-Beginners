# Ota kuva – Raspberry Pi

Tässä oppitunnin osassa lisäät Raspberry Pi -laitteeseesi kameratunnistimen ja luet siitä kuvia.

## Laitteisto

Raspberry Pi tarvitsee kameran.

Käyttämäsi kamera on [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). Tämä kamera on suunniteltu toimimaan Raspberry Pi -laitteen kanssa, ja se liitetään Pi-laitteeseen erillisellä liittimellä.

> 💁 Tämä kamera käyttää [Camera Serial Interface -protokollaa, jonka on kehittänyt Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), joka tunnetaan nimellä MIPI-CSI. Tämä on erityinen kuvien lähettämiseen tarkoitettu protokolla

## Kameran liittäminen

Kamera voidaan liittää Raspberry Pi -laitteeseen lattakaapelilla.

### Tehtävä – liitä kamera

![Raspberry Pi -kamera](../../../../../translated_images/fi/pi-camera-module.4278753c31bd6e75.webp)

1. Sammuta Pi.

1. Liitä kameran mukana tuleva lattakaapeli kameraan. Vedä tätä varten pidikkeessä olevaa mustaa muoviklipsiä varovasti ulospäin, jotta se siirtyy hieman, ja työnnä sitten kaapeli liitäntään sininen puoli objektiivista poispäin ja metalliset kosketinnauhat objektiivia kohti. Kun kaapeli on kokonaan paikallaan, paina musta muoviklipsi takaisin paikalleen.

    Animaatio, jossa näytetään, miten klipsi avataan ja kaapeli asetetaan paikalleen, löytyy [Raspberry Pi Camera module -aloitusoppaasta](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![Lattakaapeli liitettynä kameramoduuliin](../../../../../translated_images/fi/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. Irrota Grove Base Hat Pi-laitteesta.

1. Vie lattakaapeli Grove Base Hat -levyn kamerapaikan läpi. Varmista, että kaapelin sininen puoli on kohti analogiliitäntöjä, joissa on merkinnät **A0**, **A1** jne.

    ![Lattakaapeli viety Grove Base Hat -levyn läpi](../../../../../translated_images/fi/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. Liitä lattakaapeli Pi-laitteen kameraliitäntään. Nosta mustaa muoviklipsiä jälleen, työnnä kaapeli paikalleen ja paina klipsi takaisin alas. Kaapelin sinisen puolen tulee olla USB- ja Ethernet-liitäntöjä kohti.

    ![Lattakaapeli liitettynä Pi-laitteen kameraliitäntään](../../../../../translated_images/fi/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Kiinnitä Grove Base Hat takaisin paikalleen

## Kameran ohjelmointi

Raspberry Pi voidaan nyt ohjelmoida käyttämään kameraa [PiCamera](https://pypi.org/project/picamera/) Python-kirjaston avulla.

### Tehtävä – ota käyttöön vanha kameratila

Valitettavasti Raspberry Pi OS Bullseye -version julkaisun yhteydessä käyttöjärjestelmän mukana toimitettu kamer ohjelmisto muuttui, minkä vuoksi PiCamera ei enää toimi oletusarvoisesti. Sen tilalle kehitetään PiCamera2-nimistä ohjelmistoa, mutta se ei ole vielä käyttövalmis.

Toistaiseksi voit asettaa Pi-laitteen vanhaan kameratilaan, jotta PiCamera toimii. Kameraliitäntä on myös oletusarvoisesti poissa käytöstä, mutta vanhan kamer ohjelmiston käyttöönotto ottaa liitännän automaattisesti käyttöön.

1. Käynnistä Pi ja odota, että se käynnistyy.

1. Käynnistä VS Code suoraan Pi-laitteessa tai muodosta yhteys Remote SSH -laajennuksella.

1. Suorita seuraavat komennot päätteessä:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    Tämä muuttaa asetuksen, joka ottaa vanhan kamer ohjelmiston käyttöön, ja käynnistää sitten Pi-laitteen uudelleen, jotta asetus tulee voimaan.

1. Odota, että Pi käynnistyy uudelleen, ja käynnistä sitten VS Code uudelleen.

### Tehtävä – ohjelmoi kamera

Ohjelmoi laite.

1. Luo päätteessä uusi kansio hakemistoon `pi` käyttäjän kotihakemisto nimeltä `fruit-quality-detector`. Luo tähän kansioon tiedosto nimeltä `app.py`.

1. Avaa tämä kansio VS Codessa

1. Voit käyttää PiCamera Python -kirjastoa kameran hallintaan. Asenna sen Pip-paketti seuraavalla komennolla:

    ```sh
    pip3 install picamera
    ```

1. Lisää seuraava koodi `app.py` -tiedostoosi:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    Tämä koodi tuo käyttöön tarvittavia kirjastoja, mukaan lukien `PiCamera` -kirjaston.

1. Alusta kamera lisäämällä tämän alle seuraava koodi:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    Tämä koodi luo PiCamera-olion ja asettaa tarkkuudeksi 640x480. Vaikka tuettuja ovat myös suuremmat tarkkuudet (aina kokoon 3280x2464 asti), kuvaluokitin toimii paljon pienemmillä kuvilla (227x227) joten suurempia kuvia ei tarvitse ottaa eikä lähettää.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/fi/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    Kameran käynnistyminen kestää muutaman sekunnin, joten `time.sleep(2)`

1. Lisää tämän alle seuraava koodi kuvan tallentamiseksi binääridatana:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    Tämä koodi luo `BytesIO` -olion binääridatan tallentamista varten. Kuva luetaan kamerasta JPEG-tiedostona ja tallennetaan tähän olioon. Oliossa on sijaintiosoitin, joka kertoo sen nykyisen kohdan datassa, jotta loppuun voidaan tarvittaessa kirjoittaa lisää dataa, joten `image.seek(0)` -rivi siirtää osoittimen takaisin alkuun, jotta kaikki data voidaan lukea myöhemmin.

1. Lisää tämän alle seuraava koodi kuvan tallentamiseksi tiedostoon:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    Tämä koodi avaa tiedoston nimeltä `image.jpg` kirjoittamista varten, lukee sitten kaiken datan `BytesIO` -oliosta ja kirjoittaa sen tiedostoon.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. Suuntaa kamera johonkin kohteeseen ja suorita tämä koodi.

1. Kuva otetaan ja tallennetaan nimellä `image.jpg` nykyiseen kansioon. Näet tämän tiedoston VS Coden Resurssienhallinnassa. Avaa kuva valitsemalla tiedosto. Jos kuvaa täytyy kiertää, päivitä `camera.rotation = 0` -rivi tarvittaessa ja ota uusi kuva.

> 💁 Tämä koodi löytyy tiedostosta [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) -kansiosta.

😀 Kameran ohjelmointi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->