# Numatykite augalų augimą naudodami IoT

![Šios pamokos apžvalga, pateikta sketchnote forma](../../../../../translated_images/lt/lesson-5.42b234299279d263.webp)

> Sketchnote autorė: [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnę versiją.

## Pasiruošimo pamokai viktorina

[Pasiruošimo pamokai viktorina](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Įvadas

Kad augtų, augalams reikia tam tikrų dalykų – vandens, anglies dioksido, maistinių medžiagų, šviesos ir šilumos. Šioje pamokoje sužinosite, kaip apskaičiuoti augalų augimo ir brandos greitį matuojant oro temperatūrą.

Šioje pamokoje aptarsime:

* [Skaitmeninį žemės ūkį](#digital-agriculture)
* [Kodėl temperatūra svarbi ūkininkaujant?](#why-is-temperature-important-when-farming)
* [Aplinkos temperatūros matavimą](#measure-ambient-temperature)
* [Efektyviųjų temperatūrų sumą (GDD)](#growing-degree-days)
* [GDD skaičiavimą pagal temperatūros jutiklio duomenis](#calculate-gdd-using-temperature-sensor-data)

## Skaitmeninis žemės ūkis

Skaitmeninis žemės ūkis keičia ūkininkavimo būdus, pasitelkdamas duomenų rinkimo, saugojimo ir analizės priemones. Šiuo metu išgyvename laikotarpį, kurį Pasaulio ekonomikos forumas vadina „Ketvirtąja pramonės revoliucija“, o skaitmeninio žemės ūkio plėtra vadinama „Ketvirtąja žemės ūkio revoliucija“ arba „Žemės ūkiu 4.0“.

> 🎓 Sąvoka „skaitmeninis žemės ūkis“ apima ir visą „žemės ūkio vertės grandinę“, t. y. visą kelią nuo ūkio iki stalo. Ji apima produkcijos kokybės stebėjimą ją gabenant ir perdirbant, sandėlių bei elektroninės prekybos sistemas ir net traktorių nuomos programėles!

Dėl šių pokyčių ūkininkai gali padidinti derlių, naudoti mažiau trąšų ir pesticidų bei efektyviau vartoti vandenį. Nors šios priemonės daugiausia naudojamos turtingesnėse šalyse, jutikliai ir kiti įrenginiai pamažu pinga ir tampa prieinamesni besivystančiose šalyse.

Štai keletas skaitmeninio žemės ūkio suteikiamų galimybių:

* Temperatūros matavimas – matuodami temperatūrą ūkininkai gali numatyti augalų augimą ir brandą.
* Automatizuotas laistymas – matuojama dirvožemio drėgmė ir įjungiamos drėkinimo sistemos, kai dirvožemis per sausas, užuot laisčius pagal grafiką. Laistant pagal grafiką pasėliams gali trūkti vandens per karščius ir sausrą arba jo gali būti per daug, kai lyja. Laistydami tik tada, kai dirvožemiui to reikia, ūkininkai gali optimizuoti vandens naudojimą.
* Kenkėjų kontrolė – ūkininkai gali naudoti automatizuotų robotų ar dronų kameras kenkėjams aptikti, o tada purkšti pesticidais tik ten, kur reikia. Taip sunaudojama mažiau pesticidų ir sumažėja jų nuotėkis į vietinius vandens telkinius.

✅ Pasidomėkite. Kokie kiti būdai naudojami žemės ūkio derliui didinti?

> 🎓 Sąvoka „tikslioji žemdirbystė“ apibrėžia pasėlių stebėjimą, matavimą ir priežiūrą kiekviename lauke ar net atskirose lauko dalyse. Tai apima vandens, maistinių medžiagų ir kenkėjų lygio matavimą bei tikslų reagavimą, pavyzdžiui, laistant tik nedidelę lauko dalį.

## Kodėl temperatūra svarbi ūkininkaujant?

Mokantis apie augalus, dauguma mokinių sužino, kad jiems būtinas vanduo, šviesa, anglies dioksidas (CO<sub>2</sub>) ir maistinės medžiagos. Augalams augti taip pat reikia šilumos – todėl pavasarį, kylant temperatūrai, jie pražysta, todėl snieguolės ar narcizai gali išdygti po trumpo šilto laikotarpio, o šiltnamiuose augalai auga taip gerai.

> 🎓 Šildomieji ir įprasti šiltnamiai atlieka panašią funkciją, tačiau skiriasi vienu svarbiu aspektu. Šildomieji šiltnamiai šildomi dirbtinai, todėl ūkininkai gali tiksliau kontroliuoti temperatūrą. Įprastuose šiltnamiuose šilumą teikia saulė, o ją reguliuoti paprastai galima tik langais ar kitomis angomis, pro kurias išleidžiama šiluma.

Augalai turi bazinę arba minimalią, optimalią ir maksimalią temperatūrą, nustatomą pagal vidutinę paros temperatūrą.

* Bazinė temperatūra – tai minimali vidutinė paros temperatūra, reikalinga augalui augti.
* Optimali temperatūra – tai geriausia vidutinė paros temperatūra, kad augimas būtų kuo spartesnis.
* Maksimali temperatūra – tai aukščiausia temperatūra, kurią augalas gali pakelti. Ją viršijus augalas sustabdo augimą, stengdamasis išsaugoti vandenį ir išlikti gyvas.

> 💁 Tai vidutinės temperatūros, apskaičiuotos pagal dienos ir nakties temperatūras. Augalams taip pat reikia skirtingos dienos ir nakties temperatūros, kad jie galėtų veiksmingiau vykdyti fotosintezę ir naktį taupyti energiją.

Kiekvienai augalų rūšiai būdingos skirtingos bazinės, optimalios ir maksimalios temperatūros. Todėl vieni augalai gerai auga karštose šalyse, o kiti – šaltesnėse.

✅ Pasidomėkite. Pabandykite sužinoti bazinę temperatūrą augalų, kuriuos auginate savo sode, mokykloje ar vietiniame parke.

![Grafikas, kuriame pavaizduota, kaip augimo greitis didėja kylant temperatūrai, o jai tapus per aukštai – mažėja](../../../../../translated_images/lt/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Aukščiau pateiktame grafike parodytas augimo greičio priklausomybės nuo temperatūros pavyzdys. Kol temperatūra nesiekia bazinės, augimas nevyksta. Augimo greitis didėja iki optimalios temperatūros, o pasiekęs aukščiausią tašką ima mažėti. Esant maksimaliai temperatūrai, augimas sustoja.

Šio grafiko forma priklauso nuo augalo rūšies. Kai kurių augalų augimo greitis, temperatūrai viršijus optimalią, mažėja staigiau, o kitų – didėja lėčiau kylant temperatūrai nuo bazinės iki optimalios.

> 💁 Kad derlius augtų kuo geriau, ūkininkas turi žinoti visas tris temperatūros reikšmes ir suprasti auginamų augalų augimo grafikų formas.

Jei ūkininkas gali kontroliuoti temperatūrą, pavyzdžiui, komerciniame šildomajame šiltnamyje, jis gali sudaryti augalams optimalias sąlygas. Pavyzdžiui, komerciniame šiltnamyje auginant pomidorus temperatūra dieną bus nustatyta maždaug 25 °C, o naktį – 20 °C, kad jie augtų kuo greičiau.

> 🍅 Derindami tokią temperatūrą su dirbtiniu apšvietimu, trąšomis ir kontroliuojamu CO<sub>2</sub> kiekiu, komerciniai augintojai gali auginti ir nuimti derlių ištisus metus.

## Aplinkos temperatūros matavimas

Temperatūrai aplinkoje matuoti galima naudoti temperatūros jutiklius kartu su IoT įrenginiais.

### Užduotis – išmatuokite temperatūrą

Vadovaudamiesi atitinkamu vadovu, stebėkite temperatūrą naudodami savo IoT įrenginį:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Vienos plokštės kompiuteris – Raspberry Pi](pi-temp.md)
* [Vienos plokštės kompiuteris – virtualusis įrenginys](virtual-device-temp.md)

## Efektyviųjų temperatūrų suma

Efektyviųjų temperatūrų suma (dar vadinama efektyviųjų temperatūrų vienetais) yra būdas matuoti augalų augimą pagal temperatūrą. Darant prielaidą, kad augalui pakanka vandens, maistinių medžiagų ir CO<sub>2</sub>, augimo greitį lemia temperatūra.

Efektyviųjų temperatūrų suma, arba GDD, apskaičiuojama kiekvienai dienai: tai vidutinė dienos temperatūra Celsijaus laipsniais, viršijanti augalo bazinę temperatūrą. Kiekvienam augalui reikia tam tikro GDD skaičiaus, kad jis užaugtų, pražystų ar užaugintų ir subrandintų derlių. Kuo didesnis kiekvienos dienos GDD, tuo greičiau augalas augs.

> 🇺🇸 Amerikiečiai efektyviųjų temperatūrų sumą taip pat gali apskaičiuoti pagal Farenheito skalę. 5 GDD<sup>C</sup> (efektyviųjų temperatūrų sumos Celsijaus skalėje) atitinka 9 GDD<sup>F</sup> (efektyviųjų temperatūrų sumos Farenheito skalėje).

Visa GDD formulė yra šiek tiek sudėtinga, tačiau dažnai naudojama supaprastinta lygtis, kuri yra pakankamai tiksli:

![GDD = T max + T min padalinta iš 2, atėmus T base](../../../../../translated_images/lt/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – efektyviųjų temperatūrų suma
* **T<sub>max</sub>** – maksimali paros temperatūra Celsijaus laipsniais
* **T<sub>min</sub>** – minimali paros temperatūra Celsijaus laipsniais
* **T<sub>base</sub>** – bazinė augalo temperatūra Celsijaus laipsniais

> 💁 Yra ir variantų, kuriuose atsižvelgiama į T<sub>max</sub> aukštesnę nei 30 °C arba į T<sub>min</sub> žemesnę nei T<sub>base</sub>, bet kol kas jų nenagrinėsime.

### Pavyzdys – kukurūzai/Kukurūzai 🌽

Priklausomai nuo veislės, kukurūzams (arba grūdiniams kukurūzams) subręsti reikia nuo 800 iki 2 700 GDD, o jų bazinė temperatūra yra 10 °C.

Pirmąją dieną, kai temperatūra viršijo bazinę, buvo išmatuotos šios temperatūros:

| Matavimas | Temperatūra °C |
| :---------- | :-----: |
| Maksimali     | 16      |
| Minimali     | 12      |

Įrašę šiuos skaičius į skaičiavimą gauname:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Taigi skaičiavimas yra toks:

![GDD = 16 + 12 padalinta iš 2, atėmus 10; atsakymas – 4](../../../../../translated_images/lt/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Tą dieną kukurūzai sukaupė 4 GDD. Tarkime, kad pasirinktos kukurūzų veislės brandai reikia 800 GDD. Jai subręsti dar reikės 796 GDD.

✅ Pasidomėkite. Pabandykite sužinoti, kiek GDD reikia subręsti ar derliui užauginti augalams, kuriuos auginate savo sode, mokykloje ar vietiniame parke.

## GDD skaičiavimas pagal temperatūros jutiklio duomenis

Augalai neauga pagal fiksuotą grafiką – pavyzdžiui, negalite pasėti sėklos ir žinoti, kad augalas užderės lygiai po 100 dienų. Ūkininkas gali apytiksliai žinoti, kiek laiko augalas auga, o tada kasdien tikrinti, ar derlius jau paruoštas.

Dideliame ūkyje tai gerokai padidina darbo sąnaudas, be to, kyla pavojus nepastebėti netikėtai anksti subrendusio derliaus. Matuodamas temperatūrą ūkininkas gali apskaičiuoti, kiek GDD augalas sukaupė, ir tikrinti jį tik artėjant numatomam brandos laikui.

Rinkdamas temperatūros duomenis IoT įrenginiu, ūkininkas gali būti automatiškai informuojamas, kai augalai artėja prie brandos. Įprasta tokios sistemos architektūra: IoT įrenginiai matuoja temperatūrą, o tada per internetą paskelbia telemetrijos duomenis, pavyzdžiui, naudodami MQTT. Tada serverio kodas priima šiuos duomenis ir išsaugo juos kur nors, pavyzdžiui, duomenų bazėje. Vėliau duomenis galima analizuoti, pavyzdžiui, naktį vykdomu procesu apskaičiuoti tos dienos GDD, susumuoti iki tol kiekvieno pasėlio sukauptą GDD ir įspėti, jei augalas artėja prie brandos.

![Telemetrijos duomenys siunčiami į serverį ir išsaugomi duomenų bazėje](../../../../../translated_images/lt/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Serverio kodas taip pat gali papildyti duomenis papildoma informacija. Pavyzdžiui, IoT įrenginys gali paskelbti identifikatorių, nurodantį, kuris tai įrenginys, o serverio kodas pagal jį gali nustatyti įrenginio buvimo vietą ir stebimus pasėlius. Jis taip pat gali pridėti pagrindinius duomenis, pavyzdžiui, dabartinį laiką, nes kai kurie IoT įrenginiai neturi tiksliam laikui sekti reikalingos aparatinės įrangos arba tam reikia papildomo kodo, kuris per internetą nuskaitytų dabartinį laiką.

✅ Kaip manote, kodėl skirtinguose laukuose temperatūra gali skirtis?

### Užduotis – paskelbkite informaciją apie temperatūrą

Vadovaudamiesi atitinkamu vadovu, paskelbkite temperatūros duomenis per MQTT naudodami savo IoT įrenginį, kad juos būtų galima analizuoti vėliau:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Vienos plokštės kompiuteris – Raspberry Pi/Virtualusis IoT įrenginys](single-board-computer-temp-publish.md)

### Užduotis – užfiksuokite ir išsaugokite informaciją apie temperatūrą

Kai IoT įrenginys pradeda skelbti telemetrijos duomenis, galima parašyti serverio kodą, kuris užsiprenumeruotų šiuos duomenis ir juos išsaugotų. Užuot saugojęs juos duomenų bazėje, serverio kodas įrašys juos į kableliais atskirtų reikšmių (CSV) failą. CSV failuose duomenys saugomi tekstinių reikšmių eilutėmis: kiekviena reikšmė atskiriama kableliu, o kiekvienas įrašas pateikiamas naujoje eilutėje. Tai patogus, žmogui lengvai perskaitomas ir plačiai palaikomas būdas saugoti duomenis faile.

CSV faile bus du stulpeliai – *data* ir *temperatūra*. Stulpelyje *data* įrašoma dabartinė data ir laikas, kai serveris gavo pranešimą, o stulpelio *temperatūra* reikšmė paimama iš telemetrijos pranešimo.

1. Pakartokite 4 pamokos veiksmus, kad sukurtumėte serverio kodą, kuris užsiprenumeruotų telemetrijos duomenis. Nereikia pridėti komandų skelbimo kodo.

    Veiksmai:

    * Sukonfigūruokite ir aktyvinkite Python virtualiąją aplinką

    * Įdiekite paho-mqtt pip paketą

    * Parašykite kodą, kuris klausytų MQTT pranešimų, skelbiamų telemetrijos temoje

      > ⚠️ Jei reikia, žr. [4 pamokos instrukcijas, kaip sukurti Python programą telemetrijai gauti](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Pavadinkite šio projekto aplanką `temperature-sensor-server`.

1. Įsitikinkite, kad `client_name` atitinka šį projektą:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Pridėkite toliau nurodytas importavimo komandas failo pradžioje, po esamomis importavimo komandomis:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Taip importuojama biblioteka failams skaityti, biblioteka darbui su CSV failais ir biblioteka datoms bei laikui tvarkyti.

1. Pridėkite toliau pateiktą kodą prieš `handle_telemetry` funkciją:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Šiame kode deklaruojamos kelios konstantos: rašomo failo pavadinimas ir CSV failo stulpelių antraštės. CSV failo pirmoje eilutėje tradiciškai pateikiamos kableliais atskirtos stulpelių antraštės.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Pridėkite šį kodą funkcijos `handle_telemetry` pabaigoje:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Šis kodas atidaro CSV failą, tada jo pabaigoje prideda naują eilutę. Eilutėje yra dabartinė data ir laikas, suformatuoti žmonėms suprantamu formatu, po kurių pateikiama iš IoT įrenginio gauta temperatūra. Duomenys saugomi [ISO 8601 formatu](https://wikipedia.org/wiki/ISO_8601) su laiko juosta, bet be mikrosekundžių.

1. Paleiskite šį kodą taip pat, kaip anksčiau, ir įsitikinkite, kad jūsų IoT įrenginys siunčia duomenis. Tame pačiame aplanke bus sukurtas failas `temperature.csv` Atidarę jį matysite datas ir/laikus bei temperatūros matavimus:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Kurį laiką vykdykite šį kodą, kad sukauptumėte duomenų. Geriausia jį vykdyti visą dieną, kad surinktumėte pakankamai duomenų GDD apskaičiuoti.

    > 💁 Jei naudojate Virtual IoT Device, pažymėkite atsitiktinės reikšmės žymimąjį langelį ir nustatykite intervalą, kad kiekvieną kartą grąžinus temperatūros reikšmę negautumėte tos pačios temperatūros.
    ![Pažymėkite atsitiktinės reikšmės žymimąjį langelį ir nustatykite intervalą](../../../../../translated_images/lt/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Jei norite vykdyti šį kodą visą dieną, turite pasirūpinti, kad kompiuteris, kuriame vykdomas serverio kodas, neužmigtų. Tam galite pakeisti maitinimo nustatymus arba paleisti, pavyzdžiui, [šį „Python“ scenarijų, neleidžiantį sistemai užmigti](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Šį kodą rasite aplanke [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Užduotis – apskaičiuokite GDD naudodami sukauptus duomenis

Kai serveris sukaups temperatūros duomenų, galima apskaičiuoti augalo GDD.

Tai galima atlikti rankiniu būdu taip:

1. Sužinokite augalo bazinę temperatūrą. Pavyzdžiui, braškių bazinė temperatūra yra 10 °C.

1. Faile `temperature.csv`, raskite aukščiausią ir žemiausią dienos temperatūrą

1. Apskaičiuokite GDD pagal anksčiau pateiktą GDD formulę

Pavyzdžiui, jei aukščiausia dienos temperatūra yra 25 °C, o žemiausia – 12 °C:

![GDD = 25 + 12 padalyta iš 2, tada iš rezultato atimama 10, gaunama 8,5](../../../../../translated_images/lt/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Taigi braškės sukaupė **8.5** GDD. Kad užaugintų vaisius, braškėms reikia apie 250 GDD, tad dar teks palaukti.

---

## 🚀 Iššūkis

Augalams augti reikia ne tik šilumos. Ko dar reikia?

Išsiaiškinkite, ar yra jutiklių, kuriais galima tai matuoti. O kaip dėl vykdiklių, kuriais būtų galima valdyti šiuos rodiklius? Kaip sujungtumėte vieną ar kelis IoT įrenginius, kad optimizuotumėte augalų augimą?

## Paskaitos pabaigos viktorina

[Paskaitos pabaigos viktorina](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie skaitmeninį žemės ūkį skaitykite [Vikipedijos puslapyje apie skaitmeninį žemės ūkį](https://wikipedia.org/wiki/Digital_agriculture). Taip pat daugiau skaitykite apie tikslųjį žemės ūkį [Vikipedijos puslapyje apie tikslųjį žemės ūkį](https://wikipedia.org/wiki/Precision_agriculture).
* Visas augimo laipsniadienių skaičiavimas yra sudėtingesnis už čia pateiktą supaprastintą variantą. Daugiau apie sudėtingesnę lygtį ir tai, kaip atsižvelgti į žemesnę nei bazinė temperatūrą, skaitykite [Vikipedijos puslapyje apie augimo laipsniadienius](https://wikipedia.org/wiki/Growing_degree-day).
* Ateityje maisto gali trūkti, net jei ir toliau ūkininkausime tais pačiais metodais. Daugiau apie aukštųjų technologijų ūkininkavimo būdus sužinosite šiame [„YouTube“ vaizdo įraše „Ateities aukštųjų technologijų ūkiai“](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Užduotis

[Vizualizuokite GDD duomenis naudodami Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->