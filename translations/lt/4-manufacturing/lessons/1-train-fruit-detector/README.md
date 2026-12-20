# Išmokykite atpažinti vaisių kokybę

![Šios pamokos apžvalga sketchnote formatu](../../../../../translated_images/lt/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote autorė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę jo versiją.

Šiame vaizdo įraše apžvelgiama Azure Custom Vision paslauga, kurią nagrinėsime šioje pamokoje.

[![Custom Vision – paprastas mašininis mokymasis | „The Xamarin Show“](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Spustelėkite aukščiau esantį vaizdą, kad pažiūrėtumėte vaizdo įrašą

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Įvadas

Pastaruoju metu išaugęs dirbtinio intelekto (DI) ir mašininio mokymosi (MM) taikymas suteikia šiuolaikiniams kūrėjams daug įvairių galimybių. ML modelius galima išmokyti atpažinti vaizduose įvairius objektus, įskaitant neprinokusius vaisius. Tai galima panaudoti daiktų interneto įrenginiuose, padedančiuose rūšiuoti produkciją derliaus nuėmimo metu arba ją perdirbant gamyklose ar sandėliuose.

Šioje pamokoje sužinosite apie vaizdų klasifikavimą – ML modelių naudojimą įvairių objektų vaizdams atskirti. Išmoksite išmokyti vaizdų klasifikatorių atskirti gerus vaisius nuo netinkamų: neprinokusių, pernokusių, sumuštų ar supuvusių.

Šioje pamokoje aptarsime:

* [Maisto rūšiavimą naudojant DI ir ML](#using-ai-and-ml-to-sort-food)
* [Vaizdų klasifikavimą naudojant mašininį mokymąsi](#image-classification-via-machine-learning)
* [Vaizdų klasifikatoriaus mokymą](#train-an-image-classifier)
* [Vaizdų klasifikatoriaus bandymą](#test-your-image-classifier)
* [Pakartotinį vaizdų klasifikatoriaus mokymą](#retrain-your-image-classifier)

## Maisto rūšiavimas naudojant DI ir ML

Pamaitinti pasaulio gyventojus sunku, ypač už tokią kainą, kad maistas būtų įperkamas visiems. Vienos didžiausių išlaidų tenka darbui, todėl ūkininkai vis dažniau pasitelkia automatizavimą ir tokias priemones kaip daiktų internetas, kad sumažintų darbo sąnaudas. Derliaus nuėmimas rankomis reikalauja daug darbo jėgos (ir dažnai yra labai sunkus darbas), todėl jį keičia technika, ypač turtingesnėse šalyse. Nors technika leidžia sumažinti derliaus nuėmimo išlaidas, ji turi ir trūkumą – nuimant derlių nebegalima rūšiuoti maisto produktų.

Ne visi augalai sunoksta vienodai. Pavyzdžiui, kai dauguma pomidorų jau tinkami skinti, ant vynmedžio dar gali būti žalių vaisių. Nors tokius vaisius skinti per anksti yra nuostolinga, ūkininkui pigiau ir paprasčiau technika nuimti visą derlių, o neprinokusią produkciją išmesti vėliau.

✅ Apžiūrėkite įvairius vaisius ar daržoves – augančius netoliese esančiuose ūkiuose ar jūsų sode arba parduotuvėse. Ar visi jie vienodai prinokę, o gal pastebite skirtumų?

Pradėjus naudoti automatizuotą derliaus nuėmimo techniką, produkciją imta rūšiuoti nebe laukuose, o gamyklose. Maistas keliaudavo ilgais konvejeriais, o žmonių komandos atrinkdavo produkciją ir pašalindavo viską, kas neatitiko reikalaujamo kokybės standarto. Technika sumažino derliaus nuėmimo išlaidas, tačiau maistą vis dar reikėjo rūšiuoti rankomis, o tai kainavo.

![Aptikus raudoną pomidorą, jis toliau keliauja be sustojimo. Aptikus žalią pomidorą, svirtis nustumia jį į atliekų dėžę](../../../../../translated_images/lt/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Kitas etapas buvo rūšiavimui naudoti mašinas – integruotas į derliaus nuėmimo techniką arba įrengtas perdirbimo gamyklose. Pirmosios tokių mašinų kartos spalvoms aptikti naudojo optinius jutiklius ir valdė pavaras, kurios svirtimis ar oro gūsiais nustumdavo žalius pomidorus į atliekų dėžę, o raudoni toliau keliaudavo konvejerių tinklu.

Šiame vaizdo įraše žali pomidorai aptinkami jiems krentant nuo vieno konvejerio ant kito, o svirtimis nustumiami į dėžę.

✅ Kokios sąlygos turėtų būti gamykloje ar lauke, kad šie optiniai jutikliai veiktų tinkamai?

Naujausios šių rūšiavimo mašinų versijos pasitelkia DI ir ML: jos naudoja modelius, išmokytus atskirti gerą produkciją nuo netinkamos ne tik pagal akivaizdžius spalvų skirtumus, pavyzdžiui, žalius ir raudonus pomidorus, bet ir pagal subtilesnius išvaizdos požymius, galinčius rodyti ligą ar sumušimus.

## Vaizdų klasifikavimas naudojant mašininį mokymąsi

Tradicinis programavimas – tai duomenų paėmimas, algoritmo pritaikymas jiems ir rezultato gavimas. Pavyzdžiui, ankstesniame projekte paėmėte GPS koordinates ir geografinę tvorą, pritaikėte Azure Maps pateiktą algoritmą ir gavote atsakymą, ar taškas yra geografinės tvoros viduje, ar už jos ribų. Įvedate daugiau duomenų – gaunate daugiau rezultatų.

![Tradiciniame kūrime įvesties duomenys ir algoritmas naudojami rezultatui gauti. Mašininiame mokymesi modelis mokomas naudojant įvesties ir išvesties duomenis, o vėliau jis gali priimti naujus įvesties duomenis ir sugeneruoti naują rezultatą](../../../../../translated_images/lt/traditional-vs-ml.5c20c169621fa539.webp)

Mašininis mokymasis veikia atvirkščiai – pradedate nuo duomenų ir žinomų rezultatų, o mašininio mokymosi algoritmas mokosi iš duomenų. Tada galite paimti išmokytą algoritmą, vadinamą *mašininio mokymosi modeliu* arba *modeliu*, ir pateikti jam naujų duomenų, kad gautumėte naują rezultatą.

> 🎓 Mašininio mokymosi algoritmo mokymosi iš duomenų procesas vadinamas *mokymu*. Įvesties duomenys ir žinomi rezultatai vadinami *mokymo duomenimis*.

Pavyzdžiui, modeliui galite pateikti milijonus neprinokusių bananų nuotraukų kaip mokymo įvesties duomenis, o mokymo rezultatu nurodyti `unripe`, taip pat milijonus prinokusių bananų nuotraukų kaip mokymo duomenis ir nurodyti, kad rezultatas yra `ripe`. Tada ML algoritmas, remdamasis šiais duomenimis, sukurs modelį. Pateikę šiam modeliui naują banano nuotrauką, gausite prognozę, ar bananas prinokęs, ar neprinokęs.

> 🎓 ML modelių rezultatai vadinami *prognozėmis*

![Du bananai: vieno prognozė – 99,7 % prinokęs ir 0,3 % neprinokęs, kito – 1,4 % prinokęs ir 98,6 % neprinokęs](../../../../../translated_images/lt/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML modeliai nepateikia dvejetainio atsakymo – jie pateikia tikimybes. Pavyzdžiui, modeliui pateikus banano nuotrauką, jis gali prognozuoti, kad bananas yra `ripe` prinokęs su 99,7 % tikimybe, o `unripe` neprinokęs – su 0,3 % tikimybe. Tada jūsų kodas parinktų labiausiai tikėtiną prognozę ir nuspręstų, kad bananas prinokęs.

ML modelis, naudojamas tokiems vaizdams atpažinti, vadinamas *vaizdų klasifikatoriumi* – jam pateikiami pažymėti vaizdai, o vėliau jis klasifikuoja naujus vaizdus pagal šias žymas.

> 💁 Tai supaprastintas paaiškinimas. Modelius galima mokyti ir daugeliu kitų būdų, kuriems ne visada reikia pažymėtų rezultatų, pavyzdžiui, taikant neprižiūrimąjį mokymąsi. Jei norite sužinoti daugiau apie ML, peržiūrėkite [„ML for beginners“ – 24 pamokų mašininio mokymosi mokymo programą](https://aka.ms/ML-beginners).

## Vaizdų klasifikatoriaus mokymas

Norint sėkmingai išmokyti vaizdų klasifikatorių, reikia milijonų vaizdų. Tačiau išmokytą naudojant milijonus ar milijardus įvairių vaizdų klasifikatorių galima panaudoti iš naujo ir papildomai išmokyti naudojant nedidelį vaizdų rinkinį, kad būtų pasiekti puikūs rezultatai. Šis procesas vadinamas *perkėlimu pagrįstu mokymusi*.

> 🎓 Perkėlimu pagrįstas mokymasis – tai esamo ML modelio žinių perkėlimas į naują modelį, mokomą naudojant naujus duomenis.

Išmokyto atpažinti daugybę įvairių vaizdų klasifikatoriaus vidinės dalys puikiai atpažįsta formas, spalvas ir raštus. Perkėlimu pagrįstas mokymasis leidžia modeliui panaudoti tai, ką jis jau išmoko atpažindamas vaizdų dalis, ir šias žinias pritaikyti naujiems vaizdams atpažinti.

![Atpažintas formas galima išdėlioti įvairiais būdais, kad susidarytų laivas ar katė](../../../../../translated_images/lt/shapes-to-images.1a309f0ea88dd66f.webp)

Tai galima palyginti su vaikams skirtomis formų knygelėmis: atpažinę pusapskritimį, stačiakampį ir trikampį, galite atpažinti burlaivį ar katę pagal tai, kaip šios formos išdėstytos. Vaizdų klasifikatorius gali atpažinti formas, o perkėlimu pagrįstas mokymasis išmoko jį, koks formų derinys sudaro laivą, katę ar prinokusį bananą.

Tai padaryti gali padėti įvairūs įrankiai, įskaitant debesijos paslaugas, kurios leidžia išmokyti modelį, o tada naudoti jį per žiniatinklio API.

> 💁 Šiems modeliams mokyti reikia daug skaičiavimo galios, kurią paprastai suteikia grafiniai procesoriai (GPU). Ta pati specializuota įranga, dėl kurios žaidimai jūsų Xbox atrodo įspūdingai, gali būti naudojama ir mašininio mokymosi modeliams mokyti. Naudodamiesi debesija galite išsinuomoti laiką galinguose kompiuteriuose su GPU ir mokyti šiuos modelius – taip gausite reikiamą skaičiavimo galią tik tiek laiko, kiek jos reikia.

## Custom Vision

Custom Vision – debesijos įrankis vaizdų klasifikatoriams mokyti. Jis leidžia klasifikatorių išmokyti naudojant vos kelis vaizdus. Vaizdus galite įkelti per žiniatinklio portalą, žiniatinklio API arba SDK, kiekvienam vaizdui priskirdami *žymą* su to vaizdo klasifikacija. Tada išmokote modelį ir išbandote, kaip gerai jis veikia. Kai modelis jus tenkina, galite publikuoti jo versijas, kurias galima pasiekti per žiniatinklio API arba SDK.

![Azure Custom Vision logotipas](../../../../../translated_images/lt/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Custom Vision modelį galima išmokyti naudojant vos 5 vaizdus kiekvienai klasei, tačiau daugiau vaizdų – geriau. Geresnių rezultatų pasieksite naudodami bent 30 vaizdų.

Custom Vision yra viena iš „Microsoft“ DI įrankių grupės, vadinamos „Cognitive Services“, paslaugų. Tai DI įrankiai, kuriuos galima naudoti be mokymo arba išmokyti naudojant nedidelį duomenų kiekį. Tarp jų yra kalbos atpažinimo ir vertimo, kalbos supratimo bei vaizdų analizės įrankiai. Azure šios paslaugos teikiamos su nemokama pakopa.

> 💁 Nemokamos pakopos visiškai pakanka modeliui sukurti, išmokyti ir naudoti kuriant programas. Nemokamos pakopos apribojimus galite peržiūrėti puslapyje [„Custom Vision“ apribojimai ir kvotos“ „Microsoft“ dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Užduotis – sukurti „Cognitive Services“ išteklių

Norėdami naudoti Custom Vision, pirmiausia Azure aplinkoje, naudodami Azure CLI, turite sukurti du „Cognitive Services“ išteklius: vieną Custom Vision mokymui, kitą – prognozavimui.

1. Sukurkite šiam projektui išteklių grupę pavadinimu `fruit-quality-detector`

1. Norėdami sukurti nemokamą Custom Vision mokymo išteklių, naudokite šią komandą:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Pakeiskite `<location>` į vietą, kurią nurodėte kurdami išteklių grupę.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Naudokite `S0` SKU, jei jau turite nemokamą paskyrą, kurioje naudojama kuri nors „Cognitive Services“ paslauga.

1. Norėdami sukurti nemokamą Custom Vision prognozavimo išteklių, naudokite šią komandą:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Pakeiskite `<location>` į vietą, kurią nurodėte kurdami išteklių grupę.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Užduotis – sukurti vaizdų klasifikatoriaus projektą

1. Atidarykite Custom Vision portalą adresu [CustomVision.ai](https://customvision.ai)ir prisijunkite naudodami „Microsoft“ paskyrą, kurią naudojote savo Azure paskyrai.

1. Vadovaukitės [„Microsoft“ dokumentacijos greitosios pradžios vadovo „Sukurti naują projektą“ skiltimi „Sukurti klasifikatorių“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) ir sukurkite naują Custom Vision projektą. Naudotojo sąsaja gali keistis, todėl ši dokumentacija yra naujausias informacijos šaltinis.

    Pavadinkite projektą `fruit-quality-detector`.

    Kurdami projektą būtinai naudokite anksčiau sukurtą `fruit-quality-detector-training` išteklių. Pasirinkite *Klasifikavimo* projekto tipą, *Daugiaklasį* klasifikavimo tipą ir *Maisto* domeną.

    ![Custom Vision projekto parametrai: pavadinimas fruit-quality-detector, aprašo nėra, išteklius fruit-quality-detector-training, projekto tipas – klasifikavimas, klasifikavimo tipas – daugiaklasis, domenas – maistas](../../../../../translated_images/lt/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Skirkite šiek tiek laiko ir susipažinkite su Custom Vision naudotojo sąsaja, skirta vaizdų klasifikatoriui.

### Užduotis – išmokyti vaizdų klasifikatoriaus projektą

Norint išmokyti vaizdų klasifikatorių, reikės kelių geros ir prastos kokybės vaisių nuotraukų, kurias pažymėsite kaip geras arba prastas, pavyzdžiui, prinokusio ir pernokusių bananų.

> 💁 Šie klasifikatoriai gali klasifikuoti bet kokius vaizdus, todėl, jei po ranka neturite skirtingos kokybės vaisių, galite naudoti dviejų skirtingų rūšių vaisius arba kates ir šunis!

Idealiu atveju kiekvienoje nuotraukoje turėtų būti tik vaisius, o fonas turėtų būti vienodas arba labai įvairus. Pasirūpinkite, kad fone nebūtų nieko, kas būtų būdinga tik prinokusiems ar neprinokusiems vaisiams.

> 💁 Svarbu, kad fone nebūtų konkrečių, klasifikuojamam objektui nepriklausančių elementų, kitaip klasifikatorius gali spręsti pagal foną. Buvo sukurtas odos vėžio klasifikatorius, mokytas naudojant įprastų ir vėžinių apgamų nuotraukas. Visose vėžinių apgamų nuotraukose šalia buvo liniuotės, skirtos jų dydžiui matuoti. Paaiškėjo, kad klasifikatorius beveik 100 % tikslumu atpažindavo nuotraukose liniuotes, o ne vėžinius apgamus.

Vaizdų klasifikatoriai veikia su labai mažos raiškos vaizdais. Pavyzdžiui, Custom Vision gali priimti mokymo ir prognozavimo vaizdus iki 10240x10240 pikselių, tačiau modelį moko ir naudoja su 227x227 pikselių vaizdais. Didesni vaizdai sumažinami iki tokio dydžio, todėl pasirūpinkite, kad klasifikuojamas objektas užimtų didelę vaizdo dalį. Priešingu atveju sumažintame klasifikatoriaus naudojamame vaizde jis gali būti per mažas.

1. Surinkite klasifikatoriaus vaizdus. Klasifikatoriui išmokyti reikės bent 5 kiekvienos žymos vaizdų, tačiau kuo daugiau, tuo geriau. Taip pat reikės kelių papildomų vaizdų klasifikatoriui išbandyti. Visi šie vaizdai turėtų būti skirtingi to paties objekto vaizdai. Pavyzdžiui:

    * Nufotografuokite 2 prinokusius bananus iš kelių skirtingų kampų, padarydami bent po 7 kiekvieno nuotraukas (5 mokymui, 2 testavimui), bet geriausia – daugiau.

        ![2 skirtingų bananų nuotraukos](../../../../../translated_images/lt/banana-training-images.530eb203346d73bc.webp)

    * Pakartokite tą patį su 2 neprinokusiais bananais

    Turėtumėte turėti bent 10 mokymo vaizdų (bent 5 prinokusių ir 5 neprinokusių vaisių) ir 4 testavimo vaizdus (2 prinokusių ir 2 neprinokusių). Vaizdai turi būti PNG arba JPEG formato ir mažesni nei 6 MB. Pavyzdžiui, jei juos sukursite naudodami iPhone, tai gali būti didelės raiškos HEIC vaizdai, todėl juos reikės konvertuoti ir galbūt sumažinti. Kuo daugiau vaizdų, tuo geriau, o prinokusių ir neprinokusių vaisių vaizdų skaičius turėtų būti panašus.

    Jei neturite ir prinokusių, ir neprinokusių vaisių, galite naudoti skirtingus vaisius arba bet kuriuos du turimus objektus. Taip pat galite rasti pavyzdinių vaizdų [vaizdų](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) aplanke – jame yra prinokusių ir neprinokusių bananų, kuriuos galite naudoti.

1. Vadovaukitės [greitojo vadovo, kaip sukurti klasifikatorių, skiltimi „Vaizdų įkėlimas ir žymėjimas“ Microsoft dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) kad įkeltumėte mokymo vaizdus. Prinokusius vaisius pažymėkite kaip `ripe`, o neprinokusius – kaip `unripe`.

    ![Dialogo langai, kuriuose įkeliamos prinokusių ir neprinokusių bananų nuotraukos](../../../../../translated_images/lt/image-upload-bananas.0751639f3815e0ec.webp)

1. Vadovaukitės [greitojo vadovo, kaip sukurti klasifikatorių, skiltimi „Klasifikatoriaus mokymas“ Microsoft dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) kad išmokytumėte vaizdų klasifikatorių naudodami įkeltus vaizdus.

    Galėsite pasirinkti mokymo tipą. Pasirinkite **Greitasis mokymas**.

Tada klasifikatorius bus mokomas. Mokymas užtruks kelias minutes.

> 🍌 Jei nuspręsite suvalgyti vaisius, kol klasifikatorius mokomas, pirmiausia įsitikinkite, kad turite pakankamai vaizdų testavimui!

## Išbandykite vaizdų klasifikatorių

Išmokę klasifikatorių, galite jį išbandyti pateikę naują klasifikuotiną vaizdą.

### Užduotis – išbandykite vaizdų klasifikatorių

1. Vadovaukitės [modelio testavimo dokumentacija Microsoft dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) kad išbandytumėte vaizdų klasifikatorių. Naudokite anksčiau sukurtus testavimo vaizdus, o ne mokymui naudotus vaizdus.

    ![Neprinokęs bananas, kurį klasifikatorius 98,9 % tikimybe įvertino kaip neprinokusį, o 1,1 % tikimybe – kaip prinokusį](../../../../../translated_images/lt/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Išbandykite visus turimus testavimo vaizdus ir stebėkite tikimybes.

## Iš naujo išmokykite vaizdų klasifikatorių

Išbandžius klasifikatorių, jo rezultatai gali neatitikti lūkesčių. Vaizdų klasifikatoriai naudoja mašininį mokymąsi, kad prognozuotų, kas pavaizduota vaizde. Prognozės grindžiamos tikimybėmis, kad tam tikri vaizdo požymiai atitinka konkrečią žymą. Klasifikatorius nesupranta, kas pavaizduota vaizde – jis nežino, kas yra bananas, ir nesupranta, kuo bananas skiriasi nuo laivo. Klasifikatorių galite patobulinti iš naujo jį išmokydami su vaizdais, kuriuos jis klasifikuoja neteisingai.

Kiekvieną kartą, kai pateikiate prognozę naudodami greitojo testavimo parinktį, vaizdas ir rezultatai išsaugomi. Šiuos vaizdus galite naudoti modeliui iš naujo išmokyti.

### Užduotis – iš naujo išmokykite vaizdų klasifikatorių

1. Vadovaukitės [dokumentacija apie prognozuoto vaizdo naudojimą mokymui Microsoft dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) kad iš naujo išmokytumėte modelį, kiekvienam vaizdui priskirdami teisingą žymą.

1. Iš naujo išmokę modelį, išbandykite jį su naujais vaizdais.

---

## 🚀 Iššūkis

Kaip manote, kas nutiktų, jei bananų vaizdais išmokytam modeliui pateiktumėte braškės, pripučiamo banano, banano kostiumu apsirengusio žmogaus arba net geltono animacinio veikėjo, pavyzdžiui, vieno iš Simpsonų, nuotrauką?

Išbandykite ir pažiūrėkite, kokios bus prognozės. Bandomų vaizdų galite rasti naudodami [Bing vaizdų paiešką](https://www.bing.com/images/trending).

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Apžvalga ir savarankiškas mokymasis

* Mokydami klasifikatorių, matėte reikšmes *Tikslumas*, *Išsamumas*, ir *AP* kurios įvertina sukurtą modelį. Pasidomėkite šių reikšmių reikšme [greitojo vadovo, kaip sukurti klasifikatorių, skiltyje „Klasifikatoriaus vertinimas“ Microsoft dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Pasidomėkite, kaip patobulinti klasifikatorių, skaitydami [straipsnį apie tai, kaip patobulinti Custom Vision modelį Microsoft dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Užduotis

[Išmokykite klasifikatorių atpažinti kelių rūšių vaisius ir daržoves](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->