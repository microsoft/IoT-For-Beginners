# Lähetä ilmoituksia Twilion avulla

## Ohjeet

Tähän mennessä koodisi on vain kirjannut geoaidan etäisyyden. Tässä tehtävässä sinun on lisättävä ilmoitus, joko tekstiviesti tai sähköposti, kun GPS-koordinaatit ovat geoaidan sisällä.

Azure Functionsissa on monia vaihtoehtoja sidonnoille, myös kolmannen osapuolen palveluihin, kuten viestintäalusta Twilioon.

* Rekisteröidy maksuttomalle tilille osoitteessa [Twilio.com](https://www.twilio.com)
* Lue Twilio SMS -sidonnan käyttämisestä Azure Functionsissa dokumentaatio osoitteessa [Microsoftin dokumentaatiosivu Twilio-sidonnasta Azure Functionsille](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Lue Azure Functionsin Twilio SendGrid -sidonnan käyttämisestä sähköpostien lähettämiseen dokumentaatio osoitteessa [Microsoftin dokumentaatiosivu Azure Functionsin SendGrid-sidonnoista](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Lisää sidonta Functions-sovellukseesi, jotta saat ilmoituksen, kun GPS-koordinaatit ovat geoaidan sisällä tai sen ulkopuolella – eivät molemmissa.

## Arviointiperusteet

| Kriteerit | Erinomainen | Riittävä | Parannettavaa |
| -------- | --------- | -------- | ----------------- |
| Määritä funktioiden sidonnat ja vastaanota sähköposti tai tekstiviesti | Pystyi määrittämään funktioiden sidonnat ja vastaanottamaan sähköpostin tai tekstiviestin, kun koordinaatit olivat geoaidan sisällä tai ulkopuolella, mutta ei molemmissa tapauksissa | Pystyi määrittämään sidonnat, mutta ei pystynyt lähettämään sähköpostia tai tekstiviestiä, tai pystyi lähettämään niitä vain silloin, kun koordinaatit olivat sekä geoaidan sisällä että sen ulkopuolella | Ei pystynyt määrittämään sidontoja eikä lähettämään sähköpostia tai tekstiviestiä |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->