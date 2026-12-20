# Kouluta varastontunnistin

![Tämän oppitunnin yleiskatsaus sketchnote-muodossa](../../../../../translated_images/fi/lesson-19.cf6973cecadf080c.webp)

> Sketchnote-kuvitus: [Nitya Narasimhan](https://github.com/nitya). Napsauta kuvaa nähdäksesi sen suurempana.

Tällä videolla esitellään objektintunnistusta Azure Custom Vision -palvelulla, jota käsitellään tällä oppitunnilla.

[![Custom Vision 2 – objektintunnistus helposti | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Katso video napsauttamalla yllä olevaa kuvaa

## Ennakkokysely

[Ennakkokysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Johdanto

Edellisessä projektissa käytit tekoälyä kuv luokittelijan kouluttamiseen – mallin, joka osaa kertoa, sisältääkö kuva jotakin, kuten kypsiä tai raakoja hedelmiä. Toinen kuvien kanssa käytettävä tekoälymalli on objektintunnistin. Nämä mallit eivät luokittele kuvaa tunnisteiden perusteella, vaan ne koulutetaan tunnistamaan objekteja ja löytämään ne kuvista. Ne eivät siis ainoastaan havaitse, että objekti on kuvassa, vaan myös sen, missä kohtaa kuvaa se sijaitsee. Näin voit laskea kuvissa olevat objektit.

Tällä oppitunnilla opit objektintunnistuksesta, muun muassa siitä, miten sitä voidaan käyttää vähittäiskaupassa. Opit myös kouluttamaan objektintunnistimen pilvessä.

Tällä oppitunnilla käsittelemme seuraavia aiheita:

* [Objektintunnistus](#object-detection)
* [Objektintunnistuksen käyttö vähittäiskaupassa](#use-object-detection-in-retail)
* [Objektintunnistimen kouluttaminen](#train-an-object-detector)
* [Objektintunnistimen testaaminen](#test-your-object-detector)
* [Objektintunnistimen uudelleenkouluttaminen](#retrain-your-object-detector)

## Objektintunnistus

Objektintunnistuksessa tekoälyä käytetään objektien havaitsemiseen kuvista. Toisin kuin edellisessä projektissa kouluttamasi kuv luokittelija, objektintunnistus ei pyri ennustamaan koko kuvan parasta tunnistetta, vaan löytämään kuvasta yhden tai useamman objektin.

### Objektintunnistus ja kuvien luokittelu

Kuvien luokittelussa kuva luokitellaan kokonaisuutena: millä todennäköisyydellä koko kuva vastaa kutakin tunnistetta. Saat todennäköisyydet jokaiselle tunnisteelle, jota käytettiin mallin kouluttamiseen.

![Cashewpähkinöiden ja tomaattipyreen kuvien luokittelu](../../../../../translated_images/fi/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Yllä olevassa esimerkissä kaksi kuvaa luokitellaan mallilla, joka on koulutettu luokittelemaan cashewpähkinärasioita ja tomaattipyreetölkkejä. Ensimmäisessä kuvassa on rasia cashewpähkinöitä, ja kuv luokittelija antaa kaksi tulosta:

| Tunniste            | Todennäköisyys |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Toisessa kuvassa on tomaattipyreetölkki, ja tulokset ovat seuraavat:

| Tunniste            | Todennäköisyys |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Näitä arvoja voisi käyttää yhdessä kynnysprosentin kanssa kuvan sisällön ennustamiseen. Mutta entä jos kuvassa olisi useita tomaattipyreetölkkejä tai sekä cashewpähkinöitä että tomaattipyreetä? Tulokset eivät luultavasti vastaisi tarpeitasi. Tässä objektintunnistus on hyödyllinen.

Objektintunnistuksessa malli koulutetaan tunnistamaan objekteja. Sen sijaan, että sille annettaisiin kuvia, joissa objekti esiintyy, ja kerrottaisiin, että kukin kuva kuuluu yhteen tunnisteryhmään, kuvasta rajataan tiettyä objektia sisältävä alue ja merkitään se tunnisteella. Kuvassa voi merkitä yhden tai useita objekteja. Näin malli oppii, miltä objekti itsessään näyttää, eikä vain sitä, miltä objektia sisältävät kuvat näyttävät.

Kun käytät mallia kuvien ennustamiseen, et saa tunnisteiden ja prosenttiosuuksien luetteloa, vaan luettelon havaituista objekteista, niiden rajauslaatikoista ja todennäköisyydestä, jolla objekti vastaa sille annettua tunnistetta.

> 🎓 *Rajauslaatikot* ovat objektia ympäröiviä laatikoita.

![Cashewpähkinöiden ja tomaattipyreen objektintunnistus](../../../../../translated_images/fi/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Yllä olevassa kuvassa on sekä rasia cashewpähkinöitä että kolme tomaattipyreetölkkiä. Objektintunnistin havaitsi cashewpähkinät ja palautti niitä ympäröivän rajauslaatikon sekä prosenttiosuuden, jolla laatikko sisältää kyseisen objektin – tässä tapauksessa 97,6 %. Objektintunnistin havaitsi myös kolme tomaattipyreetölkkiä ja palautti niille kolme erillistä rajauslaatikkoa, yhden kullekin havaitulle tölkille. Kunkin laatikon yhteydessä on todennäköisyysprosentti sille, että laatikko sisältää tomaattipyreetölkin.

✅ Mieti erilaisia tilanteita, joissa haluaisit käyttää kuvapohjaisia tekoälymalleja. Missä tarvittaisiin luokittelua ja missä objektintunnistusta?

### Miten objektintunnistus toimii

Objektintunnistuksessa käytetään monimutkaisia ML-malleja. Nämä mallit jakavat kuvan useisiin soluihin ja tarkistavat sitten, onko rajauslaatikon keskipiste sellaisen kuvan keskipiste, joka vastaa jotakin mallin kouluttamiseen käytettyä kuvaa. Voit ajatella tätä ikään kuin kuv luokittelijana, jota ajetaan kuvan eri osissa vastaavuuksien etsimiseksi.

> 💁 Tämä on karkea yksinkertaistus. Objektintunnistukseen on monia tekniikoita, ja voit lukea niistä lisää [Wikipedian objektintunnistussivulta](https://wikipedia.org/wiki/Object_detection).

Objektintunnistukseen on useita erilaisia malleja. Erityisen tunnettu malli on [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), joka on erittäin nopea ja pystyy tunnistamaan 20 eri objekt luokkaa, kuten ihmisiä, koiria, pulloja ja autoja.

✅ Lue YOLO-mallista osoitteessa [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objektintunnistusmalleja voidaan kouluttaa uudelleen siirto-oppimisen avulla tunnistamaan mukautettuja objekteja.

## Objektintunnistuksen käyttö vähittäiskaupassa

Objektintunnistuksella on monia käyttötarkoituksia vähittäiskaupassa. Esimerkkejä:

* **Varaston tarkistaminen ja laskeminen** – hyllyjen vähäisen varastotilanteen tunnistaminen. Jos varastoa on liian vähän, henkilökunnalle tai hyllyjä täydentäville roboteille voidaan lähettää ilmoituksia.
* **Maskien tunnistaminen** – kansanterveystilanteissa kaupoissa, joissa maskien käyttöä edellytetään, objektintunnistus voi tunnistaa maskia käyttävät ja käyttämättömät ihmiset.
* **Automaattinen laskutus** – automaattikaupoissa hyllyiltä otettujen tuotteiden tunnistaminen ja asiakkaiden laskuttaminen asianmukaisesti.
* **Vaarojen tunnistaminen** – lattialla olevien rikkoutuneiden tuotteiden tai läikkyneiden nesteiden havaitseminen ja siivoushenkilökunnan hälyttäminen.

✅ Selvitä lisää: Mitä muita objektintunnistuksen käyttötapauksia vähittäiskaupassa on?

## Objektintunnistimen kouluttaminen

Voit kouluttaa objektintunnistimen Custom Visionilla samalla tavalla kuin koulutit kuv luokittelijan.

### Tehtävä – luo objektintunnistin

1. Luo tätä projektia varten resurssiryhmä nimeltä `stock-detector`

1. Luo maksuton Custom Vision -koulutusresurssi ja maksuton Custom Vision -ennusteresurssi `stock-detector` resurssiryhmään. Anna niille nimet `stock-detector-training` ja `stock-detector-prediction`.

    > 💁 Sinulla voi olla vain yksi maksuton koulutus- ja ennusteresurssi, joten varmista, että olet poistanut aiempien oppituntien projektin resurssit.

    > ⚠️ Voit tarvittaessa katsoa [projektin 4 oppitunnin 1 ohjeet koulutus- ja ennusteresurssien luomiseen](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Avaa Custom Vision -portaali osoitteessa [CustomVision.ai](https://customvision.ai)ja kirjaudu sisään Azure-tilisi Microsoft-tilillä.

1. Seuraa ohjeen [Create a new Project -osaa Microsoft Docsin pikaoppaasta Build an object detector](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) uuden Custom Vision -projektin luomiseksi. Käyttöliittymä voi muuttua, ja nämä ohjeet ovat aina ajantasaisin viite.

    Nimeä projektisi `stock-detector`.

    Kun luot projektin, muista käyttää aiemmin luomaasi `stock-detector-training` resurssia. Valitse *Object Detection* projektityypiksi ja *Products on Shelves* toimialueeksi.

    ![Custom Vision -projektin asetukset: nimeksi on asetettu fruit-quality-detector, kuvausta ei ole, resurssiksi on asetettu fruit-quality-detector-training, projektityypiksi on asetettu luokittelu, luokittelutyypiksi moniluokkainen ja toimialueeksi ruoka](../../../../../translated_images/fi/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Products on Shelves -toimialue on suunniteltu erityisesti myymälähyllyjen varastotilanteen tunnistamiseen. Lue eri toimialueista lisää Microsoft Docsin ohjeesta [Select a domain](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Tutustu rauhassa objektintunnistimesi Custom Vision -käyttöliittymään.

### Tehtävä – kouluta objektintunnistimesi

Mallin kouluttamiseen tarvitset joukon kuvia, joissa on objekteja, jotka haluat tunnistaa.

1. Kerää kuvia, joissa on tunnistettava objekti. Tarvitset kustakin tunnistettavasta objektista vähintään 15 kuvaa eri kulmista ja erilaisissa valaistusolosuhteissa, mutta mitä enemmän, sen parempi. Tämä objektintunnistin käyttää *Products on Shelves* -toimialuetta, joten yritä asetella objektit ikään kuin ne olisivat kaupan hyllyllä. Tarvitset myös muutamia kuvia mallin testaamiseen. Jos tunnistat useampaa kuin yhtä objektia, testikuvissa kannattaa olla kaikki objektit.

    > 💁 Kuvissa, joissa on useita eri objekteja, jokainen kuvassa oleva objekti lasketaan mukaan kyseisen objektin 15 kuvan vähimmäismäärään.

    Kuvien tulee olla PNG- tai JPEG-tiedostoja ja kooltaan alle 6 Mt. Jos esimerkiksi otat kuvat iPhonella, ne voivat olla suuritarkkuuksisia HEIC-kuvia, jotka täytyy muuntaa ja mahdollisesti pienentää. Mitä enemmän kuvia, sen parempi. Kypsiä ja raakoja hedelmiä sisältäviä kuvia tulisi olla suunnilleen yhtä paljon.

    Malli on suunniteltu hyllyillä oleville tuotteille, joten yritä ottaa kuvat objekteista hyllyillä.

    Esimerkkikuvia, joita voit käyttää, löytyy [images](../../../../../5-retail/lessons/1-train-stock-detector/images) -kansiosta. Siellä on kuvia cashewpähkinöistä ja tomaattipyreestä.

1. Seuraa Microsoft Docsin pikaoppaan Build an object detector osion [Upload and tag images](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) ohjeita koulutuskuvien lataamiseen. Luo sopivat tunnisteet sen mukaan, millaisia objekteja haluat tunnistaa.

    ![Valintaikkunat, joissa ladataan kuvia kypsistä ja raaoista banaaneista](../../../../../translated_images/fi/image-upload-object-detector.77c7892c3093cb59.webp)

    Piirrä objektien rajauslaatikot tiiviisti objektin ympärille. Kaikkien kuvien rajaaminen voi kestää hetken, mutta työkalu tunnistaa ehdottamansa rajauslaatikot, mikä nopeuttaa työtä.

    ![Tomaattipyreen merkitseminen tunnisteella](../../../../../translated_images/fi/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Jos sinulla on kustakin objektista yli 15 kuvaa, voit kouluttaa mallin 15 kuvan jälkeen ja käyttää sitten **Suggested tags** -ominaisuutta. Se käyttää koulutettua mallia objektien tunnistamiseen kuvissa, joita ei ole vielä merkitty tunnisteilla. Voit sitten vahvistaa havaitut objektit tai hylätä ne ja piirtää rajauslaatikot uudelleen. Tämä voi säästää *paljon* aikaa.

1. Seuraa Microsoft Docsin pikaoppaan Build an object detector osion [Train the detector](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) ohjeita objektintunnistimen kouluttamiseen tunnisteilla merkityillä kuvillasi.

    Sinulle annetaan vaihtoehtoja koulutustyypiksi. Valitse **Quick Training**.

Tämän jälkeen objektintunnistin koulutetaan. Koulutuksen valmistuminen kestää muutaman minuutin.

## Objektintunnistimen testaaminen

Kun objektintunnistimesi on koulutettu, voit testata sitä antamalla sille uusia kuvia, joista se tunnistaa objekteja.

### Tehtävä – testaa objektintunnistimesi

1. Käytä **Quick Test** -painiketta testikuvien lataamiseen ja objektien tunnistuksen tarkistamiseen. Käytä aiemmin luomiasi testikuvia, älä koulutuksessa käyttämiäsi kuvia.

    ![Kolme tomaattipyreetölkkiä tunnistettu todennäköisyyksillä 38 %, 35,5 % ja 34,6 %](../../../../../translated_images/fi/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Kokeile kaikkia käytettävissäsi olevia testikuvia ja tarkkaile todennäköisyyksiä.

## Objektintunnistimen uudelleenkouluttaminen

Testatessasi objektintunnistinta et ehkä saa odottamiasi tuloksia, aivan kuten edellisen projektin kuv luokittelijoiden kanssa. Voit parantaa objektintunnistinta kouluttamalla sen uudelleen kuvilla, joiden tunnistuksessa se epäonnistui.

Aina kun teet ennusteen pikatestillä, kuva ja tulokset tallennetaan. Voit käyttää näitä kuvia mallisi uudelleenkouluttamiseen.

1. Avaa **Predictions** -välilehti löytääksesi testaukseen käyttämäsi kuvat

1. Vahvista oikeat tunnistukset, poista virheelliset ja lisää puuttuvat objektit.

1. Kouluta malli uudelleen ja testaa se uudestaan.

---

## 🚀 Haaste

Mitä tapahtuisi, jos käyttäisit objektintunnistinta samankaltaisiin tuotteisiin, kuten saman tuotemerkin tomaattipyree- ja tomaattimurskatölkkeihin?

Jos sinulla on samankaltaisia tuotteita, kokeile niiden tunnistamista lisäämällä kuvia niistä objektintunnistimeesi.

## Lopputentti

[Lopputentti](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Kertaus ja itsenäinen opiskelu

* Objektintunnistinta kouluttaessasi näit arvoja nimeltä *Precision*, *Recall*, ja *mAP* joilla arvioidaan luotua mallia. Lue näistä arvoista lisää Microsoft Docsin pikaoppaan Build an object detector osiosta [Evaluate the detector](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Lue lisää objektintunnistuksesta [Wikipedian objektintunnistussivulta](https://wikipedia.org/wiki/Object_detection)

## Tehtävä

[Vertaa toimialueita](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->