# Aja hedelmäntunnistinta reunalaitteessa

![Luonnosmainen yleiskuva tästä oppitunnista](../../../../../translated_images/fi/lesson-17.bc333c3c35ba8e42.webp)

> Luonnoskuva: [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi suuremman version.

Tällä videolla esitellään kuvien luokittelijoiden suorittamista IoT-laitteissa. Tätä aihetta käsitellään tässä oppitunnissa.

[![Custom Vision AI Azure IoT Edgessä](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Ennen oppituntia tehtävä tietovisa

[Ennen oppituntia tehtävä tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Johdanto

Edellisellä oppitunnilla käytit kuvien luokittelijaa kypsien ja raakojen hedelmien luokittelemiseen. Lähetit IoT-laitteesi kameralla otetun kuvan internetin kautta pilvipalveluun. Nämä kutsut vievät aikaa ja maksavat, ja käyttämiesi kuvatietojen tyypistä riippuen niihin voi liittyä myös tietosuojaan liittyviä vaikutuksia.

Tässä oppitunnissa opit suorittamaan koneoppimisen (ML) malleja reunalla eli IoT-laitteissa, jotka toimivat omassa verkossasi pilven sijaan. Opit reunalaskennan edut ja haitat pilvilaskentaan verrattuna, miten tekoälymalli otetaan käyttöön reunalla ja miten sitä käytetään IoT-laitteestasi.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [Reunalaskenta](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge -laitteen rekisteröinti](#register-an-iot-edge-device)
* [IoT Edge -laitteen käyttöönotto](#set-up-an-iot-edge-device)
* [Mallin vieminen](#export-your-model)
* [Säilön valmisteleminen käyttöönottoa varten](#prepare-your-container-for-deployment)
* [Säilön käyttöönotto](#deploy-your-container)
* [IoT Edge -laitteen käyttäminen](#use-your-iot-edge-device)

## Reunalaskenta

Reunalaskennassa IoT-dataa käsittelevät tietokoneet sijoitetaan mahdollisimman lähelle datan syntypaikkaa. Sen sijaan, että käsittely tapahtuisi pilvessä, se siirretään pilven reunalle eli sisäverkkoosi.

![Arkkitehtuurikaavio, jossa näkyvät internetpalvelut pilvessä ja IoT-laitteet paikallisverkossa](../../../../../translated_images/fi/cloud-without-edge.b4da641f6022c95e.webp)

Tähänastisilla oppitunneilla laitteet ovat keränneet dataa ja lähettäneet sen pilveen analysoitavaksi, ja pilvessä on suoritettu palvelimettomia toimintoja tai tekoälymalleja.

![Arkkitehtuurikaavio, jossa paikallisverkon IoT-laitteet yhdistyvät reunalaitteisiin ja reunalaitteet puolestaan pilveen](../../../../../translated_images/fi/cloud-with-edge.1e26462c62c126fe.webp)

Reunalaskennassa osa pilvipalveluista siirretään pois pilvestä tietokoneisiin, jotka toimivat samassa verkossa IoT-laitteiden kanssa ja viestivät pilven kanssa vain tarvittaessa. Voit esimerkiksi suorittaa tekoälymalleja reunalaitteissa hedelmien kypsyyden analysointia varten ja lähettää pilveen vain analyysitulokset, kuten kypsien ja raakojen hedelmien määrät.

✅ Mieti tähän mennessä rakentamiasi IoT-sovelluksia. Mitkä niiden osat voitaisiin siirtää reunalle?

### Edut

Reunalaskennan etuja ovat:

1. **Nopeus** - reunalaskenta sopii erinomaisesti aikakriittiselle datalle, sillä toiminnot suoritetaan samassa verkossa laitteen kanssa eikä kutsuja tarvitse tehdä internetin kautta. Tämä mahdollistaa suuremmat nopeudet, koska sisäverkot voivat toimia huomattavasti internetyhteyksiä nopeammin ja data kulkee paljon lyhyemmän matkan.

    > 💁 Vaikka internetyhteyksissä käytetään valokaapeleita, joissa data voi kulkea valon nopeudella, datan matka pilvipalveluntarjoajille maailman ympäri voi silti kestää. Jos esimerkiksi lähetät dataa Euroopasta Yhdysvaltojen pilvipalveluihin, datalta kuluu vähintään 28 ms Atlantin ylittämiseen valokaapelia pitkin. Tähän ei ole edes laskettu aikaa, joka kuluu datan toimittamiseen Atlantin ylittävälle kaapelille, sähköisten signaalien muuntamiseen valosignaaleiksi ja takaisin toisessa päässä sekä siirtoon valokaapelilta pilvipalveluntarjoajalle.

    Reunalaskenta vähentää myös verkkoliikennettä ja pienentää riskiä, että datan kulku hidastuu internetyhteyden rajallisen kaistanleveyden ruuhkautumisen vuoksi.

1. **Etäkäytettävyys** - reunalaskenta toimii, kun yhteys on heikko tai sitä ei ole lainkaan tai kun yhteyden jatkuva käyttö on liian kallista. Näin voi olla esimerkiksi työskenneltäessä humanitaarisilla katastrofialueilla, joiden infrastruktuuri on rajallinen, tai kehitysmaissa.

1. **Pienemmät kustannukset** - datan kerääminen, tallentaminen ja analysointi sekä toimintojen käynnistäminen reunalaitteessa vähentävät pilvipalveluiden käyttöä, mikä voi pienentää IoT-sovelluksesi kokonaiskustannuksia. Viime aikoina on tullut markkinoille yhä enemmän reunalaskentaan suunniteltuja laitteita, kuten tekoälykiihdytinkortteja, esimerkiksi [Jetson Nano NVIDIA:lta](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), joiden GPU-pohjaisella laitteistolla voidaan suorittaa tekoälykuormia alle US$100.

1. **Tietosuoja ja tietoturva** - reunalaskennassa data pysyy verkossasi eikä sitä ladata pilveen. Tämä on usein toivottavaa arkaluonteisten ja henkilötietoja sisältävien tietojen kohdalla. Lisäksi dataa ei tarvitse säilyttää sen analysoinnin jälkeen, mikä pienentää huomattavasti tietovuotojen riskiä. Esimerkkejä tällaisista tiedoista ovat lääketieteelliset tiedot ja valvontakameroiden kuvamateriaali.

1. **Tietoturvaltaan puutteellisten laitteiden käsittely** - jos sinulla on tunnettuja tietoturva-aukkoja sisältäviä laitteita, joita et halua yhdistää suoraan verkkoosi tai internetiin, voit liittää ne erilliseen verkkoon IoT Edge -yhdyskäytävälaitteen kanssa. Tämä reunalaite voidaan puolestaan yhdistää laajempaan verkkoosi tai internetiin, ja sillä voidaan hallita datavirtoja molempiin suuntiin.

1. **Yhteensopimattomien laitteiden tuki** - jos sinulla on laitteita, jotka eivät voi muodostaa yhteyttä IoT Hubiin, esimerkiksi laitteita, jotka käyttävät vain HTTP-yhteyksiä tai joissa on yhteyden muodostamista varten vain Bluetooth, voit käyttää IoT Edge -laitetta yhdyskäytävänä, joka välittää viestit IoT Hubiin.

✅ Selvitä asiaa: Mitä muita etuja reunalaskennasta voisi olla?

### Haitat

Reunalaskennalla on myös haittoja, joiden vuoksi pilvi voi olla parempi vaihtoehto:

1. **Skaalautuvuus ja joustavuus** - pilvilaskentaa voidaan mukauttaa verkon ja datan tarpeisiin reaaliajassa lisäämällä tai vähentämällä palvelimia ja muita resursseja. Reunatietokoneiden määrän kasvattaminen edellyttää uusien laitteiden lisäämistä manuaalisesti.

1. **Luotettavuus ja vikasietoisuus** - pilvipalveluissa on usein useita palvelimia eri sijainneissa, mikä mahdollistaa varajärjestelyt ja palautumisen katastrofitilanteista. Samanlaisen vikasietoisuuden saavuttaminen reunalla vaatii suuria investointeja ja paljon määritystyötä.

1. **Ylläpito** - pilvipalveluntarjoajat huolehtivat järjestelmän ylläpidosta ja päivityksistä.

✅ Selvitä asiaa: Mitä muita haittoja reunalaskennasta voisi olla?

Haitat ovat käytännössä pilvipalveluiden käytön etujen vastakohta: laitteet on rakennettava ja niitä on hallittava itse sen sijaan, että luottaisit pilvipalveluntarjoajien osaamiseen ja laajuuteen.

Osa riskeistä lievenee reunalaskennan luonteen ansiosta. Jos esimerkiksi tehtaassa toimiva reunalaite kerää dataa koneista, kaikkia palautumista katastrofitilanteista koskevia skenaarioita ei tarvitse pohtia. Jos tehtaan sähköt katkeavat, et tarvitse varareunalaitetta, sillä dataa tuottavat koneet, joiden dataa reunalaite käsittelee, ovat myös ilman sähköä.

IoT-järjestelmissä käytetään usein sekä pilvi- että reunalaskentaa. Kumpaakin hyödynnetään järjestelmän, sen asiakkaiden ja ylläpitäjien tarpeiden mukaisesti.

## Azure IoT Edge

![Azure IoT Edgen logo](../../../../../translated_images/fi/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge on palvelu, jonka avulla voit siirtää työkuormia pilvestä reunalle. Voit määrittää laitteen reunalaitteeksi ja ottaa siihen koodia käyttöön pilvestä käsin. Näin voit yhdistää pilven ja reunan ominaisuuksia.

> 🎓 *Työkuorma* tarkoittaa mitä tahansa työtä tekevää palvelua, kuten tekoälymalleja, sovelluksia tai palvelimettomia toimintoja.

Voit esimerkiksi kouluttaa kuvien luokittelijan pilvessä ja ottaa sen sitten pilvestä käyttöön reunalaitteessa. Tämän jälkeen IoT-laitteesi lähettää kuvat luokiteltaviksi reunalaitteeseen sen sijaan, että kuvat lähetettäisiin internetin kautta. Jos haluat ottaa käyttöön mallin uuden version, voit kouluttaa sen pilvessä ja päivittää reunalaitteen mallin uuteen versioon IoT Edgen avulla.

> 🎓 IoT Edgeen käyttöönotettua ohjelmistoa kutsutaan *moduuleiksi*. IoT Edge suorittaa oletusarvoisesti moduuleja, jotka viestivät IoT Hubin kanssa, kuten moduuleja `edgeAgent` ja `edgeHub` -moduuleja. Kun otat kuvien luokittelijan käyttöön, se otetaan käyttöön lisämoduulina.

IoT Edge on sisällytetty IoT Hubiin, joten voit hallita reunalaitteita samalla palvelulla ja samalla tietoturvatasolla kuin IoT-laitteita.

IoT Edge suorittaa koodia *säilöissä* - itsenäisissä sovelluksissa, jotka toimivat erillään tietokoneen muista sovelluksista. Säilö toimii kuin tietokoneesi sisällä toimiva erillinen tietokone, jolla on omat ohjelmistot, palvelut ja sovellukset. Säilöt eivät yleensä voi käyttää mitään tietokoneesi resursseja, ellet päätä jakaa niiden kanssa esimerkiksi kansiota. Säilö tarjoaa sitten palveluita avoimen portin kautta, johon voit muodostaa yhteyden tai jonka voit avata verkkoosi.

![Verkkopyyntö ohjataan säilöön](../../../../../translated_images/fi/container-web-browser.4ee81dd4f0d8838c.webp)

Voit esimerkiksi käyttää verkkosivustoa sisältävää säilöä portissa 80, joka on HTTP:n oletusportti, ja avata sen sitten myös tietokoneestasi portissa 80.

✅ Selvitä asiaa: Tutustu säilöihin sekä palveluihin, kuten Docker ja Moby.

Custom Visionin avulla voit ladata kuvien luokittelijoita ja ottaa ne käyttöön säilöinä joko suoraan laitteessa tai IoT Edgen kautta. Kun ne ovat käynnissä säilössä, niitä voi käyttää samalla REST-rajapinnalla kuin pilviversiota. Päätepiste osoittaa tällöin reunalaitteeseen, jossa säilö toimii.

## IoT Edge -laitteen rekisteröinti

IoT Edge -laitteen käyttämistä varten se on rekisteröitävä IoT Hubiin.

### Tehtävä – rekisteröi IoT Edge -laite

1. Luo IoT Hub `fruit-quality-detector` resurssiryhmään. Anna sille yksilöllinen nimi, joka perustuu nimeen `fruit-quality-detector`.

1. Rekisteröi IoT Hubiin IoT Edge -laite nimeltä `fruit-quality-detector-edge` . Komento on samankaltainen kuin muun kuin reunalaitteen rekisteröintiin käytettävä komento. Poikkeuksena on, että komennolle annetaan `--edge-enabled` valitsin.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` IoT Hubisi nimellä.

1. Hae laitteesi yhteysmerkkijono seuraavalla komennolla:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` IoT Hubisi nimellä.

    Take a copy of the connection string that is shown in the output.

## IoT Edge -laitteen käyttöönotto

Kun olet luonut reunalaitteen rekisteröinnin IoT Hubiin, voit ottaa reunalaitteen käyttöön.

### Tehtävä – asenna ja käynnistä IoT Edge -ajoympäristö

**IoT Edge -ajoympäristö suorittaa vain Linux-säilöitä.** Se voidaan suorittaa Linuxissa tai Windowsissa Linux-virtuaalikoneiden avulla.

* Jos käytät IoT-laitteena Raspberry Pi:tä, siinä on tuettu Linux-versio, ja se voi isännöidä IoT Edge -ajoympäristöä. Seuraa ohjetta [Asenna Azure IoT Edge Linuxiin – Microsoftin dokumentaatio](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edgen asentamista ja yhteysmerkkijonon määrittämistä varten.

    > 💁 Muista, että Raspberry Pi OS on Debian Linuxin muunnelma.

* Jos et käytä Raspberry Pi:tä mutta sinulla on Linux-tietokone, voit suorittaa siinä IoT Edge -ajoympäristön. Seuraa ohjetta [Asenna Azure IoT Edge Linuxiin – Microsoftin dokumentaatio](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edgen asentamista ja yhteysmerkkijonon määrittämistä varten.

* Jos käytät Windowsia, voit asentaa IoT Edge -ajoympäristön Linux-virtuaalikoneeseen seuraamalla ohjeen [Asenna ja käynnistä IoT Edge -ajoympäristö Windows-laitteessa – ota ensimmäinen IoT Edge -moduulisi käyttöön -pika-aloitusohje Microsoftin dokumentaatiossa](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Voit lopettaa, kun pääset kohtaan *Ota moduuli käyttöön* .

* Jos käytät macOS:ää, voit luoda virtuaalikoneen (VM) pilveen IoT Edge -laitteeksi. Voit luoda nämä tietokoneet pilveen ja käyttää niitä internetin kautta. Voit luoda Linux-virtuaalikoneen, johon IoT Edge on asennettu. Seuraa ohjetta [Luo IoT Edgeä käyttävä virtuaalikone](vm-iotedge.md) ja katso, miten se tehdään.

## Mallin vieminen

Jotta luokittelijaa voidaan suorittaa reunalla, se on vietävä Custom Visionista. Custom Vision voi luoda kahdenlaisia malleja: tavallisia ja kompakteja malleja. Kompakteissa malleissa käytetään erilaisia tekniikoita mallin koon pienentämiseksi, jotta se voidaan ladata ja ottaa käyttöön IoT-laitteissa.

Kun loit kuvien luokittelijan, käytit *Food* toimialuetta, jossa malli on optimoitu ruokakuvien kouluttamiseen. Custom Visionissa voit vaihtaa projektisi toimialuetta ja kouluttaa uuden mallin koulutusdatallasi valitsemallasi toimialueella. Kaikki Custom Visionin tukemat toimialueet ovat saatavilla sekä tavallisina että kompakteina versioina.

### Tehtävä – kouluta mallisi käyttäen Food-toimialueen (kompaktia) versiota

1. Avaa Custom Vision -portaali osoitteessa [CustomVision.ai](https://customvision.ai) ja kirjaudu sisään, jos et ole jo tehnyt niin. Avaa sitten `fruit-quality-detector` projektisi.

1. Valitse **Asetukset** -painike (eli ⚙-kuvake)

1. Valitse *Toimialueet* -luettelosta *Food (kompakti)*

1. Kohdassa *Export Capabilities*, varmista, että *Basic platforms (Tensorflow, CoreML, ONNX, ...)* on valittuna.

1. Valitse Settings-sivun alareunassa **Save Changes**.

1. Kouluta malli uudelleen käyttämällä **Train** -painiketta ja valitsemalla *Quick training*.

### Tehtävä – vie mallisi

Kun malli on koulutettu, se on vietävä säilöksi.

1. Valitse **Performance** -välilehti ja etsi uusin iteraatiosi, joka on koulutettu compact-toimialueella.

1. Valitse **Export** -painike yläreunasta.

1. Valitse **DockerFile**, ja valitse sitten reunalaitettasi vastaava versio:

    * Jos käytät IoT Edgeä Linux- tai Windows-tietokoneessa tai virtuaalikoneessa, valitse *Linux* versio.
    * Jos käytät IoT Edgeä Raspberry Pi -laitteessa, valitse *ARM (Raspberry Pi 3)* versio.

    > 🎓 Docker on yksi suosituimmista säilöjen hallintatyökaluista, ja DockerFile on ohjejoukko säilön määrittämiseen.

1. Valitse **Export** saadaksesi Custom Visionin luomaan tarvittavat tiedostot ja valitse sitten **Download** ladataksesi ne zip-tiedostona.

1. Tallenna tiedostot tietokoneellesi ja pura kansio sitten.

## Valmistele säilösi käyttöönottoa varten

![Säilöt rakennetaan ja siirretään sitten säilörekisteriin, josta ne otetaan IoT Edgen avulla käyttöön reunalaitteessa](../../../../../translated_images/fi/container-edge-flow.c246050dd60ceefd.webp)

Kun olet ladannut mallisi, se on rakennettava säilöksi ja siirrettävä sitten säilörekisteriin – verkkosijaintiin, johon voit tallentaa säilöjä. IoT Edge voi sitten ladata säilön rekisteristä ja siirtää sen laitteeseesi.

![Azure Container Registry -logo](../../../../../translated_images/fi/azure-container-registry-logo.09494206991d4b29.webp)

Tässä oppitunnissa käytetään Azure Container Registryä. Se ei ole ilmainen palvelu, joten säästääksesi rahaa muista [siivota projektisi](../../../clean-up.md) kun olet valmis.

> 💁 Azure Container Registryn käytön kustannukset näet [Azure Container Registryn hinnoittelusivulta](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Tehtävä – asenna Docker

Luokittelijan rakentamista ja käyttöönottoa varten sinun on ehkä asennettava [Docker](https://www.docker.com/).

Sinun tarvitsee tehdä tämä vain, jos aiot rakentaa säilön eri laitteella kuin sillä, johon asensit IoT Edgen. IoT Edgen asennuksen yhteydessä Docker asennetaan valmiiksi.

1. Jos rakennat Docker-säilön eri laitteella kuin IoT Edge -laitteesi, noudata Dockerin asennusohjeita [Dockerin asennussivulla](https://www.docker.com/products/docker-desktop) asentaaksesi Docker Desktopin tai Docker Enginen. Varmista, että se on käynnissä asennuksen jälkeen.

### Tehtävä – luo säilörekisteriresurssi

1. Luo Azure Container Registry -resurssi suorittamalla seuraava komento päätteessä tai komentokehotteessa:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Korvaa `<Container registry name>` arvolla, joka on säilörekisterillesi yksilöllinen nimi ja sisältää vain kirjaimia ja numeroita. Muodosta se tämän pohjalta `fruitqualitydetector`. Nimestä tulee osa säilörekisterin käyttämiseen tarvittavaa URL-osoitetta, joten sen on oltava maailmanlaajuisesti yksilöllinen.

1. Kirjaudu Azure Container Registryyn seuraavalla komennolla:

    ```sh
    az acr login --name <Container registry name>
    ```

    Korvaa `<Container registry name>` säilörekisterillesi käyttämälläsi nimellä.

1. Aseta säilörekisteri järjestelmänvalvojatilaan, jotta voit luoda salasanan seuraavalla komennolla:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Korvaa `<Container registry name>` säilörekisterillesi käyttämälläsi nimellä.

1. Luo säilörekisterillesi salasana seuraavalla komennolla:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Korvaa `<Container registry name>` säilörekisterillesi käyttämälläsi nimellä.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Tehtävä – rakenna säilösi

Custom Visionista lataamasi tiedosto oli DockerFile, joka sisältää ohjeet säilön rakentamiseen sekä sovelluskoodin, jota suoritetaan säilön sisällä mukautetun näkömallisi isännöimiseksi. Tiedosto sisältää myös REST-rajapinnan mallin kutsumiseen. Voit Dockerin avulla rakentaa DockerFilesta tunnisteella varustetun säilön ja siirtää sen sitten säilörekisteriisi.

> 🎓 Säilöille annetaan tunniste, joka määrittää niiden nimen ja version. Kun säilö on päivitettävä, voit rakentaa sen samalla tunnisteella mutta uudemmalla versiolla.

1. Avaa pääte tai komentokehote ja siirry purettuun mallikansioon, jonka latasit Custom Visionista.

1. Rakenna ja merkitse näköistiedosto suorittamalla seuraava komento:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Korvaa `<platform>` alustalla, jossa tätä säilöä suoritetaan. Jos käytät IoT Edgeä Raspberry Pi -laitteessa, aseta arvoksi `linux/armhf`, muussa tapauksessa aseta arvoksi `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Tehtävä – siirrä säilösi säilörekisteriin

1. Siirrä säilösi säilörekisteriin seuraavalla komennolla:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Korvaa `<Container registry name>` säilörekisterillesi käyttämälläsi nimellä.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Voit varmistaa siirron luettelemalla rekisterissä olevat säilöt seuraavalla komennolla:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Korvaa `<Container registry name>` säilörekisterillesi käyttämälläsi nimellä.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Luokittelijasi näkyy tulosteessa.

## Ota säilösi käyttöön

Säilösi voidaan nyt ottaa käyttöön IoT Edge -laitteessasi. Käyttöönottoa varten sinun on määritettävä käyttöönottomanifesti – JSON-dokumentti, jossa luetellaan reunalaitteeseen käyttöönotettavat moduulit.

### Tehtävä – luo käyttöönottomanifesti

1. Luo uusi tiedosto nimeltä `deployment.json` johonkin tietokoneesi sijaintiin.

1. Lisää tiedostoon seuraava:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Löydät tämän tiedoston [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) kansiosta.

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Suorita seuraava komento käyttöönottomanifestin sisältävästä kansiosta:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Korvaa `<hub_name>` IoT Hubisi nimellä.

    The image classifier module will be deployed to your edge device.

### Tehtävä – varmista, että luokittelija on käynnissä

1. Muodosta yhteys IoT Edge -laitteeseen:

    * Jos käytät IoT Edgen suorittamiseen Raspberry Pi -laitetta, muodosta yhteys SSH:lla joko päätteestä tai VS Coden etä-SSH-istunnon kautta
    * Jos käytät IoT Edgeä Windowsin Linux-säilössä, noudata oppaan ohjeita [määrityksen onnistumisen varmistaminen](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) muodostaaksesi yhteyden IoT Edge -laitteeseen.
    * Jos käytät IoT Edgeä virtuaalikoneessa, voit muodostaa siihen SSH-yhteyden käyttämällä `adminUsername` -tunnusta ja `password` virtuaalikonetta luodessasi määrittämääsi salasanaa sekä IP-osoitetta tai DNS-nimeä:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Tai:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Anna salasanasi, kun sitä pyydetään

1. Kun yhteys on muodostettu, hae IoT Edge -moduulien luettelo seuraavalla komennolla:

    ```sh
    iotedge list
    ```

    > 💁 Tämä komento on ehkä suoritettava komennolla `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Tarkista kuvien luokittelijamoduulin lokit seuraavalla komennolla:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Tämä komento on ehkä suoritettava komennolla `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Tehtävä – testaa kuvien luokittelijaa

1. Voit testata kuvien luokittelijaa CURL-komennolla käyttämällä IoT Edge -agenttia suorittavan tietokoneen IP-osoitetta tai isäntänimeä. Etsi IP-osoite:

    * Jos käytät samaa konetta, jossa IoT Edge on käynnissä, voit käyttää `localhost` isäntänimenä.
    * Jos käytät virtuaalikonetta, voit käyttää sen IP-osoitetta tai DNS-nimeä
    * Muussa tapauksessa voit selvittää IoT Edgeä suorittavan koneen IP-osoitteen seuraavasti:
      * Jos käytät Windows 10:tä, noudata opasta [IP-osoitteen etsiminen](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Jos käytät macOS:ää, noudata opasta [IP-osoitteen etsiminen Macissa](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Jos käytät Linuxia, katso yksityisen IP-osoitteen etsimistä käsittelevä osio oppaasta [IP-osoitteen etsiminen Linuxissa](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Voit testata säilöä paikallisella tiedostolla suorittamalla seuraavan curl-komennon:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Korvaa `<IP address or name>` IoT Edgeä suorittavan tietokoneen IP-osoitteella tai isäntänimellä. Korvaa `<file_Name>` testattavan tiedoston nimellä.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Ennusteavainta ei tarvitse antaa, koska tässä ei käytetä Azure-resurssia. Sen sijaan suojaus määritettäisiin sisäisessä verkossa sisäisten suojaustarpeiden mukaan, eikä siinä turvauduttaisi julkiseen päätepisteeseen ja API-avaimeen.

## Käytä IoT Edge -laitettasi

Kun kuvien luokittelija on nyt otettu käyttöön IoT Edge -laitteessa, voit käyttää sitä IoT-laitteestasi.

### Tehtävä – käytä IoT Edge -laitettasi

Käy läpi sopiva opas kuvien luokittelemiseksi IoT Edge -luokittelijalla:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Yksilevytietokone – Raspberry Pi/Virtuaalinen IoT-laite](single-board-computer.md)

### Mallin uudelleenkoulutus

Yksi IoT Edgessä suoritettavien kuvien luokittelijoiden haittapuolista on se, etteivät ne ole yhteydessä Custom Vision -projektiisi. Jos katsot Custom Visionin **Predictions** -välilehteä, et näe kuvia, jotka reunapohjainen luokittelija on luokitellut.

Näin kuuluukin tapahtua: kuvia ei lähetetä pilveen luokiteltaviksi, joten ne eivät ole käytettävissä pilvessä. IoT Edgen käytön etuna on yksityisyys, sillä kuvat eivät poistu verkostasi. Toinen etu on mahdollisuus työskennellä offline-tilassa, jolloin kuvia ei tarvitse ladata, kun laitteella ei ole internetyhteyttä. Haittapuolena on mallin parantaminen: sinun on toteutettava jokin toinen tapa tallentaa kuvia, jotta ne voidaan luokitella manuaalisesti uudelleen ja parantaa sekä uudelleenkouluttaa kuvien luokittelijaa.

✅ Mieti, millä tavoilla voisit ladata kuvia luokittelijan uudelleenkoulutusta varten.

---

## 🚀 Haaste

Tekoälymallien suorittaminen reunalaitteissa voi olla nopeampaa kuin pilvessä, koska verkkoviive on lyhyempi. Se voi olla myös hitaampaa, sillä mallia suorittava laitteisto ei välttämättä ole yhtä tehokas kuin pilven laitteisto.

Mittaa suoritusaikoja ja vertaa, onko kutsu reunalaitteeseesi nopeampi vai hitaampi kuin kutsu pilveen. Pohdi, mistä ero tai eron puuttuminen voi johtua. Selvitä, miten tekoälymalleja voi suorittaa reunalaitteissa nopeammin erikoislaitteiston avulla.

## Oppitunnin jälkeinen tietovisa

[Oppitunnin jälkeinen tietovisa](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Kertaus ja itsenäinen opiskelu

* Lue lisää säilöistä [Wikipedian käyttöjärjestelmätason virtualisointia käsittelevältä sivulta](https://wikipedia.org/wiki/OS-level_virtualization)
* Lue lisää reunalaskennasta ja siitä, miten 5G voi edistää reunalaskentaa [NetworkWorldin artikkelista ”Mitä reunalaskenta on ja miksi sillä on merkitystä?”](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Katso lisätietoja tekoälypalveluiden suorittamisesta IoT Edgessä [Microsoft Channel9:n Learn Live -jaksosta, jossa opetellaan käyttämään Azure IoT Edgeä ennalta määritetyssä reunalaitteen tekoälypalvelussa kielentunnistukseen](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Tehtävä

[Suorita muita palveluita reunalaitteessa](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->