# Apmokykite atsargų aptikimo modelį

![Šios pamokos apžvalga sketchnote forma](../../../../../translated_images/lt/lesson-19.cf6973cecadf080c.webp)

> Sketchnote autorė – [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad jį pamatytumėte didesnį.

Šiame vaizdo įraše apžvelgiama objektų aptikimo paslauga „Azure Custom Vision“ – paslauga, kurią nagrinėsime šioje pamokoje.

[![„Custom Vision 2“ – paprastas objektų aptikimas | „Xamarin Show“](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Spustelėkite aukščiau esantį vaizdą, kad peržiūrėtumėte vaizdo įrašą

## Pasirengimo pamokai viktorina

[Pasirengimo pamokai viktorina](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Įvadas

Ankstesniame projekte naudojote DI vaizdų klasifikatoriui – modeliui, galinčiam nustatyti, ar vaizde yra kas nors, pavyzdžiui, prinokusių ar neprinokusių vaisių, apmokyti. Kitas DI modelio tipas, kurį galima naudoti su vaizdais, yra objektų aptikimas. Šie modeliai neklasifikuoja vaizdo pagal žymas. Jie apmokomi atpažinti objektus ir rasti juos vaizduose – ne tik nustatyti, kad objektas yra vaizde, bet ir aptikti jo vietą. Taip galima skaičiuoti objektus vaizduose.

Šioje pamokoje sužinosite apie objektų aptikimą ir kaip jį galima naudoti mažmeninėje prekyboje. Taip pat sužinosite, kaip apmokyti objektų aptikimo modelį debesyje.

Šioje pamokoje aptarsime:

* [Objektų aptikimą](#object-detection)
* [Objektų aptikimo naudojimą mažmeninėje prekyboje](#use-object-detection-in-retail)
* [Objektų aptikimo modelio apmokymą](#train-an-object-detector)
* [Objektų aptikimo modelio testavimą](#test-your-object-detector)
* [Objektų aptikimo modelio apmokymą iš naujo](#retrain-your-object-detector)

## Objektų aptikimas

Objektų aptikimas – tai objektų aptikimas vaizduose naudojant DI. Skirtingai nei vaizdų klasifikatorius, kurį apmokėte ankstesniame projekte, objektų aptikimo tikslas nėra nuspėti, kuri žyma geriausiai tinka visam vaizdui. Jo paskirtis – rasti vieną ar daugiau objektų vaizde.

### Objektų aptikimas ir vaizdų klasifikavimas

Vaizdų klasifikavimas – tai viso vaizdo klasifikavimas: nustatymas, kokia tikimybė, kad visas vaizdas atitinka kiekvieną žymą. Gaunate kiekvienos žymos, naudotos modeliui apmokyti, tikimybes.

![Anakardžių riešutų ir pomidorų pastos vaizdų klasifikavimas](../../../../../translated_images/lt/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Aukščiau pateiktame pavyzdyje du vaizdai klasifikuojami naudojant modelį, apmokytą atskirti indelius su anakardžių riešutais nuo skardinių su pomidorų pasta. Pirmajame vaizde yra indelis anakardžių riešutų, o vaizdų klasifikatorius pateikia du rezultatus:

| Žyma            | Tikimybė |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Antrajame vaizde matoma pomidorų pastos skardinė, o rezultatai yra tokie:

| Žyma            | Tikimybė |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Pagal šias reikšmes ir slenkstinį procentą galėtumėte nuspėti, kas pavaizduota vaizde. Bet ką daryti, jei vaizde būtų kelios pomidorų pastos skardinės arba ir anakardžių riešutų, ir pomidorų pastos? Tikėtina, kad rezultatai nebūtų tokie, kokių norite. Čia praverčia objektų aptikimas.

Objektų aptikimas apima modelio apmokymą atpažinti objektus. Užuot pateikę objektą vaizduojančius vaizdus ir nurodę, kad kiekvienas vaizdas atitinka vieną ar kitą žymą, pažymite vaizdo sritį, kurioje yra konkretus objektas, ir priskiriate jai žymą. Vaizde galima pažymėti vieną arba kelis objektus. Taip modelis išmoksta, kaip atrodo pats objektas, o ne tik kokie yra vaizdai, kuriuose tas objektas yra.

Kai naudojate šį modelį vaizdams prognozuoti, vietoj žymų ir procentų sąrašo gaunate aptiktų objektų sąrašą su jų ribojančiaisiais langeliais ir tikimybe, kad objektas atitinka jam priskirtą žymą.

> 🎓 *Ribojantieji langeliai* – tai aplink objektą nubrėžti langeliai.

![Anakardžių riešutų ir pomidorų pastos objektų aptikimas](../../../../../translated_images/lt/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Aukščiau esančiame vaizde matyti ir indelis anakardžių riešutų, ir trys pomidorų pastos skardinės. Objektų aptikimo modelis aptiko anakardžių riešutus ir pateikė juos apimantį ribojantįjį langelį bei procentinę tikimybę, kad langelyje yra objektas – šiuo atveju 97,6 %. Modelis taip pat aptiko tris pomidorų pastos skardines ir pateikė tris atskirus ribojančiuosius langelius – po vieną kiekvienai aptiktai skardinei. Prie kiekvieno nurodyta procentinė tikimybė, kad langelyje yra pomidorų pastos skardinė.

✅ Pagalvokite apie įvairius atvejus, kai norėtumėte naudoti vaizdais pagrįstus DI modelius. Kuriems atvejams reikėtų klasifikavimo, o kuriems – objektų aptikimo?

### Kaip veikia objektų aptikimas

Objektų aptikimui naudojami sudėtingi ML modeliai. Jie padalija vaizdą į daugybę langelių ir tikrina, ar ribojančiojo langelio centras sutampa su vaizdo, atitinkančio vieną iš modeliui apmokyti naudotų vaizdų, centru. Galite įsivaizduoti, kad tai tarsi vaizdų klasifikatoriaus vykdymas skirtingose vaizdo dalyse, ieškant atitikmenų.

> 💁 Tai labai supaprastintas paaiškinimas. Yra daug objektų aptikimo metodų; daugiau apie juos galite perskaityti [Vikipedijos puslapyje apie objektų aptikimą](https://wikipedia.org/wiki/Object_detection).

Yra įvairių modelių, galinčių aptikti objektus. Vienas ypač garsus modelis yra [YOLO (You Only Look Once (pažodžiui – „Pažvelgi tik kartą“))](https://pjreddie.com/darknet/yolo/), kuris veikia neįtikėtinai greitai ir gali aptikti 20 skirtingų objektų klasių, pavyzdžiui, žmones, šunis, butelius ir automobilius.

✅ Susipažinkite su YOLO modeliu svetainėje [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objektų aptikimo modelius galima iš naujo apmokyti naudojant perkėlimo mokymąsi, kad jie aptiktų pasirinktinius objektus.

## Objektų aptikimo naudojimas mažmeninėje prekyboje

Objektų aptikimą galima įvairiai naudoti mažmeninėje prekyboje. Pavyzdžiui:

* **Atsargų tikrinimas ir skaičiavimas** – atpažįstama, kai lentynose trūksta atsargų. Jei jų per mažai, darbuotojams arba robotams galima išsiųsti pranešimus, kad lentynos būtų papildytos.
* **Kaukių aptikimas** – parduotuvėse, kuriose per visuomenės sveikatos krizes taikoma kaukių dėvėjimo politika, objektų aptikimo modelis gali atpažinti kaukes dėvinčius ir jų nedėvinčius žmones.
* **Automatizuotas atsiskaitymas** – automatinėse parduotuvėse aptinkamos nuo lentynų paimtos prekės ir atitinkamai apskaičiuojama klientų sąskaita.
* **Pavojų aptikimas** – atpažįstami ant grindų sudužę daiktai ar išsilieję skysčiai, kad apie tai būtų pranešta valymo darbuotojams.

✅ Pasidomėkite: kokie dar objektų aptikimo panaudojimo atvejai galimi mažmeninėje prekyboje?

## Objektų aptikimo modelio apmokymas

Objektų aptikimo modelį galite apmokyti naudodami „Custom Vision“ – panašiai kaip apmokėte vaizdų klasifikatorių.

### Užduotis – sukurti objektų aptikimo modelį

1. Šiam projektui sukurkite išteklių grupę, pavadintą `stock-detector`

1. Sukurkite nemokamą „Custom Vision“ mokymo išteklių ir nemokamą „Custom Vision“ prognozavimo išteklių `stock-detector` išteklių grupėje. Pavadinkite juos `stock-detector-training` ir `stock-detector-prediction`.

    > 💁 Galite turėti tik po vieną nemokamą mokymo ir prognozavimo išteklių, todėl būtinai išvalykite ankstesnių pamokų projektą.

    > ⚠️ Jei reikia, žr. [4 projekto 1 pamokos instrukcijas, kaip sukurti mokymo ir prognozavimo išteklius](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Atidarykite „Custom Vision“ portalą adresu [CustomVision.ai](https://customvision.ai)ir prisijunkite naudodami tą „Microsoft“ paskyrą, kurią naudojote „Azure“ paskyrai.

1. Vadovaukitės [„Microsoft“ dokumentacijos skilties „Build an object detector“ greitosios pradžios vadovo dalimi „Create a new Project“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) ir sukurkite naują „Custom Vision“ projektą. Vartotojo sąsaja gali keistis, o ši dokumentacija visada yra naujausia informacija.

    Pavadinkite projektą `stock-detector`.

    Kurdami projektą būtinai pasirinkite anksčiau sukurtą `stock-detector-training` išteklių. Nurodykite *Object Detection* projekto tipą ir *Products on Shelves* domeną.

    ![„Custom Vision“ projekto parametrai: pavadinimas fruit-quality-detector, aprašymo nėra, išteklius fruit-quality-detector-training, projekto tipas – klasifikavimas, klasifikavimo tipas – kelių klasių, domenas – maistas](../../../../../translated_images/lt/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ „Products on Shelves“ domenas specialiai pritaikytas atsargoms parduotuvių lentynose aptikti. Daugiau apie skirtingus domenus skaitykite [„Microsoft Docs“ dokumentacijoje „Select a domain“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Skirkite laiko susipažinti su savo objektų aptikimo modelio „Custom Vision“ vartotojo sąsaja.

### Užduotis – apmokyti objektų aptikimo modelį

Norint apmokyti modelį, reikės vaizdų rinkinio su objektais, kuriuos norite aptikti.

1. Surinkite vaizdus, kuriuose yra aptiktinas objektas. Kiekvienam objektui aptikti reikės bent 15 vaizdų, nufotografuotų iš įvairių kampų ir esant skirtingam apšvietimui, tačiau kuo daugiau, tuo geriau. Šiame objektų aptikimo modelyje naudojamas *Products on Shelves* domenas, todėl objektus išdėstykite taip, tarsi jie būtų parduotuvės lentynoje. Taip pat reikės kelių vaizdų modeliui išbandyti. Jei aptiksite daugiau nei vieną objektą, išbandymui prireiks vaizdų, kuriuose matomi visi objektai.

    > 💁 Vaizdai, kuriuose yra keli skirtingi objektai, įskaičiuojami į kiekvieno vaizde esančio objekto 15 vaizdų minimumą.

    Vaizdai turi būti PNG arba JPEG formato ir mažesni nei 6 MB. Pavyzdžiui, jei juos sukursite „iPhone“ telefonu, jie gali būti didelės raiškos HEIC vaizdai, kuriuos reikės konvertuoti ir galbūt sumažinti. Kuo daugiau vaizdų, tuo geriau; taip pat turėtumėte turėti panašų prinokusių ir neprinokusių vaisių vaizdų skaičių.

    Modelis skirtas produktams lentynose, todėl fotografuokite objektus ant lentynų.

    Pavyzdinių vaizdų, kuriuos galite naudoti, rasite [images](../../../../../5-retail/lessons/1-train-stock-detector/images) anakardžių riešutų ir pomidorų pastos aplanke.

1. Vadovaukitės [„Microsoft“ dokumentacijos skilties „Build an object detector“ greitosios pradžios vadovo dalimi „Upload and tag images“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) ir įkelkite mokymo vaizdus. Sukurkite tinkamas žymas pagal objektų, kuriuos norite aptikti, tipus.

    ![Įkėlimo dialogo langai, kuriuose įkeliamos prinokusių ir neprinokusių bananų nuotraukos](../../../../../translated_images/lt/image-upload-object-detector.77c7892c3093cb59.webp)

    Brėždami objektų ribojančiuosius langelius, apibrėžkite juos glaudžiai aplink objektą. Visų vaizdų apibrėžimas gali užtrukti, tačiau įrankis aptiks, kur, jo manymu, yra ribojantieji langeliai, ir taip paspartins darbą.

    ![Pomidorų pastos žymėjimas](../../../../../translated_images/lt/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Jei turite daugiau nei 15 kiekvieno objekto vaizdų, galite apmokyti modelį, kai pažymėsite 15 vaizdų, o tada pasinaudoti funkcija **Siūlomos žymos** Ji naudos apmokytą modelį objektams nepažymėtame vaizde aptikti. Tada galėsite patvirtinti aptiktus objektus arba juos atmesti ir iš naujo nubrėžti ribojančiuosius langelius. Taip galite sutaupyti *daug* laiko.

1. Vadovaukitės [„Microsoft“ dokumentacijos skilties „Build an object detector“ greitosios pradžios vadovo dalimi „Train the detector“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) ir apmokykite objektų aptikimo modelį pagal pažymėtus vaizdus.

    Jums bus pasiūlyta pasirinkti mokymo tipą. Pasirinkite **Greitasis mokymas**.

Tada bus apmokomas objektų aptikimo modelis. Mokymas truks kelias minutes.

## Objektų aptikimo modelio testavimas

Apmokę objektų aptikimo modelį, galite jį išbandyti pateikdami naujų vaizdų, kuriuose reikia aptikti objektus.

### Užduotis – išbandyti objektų aptikimo modelį

1. Naudokite mygtuką **Greitasis testas** ir įkelkite bandomuosius vaizdus, kad patikrintumėte, ar objektai aptinkami. Naudokite anksčiau sukurtus bandomuosius vaizdus, o ne tuos, kuriuos naudojote mokymui.

    ![Aptiktos 3 pomidorų pastos skardinės; jų tikimybės – 38 %, 35,5 % ir 34,6 %](../../../../../translated_images/lt/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Išbandykite visus jums prieinamus bandomuosius vaizdus ir stebėkite tikimybes.

## Objektų aptikimo modelio apmokymas iš naujo

Kaip ir ankstesnio projekto vaizdų klasifikatoriai, objektų aptikimo modelis gali pateikti ne tokius rezultatus, kokių tikitės. Jį galite patobulinti iš naujo apmokydami pagal vaizdus, kuriuose jis suklydo.

Kaskart atlikus prognozę naudojant greitojo testo parinktį, vaizdas ir rezultatai išsaugomi. Šiuos vaizdus galite naudoti modeliui iš naujo apmokyti.

1. Naudokite skirtuką **Prognozės** ir raskite vaizdus, kuriuos naudojote testuodami

1. Patvirtinkite teisingus aptikimo rezultatus, ištrinkite neteisingus ir pridėkite trūkstamus objektus.

1. Iš naujo apmokykite modelį ir dar kartą jį išbandykite.

---

## 🚀 Iššūkis

Kas nutiktų, jei objektų aptikimo modelį naudotumėte panašiai atrodantiems produktams, pavyzdžiui, to paties prekės ženklo pomidorų pastos ir smulkintų pomidorų skardinėms?

Jei turite panašiai atrodančių produktų, išbandykite modelį įtraukdami jų vaizdų.

## Viktorina po pamokos

[Viktorina po pamokos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Apžvalga ir savarankiškas mokymasis

* Apmokydami objektų aptikimo modelį, tikriausiai matėte reikšmes, nurodančias *tikslumą*, *aptikimo pilnumą*, ir *mAP* – šios reikšmės įvertina sukurtą modelį. Sužinokite, ką jos reiškia, skaitydami [„Microsoft“ dokumentacijos skilties „Build an object detector“ greitosios pradžios vadovo dalį „Evaluate the detector“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Daugiau apie objektų aptikimą skaitykite [Vikipedijos puslapyje apie objektų aptikimą](https://wikipedia.org/wiki/Object_detection)

## Užduotis

[Domenų palyginimas](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->