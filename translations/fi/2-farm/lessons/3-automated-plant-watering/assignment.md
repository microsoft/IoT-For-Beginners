# Rakenna tehokkaampi kastelujakso

## Ohjeet

Tässä oppitunnissa käsiteltiin releen ohjaamista anturidatan avulla. Releellä voidaan puolestaan ohjata kastelujärjestelmän pumppua. Kun maaperän määrä on vakio, pumpun käyttäminen aina yhtä pitkään vaikuttaa maaperän kosteuteen samalla tavalla. Näin voit arvioida, kuinka monta sekuntia kastelua vastaa tiettyä maaperän kosteusarvon laskua. Näiden tietojen avulla voit rakentaa paremmin hallitun kastelujärjestelmän.

Tässä tehtävässä lasket, kuinka pitkään pumpun pitäisi käydä, jotta maaperän kosteus nousisi tietyn verran.

> ⚠️ Jos käytät virtuaalista IoT-laitteistoa, voit käydä prosessin läpi, mutta simuloi tulokset kasvattamalla maaperän kosteusarvoa manuaalisesti kiinteällä määrällä jokaista sekuntia kohti, jonka rele on päällä.

1. Aloita kuivasta maaperästä. Mittaa maaperän kosteus.

1. Lisää kiinteä määrä vettä joko käyttämällä pumppua yhden sekunnin ajan tai kaatamalla maaperään kiinteä määrä vettä.

    > Pumpun pitäisi aina käydä tasaisella nopeudella, joten sen pitäisi syöttää sama määrä vettä joka sekunti.

1. Odota, kunnes maaperän kosteustaso tasaantuu, ja mittaa se.

1. Toista tämä useita kertoja ja laadi tuloksista taulukko. Alla on esimerkki tällaisesta taulukosta.

    | Pumpun kokonaiskäyntiaika | Maaperän kosteus | Lasku |
    | --- | --: | -: |
    | Kuiva | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Laske, kuinka paljon maaperän kosteus kasvaa keskimäärin jokaista kastelusekuntia kohti. Yllä olevassa esimerkissä jokainen kastelusekunti laskee lukemaa keskimäärin 20,3 yksikköä.

1. Paranna näiden tietojen avulla palvelinkoodisi tehokkuutta käyttämällä pumppua tarvittavan ajan, jotta maaperän kosteus saavuttaa halutun tason.

## Arviointiperusteet

| Kriteerit | Erinomainen | Riittävä | Vaatii parantamista |
| -------- | --------- | -------- | ----------------- |
| Maaperän kosteustietojen kerääminen | Pystyy keräämään useita lukemia, kun maaperään on lisätty kiinteitä vesimääriä | Pystyy keräämään joitakin lukemia, kun maaperään on lisätty kiinteitä vesimääriä | Pystyy keräämään vain yhden tai kaksi lukemaa tai ei pysty käyttämään kiinteitä vesimääriä |
| Palvelinkoodin kalibrointi | Pystyy laskemaan maaperän kosteuslukeman keskimääräisen laskun ja päivittämään palvelinkoodin käyttämään tätä arvoa | Pystyy laskemaan keskimääräisen laskun, mutta ei pysty päivittämään palvelinkoodia, tai ei pysty laskemaan keskiarvoa oikein mutta käyttää arvoa palvelinkoodin päivittämiseen oikein | Ei pysty laskemaan keskiarvoa tai päivittämään palvelinkoodia |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->