# Visualisoi GDD-dataa Jupyter Notebookin avulla

## Ohjeet

Tässä oppitunnissa keräsit GDD-dataa IoT-anturilla. Hyvän GDD-datan saamiseksi sinun on kerättävä dataa usean päivän ajan. Lämpötiladatan visualisointiin ja GDD:n laskemiseen voit käyttää esimerkiksi työkaluja, kuten [Jupyter Notebooks](https://jupyter.org) datan analysointiin.

Aloita keräämällä dataa muutaman päivän ajan. Varmista, että palvelinkoodisi toimii koko ajan, kun IoT-laitteesi on käynnissä. Voit tehdä tämän joko muuttamalla virranhallinta-asetuksia tai suorittamalla esimerkiksi [tämän Python-komentosarjan, joka pitää järjestelmän aktiivisena](https://github.com/jaqsparow/keep-system-active).

Kun sinulla on lämpötiladataa, voit visualisoida sen ja laskea GDD:n tämän repositorion Jupyter Notebookin avulla. Jupyter Notebookeissa yhdistyvät koodi ja ohjeet lohkoissa, joita kutsutaan *soluiksi*, ja jotka sisältävät usein Python-koodia. Voit lukea ohjeet ja suorittaa sitten kunkin koodilohkon yksi kerrallaan. Voit myös muokata koodia. Tässä muistikirjassa voit esimerkiksi muuttaa kasvisi GDD:n laskemiseen käytettävää peruslämpötilaa.

1. Luo kansio nimeltä `gdd-calculation`

1. Lataa [gdd.ipynb](./code-notebook/gdd.ipynb) -tiedosto ja kopioi se `gdd-calculation` kansioon.

1. Kopioi `temperature.csv` MQTT-palvelimen luoma tiedosto

1. Luo uusi Python-virtuaaliympäristö `gdd-calculation` kansioon.

1. Asenna Jupyter Notebookeihin tarvittavia pip-paketteja sekä datan hallintaan ja piirtämiseen tarvittavat kirjastot:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Suorita muistikirja Jupyterissa:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter käynnistyy ja avaa muistikirjan selaimessasi. Visualisoi mitatut lämpötilat ja laske kasvukauden tehoisa lämpösumma noudattamalla muistikirjan ohjeita.

    ![The jupyter notebook](../../../../../translated_images/fi/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Arviointikriteerit

| Kriteerit | Erinomainen | Riittävä | Parannettavaa |
| -------- | --------- | -------- | ----------------- |
| Datan kerääminen | Kerää vähintään kahden kokonaisen päivän data | Kerää vähintään yhden kokonaisen päivän data | Kerää jonkin verran dataa |
| GDD:n laskeminen | Suorita muistikirja onnistuneesti ja laske GDD | Suorita muistikirja onnistuneesti | Muistikirjan suorittaminen ei onnistu |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->