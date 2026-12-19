# Rakenna yleiskääntäjä

## Ohjeet

Yleiskääntäjä on laite, joka pystyy kääntämään useiden kielten välillä ja mahdollistaa eri kieliä puhuvien ihmisten viestinnän. Hyödynnä aiemmilla oppitunneilla oppimaasi ja rakenna yleiskääntäjä kahden IoT-laitteen avulla.

> Jos sinulla ei ole kahta laitetta, määritä virtuaalinen IoT-laite yhdeksi IoT-laitteista noudattamalla muutaman edellisen oppitunnin ohjeita.

Määritä toinen laite yhdelle kielelle ja toinen toiselle kielelle. Kummankin laitteen tulee vastaanottaa puhetta, muuntaa se tekstiksi, lähettää teksti toiselle laitteelle IoT Hubin ja Functions-sovelluksen kautta, kääntää se ja toistaa käännetty puhe.

> 💁 Vinkki: Kun lähetät puhetta laitteesta toiseen, lähetä samalla tieto siitä, millä kielellä puhe on, jotta se on helpompi kääntää. Voit myös rekisteröidä kummankin laitteen ensin IoT Hubin ja Functions-sovelluksen avulla ja tallentaa Azure Storageen tiedon niiden tukemista kielistä. Tämän jälkeen voit käyttää Functions-sovellusta käännösten tekemiseen ja lähettää käännetyn tekstin IoT-laitteelle.

## Arviointikriteerit

| Kriteerit | Erinomainen | Hyväksyttävä | Kehitettävää |
| -------- | --------- | -------- | ----------------- |
| Yleiskääntäjän rakentaminen | Pystyi rakentamaan yleiskääntäjän, joka muuntaa yhden laitteen havaitseman puheen toisella laitteella eri kielellä toistettavaksi puheeksi | Sai joitakin osia toimimaan, kuten puheen tallentamisen tai kääntämisen, mutta ei pystynyt rakentamaan päästä päähän toimivaa ratkaisua | Ei pystynyt rakentamaan mitään toimivan yleiskääntäjän osia |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->