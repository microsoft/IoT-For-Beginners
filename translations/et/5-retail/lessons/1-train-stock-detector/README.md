# Treeni kaupade tuvastaja

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-19.cf6973cecadf080c.webp)

> Visuaalse kokkuvõtte autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsake pildil.

See video annab ülevaate objektituvastusest Azure'i Custom Visioni teenusega, mida käsitletakse selles õppetunnis.

[![Custom Vision 2 – objektituvastus lihtsalt | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Video vaatamiseks klõpsake ülaloleval pildil

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Sissejuhatus

Eelmises projektis kasutasite tehisintellekti pildiklassifikaatori treenimiseks – see on mudel, mis suudab öelda, kas pildil on midagi, näiteks küpsed või toored viljad. Teine piltidega kasutatav tehisintellekti mudel on objektituvastaja. Need mudelid ei liigita pilti siltide järgi, vaid treenitakse objekte ära tundma ja neid piltidelt leidma. Nad ei tuvasta üksnes objekti olemasolu pildil, vaid ka selle asukoha. Nii saab piltidel olevaid objekte loendada.

Selles õppetunnis tutvute objektituvastusega ja saate teada, kuidas seda jaekaubanduses kasutada. Samuti õpite pilves objektituvastajat treenima.

Selles õppetunnis käsitleme järgmist:

* [Objektituvastus](#object-detection)
* [Objektituvastuse kasutamine jaekaubanduses](#use-object-detection-in-retail)
* [Objektituvastaja treenimine](#train-an-object-detector)
* [Objektituvastaja testimine](#test-your-object-detector)
* [Objektituvastaja uuesti treenimine](#retrain-your-object-detector)

## Objektituvastus

Objektituvastus tähendab tehisintellekti abil piltidel olevate objektide tuvastamist. Erinevalt eelmises projektis treenitud pildiklassifikaatorist ei ennusta objektituvastus tervele pildile kõige sobivamat silti, vaid leiab pildilt ühe või mitu objekti.

### Objektituvastus ja piltide klassifitseerimine

Piltide klassifitseerimine tähendab kogu pildi liigitamist – kui tõenäoline on, et pilt tervikuna vastab igale sildile. Saate iga mudeli treenimiseks kasutatud sildi kohta tõenäosuse.

![India pähklite ja tomatipasta piltide klassifitseerimine](../../../../../translated_images/et/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Ülaltoodud näites liigitatakse kaks pilti mudeli abil, mida on treenitud eristama india pähklite pakendeid tomatipasta purkidest. Esimesel pildil on india pähklite pakend ja pildiklassifikaator annab kaks tulemust:

| Silt            | Tõenäosus |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Teisel pildil on tomatipasta purk ja tulemused on järgmised:

| Silt            | Tõenäosus |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Nende väärtuste abil saate lävendi protsendimäära põhjal ennustada, mis pildil on. Aga mis siis, kui pildil oleks mitu tomatipastapurki või nii india pähkleid kui ka tomatipastat? Tulemused ei pruugi olla sellised, nagu soovite. Siin tuleb appi objektituvastus.

Objektituvastus tähendab mudeli treenimist objekte ära tundma. Selle asemel et anda mudelile objektiga pilte ja öelda, et iga pilt vastab ühele või teisele sildile, märgite pildil konkreetset objekti sisaldava ala ja lisate sellele sildi. Ühel pildil saate sildistada ühe või mitu objekti. Nii õpib mudel selgeks, milline objekt ise välja näeb, mitte ainult selle, millised näevad välja objektiga pildid.

Kui kasutate mudelit seejärel piltide ennustamiseks, ei saa te tulemuseks siltide ja protsentide loendit, vaid tuvastatud objektide loendi koos nende piirdekastide ja tõenäosusega, et objekt vastab määratud sildile.

> 🎓 *Piirdekastid* on objekti ümbritsevad kastid.

![India pähklite ja tomatipasta objektituvastus](../../../../../translated_images/et/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Ülaltoodud pildil on nii india pähklite pakend kui ka kolm tomatipastapurki. Objektituvastaja leidis india pähklid ja tagastas neid ümbritseva piirdekasti ning protsendi, mis näitab tõenäosust, et piirdekast sisaldab objekti – antud juhul 97,6%. Objektituvastaja leidis ka kolm tomatipastapurki ja tagastab iga tuvastatud purgi kohta eraldi piirdekasti, millest igaühel on protsendina esitatud tõenäosus, et piirdekast sisaldab tomatipastapurki.

✅ Mõelge mõnele olukorrale, kus sooviksite kasutada piltidel põhinevaid tehisintellekti mudeleid. Milliste puhul oleks vaja klassifitseerimist ja milliste puhul objektituvastust?

### Kuidas objektituvastus töötab

Objektituvastuses kasutatakse keerukaid masinõppemudeleid. Need mudelid jagavad pildi mitmeks lahtriks ja kontrollivad seejärel, kas piirdekasti keskpunkt asub sellise pildi keskpunktis, mis vastab mõnele mudeli treenimiseks kasutatud pildile. Seda võib ette kujutada nii, nagu käivitataks pildi eri osadel vastete leidmiseks pildiklassifikaator.

> 💁 See on tugev lihtsustus. Objektituvastuseks on palju tehnikaid ja nende kohta saab lähemalt lugeda lehelt [Vikipeedia objektituvastuse leht](https://wikipedia.org/wiki/Object_detection).

Objektituvastuseks on mitu erinevat mudelit. Üks eriti tuntud mudel on [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), mis on väga kiire ja suudab tuvastada 20 eri objektiklassi, näiteks inimesi, koeri, pudeleid ja autosid.

✅ Tutvuge YOLO mudeliga aadressil [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objektituvastusmudeleid saab ülekandeõppe abil kohandatud objektide tuvastamiseks uuesti treenida.

## Objektituvastuse kasutamine jaekaubanduses

Objektituvastusel on jaekaubanduses mitu kasutusala. Näiteks:

* **Laoseisu kontrollimine ja kaupade loendamine** – riiulitel vähese kaubavaru tuvastamine. Kui kaupa on liiga vähe, saab töötajatele või robotitele saata teavitusi riiulite täiendamiseks.
* **Maskide tuvastamine** – rahvatervise kriiside ajal maskikohustusega kauplustes saab objektituvastus tuvastada, millistel inimestel on mask ees ja millistel mitte.
* **Automaatne arveldamine** – automatiseeritud kauplustes riiulitelt võetud kaupade tuvastamine ja klientidelt vastava summa küsimine.
* **Ohtude tuvastamine** – põrandal purunenud esemete või maha läinud vedelike tuvastamine ja koristustöötajate teavitamine.

✅ Uurige järele: milliseid kasutusvõimalusi võiks objektituvastusel jaekaubanduses veel olla?

## Objektituvastaja treenimine

Objektituvastajat saab treenida Custom Visioni abil sarnaselt sellele, kuidas treenisite pildiklassifikaatorit.

### Ülesanne – loo objektituvastaja

1. Loo selle projekti jaoks ressursirühm nimega `stock-detector`

1. Loo tasuta Custom Visioni treenimisressurss ja tasuta Custom Visioni ennustusressurss `stock-detector` ressursirühmas. Pane neile nimed `stock-detector-training` ja `stock-detector-prediction`.

    > 💁 Saate kasutada ainult ühte tasuta treenimis- ja ennustusressurssi, seega veenduge, et olete varasemate õppetundide projekti kustutanud.

    > ⚠️ Vajaduse korral vaadake [projekti 4 õppetunni 1 juhiseid treenimis- ja ennustusressursside loomiseks](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Avage Custom Visioni portaal aadressil [CustomVision.ai](https://customvision.ai)ja logige sisse sama Microsofti kontoga, mida kasutasite Azure'i konto jaoks.

1. Järgige Microsofti dokumentatsiooni kiirjuhendi „Objektituvastaja loomine“ jaotist [Loo uus projekt](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) uue Custom Visioni projekti loomiseks. Kasutajaliides võib muutuda ning need juhised on alati kõige ajakohasemad.

    Nimetage oma projekt `stock-detector`.

    Projekti loomisel kasutage kindlasti varem loodud `stock-detector-training` ressurssi. Valige *Object Detection* projekti tüübiks ja *Products on Shelves* domeeniks.

    ![Custom Visioni projekti sätete kuva. Projekti nimi on fruit-quality-detector, kirjeldus puudub, ressursiks on fruit-quality-detector-training, projekti tüübiks on klassifitseerimine, klassifitseerimistüübiks mitmeklassiline ja domeeniks toit](../../../../../translated_images/et/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Riiulitel olevate toodete domeen on mõeldud spetsiaalselt kaupluste riiulitel olevate kaupade tuvastamiseks. Lisateavet eri domeenide kohta leiate Microsofti dokumentatsiooni jaotisest [Domeeni valimine](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Võtke aega, et tutvuda oma objektituvastaja Custom Visioni kasutajaliidesega.

### Ülesanne – treeni objektituvastaja

Mudeli treenimiseks vajate pilte, millel on objektid, mida soovite tuvastada.

1. Koguge pilte, millel on tuvastatav objekt. Iga tuvastatava objekti kohta on vaja vähemalt 15 pilti eri nurkade alt ja erinevates valgustingimustes, kuid mida rohkem, seda parem. See objektituvastaja kasutab domeeni *Products on Shelves* seega proovige paigutada objektid nii, nagu need oleksid poe riiulil. Mudeli testimiseks vajate ka mõnda pilti. Kui tuvastate rohkem kui üht objekti, vajate testpilte, millel on kõik objektid.

    > 💁 Mitut eri objekti sisaldavad pildid lähevad arvesse iga pildil oleva objekti 15 pildi miinimumnõude täitmisel.

    Pildid peavad olema PNG- või JPEG-vormingus ja väiksemad kui 6 MB. Näiteks iPhone'iga tehtud pildid võivad olla suure eraldusvõimega HEIC-pildid, mis tuleb teisendada ja võib-olla ka väiksemaks muuta. Mida rohkem pilte, seda parem; küpseid ja tooreid vilju peaks olema ligikaudu sama palju.

    Mudel on mõeldud riiulitel olevate toodete jaoks, seega proovige pildistada objekte riiulitel.

    Näidispildid leiate [images](../../../../../5-retail/lessons/1-train-stock-detector/images) kaustast. Seal on india pähklite ja tomatipasta pilte, mida saate kasutada.

1. Järgige Microsofti dokumentatsiooni kiirjuhendi „Objektituvastaja loomine“ jaotist [Piltide üleslaadimine ja sildistamine](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) treeningpiltide üleslaadimiseks. Looge asjakohased sildid olenevalt objektitüüpidest, mida soovite tuvastada.

    ![Üleslaadimisdialoogid, kus laaditakse üles küpsete ja toorete banaanide pilte](../../../../../translated_images/et/image-upload-object-detector.77c7892c3093cb59.webp)

    Objektidele piirdekaste joonistades hoidke need tihedalt ümber objekti. Kõigi piltide piiritlemine võib võtta aega, kuid tööriist tuvastab ise võimalikud piirdekastid, mis muudab töö kiiremaks.

    ![Mõne tomatipasta pildi sildistamine](../../../../../translated_images/et/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Kui teil on iga objekti kohta rohkem kui 15 pilti, võite mudeli pärast 15 pildi lisamist treenida ja seejärel kasutada funktsiooni **Soovitatud sildid** See kasutab treenitud mudelit sildistamata pildil olevate objektide tuvastamiseks. Saate tuvastatud objektid kinnitada või tagasi lükata ja piirdekastid uuesti joonistada. See võib säästa *palju* aega.

1. Järgige Microsofti dokumentatsiooni kiirjuhendi „Objektituvastaja loomine“ jaotist [Tuvastaja treenimine](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) objektituvastaja treenimiseks sildistatud piltidega.

    Teil palutakse valida treenimistüüp. Valige **Quick Training**.

Seejärel treenitakse objektituvastaja. Treenimise lõpetamine võtab mõne minuti.

## Objektituvastaja testimine

Kui objektituvastaja on treenitud, saate seda testida, andes talle uusi pilte objektide tuvastamiseks.

### Ülesanne – testi objektituvastajat

1. Laadige testpildid üles nupuga **Quick Test** ja kontrollige, kas objektid tuvastatakse. Kasutage varem loodud testpilte, mitte ühtegi treeninguks kasutatud pilti.

    ![Tuvastatud on 3 tomatipastapurki tõenäosustega 38%, 35,5% ja 34,6%](../../../../../translated_images/et/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Proovige kõiki teile kättesaadavaid testpilte ja jälgige tõenäosusi.

## Objektituvastaja uuesti treenimine

Objektituvastaja testimisel ei pruugi see anda soovitud tulemusi, nagu juhtus eelmise projekti pildiklassifikaatoritega. Objektituvastajat saab parandada, treenides seda uuesti piltidega, mille puhul see eksis.

Iga kord, kui teete ennustuse kiirtesti abil, salvestatakse pilt ja tulemused. Neid pilte saate kasutada mudeli uuesti treenimiseks.

1. Kasutage vahekaarti **Predictions** et leida testimiseks kasutatud pildid

1. Kinnitage õiged tuvastused, kustutage valed ja lisage puuduvad objektid.

1. Treenige mudel uuesti ja testige seda uuesti.

---

## 🚀 Väljakutse

Mis juhtuks, kui kasutaksite objektituvastajat sarnase välimusega toodete puhul, näiteks sama kaubamärgi tomatipasta- ja purustatud tomatite purkide korral?

Kui teil on sarnase välimusega tooteid, katsetage seda, lisades objektituvastajasse nende pilte.

## Järeltund

[Järeltund](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Kordamine ja iseseisev õpe

* Objektituvastajat treenides nägite tõenäoliselt järgmisi väärtusi: *täpsus*, *saagis*, ja *mAP* mis hindavad loodud mudelit. Lugege nende väärtuste kohta Microsofti dokumentatsiooni kiirjuhendi „Objektituvastaja loomine“ jaotisest [Tuvastaja hindamine](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Lisateavet objektituvastuse kohta leiate [Vikipeedia objektituvastuse lehelt](https://wikipedia.org/wiki/Object_detection)

## Kodutöö

[Võrdle domeene](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->