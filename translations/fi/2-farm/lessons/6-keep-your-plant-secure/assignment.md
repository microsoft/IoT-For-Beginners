# Rakenna uusi IoT-laite

## Ohjeet

Viimeisten kuuden oppitunnin aikana olet oppinut digitaaliseen maatalouteen liittyviä asioita sekä käyttämään IoT-laitteita tietojen keräämiseen kasvien kasvun ennustamista ja kastelun automatisointia varten maaperän kosteustietojen perusteella.

Hyödynnä oppimaasi ja rakenna uusi IoT-laite valitsemallasi anturilla ja toimilaitteella. Lähetä telemetriatietoja IoT Hubiin ja ohjaa niiden avulla toimilaitetta palvelimettomalla koodilla. Voit käyttää anturia ja toimilaitetta, joita olet jo käyttänyt tässä tai edellisessä projektissa, tai kokeilla jotain uutta, jos sinulla on muita laitteita.

## Arviointikriteerit

| Kriteerit | Erinomainen | Riittävä | Parannettavaa |
| -------- | --------- | -------- | ----------------- |
| Koodaa IoT-laite käyttämään anturia ja toimilaitetta | Koodasi IoT-laitteen, joka toimii anturin ja toimilaitteen kanssa | Koodasi IoT-laitteen, joka toimii anturin tai toimilaitteen kanssa | Ei pystynyt koodaamaan IoT-laitetta käyttämään anturia tai toimilaitetta |
| Yhdistä IoT-laite IoT Hubiin | Pystyi ottamaan IoT Hubin käyttöön, lähettämään siihen telemetriatietoja ja vastaanottamaan siitä komentoja | Pystyi ottamaan IoT Hubin käyttöön ja joko lähettämään telemetriatietoja tai vastaanottamaan komentoja | Ei pystynyt ottamaan IoT Hubia käyttöön eikä viestimään sen kanssa IoT-laitteesta |
| Ohjaa toimilaitetta palvelimettomalla koodilla | Pystyi ottamaan käyttöön Azure Function -funktion, joka ohjaa laitetta telemetriatapahtumien käynnistämänä | Pystyi ottamaan käyttöön telemetriatapahtumien käynnistämän Azure Function -funktion, mutta ei pystynyt ohjaamaan toimilaitetta | Ei pystynyt ottamaan Azure Functionia käyttöön |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->