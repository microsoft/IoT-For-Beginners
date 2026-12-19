# Treeni puuviljade kvaliteedi tuvastaja

![Selle õppetunni ülevaade sketšina](../../../../../translated_images/et/lesson-15.843d21afdc6fb2bb.webp)

> Sketši autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsake pilti.

See video annab ülevaate Azure Custom Visioni teenusest, mida käsitletakse selles õppetunnis.

[![Custom Vision – masinõpe lihtsalt ja hõlpsalt | Xamarini saade](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Video vaatamiseks klõpsake ülaloleval pildil

## Õppetunni eelne viktoriin

[Õppetunni eelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Sissejuhatus

Tehisintellekti hiljutine esiletõus (TI) ja masinõpe (MÕ) pakuvad tänapäeva arendajatele mitmesuguseid võimalusi. Masinõppemudeleid saab treenida piltidel eri asju ära tundma, sealhulgas küpsemata puuvilju. Seda saab kasutada asjade interneti seadmetes, et aidata saadusi sortida kas saagikoristuse ajal või tehastes ja ladudes töötlemise käigus.

Selles õppetunnis saad teada piltide klassifitseerimisest ehk masinõppemudelite kasutamisest eri asjade piltide eristamiseks. Õpid treenima pildiklassifikaatorit, mis eristab häid puuvilju halbadest – olgu need toored, üleküpsenud, muljutud või mädanenud.

Selles õppetunnis käsitleme järgmist:

* [Tehisintellekti ja masinõppe kasutamine toidu sortimiseks](#using-ai-and-ml-to-sort-food)
* [Piltide klassifitseerimine masinõppe abil](#image-classification-via-machine-learning)
* [Pildiklassifikaatori treenimine](#train-an-image-classifier)
* [Pildiklassifikaatori testimine](#test-your-image-classifier)
* [Pildiklassifikaatori ümberõpetamine](#retrain-your-image-classifier)

## Tehisintellekti ja masinõppe kasutamine toidu sortimiseks

Maailma rahvastiku toitmine on keeruline, eriti sellise hinnaga, et toit oleks kõigile taskukohane. Üks suurimaid kulusid on tööjõud, mistõttu kasutavad põllumehed tööjõukulude vähendamiseks üha enam automatiseerimist ja asjade interneti vahendeid. Käsitsi koristamine nõuab palju tööd (ja on sageli ränkraske töö), mistõttu asendavad seda masinad, eriti jõukamates riikides. Masinatega koristamine vähendab kulusid, kuid sellel on ka miinus – saagi sortimine koristamise ajal muutub keeruliseks.

Kõik põllukultuurid ei küpse ühtlaselt. Näiteks võib tomatitaimedel olla veel rohelisi vilju, kuigi enamik on saagikoristuseks valmis. Kuigi nende varajane koristamine läheks raisku, on põllumehel odavam ja lihtsam masinatega kõik korraga ära korjata ning toored saadused hiljem kõrvale heita.

✅ Vaadake eri puu- ja köögivilju, mis kasvavad teie lähedal põllul või aias või mida müüakse poes. Kas need on kõik sama küpsusastmega või märkate erinevusi?

Automaatsete koristusmasinate kasutuselevõtt viis saaduste sortimise põllult tehasesse. Toit liikus pikkadel konveierlintidel ning töötajate rühmad korjasid saadusi läbi ja eemaldasid kõik, mis ei vastanud nõutavale kvaliteedistandardile. Masinate abil muutus koristamine odavamaks, kuid toidu käsitsi sortimine oli endiselt kulukas.

![Kui tuvastatakse punane tomat, jätkab see takistamatult liikumist. Kui tuvastatakse roheline tomat, lükkab hoob selle jäätmenõusse](../../../../../translated_images/et/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Järgmise arenguetapina hakati sortimiseks kasutama masinaid, mis olid kas koristusmasina sisse ehitatud või asusid töötlemisettevõtetes. Nende masinate esimene põlvkond kasutas värvide tuvastamiseks optilisi andureid, mis juhtisid ajameid: hoobade või õhupahvakute abil lükati rohelised tomatid jäätmenõusse, punased aga jäeti mööda konveierilintide süsteemi edasi liikuma.

Selles videos tuvastatakse rohelised tomatid, kui need ühelt konveierilindilt teisele kukuvad, ning lükatakse hoobade abil nõusse.

✅ Milliseid tingimusi oleks vaja tehases või põllul, et need optilised andurid õigesti töötaksid?

Nende sortimismasinate uusimad versioonid kasutavad tehisintellekti ja masinõpet ning mudeleid, mis on treenitud eristama häid saadusi halbadest. Need ei arvesta üksnes ilmseid värvierinevusi, näiteks rohelisi ja punaseid tomateid, vaid ka peenemaid välimuserinevusi, mis võivad viidata haigusele või muljumisele.

## Piltide klassifitseerimine masinõppe abil

Traditsioonilise programmeerimise korral võtad andmed, rakendad neile algoritmi ja saad tulemuse. Näiteks võtsid eelmises projektis GPS-koordinaadid ja geopiirde, rakendasid Azure Mapsi pakutud algoritmi ning said teada, kas punkt asus geopiirde sees või väljas. Sisestad rohkem andmeid ja saad rohkem tulemusi.

![Traditsioonilise arenduse korral annad sisendiks andmed ja algoritmi ning saad väljundid. Masinõppe puhul kasutatakse sisend- ja väljundandmeid mudeli treenimiseks ning mudel saab uute sisendandmete põhjal genereerida uusi väljundeid](../../../../../translated_images/et/traditional-vs-ml.5c20c169621fa539.webp)

Masinõpe pöörab selle protsessi ümber – alustad andmetest ja teadaolevatest väljunditest ning masinõppe algoritm õpib andmete põhjal. Seejärel saad võtta selle treenitud algoritmi, mida nimetatakse *masinõppemudeliks* või *mudeliks*, ning sisestada uusi andmeid, et saada uusi väljundeid.

> 🎓 Protsessi, mille käigus masinõppe algoritm andmete põhjal õpib, nimetatakse *treenimiseks*. Sisendeid ja teadaolevaid väljundeid nimetatakse *treeningandmeteks*.

Näiteks võiksid anda mudelile sisendiks miljoneid pilte küpsemata banaanidest ning määrata treeningväljundiks `unripe`, samuti miljoneid pilte küpsetest banaanidest ja määrata väljundiks `ripe`. Seejärel loob masinõppe algoritm nende andmete põhjal mudeli. Annad mudelile uue banaanipildi ning see ennustab, kas banaan on küps või küpsemata.

> 🎓 Masinõppemudelite tulemusi nimetatakse *ennustusteks*

![Kaks banaani: ühe puhul ennustab mudel küpsuseks 99,7% ja tooreks olekuks 0,3%; teise puhul ennustab see küpsuseks 1,4% ja tooreks olekuks 98,6%](../../../../../translated_images/et/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Masinõppemudelid ei anna binaarset vastust, vaid tõenäosusi. Näiteks võib mudelile anda banaanipildi ja see ennustab, et banaan on `ripe` tõenäosusega 99,7% ning `unripe` tõenäosusega 0,3%. Seejärel valib sinu kood kõige tõenäolisema ennustuse ja otsustab, et banaan on küps.

Sellist masinõppemudelit, mida kasutatakse piltide tuvastamiseks, nimetatakse *pildiklassifikaatoriks* – sellele antakse märgenditega pildid ning see klassifitseerib nende märgendite põhjal uusi pilte.

> 💁 See on lihtsustus ning mudelite treenimiseks on palju muid viise, mille puhul pole alati vaja märgendatud väljundeid, näiteks juhendamata õpe. Kui soovid masinõppe kohta rohkem teada saada, tutvu kursusega [Masinõpe algajatele: 24 õppetunnist koosnev masinõppe õppekava](https://aka.ms/ML-beginners).

## Pildiklassifikaatori treenimine

Pildiklassifikaatori edukaks treenimiseks on vaja miljoneid pilte. Kui pildiklassifikaator on kord miljonite või miljardite eri piltidega treenitud, saab seda uuesti kasutada ja väikese pildikogumiga ümber treenida, saavutades häid tulemusi. Seda protsessi nimetatakse *ülekandeõppeks*.

> 🎓 Ülekandeõppe puhul kantakse olemasoleva masinõppemudeli õpitut üle uude mudelisse, mis põhineb uutel andmetel.

Kui pildiklassifikaator on treenitud paljude eri piltidega, oskab see suurepäraselt kujundeid, värve ja mustreid ära tunda. Ülekandeõpe võimaldab mudelil kasutada seda, mida ta on juba õppinud piltide osade äratundmise kohta, ja rakendada seda uute piltide äratundmisel.

![Kui oskad kujundeid ära tunda, saab neid paigutada eri kombinatsioonidesse, et moodustada paat või kass](../../../../../translated_images/et/shapes-to-images.1a309f0ea88dd66f.webp)

Seda võib võrrelda lastele mõeldud kujundiraamatutega: kui oskad ära tunda poolringi, ristküliku ja kolmnurga, suudad nende paigutuse järgi ära tunda purjeka või kassi. Pildiklassifikaator tunneb kujundid ära ning ülekandeõpe õpetab talle, milline kujundite kombinatsioon moodustab paadi või kassi – või küpse banaani.

Selleks on palju abivahendeid, sealhulgas pilvepõhised teenused, mis aitavad mudelit treenida ja seejärel veebiliideste kaudu kasutada.

> 💁 Nende mudelite treenimine nõuab palju arvutusvõimsust, mida pakuvad tavaliselt graafikaprotsessorid ehk GPU-d. Sama spetsiaalne riistvara, tänu millele näevad Xboxi mängud suurepärased välja, sobib ka masinõppemudelite treenimiseks. Pilve kasutades saad rentida GPU-dega võimsaid arvuteid ja treenida mudeleid vajaliku arvutusvõimsusega täpselt nii kaua, kui seda vajad.

## Custom Vision

Custom Vision on pilvepõhine tööriist pildiklassifikaatorite treenimiseks. See võimaldab treenida klassifikaatorit vaid väikese hulga piltide abil. Saad pilte üles laadida veebiportaali, veebi-API või SDK kaudu ning määrata igale pildile *märgendi* mis kirjeldab selle pildi klassifikatsiooni. Seejärel treenid mudelit ja katsetad, kui hästi see töötab. Kui oled mudeliga rahul, saad selle versioonid avaldada, et neile saaks ligi veebi-API või SDK kaudu.

![Azure Custom Visioni logo](../../../../../translated_images/et/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Custom Visioni mudeli saab treenida kõigest viie pildiga ühe klassifikatsiooni kohta, kuid rohkem pilte annab parema tulemuse. Paremaid tulemusi saab vähemalt 30 pildiga.

Custom Vision kuulub Microsofti tehisintellekti tööriistade komplekti, mille nimi on Cognitive Services. Neid tehisintellekti tööriistu saab kasutada kas ilma treenimiseta või väikese treeningumahuga. Nende hulka kuuluvad kõnetuvastus ja tõlkimine, keele mõistmine ning pildianalüüs. Need on Azure'is saadaval teenustena, millel on tasuta kasutustase.

> 💁 Tasuta kasutustasemest piisab mudeli loomiseks, treenimiseks ja arendustöös kasutamiseks. Tasuta kasutustaseme piirangute kohta saad lugeda lehelt [Custom Visioni piirangud ja kvoodid Microsofti dokumentatsioonis](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Ülesanne – kognitiivteenuste ressursi loomine

Custom Visioni kasutamiseks pead esmalt Azure'is Azure CLI abil looma kaks kognitiivteenuste ressurssi: ühe Custom Visioni treenimiseks ja teise Custom Visioni ennustamiseks.

1. Loo selle projekti jaoks ressursirühm nimega `fruit-quality-detector`

1. Kasuta tasuta Custom Visioni treeningressursi loomiseks järgmist käsku:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Asenda `<location>` asukohaga, mida kasutasid ressursirühma loomisel.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Kasuta väärtust `S0` sku, kui sul on juba mõne Cognitive Servicesi teenuse tasuta konto.

1. Kasuta tasuta Custom Visioni ennustusressursi loomiseks järgmist käsku:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Asenda `<location>` asukohaga, mida kasutasid ressursirühma loomisel.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Ülesanne – pildiklassifikaatori projekti loomine

1. Ava Custom Visioni portaal aadressil [CustomVision.ai](https://customvision.ai)ja logi sisse sama Microsofti kontoga, mida kasutasid Azure'i konto jaoks.

1. Järgi Microsofti dokumentatsiooni kiirjuhendi [jaotist „Uue projekti loomine“ juhendis „Klassifikaatori loomine“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) uue Custom Visioni projekti loomiseks. Kasutajaliides võib muutuda ning dokumentatsioon on alati kõige ajakohasem teabeallikas.

    Nimeta oma projekt `fruit-quality-detector`.

    Projekti loomisel kasuta kindlasti `fruit-quality-detector-training` varem loodud ressurssi. Vali *klassifitseerimise* projektitüüp, *mitmeklassiline* klassifitseerimistüüp ja *toidu* valdkond.

    ![Custom Visioni projekti sätted: nimeks on fruit-quality-detector, kirjeldus puudub, ressursiks on fruit-quality-detector-training, projektitüübiks on klassifitseerimine, klassifitseerimistüübiks mitmeklassiline ja valdkonnaks toit](../../../../../translated_images/et/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Võta veidi aega ja uuri oma pildiklassifikaatori jaoks Custom Visioni kasutajaliidest.

### Ülesanne – pildiklassifikaatori projekti treenimine

Pildiklassifikaatori treenimiseks vajad mitut hea ja halva kvaliteediga puuviljade pilti, millele saad lisada märgendid „hea“ ja „halb“, näiteks küpse ja üleküpsenud banaani pildid.

> 💁 Need klassifikaatorid suudavad klassifitseerida pilte kõigest, nii et kui sul pole käepärast eri kvaliteediga puuvilju, võid kasutada kaht eri liiki puuvilju või kasse ja koeri!

Ideaalis peaks igal pildil olema ainult puuvili ning kas ühtlane taust või väga erinevad taustad. Veendu, et taustal poleks midagi, mis on omane ainult küpsetele või tooretele puuviljadele.

> 💁 Oluline on vältida kindlaid taustu või esemeid, mis pole iga märgendi puhul klassifitseeritava asjaga seotud. Vastasel juhul võib klassifikaator teha otsuse ainult tausta põhjal. Üks nahavähi klassifikaator treeniti nii, et piltidel olid nii tavalised kui ka vähkkasvajalised sünnimärgid, kuid vähkkasvajaliste sünnimärkide kõrval olid alati mõõtmiseks joonlauad. Selgus, et klassifikaator tuvastas piltidel peaaegu 100% täpsusega joonlaudu, mitte vähkkasvajalisi sünnimärke.

Pildiklassifikaatorid töötavad väga väikese eraldusvõimega. Näiteks Custom Vision saab treenimiseks ja ennustamiseks vastu võtta kuni 10240x10240 suuruseid pilte, kuid treenib mudeli ja töötab 227x227 suuruste piltidega. Suuremad pildid vähendatakse selle suuruseni, seega veendu, et klassifitseeritav objekt moodustaks pildist suure osa, vastasel juhul võib see klassifikaatori kasutataval väiksemal pildil liiga väikeseks jääda.

1. Kogu klassifikaatori jaoks pilte. Klassifikaatori treenimiseks on iga sildi kohta vaja vähemalt 5 pilti, kuid mida rohkem, seda parem. Klassifikaatori testimiseks läheb vaja ka veel mõnda pilti. Kõik need pildid peaksid olema sama asja erinevad pildid. Näiteks:

    * Tee 2 küpsest banaanist mõlemast mõne eri nurga alt pilte, võttes vähemalt 7 pilti (5 treenimiseks, 2 testimiseks), kuid parem oleks rohkem.

        ![Fotod kahest erinevast banaanist](../../../../../translated_images/et/banana-training-images.530eb203346d73bc.webp)

    * Korda sama protsessi 2 küpsemata banaaniga

    Sul peaks olema vähemalt 10 treeningpilti, neist vähemalt 5 küpsetest ja 5 küpsemata banaanidest, ning 4 testpilti: 2 küpsest ja 2 küpsemata banaanist. Pildid peaksid olema png- või jpeg-vormingus ja väiksemad kui 6 MB. Näiteks iPhone'iga tehtud pildid võivad olla suure eraldusvõimega HEIC-pildid, mistõttu tuleb need teisendada ja võib-olla ka väiksemaks teha. Mida rohkem pilte, seda parem, ning küpseid ja küpsemata banaane peaks olema umbes ühepalju.

    Kui sul pole nii küpseid kui ka küpsemata puuvilju, võid kasutada eri puuvilju või mis tahes kahte käepärast eset. Mõned näidispildid leiad ka kaustast [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) , kus on küpsete ja küpsemata banaanide pildid, mida saad kasutada.

1. Järgi [Microsofti dokumentatsiooni klassifikaatori loomise kiirjuhendi jaotist „Piltide üleslaadimine ja sildistamine“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) treeningpiltide üleslaadimiseks. Märgista küpsed puuviljad sildiga `ripe`ja küpsemata puuviljad sildiga `unripe`.

    ![Üleslaadimisdialoogid, kus laaditakse üles küpsete ja küpsemata banaanide pilte](../../../../../translated_images/et/image-upload-bananas.0751639f3815e0ec.webp)

1. Järgi [Microsofti dokumentatsiooni klassifikaatori loomise kiirjuhendi jaotist „Klassifikaatori treenimine“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) et treenida üleslaaditud piltide põhjal pildiklassifikaatorit.

    Sulle pakutakse treeningu tüübi valikut. Vali **Quick Training**.

Seejärel klassifikaator treenib. Treeningu lõpuleviimine võtab mõne minuti.

> 🍌 Kui otsustad puuviljad klassifikaatori treenimise ajal ära süüa, veendu esmalt, et sul oleks testimiseks piisavalt pilte!

## Pildiklassifikaatori testimine

Kui klassifikaator on treenitud, saad seda testida, andes sellele uue pildi, mida klassifitseerida.

### Ülesanne – testi pildiklassifikaatorit

1. Järgi [Microsofti dokumentatsiooni jaotist „Mudeli testimine“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) pildiklassifikaatori testimiseks. Kasuta varem loodud testpilte, mitte treeninguks kasutatud pilte.

    ![Küpsetamata banaan, mille puhul ennustati 98,9% tõenäosusega, et see on küpsemata, ja 1,1% tõenäosusega, et see on küps](../../../../../translated_images/et/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Proovi kõiki testpilte, millele ligi pääsed, ja jälgi tõenäosusi.

## Treeni pildiklassifikaator uuesti

Klassifikaatorit testides ei pruugi see anda oodatud tulemusi. Pildiklassifikaatorid kasutavad masinõpet, et ennustada pildil olevat, lähtudes tõenäosustest, et pildi teatavad tunnused vastavad kindlale sildile. See ei mõista, mis pildil on – see ei tea, mis on banaan, ega saa aru, mille poolest banaan erineb paadist. Klassifikaatorit saab parandada, treenides seda uuesti piltidega, mille puhul see eksib.

Iga kord, kui teed kiirtesti abil ennustuse, salvestatakse pilt ja tulemused. Saad neid pilte kasutada mudeli uuesti treenimiseks.

### Ülesanne – treeni pildiklassifikaator uuesti

1. Järgi [Microsofti dokumentatsiooni jaotist „Ennustatud pildi kasutamine treenimiseks“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) mudeli uuesti treenimiseks, kasutades iga pildi puhul õiget silti.

1. Kui mudel on uuesti treenitud, testi seda uute piltidega.

---

## 🚀 Väljakutse

Mis sa arvad, mis juhtuks, kui kasutaksid banaanidega treenitud mudelil maasika pilti, täispuhutava banaani pilti, banaanikostüümis inimest või isegi kollast multifilmitegelast, näiteks kedagi Simpsonitest?

Proovi järele ja vaata, millised on ennustused. Proovimiseks sobivaid pilte leiad [Bingi pildiotsingu abil](https://www.bing.com/images/trending).

## Loengu lõpu viktoriin

[Loengu lõpu viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Kordamine ja iseseisev õpe

* Klassifikaatorit treenides nägid tõenäoliselt väärtusi näitajatele *täpsus*, *saagis*, ja *AP* mis hindavad loodud mudelit. Loe nende näitajate kohta [Microsofti dokumentatsiooni klassifikaatori loomise kiirjuhendi jaotisest „Klassifikaatori hindamine“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Loe, kuidas klassifikaatorit parandada, jaotisest [Microsofti dokumentatsiooni jaotisest „Custom Visioni mudeli parandamine“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Kodutöö

[Treeni klassifikaator mitme puu- ja köögivilja jaoks](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->