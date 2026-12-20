# Kouluta hedelmien laadun tunnistin

![Oppitunnin yleiskatsaus sketchnote-kuvana](../../../../../translated_images/fi/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote-kuvan tekijä: [Nitya Narasimhan](https://github.com/nitya). Klikkaa kuvaa nähdäksesi sen suurempana.

Tällä videolla esitellään Azure Custom Vision -palvelu, jota käsitellään tässä oppitunnissa.

[![Custom Vision – koneoppiminen helposti | Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Katso video klikkaamalla yllä olevaa kuvaa

## Ennakkotesti

[Ennakkotesti](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Johdanto

Tekoälyn (AI) ja koneoppimisen (ML) viimeaikainen yleistyminen tarjoaa nykypäivän kehittäjille monenlaisia mahdollisuuksia. ML-malleja voidaan kouluttaa tunnistamaan kuvista erilaisia asioita, kuten kypsymättömiä hedelmiä. Tätä voidaan hyödyntää IoT-laitteissa, joiden avulla tuotteita voidaan lajitella sadonkorjuun yhteydessä tai tehtaiden ja varastojen käsittelyn aikana.

Tässä oppitunnissa opit kuvien luokittelusta eli siitä, miten ML-mallien avulla erotetaan toisistaan eri asioita esittävät kuvat. Opit kouluttamaan kuvien luokittimen erottamaan hyvälaatuiset hedelmät huonolaatuisista, kuten ali- tai ylikypsistä, kolhiintuneista tai mädäntyneistä hedelmistä.

Tässä oppitunnissa käsittelemme seuraavia aiheita:

* [Ruoan lajittelu tekoälyn ja koneoppimisen avulla](#using-ai-and-ml-to-sort-food)
* [Kuvien luokittelu koneoppimisen avulla](#image-classification-via-machine-learning)
* [Kuvien luokittimen kouluttaminen](#train-an-image-classifier)
* [Kuvien luokittimen testaaminen](#test-your-image-classifier)
* [Kuvien luokittimen uudelleenkouluttaminen](#retrain-your-image-classifier)

## Ruoan lajittelu tekoälyn ja koneoppimisen avulla

Maailman väestön ruokkiminen on vaikeaa, varsinkin niin, että ruoka pysyy kaikille kohtuuhintaisena. Yksi suurimmista kustannuksista on työvoima, joten maanviljelijät turvautuvat yhä useammin automaatioon ja IoT:n kaltaisiin työkaluihin työvoimakustannusten pienentämiseksi. Käsin korjaaminen vaatii paljon työtä (ja on usein raskasta raadantaa), joten se korvataan koneilla erityisesti vauraammissa maissa. Vaikka koneiden käyttö sadonkorjuussa säästää rahaa, sillä on myös huono puolensa: tuotteita ei voida lajitella sadonkorjuun aikana.

Kaikki sato ei kypsy tasaisesti. Esimerkiksi tomaattiköynnöksessä voi olla vielä vihreitä tomaatteja, kun suurin osa sadosta on jo valmis korjattavaksi. Vaikka niiden korjaaminen ennenaikaisesti on tuhlausta, viljelijälle on halvempaa ja helpompaa korjata kaikki koneilla ja hävittää kypsymättömät tuotteet myöhemmin.

✅ Tarkastele erilaisia hedelmiä tai vihanneksia, jotka kasvavat lähelläsi maatilalla tai puutarhassasi, tai joita on kaupoissa. Ovatko ne kaikki yhtä kypsiä vai huomaatko eroja?

Automaattisen sadonkorjuun yleistyessä tuotteiden lajittelu siirtyi pellolta tehtaalle. Ruoka kulki pitkiä kuljetinhihnoja pitkin, ja työntekijäryhmät poimivat siitä kaiken, mikä ei täyttänyt vaadittuja laatustandardeja. Koneet tekivät sadonkorjuusta halvempaa, mutta ruoan käsinlajittelusta aiheutui yhä kustannuksia.

![Jos punainen tomaatti tunnistetaan, se jatkaa matkaansa keskeytyksettä. Jos tunnistetaan vihreä tomaatti, vipu sinkauttaa sen jäteastiaan](../../../../../translated_images/fi/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Seuraavaksi lajitteluun alettiin käyttää koneita, jotka oli joko rakennettu osaksi sadonkorjuukonetta tai sijoitettu käsittelylaitoksiin. Näiden koneiden ensimmäinen sukupolvi käytti optisia antureita värien tunnistamiseen ja ohjasi toimilaitteita, jotka työnsivät vihreät tomaatit vipujen tai ilmapuhallusten avulla jäteastiaan. Punaiset tomaatit saivat jatkaa matkaansa kuljetinhihnojen verkostossa.

Tällä videolla tomaatit putoavat kuljetinhihnalta toiselle, ja vihreät tomaatit tunnistetaan ja sinkautetaan vipujen avulla astiaan.

✅ Millaisia olosuhteita tehtaassa tai pellolla tarvitaan, jotta optiset anturit toimisivat oikein?

Näiden lajittelukoneiden uusimmissa versioissa hyödynnetään tekoälyä ja koneoppimista. Niissä käytetään malleja, jotka on koulutettu erottamaan hyvälaatuiset tuotteet huonolaatuisista. Pelkkien selvien värieron, kuten vihreiden ja punaisten tomaattien, lisäksi tunnistetaan myös hienovaraisempia ulkonäköeroja, jotka voivat viitata sairauteen tai kolhuihin.

## Kuvien luokittelu koneoppimisen avulla

Perinteisessä ohjelmoinnissa otat dataa, sovellat siihen algoritmia ja saat tuloksen. Esimerkiksi edellisessä projektissa käytit GPS-koordinaatteja ja georajaa, sovelsit Azure Mapsin tarjoamaa algoritmia ja sait tulokseksi tiedon siitä, oliko piste georajan sisä- vai ulkopuolella. Syötät lisää dataa ja saat lisää tuloksia.

![Perinteisessä kehityksessä syöte ja algoritmi tuottavat tuloksen. Koneoppimisessa syöte- ja tulosdataa käytetään mallin kouluttamiseen, ja malli voi luoda uutta tulosdataa uusien syötetietojen perusteella](../../../../../translated_images/fi/traditional-vs-ml.5c20c169621fa539.webp)

Koneoppimisessa tämä toimii päinvastoin: aloitat datasta ja tunnetuista tuloksista, ja koneoppimisalgoritmi oppii datasta. Voit sitten käyttää koulutettua algoritmia, jota kutsutaan *koneoppimismalliksi* tai *malliksi*, ja syöttää sille uutta dataa saadaksesi uusia tuloksia.

> 🎓 Prosessia, jossa koneoppimisalgoritmi oppii datasta, kutsutaan *kouluttamiseksi*. Syötteitä ja tunnettuja tuloksia kutsutaan *koulutusdataksi*.

Voit esimerkiksi syöttää mallille miljoonia kuvia kypsymättömistä banaaneista koulutusdatana ja määrittää koulutuksen tulokseksi `unripe`, ja miljoonia kuvia kypsistä banaaneista koulutusdatana sekä määrittää tulokseksi `ripe`. ML-algoritmi luo sitten tämän datan perusteella mallin. Kun annat mallille uuden kuvan banaanista, se ennustaa, onko banaani kypsä vai kypsymätön.

> 🎓 ML-mallien tuloksia kutsutaan *ennusteiksi*

![Kaksi banaania: kypsän banaanin ennuste on 99,7 % kypsä ja 0,3 % kypsymätön; kypsymättömän banaanin ennuste on 1,4 % kypsä ja 98,6 % kypsymätön](../../../../../translated_images/fi/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML-mallit eivät anna kyllä- tai ei-vastausta, vaan todennäköisyyksiä. Esimerkiksi mallille voidaan näyttää banaanin kuva, ja se ennustaa, että banaani on `ripe` 99,7-prosenttisella todennäköisyydellä kypsä ja `unripe` 0,3-prosenttisella todennäköisyydellä kypsymätön. Koodisi valitsee sitten todennäköisimmän ennusteen ja päättelee banaanin olevan kypsä.

Tällaisten kuvien tunnistamiseen käytettävää ML-mallia kutsutaan *kuvien luokittimeksi* – sille annetaan nimettyjä kuvia, minkä jälkeen se luokittelee uusia kuvia näiden nimikkeiden perusteella.

> 💁 Tämä on yksinkertaistus, ja malleja voidaan kouluttaa monilla muillakin tavoilla, joissa ei aina tarvita nimettyjä tuloksia, kuten ohjaamattomassa oppimisessa. Jos haluat oppia lisää koneoppimisesta, tutustu kurssiin [Koneoppimista aloittelijoille – 24 oppitunnin kurssi](https://aka.ms/ML-beginners).

## Kuvien luokittimen kouluttaminen

Kuvien luokittimen onnistunut kouluttaminen vaatii miljoonia kuvia. Kun kuvien luokitin on koulutettu miljoonilla tai miljardeilla erilaisilla kuvilla, sitä voidaan kuitenkin käyttää uudelleen ja kouluttaa uudelleen pienellä kuvamäärällä hyvien tulosten saamiseksi. Tätä kutsutaan *siirto-oppimiseksi*.

> 🎓 Siirto-oppimisessa aiemmin koulutetun ML-mallin oppeja siirretään uuteen malliin, joka perustuu uuteen dataan.

Kun kuvien luokitin on koulutettu tunnistamaan monenlaisia kuvia, se osaa hyvin tunnistaa muotoja, värejä ja kuvioita. Siirto-oppimisen avulla malli voi hyödyntää jo oppimaansa kuvien osien tunnistamisesta ja käyttää sitä uusien kuvien tunnistamiseen.

![Kun osaat tunnistaa muotoja, voit yhdistää niitä eri tavoin ja muodostaa veneen tai kissan](../../../../../translated_images/fi/shapes-to-images.1a309f0ea88dd66f.webp)

Tätä voi verrata lasten muotopalakirjoihin: kun osaat tunnistaa puoliympyrän, suorakulmion ja kolmion, voit tunnistaa purjeveneen tai kissan sen mukaan, miten nämä muodot on yhdistetty. Kuvien luokitin tunnistaa muodot, ja siirto-oppiminen opettaa sille, millaisesta muotojen yhdistelmästä muodostuu vene, kissa tai kypsä banaani.

Tähän on saatavilla monenlaisia työkaluja, mukaan lukien pilvipalvelut, joiden avulla voit kouluttaa mallisi ja käyttää sitä sitten verkko-APIen kautta.

> 💁 Näiden mallien kouluttaminen vaatii paljon laskentatehoa, jota tuotetaan yleensä näytönohjaimilla eli GPU:illa. Sama erikoislaitteisto, jonka ansiosta Xbox-pelit näyttävät upeilta, sopii myös koneoppimismallien kouluttamiseen. Pilvipalvelussa voit vuokrata tehokkaita GPU-tietokoneita mallien koulutusta varten ja saada käyttöösi tarvitsemasi laskentatehon juuri siksi ajaksi, kun sitä tarvitset.

## Custom Vision

Custom Vision on pilvipohjainen työkalu kuvien luokittimien kouluttamiseen. Sen avulla voit kouluttaa luokittimen vain muutamalla kuvalla. Voit ladata kuvia verkkoportaalin, verkko-API:n tai SDK:n kautta ja antaa kullekin kuvalle *tunnisteen* joka ilmaisee kuvan luokan. Tämän jälkeen koulutat mallin ja testaat sen toimintaa. Kun olet tyytyväinen malliin, voit julkaista siitä versioita, joita voi käyttää verkko-API:n tai SDK:n kautta.

![Azure Custom Vision -logo](../../../../../translated_images/fi/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Voit kouluttaa mukautetun vision mallin niinkin vähillä kuin viidellä kuvalla luokkaa kohden, mutta useammasta kuvasta on hyötyä. Tulokset paranevat, kun kuvia on vähintään 30.

Custom Vision on osa Microsoftin Cognitive Services -tekoälytyökalujen valikoimaa. Näitä tekoälytyökaluja voi käyttää joko ilman koulutusta tai vähäisellä koulutuksella. Niihin kuuluu puheentunnistus ja kääntäminen, kielen ymmärtäminen sekä kuvien analysointi. Palveluita on saatavilla Azuresta maksuttomalla palvelutasolla.

> 💁 Maksuton palvelutaso riittää hyvin mallin luomiseen ja kouluttamiseen sekä sen käyttämiseen kehitystyössä. Maksuttoman palvelutason rajoituksista voit lukea sivulta [Custom Visionin rajoitukset ja kiintiöt Microsoftin dokumentaatiossa](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Tehtävä – kognitiivisten palveluiden resurssin luominen

Custom Visionin käyttöä varten sinun on ensin luotava Azureen kaksi kognitiivisten palveluiden resurssia Azure CLI:n avulla: toinen Custom Visionin koulutusta ja toinen ennusteiden tekemistä varten.

1. Luo tätä projektia varten resurssiryhmä nimeltä `fruit-quality-detector`

1. Luo maksuton Custom Vision -koulutusresurssi seuraavalla komennolla:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Korvaa `<location>` sijainnilla, jota käytit resurssiryhmää luodessasi.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Käytä `S0` SKU:ta, jos sinulla on jo maksuton tili jossakin Cognitive Services -palvelussa.

1. Luo maksuton Custom Vision -ennusteresurssi seuraavalla komennolla:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Korvaa `<location>` sijainnilla, jota käytit resurssiryhmää luodessasi.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Tehtävä – kuvien luokitinprojektin luominen

1. Avaa Custom Vision -portaali osoitteessa [CustomVision.ai](https://customvision.ai)ja kirjaudu sisään Microsoft-tilillä, jota käytit Azure-tilissäsi.

1. Luo uusi Custom Vision -projekti noudattamalla Microsoftin dokumentaation luokittimen luomisen pikaoppaan osiota [Luo uusi projekti](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) . Käyttöliittymä saattaa muuttua, ja dokumentaatio on aina ajantasaisin ohje.

    Nimeä projektisi `fruit-quality-detector`.

    Kun luot projektin, muista käyttää aiemmin luomaasi `fruit-quality-detector-training` resurssia. Valitse *Luokittelu* projektityypiksi, *Moniluokkainen* luokittelutyypiksi ja *Ruoka* toimialueeksi.

    ![Mukautetun Vision-projektin asetukset: nimeksi on asetettu fruit-quality-detector, kuvaus puuttuu, resurssiksi on valittu fruit-quality-detector-training, projektityypiksi luokittelu, luokittelutyypiksi moniluokkainen ja toimialueeksi ruoka](../../../../../translated_images/fi/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Tutustu rauhassa kuvien luokittimen Custom Vision -käyttöliittymään.

### Tehtävä – kuvien luokitinprojektin kouluttaminen

Kuvien luokittimen kouluttamista varten tarvitset useita hedelmäkuvia, sekä hyvä- että huonolaatuisista hedelmistä. Merkitse ne hyvä- ja huonolaatuisiksi, esimerkiksi kypsä ja ylikypsä banaani.

> 💁 Nämä luokittimet voivat luokitella mitä tahansa kuvia. Jos sinulla ei ole saatavilla erikypsyyksisiä hedelmiä, voit käyttää kahta eri hedelmälajia tai vaikkapa kissoja ja koiria!

Ihannetapauksessa jokaisessa kuvassa näkyy vain hedelmä, ja tausta on joko aina samanlainen tai vaihtelee paljon. Varmista, ettei taustalla ole mitään sellaista, mikä liittyy nimenomaan kypsään tai kypsymättömään hedelmään.

> 💁 On tärkeää välttää tiettyjä taustoja tai sellaisia kuvassa näkyviä asioita, jotka eivät liity kyseisen tunnisteen mukaiseen luokiteltavaan kohteeseen. Muuten luokitin saattaa tehdä luokituksen taustan perusteella. Eräs ihosyöpäluokitin koulutettiin normaaleilla ja syöpäkasvaimia sisältävillä luomilla, ja kaikissa syöpäkasvaimia sisältävissä kuvissa oli niiden kokoa mittaava viivain. Kävi ilmi, että luokitin tunnisti kuvista viivaimet lähes 100-prosenttisella tarkkuudella, ei syöpäkasvaimia.

Kuvien luokittimet toimivat hyvin pienellä tarkkuudella. Esimerkiksi Custom Vision voi ottaa koulutus- ja ennustuskuvia, joiden koko on enintään 10240x10240, mutta se kouluttaa mallin ja suorittaa sen 227x227-kokoisilla kuvilla. Suuremmat kuvat pienennetään tähän kokoon, joten varmista, että luokiteltava kohde täyttää suuren osan kuvasta. Muuten se voi jäädä liian pieneksi luokittimen käyttämässä pienemmässä kuvassa.

1. Kerää kuvia luokitinta varten. Luokittimen kouluttamiseen tarvitaan vähintään 5 kuvaa kutakin tunnistetta kohti, mutta mitä enemmän, sitä parempi. Tarvitset myös muutaman lisäkuvan luokittimen testaamiseen. Kaikkien kuvien tulee esittää samaa asiaa eri kuvissa. Esimerkiksi:

    * Ota kahdesta kypsästä banaanista kuvia eri kulmista, vähintään 7 kuvaa (5 koulutukseen, 2 testaukseen), mutta mieluiten enemmän.

        ![Kuvia kahdesta eri banaanista](../../../../../translated_images/fi/banana-training-images.530eb203346d73bc.webp)

    * Toista sama kahdella raa'alla banaanilla

    Sinulla pitäisi olla vähintään 10 koulutuskuvaa, joista vähintään 5 esittää kypsää ja 5 raakaa banaania, sekä 4 testikuvaa: 2 kypsästä ja 2 raa'asta banaanista. Kuvien tulee olla PNG- tai JPEG-muodossa ja alle 6 Mt:n kokoisia. Jos luot kuvat esimerkiksi iPhonella, ne voivat olla suuritarkkuuksisia HEIC-kuvia, joten ne täytyy muuntaa ja mahdollisesti pienentää. Mitä enemmän kuvia, sitä parempi. Kypsiä ja raakoja banaaneja esittäviä kuvia pitäisi olla suunnilleen yhtä paljon.

    Jos sinulla ei ole sekä kypsiä että raakoja hedelmiä, voit käyttää eri hedelmiä tai mitä tahansa kahta saatavilla olevaa esinettä. Löydät myös esimerkkikuvia [kuvat](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) -kansiosta. Siellä on kuvia kypsistä ja raaoista banaaneista, joita voit käyttää.

1. Noudata [Microsoftin dokumentaation luokittimen luomisen pika-aloitusoppaan kuvien lataamista ja tunnisteiden lisäämistä käsittelevää osiota](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) ladataksesi koulutuskuvasi. Merkitse kypsät hedelmät tunnisteella `ripe`ja raa'at hedelmät tunnisteella `unripe`.

    ![Valintaikkunat, joissa ladataan kuvia kypsistä ja raaoista banaaneista](../../../../../translated_images/fi/image-upload-bananas.0751639f3815e0ec.webp)

1. Noudata [Microsoftin dokumentaation luokittimen luomisen pika-aloitusoppaan luokittimen kouluttamista käsittelevää osiota](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) kouluttaaksesi kuvaluokittimen lataamillasi kuvilla.

    Saat valita koulutustyypin. Valitse **Pikakoulutus**.

Luokitin koulutetaan tämän jälkeen. Koulutuksen valmistuminen kestää muutaman minuutin.

> 🍌 Jos päätät syödä hedelmäsi luokittimen koulutuksen aikana, varmista ensin, että sinulla on tarpeeksi kuvia testausta varten!

## Testaa kuvaluokitintasi

Kun luokittimesi on koulutettu, voit testata sitä antamalla sille uuden luokiteltavan kuvan.

### Tehtävä – testaa kuvaluokitintasi

1. Noudata [Microsoftin dokumentaation mallin testaamista käsittelevää osiota](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) testataksesi kuvaluokitintasi. Käytä aiemmin luomiasi testikuvia, älä koulutukseen käyttämiäsi kuvia.

    ![Raaka banaani, jonka luokitin ennusti raa'aksi 98,9 prosentin todennäköisyydellä ja kypsäksi 1,1 prosentin todennäköisyydellä](../../../../../translated_images/fi/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Kokeile kaikkia käytettävissäsi olevia testikuvia ja tarkastele todennäköisyyksiä.

## Kouluta kuvaluokittimesi uudelleen

Kun testaat luokitintasi, tulokset eivät välttämättä ole odotustesi mukaisia. Kuvien luokittimet käyttävät koneoppimista ennustaakseen, mitä kuvassa on, ja perustavat ennusteensa todennäköisyyksiin siitä, että kuvan tietyt piirteet vastaavat tiettyä tunnistetta. Luokitin ei ymmärrä, mitä kuvassa on – se ei tiedä, mikä banaani on, eikä ymmärrä, mikä tekee banaanista banaanin eikä venettä. Voit parantaa luokitintasi kouluttamalla sen uudelleen kuvilla, joiden luokittelussa se erehtyy.

Aina kun teet ennusteen pikatestausvaihtoehdolla, kuva ja tulokset tallennetaan. Voit käyttää näitä kuvia mallisi uudelleenkouluttamiseen.

### Tehtävä – kouluta kuvaluokittimesi uudelleen

1. Noudata [Microsoftin dokumentaation ohjeita ennustetun kuvan käyttämisestä koulutukseen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) kouluttaaksesi mallisi uudelleen ja käyttämällä kullekin kuvalle oikeaa tunnistetta.

1. Kun mallisi on koulutettu uudelleen, testaa sitä uusilla kuvilla.

---

## 🚀 Haaste

Mitä luulet tapahtuvan, jos käyttäisit banaaneilla koulutetun mallin kanssa mansikan kuvaa, puhallettavan banaanin kuvaa, banaanipukuun pukeutunutta henkilöä tai jopa keltaista piirroshahmoa, kuten jotakuta Simpsoneista?

Kokeile ja katso, millaisia ennusteita saat. Voit etsiä kokeiltavia kuvia käyttämällä [Bingin kuvahakua](https://www.bing.com/images/trending).

## Oppitunnin jälkeinen kysely

[Oppitunnin jälkeinen kysely](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Kertaus ja itsenäinen opiskelu

* Kun koulutit luokitintasi, näit arvoja seuraaville mittareille: *Täsmällisyys*, *Saanti*, ja *AP* jotka arvioivat luotua mallia. Lue näistä arvoista lisää käyttämällä [Microsoftin dokumentaation luokittimen luomisen pika-aloitusoppaan luokittimen arviointia käsittelevää osiota](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Lue, miten voit parantaa luokitintasi, osiosta [Microsoftin dokumentaatio: Custom Vision -mallin parantaminen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Tehtävä

[Kouluta luokitin tunnistamaan useita hedelmiä ja vihanneksia](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->