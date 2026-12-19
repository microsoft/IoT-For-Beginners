# Laske varastosaldoa IoT-laitteellasi – virtuaalinen IoT-laitteisto ja Raspberry Pi

Tunnistuksia ja niiden rajauslaatikoita yhdistelemällä voidaan laskea kuvassa olevien tuotteiden määrä

## Rajauslaatikoiden näyttäminen

Hyödyllisenä virheenjäljityksenä voit tulostaa rajauslaatikot ja myös piirtää ne levylle tallennettuun kuvaan, joka otettiin kuvan kaappauksen yhteydessä.

### Tehtävä – tulosta rajauslaatikot

1. Varmista, että `stock-counter` projekti on avattuna VS Codessa ja että virtuaaliympäristö on aktivoituna, jos käytät virtuaalista IoT-laitetta.

1. Muuta `print` lause `for` silmukassa seuraavaksi, jotta rajauslaatikot tulostuvat konsoliin:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Suorita sovellus kameran osoittaessa hyllyllä olevia tuotteita. Rajauslaatikot tulostuvat konsoliin: vasemman reunan, yläreunan, leveyden ja korkeuden arvot ovat välillä 0–1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Tehtävä – piirrä rajauslaatikot kuvaan

1. Pip-pakettia nimeltä [Pillow](https://pypi.org/project/Pillow/) voidaan käyttää kuvien piirtämiseen. Asenna se seuraavalla komennolla:

    ```sh
    pip3 install pillow
    ```

    Jos käytät virtuaalista IoT-laitetta, muista suorittaa tämä komento aktivoidussa virtuaaliympäristössä.

1. Lisää seuraava import-lauseen `app.py` tiedoston alkuun:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Tämä tuo mukaan kuvan muokkaamiseen tarvittavan koodin.

1. Lisää seuraava koodi `app.py` tiedoston loppuun:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    Tämä koodi avaa aiemmin tallennetun kuvan muokattavaksi. Sen jälkeen se käy tunnistukset läpi, hakee rajauslaatikot ja laskee oikean alakulman koordinaatit rajauslaatikon arvojen avulla, jotka ovat välillä 0–1. Nämä muunnetaan sitten kuvan koordinaateiksi kertomalla ne kuvan vastaavalla mitalla. Jos esimerkiksi vasemman reunan arvo olisi 0,5 ja kuvan leveys 600 pikseliä, arvoksi tulisi 300 (0,5 × 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Suorita sovellus kameran osoittaessa hyllyllä olevia tuotteita. Näet `image.jpg` tiedoston VS Coden resurssienhallinnassa, ja voit avata sen nähdäksesi rajauslaatikot.

    ![4 tomaattipyreetölkkiä, joiden ympärillä on rajauslaatikot](../../../../../translated_images/fi/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Tuotteiden laskeminen

Yllä olevassa kuvassa rajauslaatikot menevät hieman päällekkäin. Jos päällekkäisyys olisi paljon suurempi, rajauslaatikot voisivat kuvata samaa kohdetta. Jotta kohteet voidaan laskea oikein, merkittävästi päällekkäiset laatikot on jätettävä huomiotta.

### Tehtävä – laske tuotteet ja jätä päällekkäisyydet huomiotta

1. Pip-pakettia nimeltä [Shapely](https://pypi.org/project/Shapely/) voidaan käyttää leikkausalueen laskemiseen. Jos käytät Raspberry Pi:tä, sinun on ensin asennettava kirjastoriippuvuus:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Asenna Shapely-Pip-paketti:

    ```sh
    pip3 install shapely
    ```

    Jos käytät virtuaalista IoT-laitetta, muista suorittaa tämä komento aktivoidussa virtuaaliympäristössä.

1. Lisää seuraava import-lauseen `app.py` tiedoston alkuun:

    ```python
    from shapely.geometry import Polygon
    ```

    Tämä tuo mukaan koodin, jolla luodaan päällekkäisyyden laskemiseen tarvittavia monikulmioita.

1. Lisää seuraava koodi rajauslaatikoita piirtävän koodin yläpuolelle:

    ```python
    overlap_threshold = 0.20
    ```

    Tässä määritetään sallittu päällekkäisyyden prosenttiosuus, jonka ylittyessä rajauslaatikoiden katsotaan kuvaavan samaa kohdetta. Arvo 0.20 tarkoittaa 20 prosentin päällekkäisyyttä.

1. Jotta päällekkäisyys voidaan laskea Shapelyllä, rajauslaatikot on muunnettava Shapelyn monikulmioiksi. Lisää seuraava funktio tätä varten:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Tämä luo monikulmion tunnistuksen rajauslaatikon perusteella.

1. Päällekkäisten kohteiden poistamisessa verrataan kaikkia rajauslaatikoita keskenään. Jos jonkin tunnistusparin rajauslaatikot ovat päällekkäin enemmän kuin kynnysarvo sallii, toinen tunnistuksista poistetaan. Kaikkien tunnistusten vertailu tapahtuu vertaamalla ensin tunnistusta 1 tunnistuksiin 2, 3, 4 jne. ja sitten tunnistusta 2 tunnistuksiin 3, 4 jne. Seuraava koodi tekee tämän:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    Päällekkäisyys lasketaan Shapelyn `Polygon.intersection` menetelmällä, joka palauttaa päällekkäisyyttä kuvaavan monikulmion. Sen jälkeen monikulmion pinta-ala lasketaan. Päällekkäisyyden kynnysarvo ei ole absoluuttinen arvo, vaan sen on oltava prosenttiosuus rajauslaatikosta. Siksi etsitään pienin rajauslaatikko, ja kynnysarvon avulla lasketaan, kuinka suuri päällekkäisyysalue voi olla, jotta pienimmän rajauslaatikon päällekkäisyysprosentin kynnysarvo ei ylity. Jos päällekkäisyys ylittää tämän arvon, tunnistus merkitään poistettavaksi.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Suorita sovellus kameran osoittaessa hyllyllä olevia tuotteita. Tuloste kertoo niiden rajauslaatikoiden määrän, joiden päällekkäisyys ei ylitä kynnysarvoa. Kokeile muuttaa `overlap_threshold` arvoa ja katso, mitkä tunnistukset jätetään huomiotta.

> 💁 Löydät tämän koodin kansiosta [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) tai [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Tuotelaskuriohjelmasi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->