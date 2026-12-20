# Tutki funktiosidontoja

## Ohjeet

Funktiosidontojen avulla koodisi voi tallentaa blob-objekteja blob-tallennustilaan palauttamalla ne `main` funktio. Azure-tallennustili, kokoelma ja muut tiedot määritetään `function.json` tiedostossa.

Kun työskentelet Azuren tai muiden Microsoftin teknologioiden parissa, paras tietolähde on [Microsoftin dokumentaatio osoitteessa docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). Tässä tehtävässä sinun on tutustuttava Azure Functions -sidontojen dokumentaatioon selvittääksesi, miten tulossidonta määritetään.

Aloita tutustumalla esimerkiksi seuraaviin sivuihin:

* [Azure Functions -käynnistimien ja -sidontojen käsitteet](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions -palvelun Azure Blob -tallennussidontojen yleiskatsaus](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions -palvelun Azure Blob -tallennuksen tulossidonta](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## Arviointiperusteet

| Kriteerit | Erinomainen | Riittävä | Parannettavaa |
| -------- | --------- | -------- | ----------------- |
| Blob-tallennuksen tulossidonnan määrittäminen | Pystyi määrittämään tulossidonnan ja palauttamaan blob-objektin niin, että se tallentui onnistuneesti blob-tallennustilaan | Pystyi määrittämään tulossidonnan tai palauttamaan blob-objektin, mutta ei saanut sitä tallennettua onnistuneesti blob-tallennustilaan |  Ei pystynyt määrittämään tulossidontaa |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->