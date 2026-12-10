# Išmokykite atsargų detektorių

![Šios pamokos apžvalga, pateikta sketchnote forma](../../../../../translated_images/lt/lesson-19.cf6973cecadf080c.webp)

> Sketchnote autorė – [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę versiją.

Šiame vaizdo įraše apžvelgiama objektų aptikimo funkcija „Azure Custom Vision“ tarnyboje – tarnyboje, kurią aptarsime šioje pamokoje.

[![„Custom Vision 2“ – paprastas objektų aptikimas | „The Xamarin Show“](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Spustelėkite aukščiau esantį vaizdą, kad peržiūrėtumėte vaizdo įrašą

## Testas prieš paskaitą

[Testas prieš paskaitą](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Įvadas

Ankstesniame projekte naudojote DI vaizdų klasifikatoriui išmokyti – tai modelis, galintis nustatyti, ar vaizde yra kažkas, pavyzdžiui, prinokusių ar neprinokusių vaisių. Kitas DI modelio tipas, kurį galima naudoti su vaizdais, yra objektų aptikimas. Šie modeliai vaizdo neklasifikuoja pagal žymas; jie mokomi atpažinti objektus ir rasti juos vaizduose. Jie ne tik nustato, kad objektas yra vaizde, bet ir aptinka jo vietą vaizde. Taip galima suskaičiuoti objektus vaizduose.

Šioje pamokoje sužinosite apie objektų aptikimą ir kaip jį galima naudoti mažmeninėje prekyboje. Taip pat sužinosite, kaip išmokyti objektų detektorių debesyje.

Šioje pamokoje aptarsime:

* [Objektų aptikimą](#object-detection)
* [Objektų aptikimo naudojimą mažmeninėje prekyboje](#use-object-detection-in-retail)
* [Objektų detektoriaus mokymą](#train-an-object-detector)
* [Objektų detektoriaus testavimą](#test-your-object-detector)
* [Objektų detektoriaus mokymą iš naujo](#retrain-your-object-detector)

## Objektų aptikimas

Objektų aptikimas – tai objektų aptikimas vaizduose naudojant DI. Skirtingai nuo vaizdų klasifikatoriaus, kurį išmokėte ankstesniame projekte, objektų aptikimo tikslas nėra nustatyti geriausią viso vaizdo žymą, o rasti vieną ar daugiau objektų vaizde.

### Objektų aptikimas ir vaizdų klasifikavimas

Vaizdų klasifikavimas – tai viso vaizdo klasifikavimas: kokia tikimybė, kad visas vaizdas atitinka kiekvieną žymą. Gaunate tikimybes pagal visas žymas, kurios buvo naudojamos modeliui mokyti.

![Anakardžių riešutų ir pomidorų pastos klasifikavimas pagal vaizdą](../../../../../translated_images/lt/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Pirmiau pateiktame pavyzdyje du vaizdai klasifikuojami naudojant modelį, išmokytą klasifikuoti anakardžių riešutų indelius arba pomidorų pastos skardines. Pirmajame vaizde yra anakardžių riešutų indelis, o vaizdų klasifikatorius pateikė du rezultatus:

| Žyma            | Tikimybė |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Antrajame vaizde yra pomidorų pastos skardinė, o rezultatai yra tokie:

| Žyma            | Tikimybė |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Šias reikšmes galėtumėte naudoti kartu su slenkstine procentine reikšme, kad nuspėtumėte, kas yra vaizde. Bet kas, jei vaizde būtų kelios pomidorų pastos skardinės arba ir anakardžių riešutų, ir pomidorų pastos? Tikėtina, kad rezultatai nebūtų tokie, kokių tikitės. Čia ir praverčia objektų aptikimas.

Objektų aptikimas apima modelio mokymą atpažinti objektus. Užuot pateikę jam vaizdus su objektu ir nurodę, kad kiekvienas vaizdas priklauso vienai ar kitai žymai, pažymite vaizdo sritį, kurioje yra konkretus objektas, ir priskiriate jai žymą. Vaizde galite pažymėti vieną arba kelis objektus. Taip modelis išmoksta, kaip atrodo pats objektas, o ne tik kaip atrodo vaizdai, kuriuose yra tas objektas.

Kai vėliau naudosite modelį vaizdams nuspėti, vietoj žymų ir procentinių reikšmių sąrašo gausite aptiktų objektų sąrašą, kuriame bus nurodyti jų aprėžimo langeliai ir tikimybė, kad objektas atitinka priskirtą žymą.

> 🎓 *Aprėžimo langeliai* – tai langeliai aplink objektą.

![Anakardžių riešutų ir pomidorų pastos objektų aptikimas](../../../../../translated_images/lt/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Pirmiau pateiktame vaizde yra anakardžių riešutų indelis ir trys pomidorų pastos skardinės. Objektų detektorius aptiko anakardžių riešutus ir grąžino juos apimantį aprėžimo langelį bei procentinę tikimybę, kad aprėžimo langelyje yra objektas; šiuo atveju ji lygi 97.6%. Objektų detektorius taip pat aptiko tris pomidorų pastos skardines ir pateikė tris atskirus aprėžimo langelius – po vieną kiekvienai aptiktai skardinei. Prie kiekvieno langelio nurodyta procentinė tikimybė, kad jame yra pomidorų pastos skardinė.

✅ Pagalvokite apie skirtingus scenarijus, kuriems galėtumėte naudoti DI modelius su vaizdais. Kuriems iš jų reikėtų klasifikavimo, o kuriems – objektų aptikimo?

### Kaip veikia objektų aptikimas

Objektams aptikti naudojami sudėtingi ML modeliai. Šie modeliai padalija vaizdą į kelias ląsteles, tada tikrina, ar aprėžimo langelio centras yra vaizdo, atitinkančio vieną iš modelio mokymui naudotų vaizdų, centre. Galite įsivaizduoti, kad vaizdų klasifikatorius paleidžiamas skirtingose vaizdo dalyse ir ieško atitikmenų.

> 💁 Tai labai supaprastintas paaiškinimas. Objektams aptikti naudojama daug būdų, apie kuriuos galite daugiau sužinoti [Vikipedijos puslapyje apie objektų aptikimą](https://wikipedia.org/wiki/Object_detection).

Objektus aptikti gali įvairūs modeliai. Vienas ypač žinomas modelis yra [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), kuris yra neįtikėtinai greitas ir gali aptikti 20 skirtingų objektų klasių, pavyzdžiui, žmones, šunis, butelius ir automobilius.

✅ Sužinokite daugiau apie YOLO modelį svetainėje [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objektų aptikimo modelius galima iš naujo mokyti naudojant perkėlimo mokymą, kad jie aptiktų pasirinktinius objektus.

## Objektų aptikimo naudojimas mažmeninėje prekyboje

Objektų aptikimas mažmeninėje prekyboje gali būti naudojamas įvairiai. Štai keli pavyzdžiai:

* **Atsargų tikrinimas ir skaičiavimas** - nustatoma, kada lentynose lieka mažai atsargų. Jei atsargų per mažai, darbuotojams arba robotams galima išsiųsti pranešimus, kad jie papildytų lentynas.
* **Kaukių aptikimas** - parduotuvėse, kuriose per visuomenės sveikatos įvykius galioja kaukių dėvėjimo taisyklės, objektų aptikimo funkcija gali atpažinti žmones su kaukėmis ir be jų.
* **Automatizuotas atsiskaitymas** - automatinėse parduotuvėse nuo lentynų paimtų prekių aptikimas ir tinkamos sumos priskaičiavimas pirkėjams.
* **Pavojų aptikimas** - ant grindų sudužusių daiktų arba išsiliejusių skysčių atpažinimas ir valymo darbuotojų perspėjimas.

✅ Atlikite tyrimą: kokie dar objektų aptikimo naudojimo atvejai galimi mažmeninėje prekyboje?

## Išmokykite objektų detektorių

Objektų detektorių galite išmokyti naudodami „Custom Vision“ panašiai kaip mokėte vaizdų klasifikatorių.

### Užduotis – sukurkite objektų detektorių

1. Sukurkite šiam projektui išteklių grupę, pavadintą `stock-detector`

1. Išteklių grupėje `stock-detector` sukurkite nemokamą „Custom Vision“ mokymo išteklių ir nemokamą „Custom Vision“ prognozavimo išteklių. Pavadinkite juos `stock-detector-training` ir `stock-detector-prediction`.

    > 💁 Galite turėti tik po vieną nemokamą mokymo ir prognozavimo išteklių, todėl būtinai pašalinkite ankstesnėse pamokose sukurtus projekto išteklius.

    > ⚠️ Jei reikia, žr. [4 projekto 1 pamokos instrukcijas, kaip sukurti mokymo ir prognozavimo išteklius](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Atidarykite „Custom Vision“ portalą adresu [CustomVision.ai](https://customvision.ai) ir prisijunkite naudodami „Microsoft“ paskyrą, susietą su jūsų „Azure“ paskyra.

1. Vadovaudamiesi „Microsoft“ dokumentuose pateikta [greitosios darbo pradžios „Sukurkite objektų detektorių“ skiltimi „Sukurkite naują projektą“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project), sukurkite naują „Custom Vision“ projektą. Vartotojo sąsaja gali keistis, o šie dokumentai yra nuolat atnaujinamas informacijos šaltinis.

Pavadinkite projektą `stock-detector`.

Kurdami projektą, būtinai naudokite anksčiau sukurtą išteklių `stock-detector-training`. Pasirinkite projekto tipą *Object Detection* ir domeną *Products on Shelves*.

![„Custom Vision“ projekto parametrai: pavadinimas fruit-quality-detector, nėra aprašo, išteklius fruit-quality-detector-training, projekto tipas classification, klasifikavimo tipas multi class, domenas food](../../../../../translated_images/lt/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

✅ Lentynose esančių produktų domenas yra specialiai pritaikytas atsargoms parduotuvių lentynose aptikti. Daugiau apie skirtingus domenus skaitykite „Microsoft“ dokumentų skiltyje [„Domeno pasirinkimas“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Skirkite laiko ir susipažinkite su „Custom Vision“ vartotojo sąsaja, skirta jūsų objektų detektoriui.

### Užduotis – išmokykite objektų detektorių

Norint išmokyti modelį, reikės vaizdų rinkinio, kuriame būtų objektai, kuriuos norite aptikti.

1. Surinkite vaizdus, kuriuose yra aptiktinas objektas. Kiekvienam aptiktinam objektui reikės bent 15 vaizdų iš įvairių kampų ir skirtingomis apšvietimo sąlygomis, tačiau kuo daugiau, tuo geriau. Šis objektų detektorius naudoja domeną *Products on shelves*, todėl stenkitės objektus išdėstyti taip, lyg jie būtų parduotuvės lentynoje. Modeliui išbandyti taip pat reikės kelių vaizdų. Jei aptinkate daugiau nei vieną objektą, pasirūpinkite, kad kai kuriuose bandomuosiuose vaizduose būtų visi objektai.

    > 💁 Vaizdai, kuriuose yra keli skirtingi objektai, įskaičiuojami į mažiausią 15 vaizdų skaičių kiekvienam vaizde esančiam objektui.

Vaizdai turi būti png arba jpeg formato ir mažesni nei 6 MB. Pavyzdžiui, jei juos sukursite „iPhone“, tai gali būti didelės raiškos HEIC vaizdai, kuriuos reikės konvertuoti ir galbūt sumažinti. Kuo daugiau vaizdų, tuo geriau; taip pat turėtų būti panašus skaičius prinokusių ir neprinokusių vaisių.

Modelis skirtas produktams lentynose, todėl fotografuokite objektus lentynose.

Aplanke [images](../../../../../5-retail/lessons/1-train-stock-detector/images) rasite pavyzdinių anakardžių riešutų ir pomidorų pastos vaizdų, kuriuos galite naudoti.

Vadovaudamiesi „Microsoft“ dokumentuose pateikta [greitosios darbo pradžios „Sukurkite objektų detektorių“ skiltimi „Įkelkite ir pažymėkite vaizdus“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images), įkelkite mokymo vaizdus. Sukurkite atitinkamas žymas, atsižvelgdami į objektų, kuriuos norite aptikti, tipus.

![Įkėlimo dialogo langai, kuriuose įkeliami prinokusių ir neprinokusių bananų vaizdai](../../../../../translated_images/lt/image-upload-object-detector.77c7892c3093cb59.webp)

Braižydami objektų aprėžimo langelius, brėžkite juos kuo tiksliau aplink objektą. Visų vaizdų kontūrų žymėjimas gali užtrukti, tačiau įrankis aptiks, kur, jo manymu, yra aprėžimo langeliai, todėl darbas vyks greičiau.

![Pomidorų pastos žymėjimas](../../../../../translated_images/lt/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

> 💁 Jei turite daugiau nei 15 kiekvieno objekto vaizdų, galite išmokyti modelį panaudoję 15 vaizdų, o tada naudoti funkciją **Suggested tags**. Ji pasitelks išmokytą modelį objektams nepažymėtuose vaizduose aptikti. Tada galėsite patvirtinti aptiktus objektus arba juos atmesti ir iš naujo nubrėžti aprėžimo langelius. Taip galima sutaupyti *daug* laiko.

1. Vadovaudamiesi „Microsoft“ dokumentuose pateikta [greitosios darbo pradžios „Sukurkite objektų detektorių“ skiltimi „Išmokykite detektorių“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector), išmokykite objektų detektorių naudodami pažymėtus vaizdus.

Galėsite pasirinkti mokymo tipą. Pasirinkite **Quick Training**.

Tada bus mokomas objektų detektorius. Mokymas užtruks kelias minutes.

## Išbandykite objektų detektorių

Išmokę objektų detektorių, galite jį išbandyti pateikdami naujų vaizdų, kuriuose jis turės aptikti objektus.

### Užduotis – išbandykite objektų detektorių

1. Naudokite mygtuką **Quick Test**, kad įkeltumėte bandomuosius vaizdus ir patikrintumėte, ar objektai aptinkami. Naudokite anksčiau sukurtus bandomuosius vaizdus, o ne vaizdus, kuriuos naudojote modeliui mokyti.

![Aptiktos 3 pomidorų pastos skardinės, kurių tikimybės yra 38%, 35.5% ir 34.6%](../../../../../translated_images/lt/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Išbandykite visus turimus bandomuosius vaizdus ir stebėkite tikimybes.

## Išmokykite objektų detektorių iš naujo

Išbandę objektų detektorių, galite gauti ne tokius rezultatus, kokių tikitės, kaip ir naudojant vaizdų klasifikatorius ankstesniame projekte. Galite patobulinti objektų detektorių iš naujo mokydami jį su vaizdais, kuriuose jis suklydo.

Kiekvieną kartą prognozuojant naudojant greitojo testavimo parinktį, išsaugomi vaizdas ir rezultatai. Šiuos vaizdus galite panaudoti modeliui iš naujo mokyti.

1. Naudodami skirtuką **Predictions**, raskite vaizdus, kuriuos naudojote testavimui

1. Patvirtinkite tikslius aptikimo rezultatus, ištrinkite neteisingus ir pridėkite trūkstamus objektus.

1. Iš naujo išmokykite ir išbandykite modelį.

---

## 🚀 Iššūkis

Kas nutiktų, jei naudotumėte objektų detektorių į panašius daiktus, pavyzdžiui, to paties prekės ženklo pomidorų pastos ir smulkintų pomidorų skardines?

Jei turite panašių daiktų, išbandykite detektorių pridėdami jų vaizdų.

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Apžvalga ir savarankiškas mokymasis

* Mokydami objektų detektorių, turėjote matyti reikšmes *Precision*, *Recall* ir *mAP*, kuriomis įvertinamas sukurtas modelis. Sužinokite, ką reiškia šios reikšmės, perskaitę „Microsoft“ dokumentų greitosios darbo pradžios „Sukurkite objektų detektorių“ skiltį [„Įvertinkite detektorių“](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Daugiau apie objektų aptikimą skaitykite [Vikipedijos puslapyje apie objektų aptikimą](https://wikipedia.org/wiki/Object_detection)

## Užduotis

[Palyginkite domenus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->