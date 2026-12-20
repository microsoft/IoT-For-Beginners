# Geoaidat

![Tämän oppitunnin yleiskatsaus sketchnote-muodossa](../../../../../translated_images/fi/lesson-14.63980c5150ae3c15.webp)

> Sketchnote-kuvan teki [Nitya Narasimhan](https://github.com/nitya). Suurenna kuva napsauttamalla sitä.

Tässä videossa esitellään geoaidat ja niiden käyttö Azure Mapsissa. Näitä aiheita käsitellään tässä oppitunnissa:

[![Geoaidat Azure Mapsin avulla – Microsoft Developer IoT -ohjelma](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Katso video napsauttamalla yllä olevaa kuvaa

## Oppituntia edeltävä tietovisa

[Oppituntia edeltävä tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Johdanto

Kolmen edellisen oppitunnin aikana olet käyttänyt IoT:tä maatilaltasi käsittelykeskukseen tuotteitasi kuljettavien kuorma-autojen sijainnin selvittämiseen. Olet tallentanut GPS-tietoja pilveen ja visualisoinut ne kartalla. Seuraava askel toimitusketjusi tehostamisessa on saada ilmoitus, kun kuorma-auto on saapumassa käsittelykeskukseen. Näin purkamiseen tarvittava henkilöstö voi valmistautua trukkien ja muiden laitteiden kanssa heti ajoneuvon saapuessa. Tällä tavoin kuorma-auto voidaan purkaa nopeasti, eikä sinun tarvitse maksaa kuorma-autosta ja kuljettajasta, jotka joutuvat odottamaan.

Tässä oppitunnissa tutustut geoaidoihin eli määriteltyihin maantieteellisiin alueisiin, kuten alueeseen, joka sijaitsee enintään kahden minuutin ajomatkan päässä käsittelykeskuksesta. Opit myös tarkistamaan, ovatko GPS-koordinaatit geoaidan sisä- vai ulkopuolella, jotta voit selvittää, onko GPS-anturi saapunut alueelle tai poistunut sieltä.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [Mitä geoaidat ovat](#what-are-geofences)
* [Geoaidan määrittäminen](#defining-a-geofence)
* [Pisteiden tarkistaminen geoaidan suhteen](#testing-points-against-a-geofence)
* [Geoaidan käyttäminen palvelimettomassa koodissa](#use-geofences-from-serverless-code)

> 🗑 Tämä on projektin viimeinen oppitunti. Muista siis oppitunnin ja tehtävän suorittamisen jälkeen poistaa pilvipalvelusi. Tarvitset palveluita tehtävän suorittamiseen, joten varmista, että teet sen ensin.
>
> Katso tarvittaessa ohjeet siitä, miten tämä tehdään, oppaasta [projektin siivoaminen](../../../clean-up.md) .

## Mitä geoaidat ovat

Geoaidalla tarkoitetaan todellisen maantieteellisen alueen ympärille määritettyä virtuaalista rajaa. Geoaidat voivat olla ympyröitä, jotka määritetään pisteen ja säteen avulla (esimerkiksi rakennuksen ympärillä oleva 100 metrin levyinen ympyrä), tai monikulmioita, jotka kattavat esimerkiksi koulun piha-alueen, kaupungin rajat tai yliopiston tai toimistokampuksen.

![Esimerkkejä geoaidoista: ympyränmuotoinen geoaidata Microsoftin yrityskaupan ympärillä ja monikulmiogeoaidata Microsoftin läntisen kampuksen ympärillä](../../../../../translated_images/fi/geofence-examples.172fbc534665769f.webp)

> 💁 Olet ehkä jo käyttänyt geoaidat tietämättäsi. Jos olet asettanut sijaintiin perustuvan muistutuksen iOS:n Muistutukset-apissa tai Google Keepissä, olet käyttänyt geoaidan. Nämä sovellukset määrittävät geoaidan annetun sijainnin ympärille ja ilmoittavat, kun puhelimesi saapuu geoaidan sisäpuolelle.

On monia syitä, miksi haluaisit tietää, onko ajoneuvo geoaidan sisä- vai ulkopuolella:

* Valmistautuminen lastin purkamiseen – ilmoitus ajoneuvon saapumisesta paikalle antaa henkilöstölle mahdollisuuden valmistautua purkamaan kuorma, mikä lyhentää ajoneuvon odotusaikaa. Näin kuljettaja voi tehdä useampia toimituksia päivässä ja odottaa vähemmän.
* Verosäännösten noudattaminen – joissakin maissa, kuten Uudessa-Seelannissa, dieselajoneuvoilta peritään maantieveroa ajoneuvon painon perusteella vain yleisillä teillä ajettaessa. Geoaidoilla voidaan seurata yleisillä teillä ajettuja kilometrejä yksityisteillä, kuten maatiloilla tai hakkuualueilla, ajettujen kilometrien sijaan.
* Varkauksien valvonta – jos ajoneuvon pitäisi pysyä tietyllä alueella, kuten maatilalla, mutta se poistuu geoaidan alueelta, se on saatettu varastaa.
* Sijaintisääntöjen noudattaminen – jotkin työmaan, maatilan tai tehtaan alueet voivat olla kiellettyjä tietyiltä ajoneuvoilta. Esimerkiksi keinolannoitteita ja torjunta-aineita kuljettavat ajoneuvot voidaan pitää poissa luomutuotteita kasvattavilta pelloilta. Jos ajoneuvo saapuu geoaidan rajaamalle alueelle, se rikkoo sääntöjä, ja kuljettajalle voidaan ilmoittaa asiasta.

✅ Keksitkö muita geoaidan käyttötapoja?

Azure Maps -palvelussa, jota käytit edellisellä oppitunnilla GPS-tietojen visualisointiin, voit määrittää geoaidat ja tarkistaa, onko piste niiden sisä- vai ulkopuolella.

## Geoaidan määrittäminen

Geoaidat määritetään GeoJSON-muodossa samaan tapaan kuin edellisellä oppitunnilla karttaan lisätyt pisteet. Tässä tapauksessa kyseessä ei ole `FeatureCollection` koostuva `Point` vaan `FeatureCollection` sisältävä `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Monikulmion kukin piste määritetään pituus- ja leveysasteparina taulukossa. Nämä pisteet ovat taulukossa, joka asetetaan arvoksi `coordinates`Edellisen oppitunnin `Point` kohteessa `coordinates` oli taulukko, joka sisälsi kaksi arvoa, leveys- ja pituusasteen, kun taas `Polygon` se on taulukkojen taulukko, joka sisältää kaksi arvoa: pituus- ja leveysasteen.

> 💁 Muista, että GeoJSON käyttää pisteissä `longitude, latitude` -arvoja, ei `latitude, longitude`

Monikulmion koordinaattitaulukossa on aina yksi alkio enemmän kuin monikulmiossa on pisteitä. Viimeinen alkio on sama kuin ensimmäinen, jolloin monikulmio sulkeutuu. Esimerkiksi suorakulmiossa olisi viisi pistettä.

![Suorakulmio koordinaatteineen](../../../../../translated_images/fi/polygon-points.302193da381cb415.webp)

Yllä olevassa kuvassa on suorakulmio. Monikulmion koordinaatit alkavat vasemmasta yläkulmasta kohdasta 47,-122, siirtyvät sitten oikealle kohtaan 47,-121, alas kohtaan 46,-121, vasemmalle kohtaan 46,-122 ja lopuksi takaisin ylös aloituspisteeseen 47,-122. Näin monikulmiossa on viisi pistettä: vasen yläkulma, oikea yläkulma, oikea alakulma, vasen alakulma ja lopuksi vasen yläkulma monikulmion sulkemiseksi.

✅ Kokeile luoda GeoJSON-monikulmio kotisi tai koulusi ympärille. Käytä esimerkiksi työkalua [GeoJSON.io](https://geojson.io/).

### Tehtävä – geoaidan määrittäminen

Jotta voit käyttää geoaidan Azure Mapsissa, se täytyy ensin ladata Azure Maps -tilillesi. Lataamisen jälkeen saat yksilöllisen tunnuksen, jonka avulla voit tarkistaa pisteen geoaidan suhteen. Geoaidan lataamiseen Azure Mapsiin tarvitaan Mapsin verkkosovellusliittymää. Voit kutsua Azure Mapsin verkkosovellusliittymää työkalulla nimeltä [curl](https://curl.se).

> 🎓 Curl on komentorivityökalu, jolla lähetetään pyyntöjä verkkopäätepisteisiin

1. Jos käytät Linuxia, macOS:ää tai Windows 10:n uudempaa versiota, curl on luultavasti jo asennettu. Tarkista asia suorittamalla seuraava komento päätteessä tai komentorivillä:

    ```sh
    curl --version
    ```

    Jos curlin versiotietoja ei näy, sinun täytyy asentaa se sivulta [curlin lataussivu](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Luo GeoJSON-tiedosto, joka sisältää monikulmion. Testaat sitä GPS-anturillasi, joten luo monikulmio nykyisen sijaintisi ympärille. Voit luoda sen itse muokkaamalla yllä olevaa GeoJSON-esimerkkiä tai käyttää esimerkiksi työkalua [GeoJSON.io](https://geojson.io/).

    GeoJSON-tiedoston tulee sisältää `FeatureCollection`, joka sisältää `Feature` jossa on `geometry` tyyppiä `Polygon`.

    Sinun **TÄYTYY** lisätä myös `properties` elementti samalle tasolle kuin `geometry` elementti. Sen tulee sisältää `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Jos käytät työkalua [GeoJSON.io](https://geojson.io/), sinun täytyy lisätä tämä kohde manuaalisesti tyhjään `properties` elementtiin joko JSON-tiedoston lataamisen jälkeen tai sovelluksen JSON-editorissa.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Tallenna tämä tiedosto nimellä `geofence.json`ja siirry sitten päätteessä tai konsolissa kansioon, johon se on tallennettu.

1. Luo geoaidata suorittamalla seuraava curl-komento:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Korvaa `<subscription_key>` URL-osoitteessa Azure Maps -tilisi API-avaimella.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Kun kutsut verkkopäätepistettä, voit välittää kutsulle parametreja lisäämällä siihen `?` ja sen jälkeen avain-arvopareja muodossa `key=value`, erottamalla avain-arvoparit toisistaan merkillä `&`.

1. Azure Maps ei käsittele tätä heti, joten sinun täytyy tarkistaa, onko latauspyyntö valmistunut. Käytä tähän URL-osoitetta, joka annettiin `location` otsakkeessa. Tarkista tila lähettämällä GET-pyyntö tähän osoitteeseen. Sinun täytyy lisätä tilausavaimesi `location` URL-osoitteen loppuun lisäämällä `&subscription-key=<subscription_key>` loppuun ja korvaamalla `<subscription_key>` Azure Maps -tilisi API-avaimella. Suorita seuraava komento:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Korvaa `<location>` -otsakkeen arvolla ja `location` Azure Maps -tilisi API-avaimella. `<subscription_key>` Tarkista vastauksesta arvon

1. arvo `status` . Jos se ei ole `Succeeded`, odota minuutti ja yritä uudelleen.

1. Kun tilaksi palautuu `Succeeded`, tarkista vastauksesta `resourceLocation` . Se sisältää tiedot yksilöllisestä tunnuksesta (jota kutsutaan UDID-tunnukseksi) GeoJSON-objektille. UDID-tunnus on arvo merkin `metadata/`jälkeen, mutta sitä seuraava `api-version`ei sisälly siihen. Jos esimerkiksi `resourceLocation` oli:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID-tunnus olisi `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Pisteiden tarkistaminen geoaidan suhteen

Kun monikulmio on ladattu Azure Mapsiin, voit tarkistaa pisteen avulla, onko se geoaidan sisä- vai ulkopuolella. Tämä tehdään verkkosovellusliittymäpyynnöllä, johon välitetään geoaidan UDID-tunnus sekä tarkistettavan pisteen leveys- ja pituusaste.

Tätä pyyntöä tehdessäsi voit välittää myös arvon nimeltä `searchBuffer`. Se määrittää, kuinka tarkkoja tuloksia Mapsin sovellusliittymä palauttaa. Tämä on tarpeen, koska GPS ei ole täysin tarkka, ja sijainnit voivat joskus poiketa useita metrejä tai enemmänkin. Hakupuskurin oletusarvo on 50 m, mutta sen arvoksi voi asettaa 0–500 m.

Kun sovellusliittymäkutsu palauttaa tuloksia, yksi tuloksen osista on `distance` geoaidan reunan lähimpään kohtaan mitattu etäisyys. Arvo on positiivinen, jos piste on geoaidan ulkopuolella, ja negatiivinen, jos se on geoaidan sisäpuolella. Jos etäisyys on hakupuskuria pienempi, palautetaan todellinen etäisyys metreinä. Muussa tapauksessa arvo on 999 tai -999. Arvo 999 tarkoittaa, että piste on geoaidan ulkopuolella hakupuskuria kauempana, ja -999 tarkoittaa, että se on geoaidan sisäpuolella hakupuskuria kauempana.

![Geoaidata, jonka ympärillä on 50 metrin hakupuskuri](../../../../../translated_images/fi/search-buffer-and-distance.e6a79af3898183c7.webp)

Yllä olevassa kuvassa geoaidan hakupuskuri on 50 m.

* Geoaidan keskellä oleva piste, joka on selvästi hakupuskurin sisäpuolella, on etäisyydellä **-999**
* Piste, joka on selvästi hakupuskurin ulkopuolella, on etäisyydellä **999**
* Geoaidan ja hakupuskurin sisällä oleva piste, joka on 6 m:n päässä geoaidasta, on etäisyydellä **6 m**
* Geoaidan ulkopuolella mutta hakupuskurin sisällä oleva piste, joka on 39 m:n päässä geoaidasta, on etäisyydellä **39 m**

On tärkeää tietää etäisyys geoaidan reunaan ja ottaa se huomioon yhdessä muiden tietojen, kuten muiden GPS-lukemien, nopeuden ja tietietojen kanssa, kun ajoneuvon sijaintiin perustuvia päätöksiä tehdään.

Kuvitellaan esimerkiksi, että GPS-lukemien mukaan ajoneuvo kulkee tietä pitkin, joka kulkee geoaidan vierestä. Jos yksittäinen GPS-arvo on epätarkka ja sijoittaa ajoneuvon geoaidan sisäpuolelle, vaikka alueelle ei pääse ajoneuvolla, virheellinen tieto voidaan sivuuttaa.

![GPS-jälki, jossa ajoneuvo ohittaa Microsoftin kampuksen 520-tiellä. GPS-lukemat ovat tien varrella yhtä kampuksella, geofence-alueen sisällä olevaa lukemaa lukuun ottamatta](../../../../../translated_images/fi/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Yllä olevassa kuvassa geofence-alue kattaa osan Microsoftin kampuksesta. Punainen viiva näyttää kuorma-auton ajavan 520-tiellä, ja ympyrät kuvaavat GPS-lukemia. Useimmat lukemat ovat tarkkoja ja 520-tien varrella, mutta yksi lukema on virheellinen ja sijaitsee geofence-alueen sisällä. Lukema ei mitenkään voi pitää paikkaansa: kuorma-autolle ei ole teitä, joita pitkin se voisi yhtäkkiä poiketa 520-tieltä kampukselle ja palata sitten takaisin 520-tielle. Geofence-aluetta tarkistavan koodin on otettava aiemmat lukemat huomioon ennen geofence-testin tulosten perusteella toimimista.

✅ Mitä lisätietoja sinun pitäisi tarkistaa, jotta voisit arvioida, onko GPS-lukema oikea?

### Tehtävä – testaa pisteitä geofence-aluetta vasten

1. Aloita muodostamalla verkko-API-kyselyn URL-osoite. Muoto on seuraava:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Korvaa `<subscription_key>` Azure Maps -tilisi API-avaimella.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Tee GET-pyyntö tähän URL-osoitteeseen curl-komennolla:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Jos saat vastauskoodin `BadRequest`, jonka virhe on:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > GeoJSON-tiedostostasi puuttuu tällöin `properties` osio, jossa on `geometryId`. Sinun on korjattava GeoJSON-tiedostosi ja toistettava sitten yllä olevat vaiheet ladataksesi sen uudelleen ja saadaksesi uuden UDID-tunnisteen.

1. Vastauksessa on luettelo `geometries`, yksi kullekin geofence-alueen luomiseen käytetyssä GeoJSON-tiedostossa määritellylle polygonille. Jokaisessa geometriassa on kolme kiinnostavaa kenttää: `distance`, `nearestLat` ja `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` sekä `nearestLon` ovat sen pisteen leveys- ja pituusasteet, joka sijaitsee geofence-alueen reunalla lähimpänä testattavaa sijaintia.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Toista tämä useita kertoja geofence-alueen sisä- ja ulkopuolisilla sijainneilla.

## Geofence-alueiden käyttö palvelimettomassa koodissa

Voit nyt lisätä Functions-sovellukseesi uuden käynnistimen, joka testaa IoT Hubin GPS-tapahtumatietoja geofence-aluetta vasten.

### Kuluttajaryhmät

Kuten muistat aiemmista oppitunneista, IoT Hubissa voit toistaa tapahtumia, jotka keskus on vastaanottanut mutta joita ei ole käsitelty. Mutta mitä tapahtuu, jos useita käynnistimiä yhdistetään? Mistä se tietää, mikä niistä on käsitellyt mitkäkin tapahtumat?

Vastaus on, ettei se voi tietää.! Sen sijaan voit määrittää useita erillisiä yhteyksiä tapahtumien lukemista varten, ja kukin niistä voi hallita lukemattomien viestien toistamista. Näitä kutsutaan *kuluttajaryhmiksi*. Kun muodostat yhteyden päätepisteeseen, voit määrittää, mihin kuluttajaryhmään haluat muodostaa yhteyden. Sovelluksesi kukin osa muodostaa yhteyden eri kuluttajaryhmään.

![Yksi IoT Hub, jossa on kolme kuluttajaryhmää, jotka jakavat samat viestit kolmelle eri Functions-sovellukselle](../../../../../translated_images/fi/consumer-groups.a3262e26fc27ba20.webp)

Teoriassa kuhunkin kuluttajaryhmään voi yhdistää enintään viisi sovellusta, ja kaikki ne vastaanottavat viestit niiden saapuessa. On suositeltavaa, että kuhunkin kuluttajaryhmään käyttää vain yksi sovellus. Näin vältetään viestien käsittely useaan kertaan ja varmistetaan, että uudelleenkäynnistyksen yhteydessä kaikki jonossa olevat viestit käsitellään oikein. Jos esimerkiksi käynnistäisit Functions-sovelluksesi paikallisesti ja ajaisit sitä samalla pilvessä, molemmat käsittelisivät viestejä, jolloin tallennustilille tallentuisi päällekkäisiä blob-objekteja.

Jos tarkastelet `function.json` tiedostoa aiemmassa oppitunnissa luomaasi IoT Hub -käynnistintä varten, näet kuluttajaryhmän tapahtumakeskuksen käynnistimen sidontaosiossa:

```json
"consumerGroup": "$Default"
```

Kun luot IoT Hubin, saat oletusarvoisesti luodun `$Default` kuluttajaryhmän. Jos haluat lisätä toisen käynnistimen, voit tehdä sen luomalla uuden kuluttajaryhmän.

> 💁 Tässä oppitunnissa käytät eri funktiota geofence-alueen testaamiseen kuin sitä, jota käytetään GPS-tietojen tallentamiseen. Näin näet, miten kuluttajaryhmiä käytetään ja miten koodi voidaan erottaa osiin, jotta sitä on helpompi lukea ja ymmärtää. Tuotantosovelluksessa tämän voi toteuttaa monella tavalla: molemmat voidaan sijoittaa yhteen funktioon, tallennustilille voidaan määrittää käynnistin, joka suorittaa geofence-alueen tarkistavan funktion, tai voidaan käyttää useita funktioita. Yhtä oikeaa tapaa ei ole, vaan sopiva ratkaisu riippuu sovelluksesi muista osista ja tarpeistasi.

### Tehtävä – luo uusi kuluttajaryhmä

1. Luo IoT Hubiisi uusi kuluttajaryhmä nimeltä `geofence` suorittamalla seuraava komento:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` IoT Hubillesi antamallasi nimellä.

1. Jos haluat nähdä kaikki IoT Hubin kuluttajaryhmät, suorita seuraava komento:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` IoT Hubillesi antamallasi nimellä. Komento luettelee kaikki kuluttajaryhmät.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Kun suoritit aiemmassa oppitunnissa IoT Hubin tapahtumavalvonnan, se muodosti yhteyden `$Default` kuluttajaryhmään. Siksi et voi suorittaa tapahtumavalvontaa ja tapahtumakäynnistintä yhtä aikaa. Jos haluat käyttää molempia, voit määrittää kaikille funktiosovelluksillesi muut kuluttajaryhmät ja jättää `$Default` tapahtumavalvonnan käyttöön.

### Tehtävä – luo uusi IoT Hub -käynnistin

1. Lisää uusi IoT Hubin tapahtumakäynnistin aiemmin luomaasi `gps-trigger` funktiosovellukseen. Nimeä tämä funktio `geofence-trigger`.

    > ⚠️ Voit tarvittaessa katsoa [ohjeet IoT Hubin tapahtumakäynnistimen luomiseen projektin 2 oppitunnista 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Määritä IoT Hubin yhteysmerkkijono `function.json` tiedostossa. Arvo `local.settings.json` on yhteinen Function Appin kaikille käynnistimille.

1. Päivitä arvon `consumerGroup` määritys `function.json` tiedostossa siten, että se viittaa uuteen `geofence` kuluttajaryhmään:

    ```json
    "consumerGroup": "geofence"
    ```

1. Tässä käynnistimessä sinun on käytettävä Azure Maps -tilisi tilausavainta, joten lisää uusi merkintä `local.settings.json` tiedostoon nimellä `MAPS_KEY`.

1. Varmista suorittamalla Functions-sovellus, että se muodostaa yhteyden ja käsittelee viestejä. Myös aiemman oppitunnin `iot-hub-trigger` suoritetaan ja blob-objekteja ladataan tallennustilaan.

    > Voit välttää päällekkäiset GPS-lukemat blob-tallennustilassa pysäyttämällä pilvessä käynnissä olevan Functions-sovelluksen. Suorita tätä varten seuraava komento:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Korvaa `<functions_app_name>` Functions-sovelluksellesi antamallasi nimellä.
    >
    > Voit käynnistää sen myöhemmin uudelleen seuraavalla komennolla:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Korvaa `<functions_app_name>` Functions-sovelluksellesi antamallasi nimellä.

### Tehtävä – testaa geofence-aluetta käynnistimestä

Aiemmin tässä oppitunnissa käytit curl-komentoa kysyäksesi, sijaitsiko piste geofence-alueen sisä- vai ulkopuolella. Voit tehdä vastaavan verkkopyynnön myös käynnistimestäsi.

1. Geofence-alueen kyselyä varten tarvitset sen UDID-tunnisteen. Lisää `local.settings.json` tiedostoon uusi merkintä nimeltä `GEOFENCE_UDID` ja anna sille tämä arvo.

1. Avaa uuden `__init__.py` käynnistimen `geofence-trigger` tiedosto.

1. Lisää seuraava import-rivi tiedoston alkuun:

    ```python
    import json
    import os
    import requests
    ```

    -paketin `requests` avulla voit tehdä verkko-API-kutsuja. Azure Mapsilla ei ole Python SDK:ta, joten sen käyttämiseen Python-koodissa sinun on tehtävä verkko-API-kutsuja.

1. Lisää seuraavat kaksi riviä `main` metodin alkuun Mapsin tilausavaimen hakemista varten:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. -silmukan `for event in events` sisään lisää seuraava koodi, jolla saat jokaisesta tapahtumasta leveys- ja pituusasteet:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Tämä koodi muuntaa tapahtuman rungon JSON-tiedot sanakirjaksi ja poimii sitten `lat` ja `lon` kentästä `gps` .

1. Kun käytät `requests`-toimintoa, sinun ei tarvitse muodostaa pitkää URL-osoitetta kuten curl-komennolla. Voit käyttää pelkkää URL-osaa ja välittää parametrit sanakirjana. Lisää seuraava koodi kutsuttavan URL-osoitteen määrittämistä ja parametrien asettamista varten:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    -sanakirjan `params` alkiot vastaavat avain-arvopareja, joita käytit kutsuessasi verkko-API:a curl-komennolla.

1. Lisää seuraavat rivit verkko-API:n kutsumista varten:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Tämä kutsuu URL-osoitetta parametreineen ja saa vastaukseksi vastausobjektin.

1. Lisää tämän alle seuraava koodi:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Tässä koodissa oletetaan, että geometrioita on yksi, ja poimitaan etäisyys kyseisestä geometriasta. Tämän jälkeen lokiin kirjataan etäisyyden perusteella eri viestejä.

1. Suorita tämä koodi. Lokitulosteesta näet, ovatko GPS-koordinaatit geofence-alueen sisä- vai ulkopuolella. Jos piste on enintään 50 metrin päässä, näet myös etäisyyden. Kokeile koodia eri geofence-alueilla GPS-anturin sijainnin mukaan ja kokeile anturin siirtämistä (esimerkiksi jakamalla mobiilipuhelimen Wi-Fi-yhteys tai käyttämällä virtuaalisen IoT-laitteen eri koordinaatteja) nähdäksesi, miten tulos muuttuu.

1. Kun olet valmis, ota tämä koodi käyttöön pilvessä olevassa Functions-sovelluksessasi. Muista ottaa käyttöön myös uudet sovellusasetukset.

    > ⚠️ Voit tarvittaessa katsoa [ohjeet sovellusasetusten lataamiseen projektin 2 oppitunnista 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Voit tarvittaessa katsoa [ohjeet Functions-sovelluksen käyttöönottoon projektin 2 oppitunnista 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Löydät tämän koodin [koodin/functions](../../../../../3-transport/lessons/4-geofences/code/functions) kansiosta.

---

## 🚀 Haaste

Tässä oppitunnissa lisäsit yhden geofence-alueen käyttämällä GeoJSON-tiedostoa, jossa oli yksi polygoni. Voit ladata useita polygoneja samalla kertaa, kunhan niillä on eri `geometryId` arvot `properties` osiossa.

Kokeile ladata GeoJSON-tiedosto, jossa on useita polygoneja, ja muokkaa koodiasi selvittämään, minkä polygonin sisällä GPS-koordinaatit ovat tai mitä polygonia ne lähimpänä ovat.

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Kertaus ja itseopiskelu

* Lue lisää geofence-alueista ja niiden käyttökohteista [Wikipedian Geofencing-sivulta](https://en.wikipedia.org/wiki/Geo-fence).
* Lue lisää Azure Mapsin geofencing-rajapinnasta [Microsoft Azure Maps Spatial - Get Geofence -dokumentaatiosta](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Lue lisää kuluttajaryhmistä [Microsoftin dokumentaation Azure Event Hubsin ominaisuudet ja terminologia – tapahtumien kuluttajat -osiosta](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Tehtävä

[Lähetä ilmoituksia Twilion avulla](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->