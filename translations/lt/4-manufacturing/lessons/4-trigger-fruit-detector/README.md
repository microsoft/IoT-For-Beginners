# Suaktyvinkite vaisių kokybės aptikimą jutikliu

![Šios pamokos apžvalga – sketchnote](../../../../../translated_images/lt/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote autorė: [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad jį pamatytumėte didesnį.

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Įvadas

IoT programa – tai ne vienas įrenginys, renkantis duomenis ir siunčiantis juos į debesį. Dažniausiai tai yra keli kartu veikiantys įrenginiai, kurie jutikliais renka duomenis iš fizinio pasaulio, pagal juos priima sprendimus ir sąveikauja su fiziniu pasauliu naudodami vykdiklius arba vizualizacijas.

Šioje pamokoje sužinosite daugiau apie sudėtingų IoT programų architektūrą, kelių jutiklių ir debesijos paslaugų naudojimą duomenims analizuoti bei saugoti ir atsako pateikimą vykdikliu. Išmoksite sukurti vaisių kokybės kontrolės sistemos prototipo architektūrą, įskaitant tai, kaip artumo jutikliais suaktyvinti IoT programą ir kokia būtų šio prototipo architektūra.

Šioje pamokoje aptarsime:

* [Sudėtingų IoT programų architektūrą](#architect-complex-iot-applications)
* [Vaisių kokybės kontrolės sistemos kūrimą](#design-a-fruit-quality-control-system)
* [Vaisių kokybės patikros suaktyvinimą jutikliu](#trigger-fruit-quality-checking-from-a-sensor)
* [Vaisių kokybės detektoriui naudojamus duomenis](#data-used-for-a-fruit-quality-detector)
* [Kūrėjų įrenginių naudojimą keliems IoT įrenginiams imituoti](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Perėjimą prie gamybinės aplinkos](#moving-to-production)

> 🗑 Tai paskutinė šio projekto pamoka, todėl baigę ją ir atlikę užduotį nepamirškite išvalyti debesijos paslaugų. Šių paslaugų reikės užduočiai atlikti, tad pirmiausia būtinai ją užbaikite.
>
> Jei reikia instrukcijų, kaip tai padaryti, žr. [projekto išvalymo vadovą](../../../clean-up.md) .

## Sudėtingų IoT programų architektūra

IoT programas sudaro daug komponentų. Tai įvairūs įrenginiai ir įvairios interneto paslaugos.

IoT programas galima apibūdinti kaip *daiktus* (įrenginius) siunčiančius duomenis, kurie suteikia *įžvalgų*. Šios *įžvalgos* skatina *veiksmus* verslui ar procesui tobulinti. Pavyzdžiui, variklis yra (daiktas,) siunčiantis temperatūros duomenis. Pagal šiuos duomenis vertinama, ar variklis veikia taip, kaip tikėtasi (įžvalga). Įžvalga naudojama aktyviai planuoti variklio techninės priežiūros darbus (veiksmas).

* Skirtingi daiktai renka skirtingus duomenis.
* IoT paslaugos padeda gauti įžvalgų iš šių duomenų, kartais papildydamos juos duomenimis iš kitų šaltinių.
* Šios įžvalgos padeda imtis veiksmų, pavyzdžiui, valdyti įrenginių vykdiklius arba vizualizuoti duomenis.

### Pavyzdinė IoT architektūra

![Pavyzdinė IoT architektūra](../../../../../translated_images/lt/iot-reference-architecture.2278b98b55c6d4e8.webp)

Aukščiau pateiktoje diagramoje parodyta pavyzdinė IoT architektūra.

> 🎓 *Pavyzdinė architektūra* – tai architektūros pavyzdys, kuriuo galite remtis kurdami naujas sistemas. Šiuo atveju, jei kurtumėte naują IoT sistemą, galėtumėte vadovautis pavyzdine architektūra ir, kur tinkama, pakeisti įrenginius bei paslaugas savais.

* **Daiktai** – tai įrenginiai, renkantys duomenis jutikliais ir galbūt sąveikaujantys su ribinio apdorojimo paslaugomis, kurios interpretuoja duomenis, pavyzdžiui, vaizdų klasifikatoriais, interpretuojančiais vaizdo duomenis. Iš įrenginių duomenys siunčiami į IoT paslaugą.
* **Įžvalgos** gaunamos iš beserverių programų arba analizuojant saugomus duomenis.
* **Veiksmai** gali būti įrenginiams siunčiamos komandos arba duomenų vizualizavimas, leidžiantis žmonėms priimti sprendimus.

![Pavyzdinė IoT architektūra](../../../../../translated_images/lt/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Aukščiau pateiktoje diagramoje matyti kai kurie iki šiol šiose pamokose aptarti komponentai ir paslaugos bei tai, kaip jie susijungia pavyzdinėje IoT architektūroje.

* **Daiktai** – rašėte įrenginio kodą, kuris renka duomenis iš jutiklių ir analizuoja vaizdus naudodamas „Custom Vision“, veikiantį ir debesyje, ir ribinio apdorojimo įrenginyje. Šie duomenys buvo siunčiami į „IoT Hub“.
* **Įžvalgos** – naudojote „Azure Functions“, kad reaguotumėte į „IoT Hub“ siunčiamus pranešimus, ir saugojote duomenis vėlesnei analizei „Azure Storage“.
* **Veiksmai** – valdėte vykdiklius pagal debesyje priimtus sprendimus ir įrenginiams siunčiamas komandas, taip pat vizualizavote duomenis naudodami „Azure Maps“.


✅ Pagalvokite apie kitus naudotus IoT įrenginius, pavyzdžiui, išmaniuosius buitinius prietaisus. Kokie daiktai, įžvalgos ir veiksmai susiję su tuo įrenginiu ir jo programine įranga?

Šį šabloną galima išplėsti tiek, kiek reikia, pridedant daugiau įrenginių ir paslaugų.

### Duomenys ir sauga

Kurdami savo sistemos architektūrą turite nuolat atsižvelgti į duomenis ir saugą.

* Kokius duomenis įrenginys siunčia ir gauna?
* Kaip šiuos duomenis reikėtų apsaugoti?
* Kaip reikėtų kontroliuoti prieigą prie įrenginio ir debesijos paslaugos?

✅ Pagalvokite apie jums priklausančių IoT įrenginių duomenų saugą. Kiek šių duomenų yra asmeniniai ir turėtų būti laikomi privačiais – tiek perduodami, tiek saugomi? Kokių duomenų nereikėtų saugoti?

## Vaisių kokybės kontrolės sistemos kūrimas

Dabar pritaikykime daiktų, įžvalgų ir veiksmų idėją vaisių kokybės detektoriui ir suprojektuokime didesnę visapusišką programą.

Įsivaizduokite, kad jūsų užduotis – sukurti vaisių kokybės detektorių, skirtą naudoti perdirbimo gamykloje. Vaisiai juda konvejeriu, o darbuotojai šiuo metu skiria laiko rankomis patikrinti vaisius ir pašalinti neprinokusius jiems atvažiavus. Siekdamas sumažinti išlaidas, gamyklos savininkas nori automatizuotos sistemos.

✅ Viena iš tendencijų, susijusių su IoT plėtra (ir technologijų raida apskritai,) yra tai, kad mašinos pakeičia rankų darbą. Pasidomėkite: Kiek darbo vietų, kaip manoma, išnyks dėl IoT? Kiek naujų darbo vietų bus sukurta kuriant IoT įrenginius?

Turite sukurti sistemą, kuri aptinka ant konvejerio atvažiuojančius vaisius, juos nufotografuoja ir patikrina kraštiniame įrenginyje veikiančiu DI modeliu. Tada rezultatai siunčiami į debesį saugoti, o jei vaisius neprinokęs, siunčiamas pranešimas, kad jį būtų galima pašalinti.

|   |   |
| - | - |
| **Daiktai** | Į konvejerį atvažiuojančių vaisių detektorius<br>Vaisius fotografuojanti ir klasifikuojanti kamera<br>Klasifikatorių vykdantis ribinio apdorojimo įrenginys<br>Įrenginys, pranešantis apie neprinokusius vaisius |
| **Įžvalgos** | Nuspręsti patikrinti, ar vaisius prinokęs<br>Saugoti vaisių prinokimo klasifikavimo rezultatus<br>Nustatyti, ar reikia pranešti apie neprinokusį vaisių |
| **Veiksmai** | Siųsti įrenginiui komandą nufotografuoti vaisių ir patikrinti jį vaizdų klasifikatoriumi<br>Siųsti įrenginiui komandą pranešti, kad vaisius neprinokęs |

### Programos prototipo kūrimas

![Pavyzdinė vaisių kokybės tikrinimo IoT architektūra](../../../../../translated_images/lt/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Aukščiau pateiktoje diagramoje parodyta šios prototipinės programos pavyzdinė architektūra.

* IoT įrenginys su artumo jutikliu aptinka atvažiuojantį vaisių. Tada į debesį siunčiamas pranešimas, kad aptiktas vaisius.
* Beserverė programa debesyje siunčia kitam įrenginiui komandą nufotografuoti ir klasifikuoti vaizdą.
* IoT įrenginys su kamera nufotografuoja vaisių ir siunčia vaizdą kraštiniame įrenginyje veikiančiam vaizdų klasifikatoriui. Tada rezultatai siunčiami į debesį.
* Beserverė programa debesyje išsaugo šią informaciją vėlesnei analizei, kad būtų galima nustatyti, kokia vaisių dalis yra neprinokusi. Jei vaisius neprinokęs, ji siunčia kitam IoT įrenginiui komandą įspėti gamyklos darbuotojus šviesos diodu.

> 💁 Visą šią IoT programą būtų galima įgyvendinti viename įrenginyje, kuriame įdiegta visa vaizdų klasifikavimo paleidimo ir šviesos diodo valdymo logika. „IoT Hub“ būtų galima naudoti tik aptiktų neprinokusių vaisių skaičiui stebėti ir įrenginiui konfigūruoti. Šioje pamokoje programa išplėsta, kad būtų pademonstruotos didelio masto IoT programų koncepcijos.

Prototipui visa tai įgyvendinsite viename įrenginyje. Jei naudojate mikrovaldiklį, vaizdų klasifikatoriui vykdyti naudosite atskirą ribinio apdorojimo įrenginį. Jau išmokote daugumą dalykų, kurių prireiks tam sukurti.

## Vaisių kokybės patikros suaktyvinimas jutikliu

IoT įrenginiui reikia kokio nors signalo, nurodančio, kada vaisius paruoštas klasifikuoti. Vienas iš tokių signalų galėtų būti tinkamos vaisiaus vietos ant konvejerio nustatymas matuojant atstumą iki jutiklio.

![Artumo jutikliai siunčia lazerio spindulius į tokius objektus kaip bananai ir matuoja, kiek laiko užtrunka spinduliui atsispindėti](../../../../../translated_images/lt/proximity-sensor.f5cd752c77fb62fe.webp)

Artumo jutikliais galima matuoti atstumą nuo jutiklio iki objekto. Paprastai jie skleidžia elektromagnetinės spinduliuotės pluoštą, pavyzdžiui, lazerio arba infraraudonųjų spindulių, o tada aptinka nuo objekto atsispindėjusią spinduliuotę. Pagal laiką nuo lazerio spindulio išsiuntimo iki grįžtančio signalo galima apskaičiuoti atstumą iki jutiklio.

> 💁 Tikriausiai naudojotės artumo jutikliais net to nežinodami. Daugumos išmaniųjų telefonų ekranas išsijungia, kai priglaudžiate telefoną prie ausies, kad netyčia neužbaigtumėte skambučio ausies speneliu. Taip veikia artumo jutiklis: skambučio metu aptikęs prie ekrano esantį objektą, jis išjungia lietimo funkciją, kol telefonas atsiduria tam tikru atstumu.

### Užduotis – suaktyvinti vaisių kokybės aptikimą atstumo jutikliu

Vadovaudamiesi atitinkamu vadovu, išmokite naudoti artumo jutiklį ir IoT įrenginį objektui aptikti:

* [„Arduino“ – „Wio Terminal“](wio-terminal-proximity.md)
* [Vienos plokštės kompiuteris – „Raspberry Pi“](pi-proximity.md)
* [Vienos plokštės kompiuteris – virtualusis įrenginys](virtual-device-proximity.md)

## Vaisių kokybės detektoriui naudojami duomenys

Prototipinį vaisių detektorių sudaro keli tarpusavyje bendraujantys komponentai.

![Tarpusavyje bendraujantys komponentai](../../../../../translated_images/lt/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Artumo jutiklis matuoja atstumą iki vaisiaus ir siunčia duomenis į „IoT Hub“
* Komanda valdyti kamerą, siunčiama iš „IoT Hub“ į įrenginį su kamera
* Vaizdo klasifikavimo rezultatai siunčiami į „IoT Hub“
* Komanda valdyti šviesos diodą, įspėjantį apie neprinokusį vaisių, siunčiama iš „IoT Hub“ į įrenginį su šviesos diodu

Prieš kuriant programą verta iš anksto apibrėžti šių pranešimų struktūrą.

> 💁 Beveik kiekvienas patyręs kūrėjas kada nors per savo karjerą yra praleidęs valandų, dienų ar net savaičių ieškodamas klaidų, kurias sukėlė siunčiamų duomenų ir laukiamo formato skirtumai.

Pavyzdžiui, jei siunčiate informaciją apie temperatūrą, kaip apibrėžtumėte JSON? Galėtumėte turėti lauką, pavadintą `temperature`, arba naudoti įprastą santrumpą `temp`.

```json
{
    "temperature": 20.7
}
```

palyginti su:

```json
{
    "temp": 20.7
}
```

Taip pat reikia atsižvelgti į matavimo vienetus – ar temperatūra matuojama °C, ar °F? Jei temperatūrą matuojate vartotojams skirtu įrenginiu ir pakeičiate jame rodomus matavimo vienetus, turite užtikrinti, kad į debesį siunčiami vienetai išliktų nuoseklūs.

✅ Pasidomėkite: kaip matavimo vienetų problemos lėmė, kad $125 milijonų dolerių vertės „Mars Climate Orbiter“ sudužo?

Pagalvokite, kokie duomenys siunčiami vaisių kokybės detektoriui. Kaip apibrėžtumėte kiekvieną pranešimą? Kur analizuotumėte duomenis ir nuspręstumėte, kokius duomenis siųsti?

Pavyzdžiui, kaip suaktyvinti vaizdų klasifikavimą artumo jutikliu. IoT įrenginys matuoja atstumą, bet kur priimamas sprendimas? Ar įrenginys nusprendžia, kad vaisius pakankamai arti, ir siunčia pranešimą „IoT Hub“, kad šis suaktyvintų klasifikavimą? O gal jis siunčia atstumo matavimus ir leidžia „IoT Hub“ priimti sprendimą?

Atsakymas į tokius klausimus – tai priklauso. Kiekvienas naudojimo atvejis skiriasi, todėl, kaip IoT kūrėjas, turite suprasti kuriamą sistemą, jos naudojimo būdą ir aptinkamus duomenis.

* Jei sprendimą priima „IoT Hub“, reikia siųsti kelis atstumo matavimus.
* Jei siunčiate per daug pranešimų, padidėja „IoT Hub“ kaina ir jūsų IoT įrenginiams reikalingas pralaidumas, (ypač gamykloje, kurioje yra milijonai įrenginių,). Be to, įrenginys gali veikti lėčiau.
* Jei sprendimą priimate įrenginyje, turėsite pasirūpinti, kad jį būtų galima konfigūruoti ir tiksliai sureguliuoti įrenginį.

## Kūrėjų įrenginių naudojimas keliems IoT įrenginiams imituoti

Norint sukurti prototipą, IoT kūrimo rinkinys turės veikti kaip keli įrenginiai: siųsti telemetrijos duomenis ir reaguoti į komandas.

### Kelių IoT įrenginių imitavimas naudojant „Raspberry Pi“ arba virtualiąją IoT įrangą

Naudojant vienos plokštės kompiuterį, pavyzdžiui, „Raspberry Pi“, vienu metu galima vykdyti kelias programas. Tai reiškia, kad galite imituoti kelis IoT įrenginius sukurdami po atskirą programą kiekvienam „IoT įrenginiui“. Pavyzdžiui, kiekvieną įrenginį galite realizuoti atskirame Python faile ir vykdyti juos skirtinguose terminalo seansuose.

> 💁 Atminkite, kad kai kuri aparatinė įranga neveiks, jei ją vienu metu naudos kelios programos.

### Kelių įrenginių imitavimas mikrovaldiklyje

Mikrovaldikliais sudėtingiau imituoti kelis įrenginius. Kitaip nei vienos plokštės kompiuteriuose, juose negalite vienu metu vykdyti kelių programų – visų atskirų IoT įrenginių logiką turite įtraukti į vieną programą.

Štai keli pasiūlymai, kaip šį procesą palengvinti:

* Sukurkite vieną ar daugiau klasių kiekvienam IoT įrenginiui, pavyzdžiui, tokių klasių kaip `DistanceSensor`, `ClassifierCamera`, `LEDController`. Kiekviena jų gali turėti savo `setup` ir `loop` metodus, kuriuos iškviečia pagrindinė `setup` ir `loop` funkcijas.
* Apdorokite komandas vienoje vietoje ir, kai reikia, nukreipkite jas į atitinkamą įrenginio klasę.
* funkcijoje turėsite atsižvelgti į skirtingų įrenginių veikimo laiką. Pavyzdžiui, jei viena įrenginio klasė turi apdoroti duomenis kas 10 sekundžių, o kita – kas 1 sekundę, pagrindinėje `loop` funkcijoje naudokite 1 sekundės delsą. Kiekvienas `loop` iškvietimas paleidžia atitinkamą įrenginio, kurį reikia apdoroti kas sekundę, kodą. Naudokite skaitiklį kiekvienam ciklui skaičiuoti ir apdorokite kitą įrenginį, kai skaitiklis pasiekia 10 `loop` skaitiklį iš naujo nustatydami po to (po to iš naujo nustatydami skaitiklį).

## Perėjimas prie gamybinės sistemos

Prototipas taps galutinės gamybinės sistemos pagrindu. Pereinant prie gamybinės sistemos, kai kurie pakeitimai būtų tokie:

* Sustiprinti komponentai – naudojama įranga, sukurta atlaikyti gamykloje pasitaikančius trukdžius, karštį, vibraciją ir apkrovas.
* Vidinė komunikacija – kai kurie komponentai bendrautų tiesiogiai, apeidami debesiją, o į debesiją siųstų tik saugotinus duomenis. Tai priklauso nuo gamyklos konfigūracijos: gali būti naudojamas tiesioginis ryšys arba dalis IoT paslaugos gali veikti tinklo pakraštyje, naudojant šliuzo įrenginį.
* Konfigūravimo parinktys – kiekviena gamykla ir naudojimo atvejis yra skirtingi, todėl įrangą reikėtų konfigūruoti. Pavyzdžiui, artumo jutikliui gali reikėti aptikti skirtingus vaisius skirtingu atstumu. Užuot užkodavus atstumą, kuriam esant suaktyvinamas klasifikavimas, jį reikėtų konfigūruoti per debesiją, pavyzdžiui, naudojant įrenginio dvynį.
* Automatinis vaisių pašalinimas – užuot naudojus LED indikatorių neprinokusiems vaisiams pažymėti, juos pašalintų automatiniai įrenginiai.

✅ Pasidomėkite: kuo dar gamybiniai įrenginiai skirtųsi nuo kūrėjams skirtų rinkinių?

---

## 🚀 Iššūkis

Šioje pamokoje sužinojote keletą dalykų, reikalingų IoT sistemos architektūrai kurti. Prisiminkite ankstesnius projektus. Kaip jie derėtų prie pirmiau parodytos pavyzdinės architektūros?

Pasirinkite vieną iš iki šiol įgyvendintų projektų ir pagalvokite, kaip sukurti sudėtingesnį sprendimą, apimantį daugiau galimybių nei aptarta projektuose. Nubraižykite architektūrą ir apgalvokite, kokių įrenginių bei paslaugų reikėtų.

Pavyzdžiui, transporto priemonės sekimo įrenginys, kuriame GPS derinamas su jutikliais, stebinčiais tokius dalykus kaip temperatūra šaldytuve sunkvežimyje, variklio veikimo laikas ir vairuotojo tapatybė. Kokie įrenginiai ir paslaugos būtų naudojami, kokie duomenys būtų perduodami ir į kokius saugumo bei privatumo aspektus reikėtų atsižvelgti?

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Apžvalga ir savarankiškas mokymasis

* Skaitykite daugiau apie IoT architektūrą [„Microsoft“ dokumentacijoje pateiktuose „Azure IoT“ pavyzdinės architektūros dokumentuose](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Skaitykite daugiau apie įrenginių dvynius [„Microsoft“ dokumentacijoje „Įrenginių dvynių supratimas ir naudojimas IoT Hub“](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Skaitykite apie OPC-UA – pramoninėje automatizacijoje naudojamą mašinų tarpusavio ryšio protokolą [„Wikipedia“ OPC-UA puslapyje](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Užduotis

[Sukurkite vaisių kokybės detektorių](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->