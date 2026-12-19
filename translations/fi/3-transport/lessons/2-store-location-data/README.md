# Sijaintitietojen tallentaminen

![Tämän oppitunnin havainnollistava muistiinpano](../../../../../translated_images/fi/lesson-12.ca7f53039712a3ec.webp)

> Havainnollistava muistiinpano: [Nitya Narasimhan](https://github.com/nitya). Suurenna kuva napsauttamalla sitä.

## Ennakkovisa

[Ennakkovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## Johdanto

Edellisellä oppitunnilla opit käyttämään GPS-anturia sijaintitietojen tallentamiseen. Jotta näitä tietoja voidaan käyttää ruokaa kuljettavan kuorma-auton sijainnin ja matkan visualisointiin, ne on lähetettävä pilvessä olevaan IoT-palveluun ja tallennettava jonnekin.

Tällä oppitunnilla opit eri tavoista tallentaa IoT-tietoja sekä tallentamaan IoT-palvelusi tietoja palvelimettomalla koodilla.

Tällä oppitunnilla käsittelemme seuraavia aiheita:

* [Rakenteiset ja rakenteettomat tiedot](#structured-and-unstructured-data)
* [GPS-tietojen lähettäminen IoT Hubiin](#send-gps-data-to-an-iot-hub)
* [Kuuman, lämpimän ja kylmän polun tiedot](#hot-warm-and-cold-paths)
* [GPS-tapahtumien käsittely palvelimettomalla koodilla](#handle-gps-events-using-serverless-code)
* [Azure-tallennustilit](#azure-storage-accounts)
* [Palvelimettoman koodin yhdistäminen tallennustilaan](#connect-your-serverless-code-to-storage)

## Rakenteiset ja rakenteettomat tiedot

Tietokonejärjestelmät käsittelevät tietoja, joita on monenmuotoisia ja -kokoisia. Tiedot voivat vaihdella yksittäisistä numeroista suuriin tekstimääriin, videoihin ja kuviin sekä IoT-tietoihin. Tiedot voidaan yleensä jakaa kahteen luokkaan: *rakenteisiin* tietoihin ja *rakenteettomiin* tietoihin.

* **Rakenteiset tiedot** ovat tietoja, joilla on tarkasti määritelty ja muuttumaton rakenne ja jotka vastaavat yleensä suhteisiin perustuvia tietotauluja. Esimerkki tällaisista tiedoista ovat henkilön tiedot, kuten nimi, syntymäaika ja osoite.

* **Rakenteettomat tiedot** ovat tietoja, joilla ei ole tarkasti määriteltyä ja muuttumatonta rakennetta. Niihin kuuluvat myös tiedot, joiden rakenne voi muuttua usein. Esimerkkejä ovat asiakirjat, kuten tekstiasiakirjat tai laskentataulukot.

✅ Selvitä: Keksitkö muita esimerkkejä rakenteisista ja rakenteettomista tiedoista?

> 💁 On olemassa myös puolirakenteisia tietoja, jotka ovat rakenteisia mutta eivät sovi kiinteisiin tietotauluihin

IoT-tietoja pidetään yleensä rakenteettomina tietoina.

Kuvittele lisääväsi IoT-laitteita suuren kaupallisen maatilan ajoneuvokalustoon. Haluat ehkä käyttää eri ajoneuvotyypeissä erilaisia laitteita. Esimerkiksi:

* Traktoreiden kaltaisissa maatalousajoneuvoissa tarvitset GPS-tietoja varmistaaksesi, että ne työskentelevät oikeilla pelloilla
* Ruokaa varastoihin kuljettavissa kuorma-autoissa tarvitset GPS-tietojen lisäksi nopeus- ja kiihtyvyystietoja varmistaaksesi, että kuljettaja ajaa turvallisesti, sekä kuljettajan tunnisteen ja työvuoron alku- ja/lopputiedot, jotta voidaan varmistaa paikallisten työaikalakien noudattaminen
* Kylmäkuljetusautoissa tarvitset myös lämpötilatietoja varmistaaksesi, ettei ruoka lämpene tai kylmene liikaa ja pilaannu kuljetuksen aikana

Nämä tiedot voivat muuttua jatkuvasti. Jos IoT-laite on esimerkiksi kuorma-auton ohjaamossa, sen lähettämät tiedot voivat muuttua perävaunun vaihtuessa: esimerkiksi lämpötilatietoja lähetetään vain silloin, kun käytössä on kylmäperävaunu.

✅ Mitä muita IoT-tietoja voitaisiin kerätä? Mieti, millaisia kuormia kuorma-autot voivat kuljettaa, sekä huoltotietoja.

Tiedot vaihtelevat ajoneuvosta toiseen, mutta kaikki lähetetään samaan IoT-palveluun käsiteltäviksi. IoT-palvelun on pystyttävä käsittelemään näitä rakenteettomia tietoja ja tallentamaan ne niin, että niitä voi hakea tai analysoida, vaikka niiden rakenteet vaihtelevat.

### SQL- ja NoSQL-tallennus

Tietokannat ovat palveluita, joiden avulla voit tallentaa ja hakea tietoja. Tietokantoja on kahdenlaisia: SQL- ja NoSQL-tietokantoja.

#### SQL-tietokannat

Ensimmäiset tietokannat olivat relaatiotietokannan hallintajärjestelmiä (RDBMS), eli relaatiotietokantoja. Niitä kutsutaan myös SQL-tietokannoiksi niiden kanssa käytettävän kyselykielen nimen mukaan: Structured Query Language (SQL) , jolla tietoja lisätään, poistetaan, päivitetään tai haetaan. Nämä tietokannat koostuvat skeemasta eli tarkasti määritellyistä tietotauluista, jotka muistuttavat laskentataulukkoa. Jokaisessa taulussa on useita nimettyjä sarakkeita. Kun lisäät tietoja, lisäät tauluun rivin ja asetat arvot kuhunkin sarakkeeseen. Näin tiedot pysyvät hyvin jäykässä rakenteessa. Sarakkeita voi jättää tyhjiksi, mutta jos haluat lisätä uuden sarakkeen, se täytyy tehdä tietokantaan ja täyttää arvot olemassa oleville riveille. Nämä tietokannat ovat relationaalisia, sillä yksi taulu voi olla suhteessa toiseen tauluun.

![Relaatiotietokanta, jossa Käyttäjät-taulun ID liittyy Ostokset-taulun käyttäjätunnussarakkeeseen ja Tuotteet-taulun ID liittyy Ostokset-taulun tuotetunnukseen](../../../../../translated_images/fi/sql-database.be160f12bfccefd3.webp)

Jos esimerkiksi tallensit käyttäjien henkilötietoja tauluun, jokaisella käyttäjällä olisi jonkinlainen yksilöllinen sisäinen tunniste, jota käytetään rivillä, jolla ovat käyttäjän nimi ja osoite. Jos haluaisit sitten tallentaa käyttäjästä muita tietoja, kuten ostokset, toiseen tauluun, uudessa taulussa olisi sarake käyttäjän tunnisteelle. Kun haet käyttäjän tiedot, voit hakea tunnisteen avulla henkilötiedot yhdestä taulusta ja ostokset toisesta.

SQL-tietokannat sopivat erinomaisesti rakenteisten tietojen tallentamiseen ja tilanteisiin, joissa haluat varmistaa, että tiedot vastaavat skeemaa.

✅ Jos et ole käyttänyt SQL:ää aiemmin, lue siitä hetki [Wikipedian SQL-sivulta](https://wikipedia.org/wiki/SQL).

Tunnettuja SQL-tietokantoja ovat Microsoft SQL Server, MySQL ja PostgreSQL.

✅ Selvitä: Tutustu joihinkin näistä SQL-tietokannoista ja niiden ominaisuuksiin.

#### NoSQL-tietokannat

NoSQL-tietokantoja kutsutaan NoSQL-tietokannoiksi, koska niillä ei ole SQL-tietokantojen kaltaista jäykkää rakennetta. Niitä kutsutaan myös dokumenttitietokannoiksi, koska niihin voi tallentaa rakenteettomia tietoja, kuten asiakirjoja.

> 💁 Nimestään huolimatta joissakin NoSQL-tietokannoissa tietoja voi hakea SQL:llä.

![NoSQL-tietokannan kansioissa olevia dokumentteja](../../../../../translated_images/fi/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL-tietokannoilla ei ole ennalta määritettyä skeemaa, joka rajoittaisi tietojen tallennustapaa. Sen sijaan niihin voi lisätä mitä tahansa rakenteettomia tietoja, yleensä JSON-dokumentteina. Dokumentteja voi järjestää kansioihin samaan tapaan kuin tietokoneen tiedostoja. Dokumenteissa voi olla eri kenttiä. Jos esimerkiksi tallentaisit maatilan ajoneuvoista IoT-tietoja, joissakin dokumenteissa voisi olla kiihtyvyysmittarin ja nopeuden kentät ja toisissa perävaunun lämpötilakentät. Jos lisäisit uuden kuorma-autotyypin, jossa olisi esimerkiksi sisäänrakennetut vaa'at kuljetettujen tuotteiden painon seurantaan, IoT-laite voisi lisätä tämän uuden kentän ja se voitaisiin tallentaa ilman tietokantaan tehtäviä muutoksia.

Tunnettuja NoSQL-tietokantoja ovat Azure CosmosDB, MongoDB ja CouchDB.

✅ Selvitä: Tutustu joihinkin näistä NoSQL-tietokannoista ja niiden ominaisuuksiin.

Tällä oppitunnilla käytät NoSQL-tallennusta IoT-tietojen tallentamiseen.

## GPS-tietojen lähettäminen IoT Hubiin

Edellisellä oppitunnilla keräsit GPS-tietoja IoT-laitteeseesi yhdistetyllä GPS-anturilla. Jotta voisit tallentaa nämä IoT-tiedot pilveen, sinun on lähetettävä ne IoT-palveluun. Käytät jälleen Azure IoT Hubia, samaa IoT-pilvipalvelua, jota käytit edellisessä projektissa.

![GPS-telemetriatietojen lähettäminen IoT-laitteesta IoT Hubiin](../../../../../translated_images/fi/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### Tehtävä – GPS-tietojen lähettäminen IoT Hubiin

1. Luo uusi IoT Hub maksuttomalla tasolla.

    > ⚠️ Voit tarvittaessa katsoa [ohjeet IoT Hubin luomiseen projektin 2 oppitunnilla 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) .

    Muista luoda uusi resurssiryhmä. Nimeä uusi resurssiryhmä `gps-sensor`, ja anna uudelle IoT Hubille yksilöllinen nimi, joka perustuu nimeen `gps-sensor`, esimerkiksi `gps-sensor-<your name>`.

    > 💁 Jos sinulla on vielä edellisen projektin IoT Hub käytössä, voit käyttää sitä uudelleen. Muista käyttää tämän IoT Hubin nimeä ja sen resurssiryhmää, kun luot muita palveluita.

1. Lisää IoT Hubiin uusi laite. Anna laitteelle nimeksi `gps-sensor`. Hae laitteen yhteysmerkkijono.

1. Päivitä laitteen koodi lähettämään GPS-tiedot uuteen IoT Hubiin edellisessä vaiheessa haetun laitteen yhteysmerkkijonon avulla.

    > ⚠️ Voit tarvittaessa katsoa [ohjeet laitteen yhdistämiseen IoT Hubiin projektin 2 oppitunnilla 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) .

1. Lähetä GPS-tiedot JSON-muodossa seuraavan muotoisina:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. Lähetä GPS-tietoja kerran minuutissa, jotta päivittäinen viestikiintiösi ei kulu loppuun.

Jos käytät Wio Terminalia, muista lisätä kaikki tarvittavat kirjastot ja asettaa aika NTP-palvelimen avulla. Koodisi on myös varmistettava, että kaikki tiedot on luettu sarjaportista ennen GPS-sijainnin lähettämistä. Käytä tähän edellisen oppitunnin koodia. Rakenna JSON-dokumentti seuraavalla koodilla:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

Jos käytät virtuaalista IoT-laitetta, muista asentaa kaikki tarvittavat kirjastot virtuaaliympäristössä.

Käytä sekä Raspberry Pi- että virtuaalisen IoT-laitteen kanssa edellisen oppitunnin koodia leveys- ja pituusasteiden hakemiseen ja lähetä ne sitten oikeassa JSON-muodossa seuraavalla koodilla:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 Löydät tämän koodin kansiosta [koodi/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [koodi/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) tai [koodi/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

Suorita laitteesi koodi ja varmista, että viestejä saapuu IoT Hubiin käyttämällä `az iot hub monitor-events` CLI-komentoa.

## Kuuman, lämpimän ja kylmän polun tiedot

IoT-laitteesta pilveen virtaavia tietoja ei aina käsitellä reaaliajassa. Osa tiedoista vaatii reaaliaikaisen käsittelyn, osa voidaan käsitellä hetken kuluttua ja osa huomattavasti myöhemmin. Tietojen virtaamista eri palveluihin, jotka käsittelevät niitä eri ajankohtina, kutsutaan kuumaksi, lämpimäksi ja kylmäksi poluksi.

### Kuuma polku

Kuuma polku tarkoittaa tietoja, jotka on käsiteltävä reaaliajassa tai lähes reaaliajassa. Kuuman polun tietoja käytetään hälytyksiin, kuten ilmoituksiin ajoneuvon lähestymisestä varikkoa tai liian korkeasta lämpötilasta kylmäkuljetusautossa.

Kuuman polun tietojen käsittelyssä koodisi reagoi tapahtumiin heti, kun pilvipalvelusi vastaanottavat ne.

### Lämmin polku

Lämmin polku tarkoittaa tietoja, jotka voidaan käsitellä hetken kuluttua niiden vastaanottamisesta, esimerkiksi raportointia tai lyhyen aikavälin analytiikkaa varten. Lämpimän polun tietoja käytettäisiin esimerkiksi päivittäisiin raportteihin ajoneuvojen ajokilometreistä edellisenä päivänä kerättyjen tietojen pohjalta.

Lämpimän polun tiedot tallennetaan pilvipalveluun niiden vastaanottamisen jälkeen johonkin nopeasti käytettävissä olevaan tallennustilaan.

### Kylmä polku

Kylmä polku tarkoittaa historiatietoja, joita säilytetään pitkään ja käsitellään tarpeen mukaan. Kylmän polun avulla voit esimerkiksi laatia ajoneuvojen vuotuisia kilometriraportteja tai analysoida reittejä polttoainekustannuksia pienentävän optimaalisen reitin löytämiseksi.

Kylmän polun tiedot tallennetaan tietovarastoihin eli tietokantoihin, jotka on suunniteltu suurten tietomäärien tallentamiseen. Tiedot eivät muutu, ja niitä voidaan hakea nopeasti ja helposti. Pilvisovelluksessasi olisi tavallisesti säännöllisesti suoritettava tehtävä, joka siirtäisi tietoja lämpimän polun tallennustilasta tietovarastoon samaan aikaan joka päivä, viikko tai kuukausi.

✅ Mieti näillä oppitunneilla tähän mennessä keräämiäsi tietoja. Kuuluvatko ne kuumaan, lämpimään vai kylmään polkuun?

## GPS-tapahtumien käsittely palvelimettomalla koodilla

Kun tietoja virtaa IoT Hubiin, voit kirjoittaa palvelimetonta koodia, joka kuuntelee Event Hub -yhteensopivaan päätepisteeseen julkaistuja tapahtumia. Tämä on lämmin polku: tiedot tallennetaan ja niitä käytetään seuraavalla oppitunnilla matkaraportointiin.

![GPS-telemetriatietojen lähettäminen IoT-laitteesta IoT Hubiin ja sieltä Azure Functionsiin tapahtumakeskuksen käynnistimen kautta](../../../../../translated_images/fi/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### Tehtävä – GPS-tapahtumien käsittely palvelimettomalla koodilla

1. Luo Azure Functions -sovellus Azure Functions CLI:n avulla. Käytä Python-ympäristöä ja luo sovellus kansioon nimeltä `gps-trigger`, ja käytä samaa nimeä Functions App -projektin nimenä. Luo sovellusta varten virtuaaliympäristö.

    > ⚠️ Voit tarvittaessa katsoa [ohjeet Azure Functions -projektin luomiseen projektin 2 oppitunnilla 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) .

1. Lisää IoT Hubin tapahtumakäynnistin, joka käyttää IoT Hubin Event Hub -yhteensopivaa päätepistettä.

    > ⚠️ Voit tarvittaessa katsoa [ohjeet IoT Hubin tapahtumakäynnistimen luomiseen projektin 2 oppitunnilla 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) .

1. Aseta Event Hub -yhteensopivan päätepisteen yhteysmerkkijono tiedostoon `local.settings.json` ja käytä kyseisen merkinnän avainta tiedostossa `function.json` .

1. Käytä Azurite-sovellusta paikallisena tallennustilan emulaattorina

1. Suorita Functions-sovellus ja varmista, että se vastaanottaa tapahtumia GPS-laitteeltasi. Varmista, että IoT-laitteesi on myös käynnissä ja lähettää GPS-tietoja.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure-tallennustilit

![Azure Storage -logo](../../../../../translated_images/fi/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage -tallennustili on yleiskäyttöinen tallennuspalvelu, johon voi tallentaa tietoja monella eri tavalla. Voit tallentaa tietoja blob-objekteina, jonoihin, taulukoihin tai tiedostoina – kaikkia näitä samanaikaisesti.

### Blob-tallennus

Sana *Blob* tarkoittaa suuria binäärikohteita, mutta siitä on tullut yleisnimitys kaikenlaiselle rakenteettomalle datalle. Blob-tallennukseen voi tallentaa mitä tahansa dataa: IoT-dataa sisältävistä JSON-asiakirjoista kuva- ja videotiedostoihin. Blob-tallennuksessa data tallennetaan *säilöihin*, eli nimettyihin säiliöihin, joihin voit tallentaa tietoja. Tämä muistuttaa relaatiotietokannan taulukoita. Säilöissä voi olla yksi tai useampi kansio blob-objektien tallentamiseen, ja kussakin kansiossa voi olla muita kansioita samalla tavoin kuin tiedostot tallennetaan tietokoneen kiintolevylle.

Tässä oppitunnissa käytät blob-tallennusta IoT-datan tallentamiseen.

✅ Tutki aihetta: tutustu [Azure Blob Storageen](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### Taulukkotallennus

Taulukkotallennuksen avulla voit tallentaa puolistrukturoitua dataa. Taulukkotallennus on itse asiassa NoSQL-tietokanta, joten taulukoita ei tarvitse määritellä etukäteen. Se on kuitenkin suunniteltu tallentamaan dataa yhteen tai useampaan taulukkoon, joissa kullakin rivillä on yksilöllinen avain.

✅ Tutki aihetta: tutustu [Azure Table Storageen](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### Jonotallennus

Jonotallennuksen avulla voit tallentaa jonoon enintään 64 kt:n kokoisia viestejä. Voit lisätä viestejä jonon loppuun ja lukea niitä jonon alusta. Viestit säilyvät jonossa niin kauan kuin tallennustilaa riittää, joten niitä voidaan säilyttää pitkään ja lukea myöhemmin tarpeen mukaan. Jos esimerkiksi haluaisit suorittaa kuukausittaisen työn GPS-datan käsittelemiseksi, voisit lisätä dataa jonoon joka päivä kuukauden ajan ja käsitellä kuun lopussa kaikki jonossa olevat viestit.

✅ Tutki aihetta: tutustu [Azure Queue Storageen](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### Tiedostotallennus

Tiedostotallennuksessa tiedostoja tallennetaan pilveen, ja mikä tahansa sovellus tai laite voi muodostaa yhteyden alan standardiprotokollien avulla. Voit kirjoittaa tiedostoja tiedostotallennukseen ja liittää sen sitten asemaksi PC- tai Mac-tietokoneeseesi.

✅ Tutki aihetta: tutustu [Azure File Storageen](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## Yhdistä palvelimeton koodisi tallennustilaan

Funktiosovelluksesi on nyt yhdistettävä blob-tallennukseen, jotta IoT Hubista tulevat viestit voidaan tallentaa. Tämän voi tehdä kahdella tavalla:

* Yhdistä funktiokoodissa blob-tallennukseen blob-tallennuksen Python SDK:n avulla ja kirjoita data blob-objekteiksi
* Määritä tulosteen funktiosidonta sitomaan funktion palautusarvo blob-tallennukseen, jolloin blob tallennetaan automaattisesti

Tässä oppitunnissa käytät Python SDK:ta tutkiaksesi, miten blob-tallennusta käytetään.

![GPS-telemetrian lähettäminen IoT-laitteesta IoT Hubiin, sieltä Azure Functionsiin tapahtumakeskuksen käynnistimen kautta ja sen tallentaminen blob-tallennukseen](../../../../../translated_images/fi/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

Data tallennetaan JSON-blob-objektina seuraavassa muodossa:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### Tehtävä – yhdistä palvelimeton koodisi tallennustilaan

1. Luo Azure-tallennustili. Anna sille esimerkiksi tällainen nimi: `gps<your name>`.

    > ⚠️ Voit tarvittaessa katsoa [tallennustilin luontiohjeet projektin 2 oppitunnilta 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  .

    Jos sinulla on yhä tallennustili edellisestä projektista, voit käyttää sitä uudelleen.

    > 💁 Voit käyttää samaa tallennustiliä Azure Functions -sovelluksen käyttöönottoon myöhemmin tässä oppitunnissa.

1. Suorita seuraava komento saadaksesi tallennustilin yhteysmerkkijonon:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    Korvaa `<storage_name>` edellisessä vaiheessa luomasi tallennustilin nimellä.

1. Lisää uusi merkintä `local.settings.json` tiedostoon tallennustilin yhteysmerkkijonoa varten käyttämällä edellisessä vaiheessa saamaasi arvoa. Anna merkinnälle nimeksi `STORAGE_CONNECTION_STRING`

1. Lisää seuraava `requirements.txt` tiedostoon asentaaksesi Azuren tallennukseen tarvittavat Pip-paketit:

    ```sh
    azure-storage-blob
    ```

    Asenna tämän tiedoston paketit virtuaaliympäristöösi.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Lisää `__init__.py` tiedostoon `iot-hub-trigger`, seuraavat import-lauseet:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    Moduulia `json` käytetään JSON-tietojen lukemiseen ja kirjoittamiseen, moduulia `os` käytetään yhteysmerkkijonon lukemiseen ja moduulia `uuid` käytetään GPS-lukeman yksilöllisen tunnuksen luomiseen.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. Lisää `main` metodia ennen seuraava apufunktio:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Pythonin blob SDK:ssa ei ole apumetodia säilön luomiseen silloin, kun sitä ei vielä ole olemassa. Tämä koodi lataa yhteysmerkkijonon `local.settings.json` tiedostosta (tai pilveen käyttöönoton jälkeen sovellusasetuksista), minkä jälkeen se luo `BlobServiceClient` luokan blob-tallennustilin käyttämiseen. Sitten se käy läpi kaikki blob-tallennustilin säilöt ja etsii säilöä, jolla on annettu nimi. Jos säilö löytyy, se palauttaa `ContainerClient` luokan, jonka avulla säilöön voi luoda blob-objekteja. Jos säilöä ei löydy, se luodaan ja uuden säilön asiakas palautetaan.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. Toisin kuin maankosteuden käsittelyssä, tässä koodissa haluamme tallentaa jokaisen tapahtuman. Lisää siksi seuraava koodi `for event in events:` silmukan sisään `main` funktiossa `logging` lauseen alle:

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    Tämä koodi hakee laitteen tunnuksen tapahtuman metatiedoista ja luo sen avulla blobin nimen. Blob-objekteja voi tallentaa kansioihin, ja laitteen tunnusta käytetään kansion nimenä, joten jokaisen laitteen kaikki GPS-tapahtumat ovat yhdessä kansiossa. Blobin nimi muodostuu tästä kansiosta ja asiakirjan nimestä, joiden välissä on vinoviiva Linuxin ja macOS:n polkujen tapaan (ja myös Windowsissa, vaikka Windows käyttää kenoviivoja). Asiakirjan nimi on Pythonin `uuid` moduulin avulla luotu yksilöllinen tunnus, ja tiedostotyyppi on `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. Lisää seuraava koodi tämän alle:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    Tämä koodi hakee säilön asiakasolion käyttämällä `get_or_create_container` apuluokkaa ja hakee sitten blobin nimen avulla blob-asiakasolion. Nämä blob-asiakasoliot voivat viitata olemassa oleviin blobeihin tai, kuten tässä tapauksessa, uuteen blobiin.

1. Lisää seuraava koodi tämän jälkeen:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    Tämä muodostaa blobin sisällön, joka kirjoitetaan blob-tallennukseen. Se on JSON-asiakirja, joka sisältää laitteen tunnuksen, ajan, jolloin telemetria lähetettiin IoT Hubiin, sekä telemetriasta saadut GPS-koordinaatit.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. Lisää seuraava tämän koodin alle:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    Tämä koodi kirjaa lokiin, että blob ollaan kirjoittamassa, ja tallentaa sen tiedot. Sen jälkeen se lataa blobin sisällön uuden blobin sisällöksi.

1. Suorita Functions-sovellus. Tulosteessa näkyy, kun kunkin GPS-tapahtuman blob tallennetaan:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 Varmista, ettet suorita IoT Hubin tapahtumavalvontaa samaan aikaan.

> 💁 Löydät tämän koodin kansiosta [koodi/funktiot](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### Tehtävä – varmista ladatut blobit

1. Voit tarkastella luotuja blobeja joko työkalulla [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), joka on maksuton tallennustilien tarkasteluun ja hallintaan tarkoitettu työkalu, tai komentoriviltä.

    1. Komentorivin käyttöä varten tarvitset ensin tilin avaimen. Suorita seuraava komento saadaksesi avaimen:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        Korvaa `<storage_name>` tallennustilin nimellä.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        Korvaa `<storage_name>` tallennustilin nimellä ja `<key1>` arvolla `key1` , jonka kopioit edellisessä vaiheessa.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. Lataa yksi blobeista seuraavalla komennolla:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        Korvaa `<storage_name>` tallennustilin nimellä ja `<key1>` arvolla `key1` , jonka kopioit aiemmassa vaiheessa.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### Tehtävä – ota Functions-sovelluksesi käyttöön pilvessä

Nyt kun Function-sovelluksesi toimii, voit ottaa sen käyttöön pilvessä.

1. Luo uusi Azure Functions -sovellus käyttämällä aiemmin luomaasi tallennustiliä. Anna sille esimerkiksi nimeksi `gps-sensor-` ja lisää nimen loppuun yksilöllinen tunniste, kuten satunnaisia sanoja tai oma nimesi.

    > ⚠️ Voit tarvittaessa katsoa [Functions-sovelluksen luontiohjeet projektin 2 oppitunnilta 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) .

1. Lataa `IOT_HUB_CONNECTION_STRING` ja `STORAGE_CONNECTION_STRING` arvot sovellusasetuksiin

    > ⚠️ Voit tarvittaessa katsoa [sovellusasetusten latausohjeet projektin 2 oppitunnilta 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) .

1. Ota paikallinen Functions-sovelluksesi käyttöön pilvessä.

    > ⚠️ Voit tarvittaessa katsoa [Functions-sovelluksen käyttöönottamisohjeet projektin 2 oppitunnilta 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) .

---

## 🚀 Haaste

GPS-data ei ole täysin tarkkaa, ja havaitut sijainnit voivat poiketa todellisista sijainneista useita metrejä tai enemmänkin, erityisesti tunneleissa ja korkeiden rakennusten alueilla.

Mieti, miten satelliittinavigointi voisi ratkaista tämän ongelman. Mitä dataa navigaattorillasi on, jotta se voisi ennustaa sijaintisi tarkemmin?

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## Kertaus ja itseopiskelu

* Lue rakenteisesta datasta Wikipedian [Data model -sivulta](https://wikipedia.org/wiki/Data_model)
* Lue puolistrukturoidusta datasta Wikipedian [Semi-structured data -sivulta](https://wikipedia.org/wiki/Semi-structured_data)
* Lue rakenteettomasta datasta Wikipedian [Unstructured data -sivulta](https://wikipedia.org/wiki/Unstructured_data)
* Lue lisää Azure Storage -palvelusta ja eri tallennustyypeistä [Azure Storage -dokumentaatiosta](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## Tehtävä

[Tutki funktiosidontoja](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->