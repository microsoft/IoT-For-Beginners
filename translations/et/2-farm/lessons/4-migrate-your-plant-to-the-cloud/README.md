# Vii oma taim pilve

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-8.3f21f3c11159e6a0.webp)

> Visuaalse kokkuvõtte autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsa pildil.

Seda õppetundi õpetati osana sarjast [IoT algajatele: projekt 2 – digitaalne põllumajandus](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) organisatsioonilt [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Ühenda oma seade pilvega Azure IoT Hubi abil](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Sissejuhatus

Eelmises õppetunnis õppisid, kuidas ühendada oma taim MQTT-vahendajaga ja juhtida releed lokaalselt töötava serverikoodi abil. See on sellise internetti ühendatud automaatse kastmissüsteemi tuum, mida kasutatakse nii üksikute kodutaimede kui ka suurte kommertsfarmide puhul.

Põhimõtete tutvustamiseks suhtles IoT-seade avaliku MQTT-vahendajaga, kuid see pole kõige töökindlam ega turvalisem viis. Selles õppetunnis saad teada, mis on pilv ja milliseid IoT-võimalusi pakuvad avalikud pilveteenused. Samuti õpid, kuidas viia oma taim avalikult MQTT-vahendajalt üle ühele neist pilveteenustest.

Selles õppetunnis käsitleme järgmist:

* [Mis on pilv?](#what-is-the-cloud)
* [Loo pilvetellimus](#create-a-cloud-subscription)
* [Pilve IoT-teenused](#cloud-iot-services)
* [Loo pilves IoT-teenus](#create-an-iot-service-in-the-cloud)
* [Suhtle IoT Hubiga](#communicate-with-iot-hub)
* [Ühenda oma seade IoT-teenusega](#connect-your-device-to-the-iot-service)

## Mis on pilv?

Enne pilve tulekut ehitasid ja haldasid ettevõtted andmekeskuse, kui soovisid pakkuda teenuseid oma töötajatele (näiteks andmebaase või failisalvestust)või avalikkusele (näiteks veebisaite). See võis olla kõike alates mõne arvutiga ruumist kuni suure arvutitega hooneni. Ettevõte haldas kõike, sealhulgas järgmist:

* Arvutite ostmine
* Riistvara hooldus
* Toide ja jahutus
* Võrgundus
* Turvalisus, sealhulgas nii hoone kui ka arvutites oleva tarkvara kaitsmine
* Tarkvara paigaldamine ja uuendamine

See võis olla väga kulukas, nõuda paljude erinevate oskustega töötajate palkamist ja vajaduse korral muudatuste tegemine võis olla väga aeglane. Näiteks kui veebipood pidi valmistuma kiireks pühadehooajaks, tuli mitu kuud ette planeerida, et osta rohkem riistvara, see seadistada, paigaldada ja müügiprotsessi käitamiseks vajalik tarkvara installida. Kui pühadehooaeg lõppes ja müük taas vähenes, jäid neile arvutid, mille eest oli makstud, kuid mis seisid jõude kuni järgmise kiire hooajani.

✅ Kas sinu arvates võimaldaks see ettevõtetel kiiresti tegutseda? Kui veebirõivapood muutuks ootamatult populaarseks, sest kuulsust nähti nende rõivaid kandmas, kas nad suudaksid arvutusvõimsust piisavalt kiiresti suurendada, et järsku saabunud tellimustega toime tulla?

### Kellegi teise arvuti

Pilve kohta öeldakse naljatledes sageli „kellegi teise arvuti“. Algne idee oli lihtne: arvutite ostmise asemel rendid kellegi teise arvutit. Keegi teine – pilvandmetöötluse teenusepakkuja – haldaks tohutuid andmekeskusi. Tema vastutaks riistvara ostmise ja paigaldamise, toite ja jahutuse, võrgunduse, hoone turvalisuse, riist- ja tarkvarauuenduste ning kõige muu eest. Kliendina rendiksid vajalikke arvuteid, nõudluse hüppeliselt kasvades rendiksid neid juurde ja nõudluse vähenedes vähendaksid renditavate arvutite arvu. Need pilveandmekeskused asuvad üle kogu maailma.

![Microsofti pilveandmekeskus](../../../../../translated_images/et/azure-region-existing.73f704604f2aa6cb.webp)
![Microsofti pilveandmekeskuse kavandatud laiendus](../../../../../translated_images/et/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Need andmekeskused võivad olla mitme ruutkilomeetri suurused. Ülaltoodud pildid tehti mõni aasta tagasi Microsofti pilveandmekeskuses ning neil on näha nii selle algne suurus kui ka kavandatud laiendus. Laienduseks ettevalmistatud ala on üle 5 ruutkilomeetri suurune.

> 💁 Need andmekeskused vajavad nii palju energiat, et mõnel neist on oma elektrijaam. Oma suuruse ja pilveteenuse pakkujate suure investeeringu tõttu on need tavaliselt väga keskkonnasõbralikud. Need on tõhusamad kui suur hulk väikeseid andmekeskusi, töötavad peamiselt taastuvenergial ning pilveteenuse pakkujad teevad kõvasti tööd jäätmete vähendamiseks, veekasutuse piiramiseks ja metsade taastamiseks, et kompenseerida neid metsi, mis andmekeskuste ehitamiseks maha võetakse. Lisateavet selle kohta, kuidas üks pilveteenuse pakkuja kestlikkuse nimel tegutseb, leiad [Azure'i kestlikkuse veebisaidilt](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Uuri veidi: tutvu suuremate pilveteenustega, näiteks [Microsofti Azure'iga](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) või [Google'i GCP-ga](https://cloud.google.com). Kui palju andmekeskusi neil on ja kus need maailmas asuvad?

Pilve kasutamine aitab ettevõtetel kulusid vähendada ja keskenduda sellele, mida nad kõige paremini oskavad, jättes pilvandmetöötluse asjatundlikkuse teenusepakkuja hooleks. Ettevõtetel pole enam vaja andmekeskuse ruume rentida või osta, maksta eri teenusepakkujatele ühenduvuse ja elektri eest ega eksperte palgata. Selle asemel saavad nad maksta pilveteenuse pakkujale ühe kuuarvega kõige vajaliku eest.

Pilveteenuse pakkuja saab mastaabisäästu abil kulusid vähendada: osta arvuteid hulgi ja odavamalt, investeerida tööriistadesse, mis vähendavad hooldusega seotud töökoormust, ning isegi projekteerida ja ehitada ise riistvara, et pilveteenust paremaks muuta.

### Microsoft Azure

Azure on Microsofti arendajatele mõeldud pilv ja seda pilveteenust kasutad nendes õppetundides. Allolev video annab Azure'ist lühikese ülevaate:

[![Azure'i tutvustusvideo](../../../../../translated_images/et/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Loo pilvetellimus

Pilveteenuste kasutamiseks tuleb pilveteenuse pakkuja juures tellimus registreerida. Selles õppetunnis registreerid Microsoft Azure'i tellimuse. Kui sul on Azure'i tellimus juba olemas, võid selle ülesande vahele jätta. Siin kirjeldatud tellimuse üksikasjad kehtivad kirjutamise ajal, kuid võivad muutuda.

> 💁 Kui läbid neid õppetunde oma kooli kaudu, võib sul Azure'i tellimus juba olemas olla. Küsi õpetajalt.

Registreeruda saab kahte tüüpi tasuta Azure'i tellimusele:

* **Azure for Students** – See on mõeldud vähemalt 18-aastastele õpilastele. Registreerumiseks pole vaja krediitkaarti ning õpilasstaatuse tõendamiseks kasutad kooli e-posti aadressi. Registreerumisel saad pilveressursside kasutamiseks$100 USA dollarit ning tasuta teenuseid, sealhulgas IoT-teenuse tasuta versiooni. Tellimus kehtib 12 kuud ja seda saab igal aastal uuendada, kuni oled õpilane.

* **Azure'i tasuta tellimus** – See tellimus on mõeldud kõigile, kes pole õpilased. Tellimuse registreerimiseks on vaja krediitkaarti, kuid sellelt kaardilt tasu ei võeta – seda kasutatakse vaid kontrollimiseks, et oled päris inimene, mitte robot. Saad $200 krediiti, mida saad esimese 30 päeva jooksul kasutada mis tahes teenusele, ning Azure'i teenuste tasuta kasutustasemed. Kui krediit on ära kasutatud, ei võeta kaardilt tasu, välja arvatud juhul, kui lähed üle jooksva kasutuse järgi makstavale tellimusele.

> 💁 Microsoft pakub ka alla 18-aastastele õpilastele mõeldud Azure for Students Starteri tellimust, kuid selle kirjutamise ajal ei toetanud see ühtegi IoT-teenust.

### Ülesanne – registreeru tasuta pilvetellimusele

Kui oled vähemalt 18-aastane õpilane, saad registreeruda Azure for Studentsi tellimusele. Pead oma staatuse tõendama kooli e-posti aadressiga. Selleks on kaks võimalust:

* Registreeru GitHub Student Developer Packi kasutajaks aadressil [education.github.com/pack](https://education.github.com/pack). See annab juurdepääsu mitmesugustele tööriistadele ja pakkumistele, sealhulgas GitHubile ja Microsoft Azure'ile. Kui oled arendajapaketi kasutajaks registreerunud, saad aktiveerida Azure for Studentsi pakkumise.

* Registreeru otse Azure for Studentsi kontole aadressil [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Kui sinu kooli e-posti aadressi ei tunta ära, esita [probleem selles repos](https://github.com/Microsoft/IoT-For-Beginners/issues) ja vaatame, kas selle saab lisada Azure for Studentsi lubatud aadresside loendisse.

Kui sa pole õpilane või sul pole kehtivat kooli e-posti aadressi, saad registreeruda Azure'i tasuta tellimusele.

* Registreeru Azure'i tasuta tellimusele aadressil [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Pilve IoT-teenused

Avalik MQTT testivahendaja, mida oled kasutanud, on õppimiseks suurepärane tööriist, kuid kommertskasutuseks on sellel mitu puudust:

* Töökindlus – see on tasuta teenus, millel pole garantiisid ja mille võib igal ajal välja lülitada
* Turvalisus – see on avalik, seega võib igaüks sinu telemeetriat kuulata või riistvara juhtimiseks käske saata
* Jõudlus – see on mõeldud vaid mõne testteate jaoks ega tule toime suure hulga saadetavate sõnumitega
* Avastamine – pole võimalik teada saada, millised seadmed on ühendatud

Pilve IoT-teenused lahendavad need probleemid. Neid haldavad suured pilveteenuse pakkujad, kes investeerivad palju töökindlusse ja on valmis tekkivaid probleeme lahendama. Neil on sisseehitatud turvameetmed, mis takistavad häkkeritel sinu andmeid lugemast või omavolilisi käske saatmast. Teenustel on ka suur jõudlus: need suudavad iga päev töödelda miljoneid sõnumeid ja kasutada vajaduse korral skaleerimiseks pilve võimalusi.

> 💁 Kuigi nende eeliste eest tuleb maksta kuutasu, pakub enamik pilveteenuse pakkujaid oma IoT-teenusest tasuta versiooni, millel on piiratud arv päevaseid sõnumeid või ühendatavaid seadmeid. See tasuta versioon on tavaliselt enam kui piisav, et arendaja saaks teenust tundma õppida. Selles õppetunnis kasutad tasuta versiooni.

IoT-seadmed ühenduvad pilveteenusega kas seadme SDK abil (teek, mis sisaldab teenuse võimalustega töötamiseks vajalikku koodi)või otse sideprotokolli, näiteks MQTT või HTTP kaudu. Seadme SDK kasutamine on tavaliselt lihtsaim viis, sest see teeb kõik sinu eest ära: teab näiteks, milliseid teemasid avaldada või tellida ning kuidas turvalisust hallata.

![Seadmed ühenduvad teenusega seadme SDK abil. Serverikood ühendub teenusega samuti SDK kaudu](../../../../../translated_images/et/iot-service-connectivity.7e873847921a5d6f.webp)

Seejärel suhtleb sinu seade selle teenuse kaudu sinu rakenduse muude osadega – sarnaselt sellele, kuidas sa MQTT kaudu telemeetriat saatsid ja käske vastu võtsid. Tavaliselt kasutatakse selleks teenuse SDK-d või sarnast teeki. Sõnumid liiguvad sinu seadmest teenusesse, kus sinu rakenduse muud komponendid saavad neid lugeda, ning seejärel saab sõnumeid seadmele tagasi saata.

![Kehtiva salajase võtmeta seadmed ei saa IoT-teenusega ühendust luua](../../../../../translated_images/et/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Need teenused tagavad turvalisuse sellega, et teavad kõiki seadmeid, mis võivad ühenduda ja andmeid saata. Selleks registreeritakse seadmed teenuses eelnevalt või antakse neile salajased võtmed või sertifikaadid, mille abil saavad nad teenusesse esmakordsel ühendamisel end ise registreerida. Tundmatud seadmed ei saa ühendust luua: kui nad seda proovivad, lükkab teenus ühenduse tagasi ja eirab nende saadetud sõnumeid.

✅ Uuri veidi: mis on sellise avatud IoT-teenuse puuduseks, millega saab ühenduda mis tahes seade või kood? Kas leiad konkreetseid näiteid häkkeritest, kes on seda ära kasutanud?

Sinu rakenduse muud komponendid saavad IoT-teenusega ühenduda, saada teada kõigist ühendatud või registreeritud seadmetest ning nendega otse suures koguses või ükshaaval suhelda.

> 💁 IoT-teenustel on ka lisavõimalusi ning pilveteenuse pakkujatel on täiendavaid teenuseid ja rakendusi, mida saab teenusega ühendada. Näiteks kui soovid salvestada kõigi seadmete saadetud telemeetriasõnumid andmebaasi, piisab tavaliselt vaid mõnest klõpsust pilveteenuse pakkuja seadistustööriistas, et teenus andmebaasiga ühendada ja andmeid sinna voogedastada.

## Loo pilves IoT-teenus

Nüüd, kui sul on Azure'i tellimus, saad registreeruda IoT-teenuse kasutajaks. Microsofti IoT-teenuse nimi on Azure IoT Hub.

![Azure IoT Hubi logo](../../../../../translated_images/et/azure-iot-hub-logo.28a19de76d0a1932.webp)

Allolev video annab Azure IoT Hubist lühikese ülevaate:

[![Azure IoT Hubi tutvustusvideo](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Video vaatamiseks klõpsa ülaloleval pildil

✅ Võta hetk, et uurida ja lugeda IoT Hubi ülevaadet [Microsofti IoT Hubi dokumentatsioonist](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Azure'i saadaolevaid pilveteenuseid saab seadistada veebipõhise portaali või käsurealiidese kaudu (CLI). Selles ülesandes kasutad CLI-d.

### Ülesanne – installi Azure CLI

Azure CLI kasutamiseks tuleb see esmalt arvutisse või Maci installida.

1. Järgi juhiseid [Azure CLI dokumentatsioonis](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) CLI installimiseks.

1. Azure CLI toetab mitmeid laiendusi, mis lisavad võimalusi paljude Azure'i teenuste haldamiseks. Installi IoT-laiendus, käivitades käsureal või terminalis järgmise käsu:

    ```sh
    az extension add --name azure-iot
    ```

1. Azure'i tellimusse sisselogimiseks käivita Azure CLI kaudu käsureal või terminalis järgmine käsk.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Kui teil on mitu Azure'i tellimust, näiteks kooli pakutud tellimus ja teie enda Azure for Studenti tellimus, peate valima selle, mida soovite kasutada. Kõigi tellimuste loetlemiseks, millele teil on juurdepääs, käivitage järgmine käsk:

    ```sh
    az account list --output table
    ```

    Väljundis näete iga tellimuse nime ja selle `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Kasutatava tellimuse valimiseks kasutage järgmist käsku:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Asendage `<SubscriptionId>` selle tellimuse ID-ga, mida soovite kasutada. Pärast selle käsu käivitamist käivitage uuesti kontode loetlemise käsk. Näete, et `IsDefault` veeru väärtuseks on märgitud `True` äsja määratud tellimuse puhul.

### Ülesanne – ressursirühma loomine

Azure'i teenuseid, näiteks IoT Hubi eksemplare, virtuaalmasinaid, andmebaase või tehisintellekti teenuseid, nimetatakse **ressurssideks**. Iga ressurss peab asuma **ressursirühmas**, mis on ühe või mitme ressursi loogiline rühmitus.

> 💁 Ressursirühmade abil saate hallata mitut teenust korraga. Näiteks kui olete kõik selle projekti õppetunnid läbinud, saate ressursirühma kustutada ning kõik selles olevad ressursid kustutatakse automaatselt.

1. Üle maailma on mitu Azure'i andmekeskust, mis on jaotatud piirkondadeks. Azure'i ressursi või ressursirühma loomisel peate määrama, kus see luuakse. Asukohtade loendi kuvamiseks käivitage järgmine käsk:

    ```sh
    az account list-locations --output table
    ```

    Näete asukohtade loendit. See loend on pikk.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Kirjutage üles väärtus `Name` veerust selle piirkonna kohta, mis asub teile kõige lähemal. Piirkonnad leiate kaardilt [Azure'i geograafiapiirkondade lehelt](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Ressursirühma nimega loomiseks käivitage järgmine käsk: `soil-moisture-sensor`. Ressursirühmade nimed peavad teie tellimuses olema kordumatud.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Asendage `<location>` eelmises etapis valitud asukohaga.

### Ülesanne – IoT Hubi loomine

Nüüd saate luua oma ressursirühma IoT Hubi ressursi.

1. IoT Hubi ressursi loomiseks kasutage järgmist käsku:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Asendage `<hub_name>` oma jaoturi nimega. See nimi peab olema globaalselt kordumatu – ükski teine kellegi loodud IoT Hub ei tohi kanda sama nime. Nime kasutatakse jaoturile viitavas URL-is, seega peab see olema kordumatu. Kasutage näiteks midagi sellist nagu `soil-moisture-sensor-` ja lisage lõppu kordumatu tunnus, näiteks juhuslikud sõnad või oma nimi.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub luuakse. Selleks võib kuluda umbes minut.

## IoT Hubiga suhtlemine

Eelmises õppetunnis kasutasite MQTT-d ning saatsite sõnumeid eri teemadel edasi-tagasi, kusjuures eri teemadel oli erinev eesmärk. Selle asemel, et saata sõnumeid eri teemadel, pakub IoT Hub mitut kindlaksmääratud viisi, kuidas seade saab jaoturiga suhelda või jaotur seadmega suhelda.

> 💁 IoT Hubi ja teie seadme vahelises suhtluses kasutatakse kapoti all MQTT-d, HTTPS-i või AMQP-d.

* Seadmest pilve (D2C) sõnumid – need on seadmest IoT Hubi saadetavad sõnumid, näiteks telemeetria. Seejärel saab teie rakenduse kood need IoT Hubist lugeda.

    > 🎓 Kapoti all kasutab IoT Hub Azure'i teenust nimega [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Kui kirjutate jaoturisse saadetud sõnumite lugemiseks koodi, nimetatakse neid sageli sündmusteks.

* Pilvest seadmesse (C2D) sõnumid – need on rakenduse koodist IoT Hubi kaudu IoT-seadmesse saadetavad sõnumid

* Otsemeetodi päringud – need on rakenduse koodist IoT Hubi kaudu IoT-seadmesse saadetavad sõnumid, millega palutakse seadmel midagi teha, näiteks täiturmehhanismi juhtida. Need sõnumid nõuavad vastust, et teie rakenduse kood saaks teada, kas päringut töödeldi edukalt.

* Seadmekaksikud – need on JSON-dokumendid, mida hoitakse seadme ja IoT Hubi vahel sünkroonituna ning mida kasutatakse seadme teatatud või seadmele määratavate seadete ja muude omaduste salvestamiseks (mida IoT Hub nimetab soovituteks) .

IoT Hub saab sõnumeid ja otsemeetodi päringuid seadistatava ajavahemiku jooksul talletada (vaikimisi ühe päeva)jooksul, nii et kui seadme või rakenduse koodi ühendus katkeb, saab see pärast taasühendumist kätte ka ühenduseta oleku ajal saadetud sõnumid. Seadmekaksikuid hoitakse IoT Hubis alaliselt, nii et seade saab igal ajal uuesti ühenduda ja hankida uusima seadmekaksiku.

✅ Uurige ise: lugege nende sõnumitüüpide kohta lisateavet [seadmest pilve suhtluse juhendist](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)ning [pilvest seadmesse suhtluse juhendist](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) IoT Hubi dokumentatsioonis.

## Seadme ühendamine IoT-teenusega

Kui jaotur on loodud, saab teie IoT-seade sellega ühenduse luua. Teenusega saavad ühenduse luua ainult registreeritud seadmed, seega peate seadme esmalt registreerima. Registreerimisel saate ühendusstringi, mida seade saab ühenduse loomiseks kasutada. See ühendusstring on seadmekohane ning sisaldab teavet IoT Hubi ja seadme kohta ning salajast võtit, mis võimaldab seadmel ühenduse luua.

> 🎓 Ühendusstring on üldnimetus tekstile, mis sisaldab ühenduse üksikasju. Selliseid stringe kasutatakse IoT Hubide, andmebaaside ja paljude muude teenustega ühenduse loomisel. Tavaliselt sisaldavad need teenuse identifikaatorit (näiteks URL-i) ning turbeinfot (näiteks salajast võtit). Teenusega ühenduse loomiseks edastatakse need SDK-dele.

> ⚠️ Ühendusstringe tuleb hoida turvaliselt! Turvalisust käsitletakse põhjalikumalt ühes tulevases õppetunnis.

### Ülesanne – IoT-seadme registreerimine

IoT-seadme saab Azure CLI abil IoT Hubis registreerida.

1. Seadme registreerimiseks käivitage järgmine käsk:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Asendage `<hub_name>` oma IoT Hubi jaoks kasutatud nimega.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Kui teie IoT-seade loob SDK abil ühenduse IoT Hubiga, peab see kasutama ühendusstringi, mis sisaldab jaoturi URL-i ja salajast võtit. Ühendusstringi hankimiseks käivitage järgmine käsk:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Asendage `<hub_name>` oma IoT Hubi jaoks kasutatud nimega.

1. Salvestage väljundis kuvatav ühendusstring, sest vajate seda hiljem.

### Ülesanne – IoT-seadme ühendamine pilvega

IoT-seadme pilvega ühendamiseks järgige sobivat juhendit:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-connect-hub.md)

### Ülesanne – sündmuste jälgimine

Praegu ei uuenda te oma serveri koodi. Selle asemel saate Azure CLI abil jälgida IoT-seadme sündmusi.

1. Veenduge, et teie IoT-seade töötab ja saadab mulla niiskuse telemeetria väärtusi

1. IoT Hubi saadetavate sõnumite jälgimiseks käivitage käsuviibas või terminalis järgmine käsk:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Asendage `<hub_name>` oma IoT Hubi jaoks kasutatud nimega.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Sisu `payload` vastab teie IoT-seadme saadetud sõnumile.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Nendele sõnumitele lisatakse automaatselt mitu atribuuti, näiteks nende saatmise ajatempel. Neid nimetatakse *annotatsioonideks*. Kõigi sõnumi annotatsioonide kuvamiseks kasutage järgmist käsku:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Asendage `<hub_name>` oma IoT Hubi jaoks kasutatud nimega.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Annotatsioonides olevad aja väärtused on vormingus [UNIX-i aeg](https://wikipedia.org/wiki/Unix_time), mis näitab sekundite arvu alates 1. jaanuari südaööst<sup>-st</sup> 1970.

    Exit the event monitor when you are done.

### Ülesanne – IoT-seadme juhtimine

Azure CLI abil saate kutsuda oma IoT-seadmes ka otsemeetodeid.

1. IoT-seadme meetodi `relay_on` käivitamiseks käivitage käsuviibas või terminalis järgmine käsk:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Asendage `<hub_name>` oma IoT Hubi jaoks kasutatud nimega.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Korrake eelmist sammu, kuid määrake `--method-name` väärtuseks `relay_off`. Relee lülitub välja ja näete IoT-seadme vastavat väljundit.

---

## 🚀 Väljakutse

IoT Hubi tasuta tasand võimaldab saata 8000 sõnumit päevas. Teie kirjutatud kood saadab telemeetriasõnumeid iga 10 sekundi järel. Mitu sõnumit päevas saadetakse, kui sõnum saadetakse iga 10 sekundi järel?

Mõelge, kui sageli tuleks mulla niiskust mõõta. Kuidas muuta koodi nii, et jääksite tasuta tasandi piiridesse ja kontrolliksite niiskust nii sageli kui vaja, kuid mitte liiga sageli? Mis siis, kui sooviksite lisada teise seadme?

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Kordamine ja iseseisev õppimine

Arduino ja Pythoni IoT Hubi SDK on avatud lähtekoodiga. GitHubi koodihoidlates on mitu näidet, mis näitavad, kuidas kasutada IoT Hubi eri funktsioone.

* Kui kasutate Wio Terminali, vaadake [Arduino näiteid GitHubis](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Kui kasutate Raspberry Pi-d või virtuaalseadet, vaadake [Pythoni näiteid GitHubis](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Kodutöö

[Tutvuge pilveteenustega](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->