# Lisää releen manuaalinen ohjaus

## Ohjeet

Palvelimetonta koodia voidaan käynnistää monilla eri tavoilla, myös HTTP-pyynnöillä. HTTP-käynnistimillä voit lisätä releen ohjaukseen manuaalisen ohituksen, jonka avulla joku voi kytkeä releen päälle tai pois päältä verkkopyynnöllä.

Tässä tehtävässä sinun on lisättävä Functions App -sovellukseesi kaksi HTTP-käynnistintä, joilla rele kytketään päälle ja pois päältä. Hyödynnä tällä oppitunnilla oppimaasi komentojen lähettämisestä laitteelle.

Vinkkejä:

* Voit lisätä HTTP-käynnistimen olemassa olevaan Functions App -sovellukseesi seuraavalla komennolla:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Korvaa `<trigger name>` HTTP-käynnistimen nimellä. Käytä esimerkiksi nimeä `relay_on` ja `relay_off`

* HTTP-käynnistimillä voi olla käyttöoikeuksien hallinta. Oletusarvoisesti niiden suorittamiseen vaaditaan funktiokohtainen API-avain, joka välitetään URL-osoitteessa. Tässä tehtävässä voit poistaa tämän rajoituksen, jotta kuka tahansa voi suorittaa funktion. Tee tämä päivittämällä HTTP-käynnistimien `authLevel` asetus `function.json` -tiedostossa seuraavaksi:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Lue lisää tästä käyttöoikeuksien hallinnasta [Function access keys -dokumentaatiosta](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP-käynnistimet tukevat oletusarvoisesti GET- ja POST-pyyntöjä. Tämä tarkoittaa, että voit kutsua niitä verkkoselaimella – verkkoselaimet tekevät GET-pyyntöjä.

    Kun suoritat Functions App -sovelluksesi paikallisesti, näet käynnistimen URL-osoitteen:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Liitä URL-osoite selaimeesi ja paina `return`, tai `Ctrl+click` (`Cmd+click` macOS:ssä) VS Coden pääteikkunassa olevaa linkkiä avataksesi sen oletusselaimessasi. Tämä suorittaa käynnistimen.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Kun otat Functions App -sovelluksen käyttöön, HTTP-käynnistimen URL-osoite on:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    jossa `<functions app name>` on Functions App -sovelluksesi nimi ja `<trigger name>` on käynnistimesi nimi.

## Arviointiperusteet

| Kriteerit | Erinomainen | Riittävä | Parannettavaa |
| -------- | --------- | -------- | ----------------- |
| HTTP-käynnistimien luominen | Loi kaksi käynnistintä, joilla rele kytketään päälle ja pois päältä, ja antoi niille sopivat nimet | Loi yhden käynnistimen ja antoi sille sopivan nimen | Ei pystynyt luomaan yhtään käynnistintä |
| Releen ohjaaminen HTTP-käynnistimillä | Pystyi yhdistämään molemmat käynnistimet IoT Hubiin ja ohjaamaan relettä asianmukaisesti | Pystyi yhdistämään yhden käynnistimen IoT Hubiin ja ohjaamaan relettä asianmukaisesti | Ei pystynyt yhdistämään käynnistimiä IoT Hubiin |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->