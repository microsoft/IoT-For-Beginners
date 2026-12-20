# Rakenna hedelmien laadun tunnistin

## Ohjeet

Rakenna hedelmien laadun tunnistin!

Hyödynnä kaikkea tähän mennessä oppimaasi ja rakenna hedelmien laadun tunnistimen prototyyppi. Käynnistä kuvien luokittelu etäisyyden perusteella reunalaitteessa toimivalla tekoälymallilla, tallenna luokittelun tulokset tallennustilaan ja ohjaa LED-valoa hedelmän kypsyyden perusteella.

Sinun pitäisi pystyä kokoamaan tämä käyttämällä koodia, jota olet kirjoittanut aiemmilla oppitunneilla.

## Arviointiperusteet

| Kriteerit | Erinomainen | Tyydyttävä | Parannettavaa |
| -------- | --------- | -------- | ----------------- |
| Määritä kaikki palvelut | Pystyi ottamaan käyttöön IoT Hubin, Azure Functions -sovelluksen ja Azure-tallennustilan | Pystyi ottamaan käyttöön IoT Hubin, mutta ei Azure Functions -sovellusta eikä Azure-tallennustilaa | Ei pystynyt ottamaan käyttöön mitään internetin IoT-palveluja |
| Seuraa etäisyyttä ja lähetä tiedot IoT Hubiin, jos kohde on ennalta määritettyä etäisyyttä lähempänä, ja käynnistä kamera komennolla | Pystyi mittaamaan etäisyyden ja lähettämään viestin IoT Hubiin, kun kohde oli riittävän lähellä, sekä lähettämään komennon kameran käynnistämiseksi | Pystyi mittaamaan etäisyyden ja lähettämään tiedot IoT Hubiin, mutta ei pystynyt lähettämään komentoa kameralle | Ei pystynyt mittaamaan etäisyyttä ja lähettämään viestiä IoT Hubiin eikä käynnistämään toimintoa komennolla  |
| Ota kuva, luokittele se ja lähetä tulokset IoT Hubiin | Pystyi ottamaan kuvan, luokittelemaan sen reunalaitteella ja lähettämään tulokset IoT Hubiin | Pystyi luokittelemaan kuvan, mutta ei reunalaitteella, tai ei pystynyt lähettämään tuloksia IoT Hubiin | Ei pystynyt luokittelemaan kuvaa |
| Sytytä tai sammuta LED-valo luokittelun tulosten perusteella lähettämällä komento laitteelle | Pystyi sytyttämään LED-valon komennolla, jos hedelmä oli raaka | Pystyi lähettämään komennon laitteelle, mutta ei ohjaamaan LED-valoa | Ei pystynyt lähettämään komentoa LED-valon ohjaamiseksi |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->