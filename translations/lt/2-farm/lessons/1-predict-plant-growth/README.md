# Prognozuokite augalų augimą naudodami IoT

![Šios pamokos apžvalga sketchnote forma](../../../../../translated_images/lt/lesson-5.42b234299279d263.webp)

> Sketchnote sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnį variantą.

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Įvadas

Kad augalai augtų, jiems reikia tam tikrų dalykų – vandens, anglies dioksido, maisto medžiagų, šviesos ir šilumos. Šioje pamokoje sužinosite, kaip apskaičiuoti augalų augimo ir brandos tempus, matuojant oro temperatūrą.

Šioje pamokoje aptarsime:

* [Skaitmeninis žemės ūkis](#digital-agriculture)
* [Kodėl temperatūra svarbi ūkininkaujant?](#why-is-temperature-important-when-farming)
* [Aplinkos temperatūros matavimas](#measure-ambient-temperature)
* [Augimo laipsnių dienos (GDD)](#growing-degree-days)
* [GDD apskaičiavimas pagal temperatūros jutiklio duomenis](#calculate-gdd-using-temperature-sensor-data)

## Skaitmeninis žemės ūkis

Skaitmeninis žemės ūkis keičia ūkininkavimo būdus – naudojamos priemonės duomenims iš ūkių rinkti, saugoti ir analizuoti. Šiuo metu gyvename laikotarpiu, kurį Pasaulio ekonomikos forumas vadina „Ketvirtąja pramonės revoliucija“, o skaitmeninio žemės ūkio iškilimas pavadintas „Ketvirtąja žemės ūkio revoliucija“, arba „Žemės ūkiu 4.0“.

> 🎓 Skaitmeninio žemės ūkio sąvoka taip pat apima visą „žemės ūkio vertės grandinę“, t. y. visą kelią nuo ūkio iki stalo. Ji apima produktų kokybės stebėjimą juos gabenant ir apdorojant, sandėlių bei elektroninės prekybos sistemas ir net traktorių nuomos programėles!

Šie pokyčiai leidžia ūkininkams padidinti derlių, naudoti mažiau trąšų ir pesticidų bei efektyviau naudoti vandenį. Nors šios technologijos daugiausia naudojamos turtingesnėse šalyse, jutikliai ir kiti įrenginiai pamažu pinga, todėl tampa prieinamesni besivystančiose šalyse.

Skaitmeninis žemės ūkis įgalina taikyti tokius metodus:

* Temperatūros matavimas – matuodami temperatūrą ūkininkai gali prognozuoti augalų augimą ir brandą.
* Automatizuotas laistymas – matuojama dirvožemio drėgmė ir įjungiamos drėkinimo sistemos, kai dirvožemis pernelyg sausas, užuot laisčius pagal nustatytą grafiką. Laistant pagal grafiką, per karštą ir sausą laikotarpį pasėliai gali gauti per mažai vandens, o lyjant – per daug. Laistydami tik tada, kai dirvožemiui reikia vandens, ūkininkai gali optimaliai jį naudoti.
* Kenkėjų kontrolė – ūkininkai gali naudoti automatizuotų robotų ar dronų kameras kenkėjams aptikti, o tada pesticidus purkšti tik ten, kur reikia. Taip sumažinamas naudojamų pesticidų kiekis ir jų nuotėkis į vietinius vandens telkinius.

✅ Pasidomėkite. Kokie dar metodai taikomi žemės ūkio derliui didinti?

> 🎓 Sąvoka „Tikslioji žemdirbystė“ apibūdina pasėlių stebėjimą, matavimą ir priežiūrą kiekviename lauke atskirai ar net atskirose lauko dalyse. Tai apima vandens, maisto medžiagų ir kenkėjų kiekio matavimą bei tikslų reagavimą, pavyzdžiui, laistymą tik nedidelėje lauko dalyje.

## Kodėl temperatūra svarbi ūkininkaujant?

Mokantis apie augalus, daugumai mokinių pasakojama, kad jiems būtini vanduo, šviesa, anglies dioksidas (CO<sub>2</sub>) ir maisto medžiagos. Augalams augti taip pat reikia šilumos – todėl pavasarį kylant temperatūrai jie pražysta, todėl snieguolės ar narcizai gali išdygti po trumpo šilto laikotarpio ir todėl šiltnamiuose augalai auga taip gerai.

> 🎓 Šildomi šiltnamiai ir įprasti šiltnamiai atlieka panašią funkciją, tačiau yra svarbus skirtumas. Šildomi šiltnamiai dirbtinai šildomi, todėl ūkininkai gali tiksliau kontroliuoti temperatūrą, o įprastuose šiltnamiuose šilumą suteikia saulė ir paprastai temperatūrą galima reguliuoti tik langais ar kitomis angomis šilumai išleisti.

Augalai turi bazinę arba minimalią, optimalią ir maksimalią temperatūras, kurios nustatomos pagal vidutinę paros temperatūrą.

* Bazinė temperatūra – minimali vidutinė paros temperatūra, reikalinga augalui augti.
* Optimali temperatūra – vidutinė paros temperatūra, kurioje augalas auga geriausiai.
* Maksimali temperatūra – aukščiausia temperatūra, kurią augalas gali ištverti. Jai viršijus augalas sustabdo augimą, kad išsaugotų vandenį ir išgyventų.

> 💁 Tai vidutinės temperatūros, apskaičiuotos pagal dienos ir nakties temperatūras. Augalams taip pat reikia skirtingos temperatūros dieną ir naktį, kad jie galėtų efektyviau vykdyti fotosintezę ir naktį taupyti energiją.

Kiekvienos augalų rūšies bazinė, optimali ir maksimali temperatūra skiriasi. Todėl vieni augalai gerai auga karštose šalyse, o kiti – šaltesnėse.

✅ Pasidomėkite. Išsiaiškinkite, kokia yra jūsų sode, mokykloje ar vietiniame parke augančių augalų bazinė temperatūra.

![Grafikas, kuriame augimo tempas kyla didėjant temperatūrai, o jai tapus pernelyg aukštai – krinta](../../../../../translated_images/lt/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Aukščiau pateiktame grafike parodytas augimo tempo priklausomybės nuo temperatūros pavyzdys. Kol temperatūra nesiekia bazinės, augimas nevyksta. Augimo tempas didėja iki optimalios temperatūros, o pasiekęs aukščiausią tašką ima mažėti. Esant maksimaliai temperatūrai, augimas sustoja.

Šio grafiko forma skiriasi priklausomai nuo augalų rūšies. Kai kurių augalų augimo tempas, temperatūrai viršijus optimalią, krinta staigiau, o kitų – nuo bazinės iki optimalios temperatūros kyla lėčiau.

> 💁 Norėdamas pasiekti geriausių augimo rezultatų, ūkininkas turi žinoti visas tris temperatūros reikšmes ir suprasti auginamų augalų grafikų formą.

Jei ūkininkas gali kontroliuoti temperatūrą, pavyzdžiui, komerciniame šildomame šiltnamyje, jis gali parinkti augalams optimalias sąlygas. Pavyzdžiui, komerciniame šiltnamyje pomidorai greičiausiai augs, jei dieną temperatūra bus apie 25 °C, o naktį – apie 20 °C.

> 🍅 Derindami šias temperatūras su dirbtiniu apšvietimu, trąšomis ir kontroliuojamu CO<sub>2</sub> kiekiu, komerciniai augintojai gali auginti ir nuimti derlių ištisus metus.

## Aplinkos temperatūros matavimas

Aplinkos temperatūrai matuoti galima naudoti temperatūros jutiklius kartu su IoT įrenginiais.

### Užduotis – išmatuoti temperatūrą

Vadovaudamiesi atitinkamu vadovu, išmokite stebėti temperatūrą naudodami savo IoT įrenginį:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Vienplokštis kompiuteris – Raspberry Pi](pi-temp.md)
* [Vienplokštis kompiuteris – virtualus įrenginys](virtual-device-temp.md)

## Augimo laipsnių dienos

Augimo laipsnių dienos (dar vadinamos augimo laipsnių vienetais) yra augalų augimo pagal temperatūrą matavimo būdas. Darant prielaidą, kad augalui pakanka vandens, maisto medžiagų ir CO<sub>2</sub>, augimo tempą lemia temperatūra.

Augimo laipsnių dienos, arba GDD, apskaičiuojamos kiekvienai dienai: tai dienos vidutinė temperatūra Celsijaus laipsniais, viršijanti augalo bazinę temperatūrą. Kiekvienam augalui reikia tam tikro GDD skaičiaus, kad jis užaugtų, pražystų, užaugintų derlių ir subręstų. Kuo daugiau GDD per dieną, tuo greičiau augalas auga.

> 🇺🇸 Amerikiečiams augimo laipsnių dienas galima apskaičiuoti ir pagal Farenheito skalę. 5 GDD<sup>C</sup> (augimo laipsnių dienos Celsijaus skalėje) atitinka 9 GDD<sup>F</sup> (augimo laipsnių dienas Farenheito skalėje).

Visa GDD formulė yra šiek tiek sudėtinga, tačiau dažnai naudojama supaprastinta lygtis, kuri yra gana tikslus apytikslis įvertis:

![GDD = T max + T min padalyta iš 2, atėmus T base](../../../../../translated_images/lt/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – augimo laipsnių dienų skaičius
* **T<sub>max</sub>** – maksimali dienos temperatūra Celsijaus laipsniais
* **T<sub>min</sub>** – minimali dienos temperatūra Celsijaus laipsniais
* **T<sub>base</sub>** – augalo bazinė temperatūra Celsijaus laipsniais

> 💁 Yra ir variantų, kuriuose atsižvelgiama į T<sub>max</sub> didesnę nei 30 °C arba T<sub>min</sub> žemesnę nei T<sub>base</sub>, tačiau kol kas jų nenagrinėsime.

### Pavyzdys – kukurūzai/Kukurūzai 🌽

Priklausomai nuo veislės, kukurūzams (arba grūdinėms kukurūzų veislėms) subręsti reikia nuo 800 iki 2 700 GDD, o bazinė temperatūra yra 10 °C.

Pirmąją dieną, kai temperatūra viršijo bazinę, buvo išmatuotos šios temperatūros:

| Matavimas | Temperatūra °C |
| :---------- | :-----: |
| Maksimali     | 16      |
| Minimali     | 12      |

Įrašę šiuos skaičius į skaičiavimą gauname:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Apskaičiuojame:

![GDD = 16 + 12 padalyta iš 2, atėmus 10; atsakymas – 4](../../../../../translated_images/lt/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Tą dieną kukurūzai sukaupė 4 GDD. Jei auginama kukurūzų veislė, kuriai subręsti reikia 800 GDD, jai subręsti dar reikės 796 GDD.

✅ Pasidomėkite. Išsiaiškinkite, kiek GDD reikia jūsų sode, mokykloje ar vietiniame parke augantiems augalams subręsti arba derliui užauginti.

## GDD apskaičiavimas pagal temperatūros jutiklio duomenis

Augalai neauga pagal nustatytas datas – pavyzdžiui, pasėję sėklą negalite žinoti, kad augalas vaisius užaugins tiksliai po 100 dienų. Ūkininkas gali tik apytiksliai įvertinti, kiek laiko augalas augs, o tada kasdien tikrinti, kada pasėliai bus paruošti derliui.

Dideliame ūkyje tai reikalauja daug darbo ir kyla rizika, kad ūkininkas nepastebės netikėtai anksti derliui paruoštų pasėlių. Matuodamas temperatūrą ūkininkas gali apskaičiuoti, kiek GDD augalas sukaupė, ir tikrinti pasėlius tik artėjant numatytam brandos laikui.

Rinkdamas temperatūros duomenis IoT įrenginiu, ūkininkas gali automatiškai gauti pranešimą, kai augalai artėja prie brandos. Įprastai sistema veikia taip: IoT įrenginiai matuoja temperatūrą ir internetu siunčia šiuos telemetrijos duomenis, pavyzdžiui, naudodami MQTT. Tada serverio kodas priima šiuos duomenis ir išsaugo juos kur nors, pavyzdžiui, duomenų bazėje. Taip vėliau galima analizuoti duomenis, pavyzdžiui, suplanuoti kasnakt apskaičiuoti tos dienos GDD, susumuoti iki šiol sukauptus kiekvieno pasėlio GDD ir įspėti, jei augalas artėja prie brandos.

![Telemetrijos duomenys siunčiami į serverį, o tada išsaugomi duomenų bazėje](../../../../../translated_images/lt/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Serverio kodas taip pat gali papildyti duomenis papildoma informacija. Pavyzdžiui, IoT įrenginys gali nusiųsti identifikatorių, nurodantį, kuris tai įrenginys, o serverio kodas pagal jį gali nustatyti įrenginio vietą ir stebimus pasėlius. Jis taip pat gali pridėti pagrindinius duomenis, pavyzdžiui, dabartinį laiką, nes kai kuriuose IoT įrenginiuose nėra reikiamos aparatinės įrangos tiksliam laikui sekti arba reikia papildomo kodo dabartiniam laikui iš interneto gauti.

✅ Kaip manote, kodėl skirtinguose laukuose temperatūra gali skirtis?

### Užduotis – siųsti informaciją apie temperatūrą

Vadovaudamiesi atitinkamu vadovu, išmokite siųsti temperatūros duomenis per MQTT naudodami savo IoT įrenginį, kad vėliau juos būtų galima analizuoti:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Vienplokštis kompiuteris – Raspberry Pi/Virtualus IoT įrenginys](single-board-computer-temp-publish.md)

### Užduotis – surinkti ir išsaugoti informaciją apie temperatūrą

Kai IoT įrenginys pradeda siųsti telemetrijos duomenis, galima parašyti serverio kodą, kuris juos užsiprenumeruotų ir išsaugotų. Užuot įrašęs juos į duomenų bazę, serverio kodas išsaugos juos kableliais atskirtų reikšmių (CSV) faile. CSV failuose duomenys tekstu saugomi eilutėmis, o reikšmės atskiriamos kableliais; kiekvienas įrašas pateikiamas naujoje eilutėje. Tai patogus, žmogui lengvai skaitomas ir plačiai palaikomas duomenų saugojimo failuose būdas.

CSV faile bus du stulpeliai – *data* ir *temperatūra*. Stulpelyje *data* nurodoma dabartinė data ir laikas, kada serveris gavo pranešimą, o stulpelio *temperatūra* reikšmė gaunama iš telemetrijos pranešimo.

1. Pakartokite 4 pamokos veiksmus, kad sukurtumėte serverio kodą telemetrijai užsiprenumeruoti. Nereikia pridėti komandų siuntimo kodo.

    Atlikite šiuos veiksmus:

    * Sukonfigūruokite ir aktyvinkite Python virtualiąją aplinką

    * Įdiekite paho-mqtt pip paketą

    * Parašykite kodą, kuris klausytų MQTT pranešimų, siunčiamų telemetrijos tema

      > ⚠️ Jei reikia, galite vadovautis [4 pamokos instrukcijomis, kaip sukurti Python programą telemetrijai gauti](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Šio projekto aplanką pavadinkite `temperature-sensor-server`.

1. Įsitikinkite, kad `client_name` atspindi šį projektą:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Pridėkite šias importavimo komandas failo pradžioje, po jau esančių importavimo komandų:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Taip importuojama failų skaitymo biblioteka, darbo su CSV failais biblioteka ir datai bei laikui tvarkyti skirta biblioteka.

1. Pridėkite šį kodą prieš `handle_telemetry` funkciją:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Šiame kode apibrėžiamos konstantos, nurodančios rašomo failo pavadinimą ir CSV failo stulpelių antraščių pavadinimus. Tradiciškai pirmoje CSV failo eilutėje kableliais atskiriamos stulpelių antraštės.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Pridėkite šį kodą `handle_telemetry` funkcijos pabaigoje:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Šis kodas atidaro CSV failą, tada įrašo naują eilutę į jo pabaigą. Eilutėje pateikiama dabartinė data ir laikas žmogui suprantamu formatu, o po jų – iš IoT įrenginio gauta temperatūra. Duomenys saugomi [ISO 8601 formatu](https://wikipedia.org/wiki/ISO_8601) su laiko juosta, bet be mikrosekundžių.

1. Paleiskite šį kodą taip pat, kaip anksčiau, ir įsitikinkite, kad jūsų IoT įrenginys siunčia duomenis. Tame pačiame aplanke bus sukurtas CSV failas pavadinimu `temperature.csv` Jį atidarę matysite datas/ir temperatūros matavimus:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Kurį laiką paleiskite šį kodą, kad surinktumėte duomenis. Geriausia jį paleisti visai dienai, kad sukauptumėte pakankamai duomenų GDD skaičiavimams.

    > 💁 Jei naudojate virtualųjį IoT įrenginį, pažymėkite atsitiktinių reikšmių žymimąjį laukelį ir nustatykite intervalą, kad kiekvieną kartą grąžinant temperatūros reikšmę ji nebūtų tokia pati.
    ![Pažymėkite atsitiktinių reikšmių žymimąjį laukelį ir nustatykite intervalą](../../../../../translated_images/lt/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Jei norite paleisti kodą visai dienai, turite įsitikinti, kad kompiuteris, kuriame veikia serverio kodas, neužmigs: pakeiskite maitinimo nustatymus arba paleiskite, pavyzdžiui, [šią „Python“ scenarijaus programą, kuri neleidžia sistemai užmigti](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Šį kodą galite rasti aplanke [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Užduotis – apskaičiuoti GDD pagal išsaugotus duomenis

Serveriui užfiksavus temperatūros duomenis, galima apskaičiuoti augalo GDD.

Tai atliekama rankiniu būdu taip:

1. Sužinokite augalo bazinę temperatūrą. Pavyzdžiui, braškių bazinė temperatūra yra 10 °C.

1. Iš `temperature.csv`raskite didžiausią ir mažiausią dienos temperatūras

1. Pagal anksčiau pateiktą GDD skaičiavimo formulę apskaičiuokite GDD

Pavyzdžiui, jei aukščiausia dienos temperatūra yra 25 °C, o žemiausia – 12 °C:

![GDD = 25 + 12 padalijus iš 2, o iš gauto rezultato atėmus 10 gaunama 8,5](../../../../../translated_images/lt/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Taigi, braškės sukaupė **8.5** GDD. Kad užmegztų vaisius, braškėms reikia maždaug 250 GDD, tad dar teks palaukti.

---

## 🚀 Iššūkis

Augalams augti reikia ne vien šilumos. Ko dar reikia?

Išsiaiškinkite, ar yra jutiklių, kuriais galima tai išmatuoti. O kaip dėl vykdiklių, kuriais būtų galima valdyti šiuos rodiklius? Kaip sujungtumėte vieną ar kelis IoT įrenginius, kad optimizuotumėte augalų augimą?

## Paskaitos pabaigos testas

[Paskaitos pabaigos testas](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie skaitmeninį žemės ūkį skaitykite [Vikipedijos puslapyje apie skaitmeninį žemės ūkį](https://wikipedia.org/wiki/Digital_agriculture). Taip pat daugiau sužinokite apie tikslųjį žemės ūkį [Vikipedijos puslapyje apie tikslųjį žemės ūkį](https://wikipedia.org/wiki/Precision_agriculture).
* Visas augimo laipsniadienių skaičiavimas yra sudėtingesnis nei čia pateiktas supaprastintas variantas. Daugiau apie sudėtingesnę lygtį ir tai, kaip atsižvelgti į žemesnę nei bazinė temperatūrą, skaitykite [Vikipedijos puslapyje apie augimo laipsniadienius](https://wikipedia.org/wiki/Growing_degree-day).
* Ateityje maisto gali trūkti, net jei ir toliau ūkininkausime tais pačiais metodais. Daugiau apie aukštųjų technologijų ūkininkavimo būdus sužinosite šiame [„YouTube“ vaizdo įraše „Ateities aukštųjų technologijų ūkiai“](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Užduotis

[Vizualizuokite GDD duomenis naudodami „Jupyter Notebook“](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->