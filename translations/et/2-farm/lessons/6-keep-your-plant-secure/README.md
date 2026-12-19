# Kaitske oma taime

![Selle õppetunni visuaalne kokkuvõte sketšmärkmetena](../../../../../translated_images/et/lesson-10.829c86b80b9403bb.webp)

> Sketšmärkmed&#58; [Nitya Narasimhan](https://github.com/nitya)&#46; Suurema versiooni nägemiseks klõpsake pildil&#46;

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Sissejuhatus

Viimastes õppetundides lõite mulla seireks IoT&#45;seadme ja ühendasite selle pilvega&#46; Aga mis siis, kui rivaalitseva põllumehe heaks töötavad häkkerid suudaksid teie IoT&#45;seadmed enda kontrolli alla võtta? Mis siis, kui nad saadaksid kõrgeid mulla niiskusnäite, nii et teie taimi ei kastetaks kunagi, või paneksid kastmissüsteemi pidevalt tööle, tappes taimed ülekastmisega ja tekitades teile veearvelt väikese varanduse suuruse kulu?

Selles õppetunnis õpite IoT&#45;seadmeid turvama&#46; Kuna see on selle projekti viimane õppetund, saate teada ka, kuidas pilveressursid kustutada, et vähendada võimalikke kulusid&#46;

Selles õppetunnis käsitleme järgmist&#58;

* [Miks tuleb IoT&#45;seadmeid turvata?](#why-do-you-need-to-secure-iot-devices)
* [Krüptograafia](#cryptography)
* [Turvake oma IoT&#45;seadmeid](#secure-your-iot-devices)
* [Looge ja kasutage X&#46;509 sertifikaati](#generate-and-use-an-x.509-certificates)

> 🗑 See on selle projekti viimane õppetund, seega ärge unustage pärast õppetunni ja ülesande lõpetamist oma pilveteenuseid eemaldada&#46; Ülesande tegemiseks läheb neid teenuseid vaja, nii et tehke see kindlasti enne ära&#46;
>
> Vajaduse korral vaadake juhiseid [projekti ressursside eemaldamise juhendist](../../../clean-up.md) &#46;

## Miks tuleb IoT&#45;seadmeid turvata?

IoT&#45;turvalisuse tagamine tähendab, et teie pilve IoT&#45;teenusega saavad ühenduda ja sellele telemeetriat saata ainult eeldatud seadmed ning käske saavad teie seadmetele saata ainult teie pilveteenused&#46; IoT&#45;andmed võivad olla ka isiklikud, sealhulgas meditsiinilised või intiimsed andmed, seega peab turvalisusega arvestama kogu teie rakendus, et vältida andmete lekkimist&#46;

Kui teie IoT&#45;rakendus pole turvaline, kaasneb sellega mitu ohtu&#58;

* Võltsseade võib saata valesid andmeid, mille tõttu rakendus reageerib valesti&#46; Näiteks võidakse saata pidevalt kõrgeid mulla niiskusnäite, nii et niisutussüsteem ei lülitu kunagi sisse ja taimed surevad veepuuduse tõttu
* Volitamata kasutajad võivad lugeda IoT&#45;seadmete andmeid, sealhulgas isiklikke või äritegevuse seisukohalt kriitilisi andmeid
* Häkkerid võivad saata käske, et juhtida seadet viisil, mis võib kahjustada seadet või sellega ühendatud riistvara
* IoT&#45;seadmega ühenduse loomisel saavad häkkerid seda kasutada teistele võrkudele ligipääsemiseks ja seeläbi privaatsetesse süsteemidesse sisenemiseks
* Pahatahtlikud kasutajad võivad pääseda ligi isikuandmetele ja kasutada neid väljapressimiseks

Need olukorrad on päriselus aset leidnud ja neid juhtub kogu aeg&#46; Mõningaid näiteid toodi varasemates õppetundides, kuid siin on veel mõned&#58;

* 2018&#46; aastal kasutasid häkkerid akvaariumi termostaadi avatud WiFi&#45;pääsupunkti, et pääseda kasiino võrku ja varastada andmeid&#46; [The Hacker News – kasiino häkiti sisse internetiga ühendatud akvaariumi termomeetri kaudu](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016&#46; aastal korraldas Mirai botivõrk teenusetõkestusrünnaku internetiteenuse pakkuja Dyni vastu, halvates suure osa internetist&#46; Botivõrk kasutas pahavara, et ühenduda selliste asjade interneti seadmetega nagu DVR&#45;id ja kaamerad, millel olid vaikimisi kasutajanimed ja paroolid, ning korraldas nende kaudu rünnaku&#46; [The Guardian – Ekspertide sõnul oli interneti tööd häirinud DDoS&#45;rünnak ajaloo suurim omataoline](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys jättis oma CloudPetsiga ühendatud mänguasjade kasutajate andmebaasi internetis avalikult kättesaadavaks&#46; [Troy Hunt – Ühendatud CloudPetsi kaisukarude andmed lekkisid ja nende eest nõuti lunaraha, paljastades laste häälsõnumid](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava märkis ära jooksjad, kellest sa möödusid, ja näitas nende marsruute, võimaldades võõrastel sisuliselt näha, kus sa elad&#46; [Kim Komando – Spordirakendus võib juhatada võõra otse sinu koju — muuda seda seadet](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Uuri lähemalt&#58; otsi rohkem näiteid asjade interneti seadmete häkkimise ja nende andmetega seotud rikkumiste kohta, eriti isiklike esemete, näiteks internetiga ühendatud hambaharjade või kaalude puhul&#46; Mõtle, millist mõju võivad sellised häkkimised avaldada ohvritele või klientidele&#46;

> 💁 Turvalisus on väga lai teema ning selles õppetunnis käsitletakse vaid mõningaid põhialuseid, mis puudutavad seadme pilvega ühendamist. Muude käsitlemata teemade hulka kuuluvad andmete muutumise jälgimine edastamise ajal, seadmete otsene häkkimine või seadme konfiguratsiooni muutmine. IoT-seadmete häkkimine on nii suur oht, et sellised tööriistad nagu [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) on välja töötatud. Need tööriistad sarnanevad viiruse- ja turvatööriistadega, mida võite oma arvutis kasutada, kuid need on loodud väikeste ja väikese energiatarbega IoT-seadmete jaoks.

## Krüptograafia

Kui seade ühendub IoT-teenusega, kasutab see enda tuvastamiseks ID-d. Probleem on selles, et seda ID-d saab kloonida – häkker võib seadistada pahatahtliku seadme, mis kasutab päris seadmega sama ID-d, kuid saadab võltsandmeid.

![Nii seaduslikud kui ka pahatahtlikud seadmed võivad telemeetria saatmiseks kasutada sama ID-d](../../../../../translated_images/et/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Lahendus on teisendada saadetavad andmed segatud kujule, kasutades andmete segamiseks mingit väärtust, mida teavad ainult seade ja pilv. Seda protsessi nimetatakse *krüptimiseks*, ning andmete krüptimiseks kasutatavat väärtust nimetatakse *krüptovõtmeks*.

![Kui kasutatakse krüptimist, aktsepteeritakse ainult krüpteeritud sõnumeid, teised lükatakse tagasi](../../../../../translated_images/et/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Seejärel saab pilveteenus teisendada andmed tagasi loetavale kujule, kasutades protsessi, mida nimetatakse *dekrüptimiseks*, kasutades kas sama krüptovõtit või *dekrüptimisvõtit*. Kui krüpteeritud sõnumit ei saa võtmega dekrüpteerida, on seade häkitud ja sõnum lükatakse tagasi.

Krüptimise ja dekrüptimise tehnikat nimetatakse *krüptograafiaks*.

### Varane krüptograafia

Kõige varasemad krüptograafia tüübid olid asendusšifrid, mis pärinevad 3500 aasta tagusest ajast. Asendusšifrid asendavad ühe tähe teisega. Näiteks [Caesari šiffer](https://wikipedia.org/wiki/Caesar_cipher) seisneb tähestiku nihutamises kindla arvu võrra ning ainult krüpteeritud sõnumi saatja ja selle kavandatud saaja teavad, mitme tähe võrra nihutada.

See [Vigenère’i šiffer](https://wikipedia.org/wiki/Vigenère_cipher) arendas seda edasi, kasutades teksti krüpteerimiseks sõnu, nii et algteksti iga tähte nihutati eri arvu kohtade võrra, mitte alati sama arvu tähtede võrra.

Krüptograafiat kasutati väga erinevatel eesmärkidel, näiteks keraamiku glasuuriretsepti kaitsmiseks muistses Mesopotaamias, salajaste armastuskirjade kirjutamiseks Indias või muistsete Egiptuse võlusõnade saladuses hoidmiseks.

### Kaasaegne krüptograafia

Kaasaegne krüptograafia on palju keerukam, mistõttu on seda varasematest meetoditest raskem murda. Andmete krüptimiseks kasutatakse keerulist matemaatikat ja nii palju võimalikke võtmeid, et toore jõu rünnakud pole teostatavad.

Krüptograafiat kasutatakse turvaliseks suhtluseks mitmel viisil. Kui loed seda lehte GitHubis, võid märgata, et veebisaidi aadress algab tähisega *HTTPS*, mis tähendab, et sinu brauseri ja GitHubi veebiserverite vaheline suhtlus on krüpteeritud. Kui keegi suudaks lugeda sinu brauseri ja GitHubi vahel liikuvat internetiliiklust, ei saaks ta andmeid lugeda, sest need on krüpteeritud. Sinu arvuti võib isegi kõik kõvakettal olevad andmed krüpteerida, nii et kui keegi selle varastab, ei saa ta ilma sinu paroolita sinu andmeid lugeda.

> 🎓 HTTPS on lühend sõnadest HyperText Transfer Protocol **Secure**

Kahjuks pole kõik turvaline. Mõnel seadmel puudub turvalisus, teisi kaitstakse kergesti murtavate võtmetega ning vahel kasutavad isegi kõik sama tüüpi seadmed üht ja sama võtit. On teada juhtumeid, kus väga isiklikel asjade interneti seadmetel on kõigil sama parool, millega WiFi või Bluetoothi kaudu ühenduda. Kui saad ühenduda enda seadmega, saad ühenduda ka kellegi teise omaga. Pärast ühenduse loomist võid pääseda ligi väga privaatsetele andmetele või saada kontrolli tema seadme üle.

> 💁 Vaatamata kaasaegse krüptograafia keerukusele ja väidetele, et krüptimise murdmiseks võib kuluda miljardeid aastaid, on kvantarvutite areng tekitanud võimaluse murda kõik teadaolevad krüpteeringud väga lühikese ajaga!

### Sümmeetrilised ja asümmeetrilised võtmed

Krüptimist on kahte tüüpi – sümmeetriline ja asümmeetriline.

**Sümmeetrilises** krüptimises kasutatakse andmete krüptimiseks ja dekrüptimiseks sama võtit. Nii saatja kui ka vastuvõtja peavad teadma sama võtit. See on kõige vähem turvaline tüüp, sest võtit tuleb kuidagi jagada. Krüpteeritud sõnumi saatmiseks saajale võib saatja esmalt olla sunnitud saatma talle võtme.

![Sümmeetrilise võtmega krüptimisel kasutatakse sõnumi krüptimiseks ja dekrüptimiseks sama võtit](../../../../../translated_images/et/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Kui võti varastatakse edastamise käigus või saatja või vastuvõtja häkitakse sisse ja võti leitakse, saab krüpteeringu murda.

![Sümmeetrilise võtmega krüptimine on turvaline ainult siis, kui häkker võtit kätte ei saa – vastasel juhul saab ta sõnumi kinni püüda ja dekrüptida](../../../../../translated_images/et/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asümmeetrilises** krüptimises kasutatakse kahte võtit – krüptimisvõtit ja dekrüptimisvõtit, mida nimetatakse avaliku/privaatvõtmepaariks. Avalikku võtit kasutatakse sõnumi krüptimiseks, kuid seda ei saa kasutada sõnumi dekrüptimiseks. Privaatvõtit kasutatakse sõnumi dekrüptimiseks, kuid seda ei saa kasutada krüptimiseks.

![Asümmeetrilise krüptimise puhul kasutatakse krüptimiseks ja dekrüptimiseks eri võtmeid. Krüptimisvõti saadetakse kõigile sõnumi saatjatele, et nad saaksid sõnumi enne selle võtmete omanikust saajale saatmist krüptida](../../../../../translated_images/et/send-message-asymmetric.7abe327c62615b8c.webp)

Saaja jagab oma avalikku võtit ning saatja kasutab seda sõnumi krüptimiseks. Pärast sõnumi saatmist dekrüptib saaja selle oma privaatvõtmega. Asümmeetriline krüptimine on turvalisem, sest saaja hoiab privaatvõtit enda teada ega jaga seda kunagi. Avalik võti võib olla kõigil, sest seda saab kasutada ainult sõnumite krüptimiseks.

Sümmeetriline krüptimine on asümmeetrilisest kiirem, asümmeetriline aga turvalisem. Mõnes süsteemis kasutatakse mõlemat: asümmeetrilise krüptimisega krüptitakse ja jagatakse sümmeetrilist võtit ning seejärel krüptitakse kõik andmed sümmeetrilise võtmega. Nii on sümmeetrilise võtme jagamine saatja ja vastuvõtja vahel turvalisem ning andmete krüptimine ja dekrüptimine kiirem.

## Muuda oma asjade interneti seadmed turvaliseks

Asjade interneti seadmeid saab turvaliseks muuta sümmeetrilise või asümmeetrilise krüptimise abil. Sümmeetriline krüptimine on lihtsam, kuid vähem turvaline.

### Sümmeetrilised võtmed

Kui seadistasid oma asjade interneti seadme IoT Hubiga suhtlema, kasutasid ühendusstringi. Näide ühendusstringist:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

See ühendusstring koosneb kolmest semikoolonitega eraldatud osast, millest igaüks sisaldab võtit ja väärtust:

| Võti | Väärtus | Kirjeldus |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | IoT Hubi URL |
| DeviceId | `soil-moisture-sensor` | Seadme kordumatu ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Sümmeetriline võti, mida teavad nii seade kui ka IoT Hub |

Selle ühendusstringi viimane osa ehk `SharedAccessKey`, on sümmeetriline võti, mida teavad nii seade kui ka IoT Hub. Seda võtit ei saadeta kunagi seadmest pilve ega pilvest seadmesse. Selle asemel kasutatakse seda saadetavate või vastuvõetavate andmete krüptimiseks.

✅ Katseta. Mis sa arvad, mis juhtub, kui muudad `SharedAccessKey` osa ühendusstringis, kui ühendad oma asjade interneti seadme? Proovi järele.

Kui seade üritab esimest korda ühenduda, saadab see jagatud juurdepääsu allkirja (SAS) tokeni, mis koosneb IoT Hubi URL-ist, ajatemplist, mis määrab juurdepääsu allkirja aegumise aja ((tavaliselt üks päev alates praegusest hetkest))ja allkirjast. Allkiri koosneb URL-ist ja aegumisajast, mis on krüptitud ühendusstringis oleva jagatud juurdepääsuvõtmega.

IoT Hub dekrüptib selle allkirja jagatud juurdepääsuvõtmega ning kui dekrüptitud väärtus vastab URL-ile ja aegumisajale, lubatakse seadmel ühenduda. Samuti kontrollitakse, et praegune aeg oleks enne aegumisaega, et takistada pahatahtlikul seadmel päris seadme SAS-tokeni hõivamist ja kasutamist.

See on elegantne viis kontrollida, kas saatjaks on õige seade. Saates teadaolevad andmed nii dekrüptitud kui ka krüptitud kujul, saab server seadme ehtsust kontrollida, veendudes, et krüptitud andmete dekrüptimisel saadud tulemus vastab saadetud dekrüptitud versioonile. Kui need vastavad, on nii saatjal kui ka vastuvõtjal sama sümmeetriline krüptimisvõti.

> 💁 Aegumisaja tõttu peab sinu asjade interneti seade teadma täpset kellaaega, mis loetakse tavaliselt [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) serverist. Kui kellaaeg pole täpne, ühendus katkeb.

Pärast ühenduse loomist krüptitakse kõik seadme poolt IoT Hubile või IoT Hubi poolt seadmele saadetavad andmed jagatud juurdepääsuvõtmega.

✅ Mis sa arvad, mis juhtub, kui mitu seadet kasutavad sama ühendusstringi?

> 💁 Selle võtme koodi salvestamine on halb turvatava. Kui häkker saab teie lähtekoodi, võib ta saada ka teie võtme. See raskendab ka koodi väljalaskmist, sest iga seadme jaoks tuleks uue võtmega kood uuesti kompileerida. Parem on laadida see võti riistvaralisest turvamoodulist – IoT-seadmes olevast kiibist, mis salvestab krüptitud väärtusi, mida teie kood saab lugeda.
>
> IoT-d õppides on sageli lihtsam võti koodi lisada, nagu tegite varasemas õppetunnis, kuid peate tagama, et seda võtit ei lisataks avalikku lähtekoodihoidlasse.

Seadmetel on 2 võtit ja 2 vastavat ühendusstringi. Nii saate võtmeid vahetada – st minna ühelt võtme teisele, kui esimene on ohtu sattunud, ja esimese võtme uuesti luua.

### X.509-sertifikaadid

Kui kasutate asümmeetrilist krüptimist avaliku/ja privaatvõtme paariga, peate oma avaliku võtme andma kõigile, kes soovivad teile andmeid saata. Probleem seisneb selles, kuidas saab võtme saaja kindel olla, et see on tõesti teie avalik võti, mitte kellegi teise oma, kes teeskleb teid? Võtme andmise asemel võite anda oma avaliku võtme sertifikaadi sees, mille on kinnitanud usaldusväärne kolmas osapool. Sellist sertifikaati nimetatakse X.509-sertifikaadiks.

X.509-sertifikaadid on digitaalsed dokumendid, mis sisaldavad avaliku/ja privaatvõtme paari avalikku võtit. Tavaliselt väljastab neid üks mitmest usaldusväärsest organisatsioonist, mida nimetatakse [sertifitseerimiskeskusteks](https://wikipedia.org/wiki/Certificate_authority) (CA-deks), ning CA allkirjastab need digitaalselt, kinnitades, et võti on kehtiv ja pärineb teilt. Usaldate sertifikaati ja seda, et avalik võti pärineb inimeselt, kellelt sertifikaadi järgi see pärineb, sest usaldate CA-d – sarnaselt sellega, kuidas usaldate passi või juhiluba, sest usaldate selle väljastanud riiki. Sertifikaadid on tasulised, kuid testimiseks võite need ka ise allkirjastada, st luua ise sertifikaadi, mille allkirjastate ise.

> 💁 Tootmiskeskkonnas kasutatavas versioonis ei tohiks kunagi kasutada iseallkirjastatud sertifikaati.

Need sertifikaadid sisaldavad mitut välja, sealhulgas teavet selle kohta, kellele avalik võti kuulub, sertifikaadi väljastanud CA andmeid, sertifikaadi kehtivusaega ja avalikku võtit ennast. Enne sertifikaadi kasutamist on hea tava kontrollida selle kehtivust, veendudes, et selle allkirjastas algne CA.

✅ Sertifikaadi väljade täielikku loendit saate lugeda [Microsofti X.509 avaliku võtme sertifikaatide mõistmise juhendist](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

X.509-sertifikaate kasutades on nii saatjal kui ka saajal oma avalik ja privaatvõti ning mõlemal on ka avalikku võtit sisaldav X.509-sertifikaat. Seejärel vahetavad nad omavahel X.509-sertifikaate ning kasutavad saadetavate andmete krüptimiseks teise osapoole avalikku võtit ja vastuvõetud andmete dekrüptimiseks enda privaatvõtit.

![Avaliku võtme jagamise asemel võite jagada sertifikaati. Sertifikaadi kasutaja saab kontrollida, kas see pärineb teilt, võttes ühendust sertifikaadi allkirjastanud sertifitseerimiskeskusega.](../../../../../translated_images/et/send-message-certificate.9cc576ac1e46b76e.webp)

X.509-sertifikaatide kasutamise üks suur eelis on see, et neid saab seadmete vahel jagada. Saate luua ühe sertifikaadi, laadida selle üles IoT Hubi ja kasutada seda kõigi seadmete jaoks. Iga seade peab teadma vaid privaatvõtit, et dekrüptida sõnumid, mida ta IoT Hubilt vastu võtab.

Sertifikaadi, mida teie seade kasutab IoT Hubile saadetavate sõnumite krüptimiseks, avaldab Microsoft. See on sama sertifikaat, mida kasutavad paljud Azure'i teenused, ning mõnikord on see SDK-desse sisse ehitatud

> 💁 Pidage meeles, et avalik võti ongi avalik. Azure'i avalikku võtit saab kasutada ainult Azure'ile saadetavate andmete krüptimiseks, mitte nende dekrüptimiseks, seega võib seda kõikjal jagada, sealhulgas lähtekoodis. Näiteks näete seda [Azure IoT C SDK lähtekoodis](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ X.509-sertifikaatidega kaasneb palju erialatermineid. Mõne kohatava termini selgitusi saate lugeda [X.509-sertifikaatide žargooni lihtsas keeles selgitavast juhendist](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## X.509-sertifikaadi loomine ja kasutamine

X.509-sertifikaadi loomise etapid on järgmised:

1. Looge avaliku/ja privaatvõtme paar. Üks enim kasutatavaid algoritme avaliku/ja privaatvõtme paari loomiseks kannab nime [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Esitage avalik võti koos vajalike andmetega allkirjastamiseks kas CA-le või allkirjastage see ise

Azure CLI sisaldab käske IoT Hubis uue seadmeidentiteedi loomiseks ning avaliku/ja privaatvõtme paari automaatseks genereerimiseks ja iseallkirjastatud sertifikaadi loomiseks.

> 💁 Kui soovite etappidega tutvuda üksikasjalikult, mitte kasutada Azure CLI-d, leiate juhised [Microsofti IoT Hubi dokumentatsiooni juhendist „OpenSSL-i kasutamine iseallkirjastatud sertifikaatide loomiseks“](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Ülesanne – seadmeidentiteedi loomine X.509-sertifikaadiga

1. Käivitage uue seadmeidentiteedi registreerimiseks järgmine käsk, mis loob automaatselt võtmed ja sertifikaadid:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Asendage `<hub_name>` IoT Hubi nimega.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Ülesanne – X.509-sertifikaadi kasutamine seadmekoodis

Järgige sobivat juhendit, et ühendada oma IoT-seade pilvega X.509-sertifikaadi abil:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-x509.md)

---

## 🚀 Väljakutse

Azure'i teenuste, näiteks ressursirühmade ja IoT Hubide loomiseks, haldamiseks ja kustutamiseks on mitu võimalust. Üks neist on [Azure'i portaal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – veebipõhine kasutajaliides, mis võimaldab Azure'i teenuseid graafilise kasutajaliidese kaudu hallata.

Minge aadressile [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) ja uurige portaali. Proovige portaali abil luua IoT Hub ja seejärel see kustutada.

**Vihje** – portaalis teenuseid luues ei pea te ressursirühma ette ära looma; selle saab luua teenuse loomise käigus. Kui olete lõpetanud, kustutage see kindlasti!

Azure'i portaali kohta leiate rohkelt dokumentatsiooni, õpetusi ja juhendeid [Azure'i portaali dokumentatsioonist](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Loengu lõpu viktoriin

[Loengu lõpu viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Kordamine ja iseseisev õpe

* Lugege krüptograafia ajaloo kohta [Vikipeedia krüptograafia ajaloo lehelt](https://wikipedia.org/wiki/History_of_cryptography).
* Lugege X.509-sertifikaatide kohta [Vikipeedia X.509 lehelt](https://wikipedia.org/wiki/X.509).

## Ülesanne

[Looge uus IoT-seade](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->