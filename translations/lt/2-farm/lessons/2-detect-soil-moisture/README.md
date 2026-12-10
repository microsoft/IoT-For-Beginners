# Dirvožemio drėgmės aptikimas

![Šios pamokos apžvalga, pavaizduota kaip sketchnote](../../../../../translated_images/lt/lesson-6.3e493b60eee85adc.webp)

> Sketchnote autorė – [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnę versiją.

Ši pamoka buvo vedama kaip [„IoT for Beginners“ projekto 2 dalies „Skaitmeninis žemės ūkis“ serijos](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) dalis iš [„Microsoft Reactor“](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Dirvožemio drėgmės jutikliai ir skaitmeninis žemės ūkis](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Testas prieš paskaitą

[Testas prieš paskaitą](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Įvadas

Paskutinėje pamokoje nagrinėjome, kaip matuoti aplinkos savybę ir naudoti ją augalų augimui prognozuoti. Temperatūrą galima reguliuoti, tačiau tai brangu, nes reikia kontroliuojamos aplinkos. Lengviausia augalams reguliuoti aplinkos savybė yra vanduo – tai kasdien daroma naudojant tiek didelio masto drėkinimo sistemas, tiek laistant sodus mažiems vaikams su laistytuvais.

![Vaikas laisto sodą](../../../../../translated_images/lt/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Šioje pamokoje sužinosite, kaip matuoti dirvožemio drėgmę, o kitoje pamokoje sužinosite, kaip valdyti automatinę laistymo sistemą. Šioje pamokoje pristatomas trečias jutiklis; jau naudojote šviesos ir temperatūros jutiklius, todėl šioje pamokoje taip pat sužinosite daugiau apie tai, kaip jutikliai ir vykdikliai palaiko ryšį su daiktų interneto įrenginiais, kad geriau suprastumėte, kaip dirvožemio drėgmės jutiklis gali siųsti duomenis į daiktų interneto įrenginį.

Šioje pamokoje aptarsime:

* [Dirvožemio drėgmę](#soil-moisture)
* [Kaip jutikliai palaiko ryšį su daiktų interneto įrenginiais](#how-sensors-communicate-with-iot-devices)
* [Dirvožemio drėgmės lygio matavimą](#measure-the-moisture-levels-in-soil)
* [Jutiklio kalibravimą](#sensor-calibration)

## Dirvožemio drėgmė

Augalams augti reikia vandens. Vandenį jie absorbuoja visu augalu, o didžioji jo dalis įsisavinama šaknų sistema. Augalas naudoja vandenį trims dalykams:

* [Fotosintezei](https://wikipedia.org/wiki/Photosynthesis) – augalai sukelia cheminę reakciją, kurioje dalyvauja vanduo, anglies dioksidas ir šviesa, kad pagamintų angliavandenių ir deguonies.
* [Transpiracijai](https://wikipedia.org/wiki/Transpiration) – augalai naudoja vandenį anglies dioksidui iš oro difuzijos būdu per lapų poras patekti į augalą. Šis procesas taip pat perneša maistines medžiagas po augalą ir jį vėsina, panašiai kaip žmones vėsina prakaitavimas.
* Struktūrai – augalams vandens taip pat reikia, kad išlaikytų savo struktūrą: jie sudaryti iš 90 % vandens (žmonės – tik iš 60 %), o šis vanduo palaiko ląstelių standumą. Jei augalui trūks vandens, jis nuvys ir galiausiai žus.

![Vanduo įsisavinamas per augalo šaknis, paskui pernešamas po augalą ir naudojamas fotosintezei bei augalo struktūrai palaikyti](../../../../../translated_images/lt/transpiration.b735aa34e4372e65.webp)

✅ Pasidomėkite: kiek vandens prarandama dėl transpiracijos?

Šaknų sistema aprūpina augalą vandeniu iš dirvožemio, kuriame jis auga, drėgmės. Jei dirvožemyje vandens per mažai, augalas negali įsisavinti pakankamai vandens, kad augtų; jei vandens per daug, šaknys negali įsisavinti pakankamai deguonies, reikalingo jų funkcijoms atlikti. Dėl to šaknys žūsta, o augalas nebegali gauti pakankamai maistinių medžiagų, kad išgyventų.

Kad augalai augtų kuo geriau, ūkininkas turi pasirūpinti, kad dirvožemis nebūtų nei per šlapias, nei per sausas. Daiktų interneto įrenginiai gali padėti tai užtikrinti matuodami dirvožemio drėgmę ir leisdami ūkininkui laistyti tik tada, kai reikia.

### Dirvožemio drėgmės matavimo būdai

Dirvožemio drėgmei matuoti galima naudoti įvairių tipų jutiklius:

* Varžinis – varžinis jutiklis turi 2 zondus, kurie įkišami į dirvožemį. Elektros srovė siunčiama į vieną zondą, o priimama kitu. Tada jutiklis matuoja dirvožemio varžą – nustato, kiek sumažėja srovė antrajame zonde. Vanduo yra geras elektros laidininkas, todėl kuo didesnis vandens kiekis dirvožemyje, tuo mažesnė varža.

    ![Varžinis dirvožemio drėgmės jutiklis](../../../../../translated_images/lt/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Varžinį dirvožemio drėgmės jutiklį galite pasigaminti naudodami du metalinius daiktus, pavyzdžiui, vinis, įsmeigtus kelių centimetrų atstumu vienas nuo kito, ir multimetru išmatuodami varžą tarp jų.

* Talpinis – talpinis drėgmės jutiklis matuoja elektros krūvio kiekį, kurį galima sukaupti tarp teigiamos ir neigiamos elektrinės plokštelės, arba [talpą](https://wikipedia.org/wiki/Capacitance). Dirvožemio talpa keičiasi kintant drėgmės lygiui, o tai galima paversti įtampa, kurią gali išmatuoti daiktų interneto įrenginys. Kuo dirvožemis drėgnesnis, tuo mažesnė išvesties įtampa.

    ![Talpinis dirvožemio drėgmės jutiklis](../../../../../translated_images/lt/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Abu šie jutikliai yra analoginiai ir grąžina įtampą, pagal kurią nustatoma dirvožemio drėgmė. Kaip ši įtampa perduodama jūsų kodui? Prieš tęsdami darbą su šiais jutikliais, panagrinėkime, kaip jutikliai ir vykdikliai palaiko ryšį su daiktų interneto įrenginiais.

## Kaip jutikliai palaiko ryšį su daiktų interneto įrenginiais

Iki šiol šiose pamokose susipažinote su įvairiais jutikliais ir vykdikliais, kurie, jei atlikote fizinės įrangos laboratorinius darbus, palaikė ryšį su jūsų daiktų interneto kūrimo rinkiniu. Bet kaip šis ryšys veikia? Kaip dirvožemio drėgmės jutiklio išmatuota varža virsta skaičiumi, kurį galite naudoti kode?

Norint palaikyti ryšį su dauguma jutiklių ir vykdiklių, reikia tam tikros aparatinės įrangos ir ryšio protokolo – tai yra aiškiai apibrėžto būdo duomenims siųsti ir gauti. Kaip pavyzdį paimkime talpinį dirvožemio drėgmės jutiklį:

* Kaip šis jutiklis prijungiamas prie daiktų interneto įrenginio?
* Jei jis matuoja įtampą, kuri yra analoginis signalas, reikės ADC, kad reikšmė būtų paversta skaitmeniniu atvaizdu, o ši reikšmė siunčiama kintančia įtampa, perduodant 0 ir 1, bet kiek laiko siunčiamas kiekvienas bitas?
* Jei jutiklis grąžina skaitmeninę reikšmę, tai bus 0 ir 1 seka; kiek laiko tokiu atveju siunčiamas kiekvienas bitas?
* Jei įtampa yra aukšta 0.1s, ar tai vienas 1 bitas, ar du iš eilės einantys 1 bitai, ar dešimt?
* Nuo kur prasideda skaičius? Ar `00001101` yra 25, ar pirmi 5 bitai yra ankstesnės reikšmės pabaiga?

Aparatinė įranga užtikrina fizinį ryšį, kuriuo siunčiami duomenys, o įvairūs ryšio protokolai pasirūpina, kad duomenys būtų siunčiami arba gaunami tinkamu būdu, kad juos būtų galima interpretuoti.

### Bendrosios paskirties įvesties / išvesties (GPIO) kontaktai

GPIO – tai kontaktų rinkinys, kurį galite naudoti aparatinės įrangos prijungimui prie daiktų interneto įrenginio. Šie kontaktai dažnai būna daiktų interneto kūrimo rinkiniuose, pavyzdžiui, „Raspberry Pi“ arba „Wio Terminal“. GPIO kontaktais galite naudoti įvairius šiame skyriuje aptariamus ryšio protokolus. Kai kurie GPIO kontaktai tiekia įtampą, paprastai 3.3V arba 5V, kai kurie yra įžeminimo kontaktai, o kitus galima programiškai nustatyti įtampai siųsti (išvestis) arba įtampai priimti (įvestis).

> 💁 Elektros grandinė turi sujungti įtampos šaltinį su įžeminimu per bet kokią naudojamą grandinę. Įtampą galite įsivaizduoti kaip teigiamą (+ve) baterijos gnybtą, o įžeminimą – kaip neigiamą (-ve) gnybtą.

GPIO kontaktus galite tiesiogiai naudoti su kai kuriais skaitmeniniais jutikliais ir vykdikliais, kai svarbios tik įjungimo arba išjungimo reikšmės – įjungta būsena vadinama aukšta, o išjungta – žema. Štai keli pavyzdžiai:

* Mygtukas. Galite prijungti mygtuką tarp 5V kontakto ir kontakto, nustatyto kaip įvestis. Paspaudus mygtuką, per jį uždaroma grandinė tarp 5V kontakto ir įvesties kontakto. Kode galite nuskaityti įtampą įvesties kontakte: jei ji aukšta (5V), mygtukas paspaustas, o jei žema (0v), mygtukas nepaspaustas. Atminkite, kad pati įtampa nenuskaitoma; vietoj to gaunate skaitmeninį signalą 1 arba 0, priklausomai nuo to, ar įtampa viršija nustatytą slenkstį.

    ![Mygtukui tiekiama 5 voltų įtampa. Kai jis nepaspaustas, grąžinama 0 voltų arba 0, o paspaudus grąžinama 5 voltų įtampa arba 1](../../../../../translated_images/lt/button-with-digital.3749edea8eb885af.webp)

* LED. Galite prijungti LED tarp išvesties kontakto ir įžeminimo kontakto (naudokite rezistorių, nes kitaip LED perdegs). Kode galite nustatyti išvesties kontaktą į aukštą lygį; jis tieks 3.3V ir sudarys grandinę nuo 3.3V kontakto per LED iki įžeminimo kontakto. Taip LED užsidegs.

    ![LED siunčiamas 0 signalas (3.3V), todėl LED užsidega. Jei siunčiamas 0 signalas (0v), LED neužsidega.](../../../../../translated_images/lt/led-digital-control.13b9be14077ea49f.webp)

Pažangesniems jutikliams galite naudoti GPIO kontaktus skaitmeniniams duomenims tiesiogiai siųsti ir gauti su skaitmeniniais jutikliais bei vykdikliais arba naudoti valdiklių plokštes su ADC ir DAC, kad galėtumėte palaikyti ryšį su analoginiais jutikliais ir vykdikliais.

> 💁 Jei šiems laboratoriniams darbams naudojate „Raspberry Pi“, „Grove Base Hat“ turi aparatinę įrangą, kuri analoginių jutiklių signalus paverčia skaitmeniniais, kad juos būtų galima siųsti GPIO kontaktais.

✅ Jei jūsų daiktų interneto įrenginys turi GPIO kontaktus, suraskite juos ir raskite schemą, kurioje nurodyta, kurie kontaktai tiekia įtampą, yra įžeminimo arba programuojami.

### Analoginiai kontaktai

Kai kurie įrenginiai, pavyzdžiui, „Arduino“ įrenginiai, turi analoginius kontaktus. Jie panašūs į GPIO kontaktus, tačiau palaiko ne tik skaitmeninį signalą – juose yra ADC, kuris įtampos intervalus paverčia skaitmeninėmis reikšmėmis. Paprastai ADC skiriamoji geba yra 10 bitų, todėl jis įtampas paverčia reikšmėmis nuo 0 iki 1,023.

Pavyzdžiui, 3.3V plokštėje, jei jutiklis grąžina 3.3V, grąžinama reikšmė būtų 1,023. Jei grąžinama įtampa būtų 1.65v, grąžinama reikšmė būtų 511.

![Dirvožemio drėgmės jutikliui tiekiama 3.3V, o jis grąžina 1.65v arba 511 rodmenį](../../../../../translated_images/lt/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Prisiminkite naktinio apšvietimo pamoką – 3 pamoką: šviesos jutiklis grąžino reikšmę nuo 0 iki 1,023. Jei naudojate „Wio Terminal“, jutiklis buvo prijungtas prie analoginio kontakto. Jei naudojate „Raspberry Pi“, jutiklis buvo prijungtas prie analoginio kontakto pagrindo plokštėje, kurioje integruotas ADC, skirtas ryšiui per GPIO kontaktus. Virtualus įrenginys buvo nustatytas siųsti reikšmes nuo 0 iki 1,023, kad būtų imituojamas analoginis kontaktas.

Dirvožemio drėgmės jutikliai veikia pagal įtampą, todėl naudos analoginius kontaktus ir pateiks reikšmes nuo 0 iki 1,023.

### Tarpintegrinė magistralė  (I<sup>2</sup>C)

I<sup>2</sup>C, tariama *I-squared-C*, yra kelių valdiklių ir kelių periferinių įrenginių protokolas. Bet kuris prijungtas įrenginys gali veikti kaip valdiklis arba periferinis įrenginys ir palaikyti ryšį I<sup>2</sup>C magistrale (taip vadinama duomenis perduodanti ryšio sistema). Duomenys siunčiami adresuotais paketais, kurių kiekviename nurodytas prijungto įrenginio, kuriam jie skirti, adresas.

> 💁 Šis modelis anksčiau buvo vadinamas pagrindinio / pavaldžiojo įrenginio modeliu, tačiau šios sąvokos atsisakoma dėl jų sąsajų su vergove. [Atvirojo kodo aparatinės įrangos asociacija pasirinko valdiklio / periferinio įrenginio terminus](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), tačiau vis dar galite sutikti senųjų terminų paminėjimų.

Įrenginiai turi adresą, kuris naudojamas jiems prisijungiant prie I<sup>2</sup>C magistralės; paprastai jis įrašytas įrenginyje. Pavyzdžiui, kiekvienas „Seeed“ „Grove“ jutiklių tipas turi tą patį adresą, todėl visi šviesos jutikliai turi vienodą adresą, o visi mygtukai turi vienodą adresą, kuris skiriasi nuo šviesos jutiklių adreso. Kai kuriuose įrenginiuose adresą galima pakeisti pakeitus trumpiklių nuostatas arba sulituojant kontaktus.

I<sup>2</sup>C magistralę sudaro 2 pagrindiniai laidai ir 2 maitinimo laidai:

| Laidas | Pavadinimas | Aprašymas |
| ---- | --------- | ----------- |
| SDA | Nuoseklieji duomenys | Šiuo laidu duomenys siunčiami tarp įrenginių. |
| SCL | Nuoseklusis taktinis signalas | Šiuo laidu siunčiamas valdiklio nustatyto dažnio taktinis signalas. |
| VCC | Bendra maitinimo įtampa | Įrenginių maitinimo šaltinis. Jis prijungiamas prie SDA ir SCL laidų, kad tiektų jiems maitinimą per užtraukimo rezistorių, kuris išjungia signalą, kai nė vienas įrenginys neveikia kaip valdiklis. |
| GND | Įžeminimas | Tai bendras elektros grandinės įžeminimas. |

![I2C magistralė su 3 įrenginiais, prijungtais prie SDA ir SCL laidų, ir bendru įžeminimo laidu](../../../../../translated_images/lt/i2c.83da845dde02256b.webp)

Norėdamas siųsti duomenis, vienas įrenginys paskelbia pradžios sąlygą, kad parodytų esąs pasirengęs siųsti duomenis. Tada jis tampa valdikliu. Valdiklis siunčia įrenginio, su kuriuo nori palaikyti ryšį, adresą ir nurodo, ar nori skaityti, ar rašyti duomenis. Perdavęs duomenis, valdiklis siunčia pabaigos sąlygą, kuri nurodo, kad perdavimas baigtas. Po to valdikliu gali tapti kitas įrenginys ir siųsti arba gauti duomenis.

I<sup>2</sup>C greitis yra ribotas; yra 3 režimai, veikiantys fiksuotu greičiu. Greičiausias yra didelės spartos režimas, kurio didžiausias greitis – 3.4Mbps (megabitai per sekundę), nors šį greitį palaiko labai nedaug įrenginių. Pavyzdžiui, „Raspberry Pi“ palaiko tik spartųjį režimą, kurio greitis yra 400Kbps (kilobitai per sekundę). Standartinis režimas veikia 100Kbps greičiu.

> 💁 Jei kaip IoT aparatinę įrangą naudojate „Raspberry Pi“ su „Grove Base“ plokšte, plokštėje matysite kelis I<sup>2</sup>C lizdus, kuriuos galite naudoti ryšiui su I<sup>2</sup>C jutikliais. Analoginiai „Grove“ jutikliai taip pat naudoja I<sup>2</sup>C kartu su ADC, kad analogines reikšmes siųstų kaip skaitmeninius duomenis, todėl jūsų naudotas šviesos jutiklis imitavo analoginį kontaktą, o reikšmė buvo perduodama per I<sup>2</sup>C, nes „Raspberry Pi“ palaiko tik skaitmeninius kontaktus.

### Universalus asinchroninis imtuvas-siųstuvas (UART)

UART naudoja fizines grandines, leidžiančias dviem įrenginiams palaikyti ryšį. Kiekvienas įrenginys turi 2 ryšio kontaktus – siuntimo (Tx) ir priėmimo (Rx): pirmojo įrenginio Tx kontaktas prijungiamas prie antrojo įrenginio Rx kontakto, o antrojo įrenginio Tx kontaktas – prie pirmojo įrenginio Rx kontakto. Taip duomenis galima siųsti abiem kryptimis.

* 1 įrenginys siunčia duomenis iš savo Tx kontakto, o 2 įrenginys juos gauna per savo Rx kontaktą
* 1 įrenginys gauna duomenis per savo Rx kontaktą, kuriuos 2 įrenginys siunčia iš savo Tx kontakto

![UART: vieno lusto Tx kontaktas prijungtas prie kito lusto Rx kontakto ir atvirkščiai](../../../../../translated_images/lt/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Duomenys siunčiami po vieną bitą; toks ryšys vadinamas *nuosekliuoju*. Dauguma operacinių sistemų ir mikrovaldiklių turi *nuosekliuosius prievadus* – jungtis, kuriomis galima siųsti ir gauti nuosekliuosius duomenis, pasiekiamus jūsų kodui.

UART įrenginiai turi [perdavimo spartą](https://wikipedia.org/wiki/Symbol_rate) (dar vadinamą simbolių sparta), t. y. greitį, kuriuo duomenys siunčiami ir gaunami bitais per sekundę. Įprasta perdavimo sparta yra 9 600, tai reiškia, kad kas sekundę išsiunčiama 9 600 duomenų bitų (0 ir 1).

UART naudoja pradžios ir pabaigos bitus – tai reiškia, kad siunčiamas pradžios bitas, nurodantis, jog netrukus bus siunčiamas duomenų baitas (8 bitai), o išsiuntus 8 bitus – pabaigos bitas.

UART sparta priklauso nuo aparatinės įrangos, tačiau net ir sparčiausi įgyvendinimai neviršija 6,5 Mbps (megabitų per sekundę arba milijonų bitų – 0 arba 1 – per sekundę).

UART galite naudoti per GPIO kontaktus – vieną kontaktą galite nustatyti kaip Tx, kitą kaip Rx, tada prijungti juos prie kito įrenginio.

> 💁 Jei kaip IoT aparatinę įrangą naudojate „Raspberry Pi“ su „Grove Base“ plokšte, plokštėje matysite UART lizdą, kurį galite naudoti ryšiui su UART protokolą naudojančiais jutikliais.

### Nuoseklioji periferinė sąsaja (SPI)

SPI skirta ryšiui nedideliais atstumais, pavyzdžiui, mikrovaldikliui bendrauti su saugojimo įrenginiu, tokiu kaip „flash“ atmintis. Ji paremta valdiklio ir periferinių įrenginių modeliu: vienas valdiklis (paprastai IoT įrenginio procesorius) sąveikauja su keliais periferiniais įrenginiais. Valdiklis viską valdo pasirinkdamas periferinį įrenginį ir siųsdamas arba prašydamas duomenų.

> 💁 Kaip ir I<sup>2</sup>C atveju, terminai „valdiklis“ ir „periferinis įrenginys“ pakeisti neseniai, todėl galite matyti vis dar vartojamus senesnius terminus.

SPI valdikliai naudoja 3 laidus ir po 1 papildomą laidą kiekvienam periferiniam įrenginiui. Periferiniai įrenginiai naudoja 4 laidus. Šie laidai yra:

| Laidas | Pavadinimas | Aprašymas |
| ---- | --------- | ----------- |
| COPI | Valdiklio išvestis, periferinio įrenginio įvestis | Šiuo laidu duomenys siunčiami iš valdiklio į periferinį įrenginį. |
| CIPO | Valdiklio įvestis, periferinio įrenginio išvestis | Šiuo laidu duomenys siunčiami iš periferinio įrenginio į valdiklį. |
| SCLK | Nuoseklusis laikrodis | Šiuo laidu perduodamas valdiklio nustatyto dažnio laikrodžio signalas. |
| CS   | Lusto pasirinkimas | Valdiklis turi kelis laidus – po vieną kiekvienam periferiniam įrenginiui, o kiekvienas laidas jungiamas prie atitinkamo periferinio įrenginio CS laido. |

![SPI su vienu valdikliu ir dviem periferiniais įrenginiais](../../../../../translated_images/lt/spi.297431d6f98b386b.webp)

CS laidas naudojamas aktyvinti po vieną periferinį įrenginį, palaikant ryšį COPI ir CIPO laidais. Kai valdikliui reikia pakeisti periferinį įrenginį, jis išjungia CS laidą, prijungtą prie šiuo metu aktyvaus periferinio įrenginio, tada įjungia laidą, prijungtą prie periferinio įrenginio, su kuriuo nori bendrauti toliau.

SPI yra *dvipusis*, tai reiškia, kad valdiklis tuo pačiu metu gali siųsti ir gauti duomenis iš to paties periferinio įrenginio, naudodamas COPI ir CIPO laidus. SPI naudoja laikrodžio signalą SCLK laide, kad įrenginiai veiktų sinchroniškai, todėl, kitaip nei siunčiant tiesiogiai per UART, nereikia pradžios ir pabaigos bitų.

SPI nenumatyta jokių apibrėžtų spartos ribų, o įgyvendinimai dažnai gali perduoti kelis megabaitus duomenų per sekundę.

IoT kūrimo rinkiniai dažnai palaiko SPI per kai kuriuos GPIO kontaktus. Pavyzdžiui, „Raspberry Pi“ galite naudoti 19, 21, 23, 24 ir 26 GPIO kontaktus SPI ryšiui.

### Belaidis ryšys

Kai kurie jutikliai gali palaikyti ryšį standartiniais belaidžio ryšio protokolais, tokiais kaip „Bluetooth“ (daugiausia „Bluetooth Low Energy“, arba BLE), „LoRaWAN“ (mažos galios tinklo protokolas, skirtas dideliems atstumams), arba „Wi-Fi“. Jie leidžia naudoti nuotolinius jutiklius, kurie nėra fiziškai prijungti prie IoT įrenginio.

Vienas iš pavyzdžių – komerciniai dirvožemio drėgmės jutikliai. Jie matuoja dirvožemio drėgmę lauke, tada siunčia duomenis per „LoRaWan“ į šakotuvo įrenginį, kuris juos apdoroja arba siunčia internetu. Taip jutiklis gali būti nutolęs nuo duomenis tvarkančio IoT įrenginio, todėl sumažėja energijos sąnaudos ir nebereikia didelių „Wi-Fi“ tinklų ar ilgų kabelių.

BLE populiarus pažangiuose jutikliuose, pavyzdžiui, ant riešo dėvimuose aktyvumo stebėjimo įrenginiuose. Juose sujungiami keli jutikliai, o jų duomenys BLE ryšiu siunčiami į IoT įrenginį – jūsų telefoną.

✅ Ar turite „Bluetooth“ jutiklių prie savęs, namuose ar mokykloje? Tai gali būti temperatūros jutikliai, užimtumo jutikliai, įrenginių sekikliai ir aktyvumo stebėjimo įrenginiai.

Vienas populiarus būdas komerciniams įrenginiams prisijungti – „Zigbee“. „Zigbee“ naudoja „Wi-Fi“ įrenginių tinkliniams tinklams kurti, kuriuose kiekvienas įrenginys prisijungia prie kuo daugiau netoliese esančių įrenginių ir taip sukuria daugybę jungčių, panašių į voratinklį. Kai vienas įrenginys nori nusiųsti pranešimą į internetą, jis gali nusiųsti jį artimiausiems įrenginiams, kurie perduoda jį kitiems netoliese esantiems įrenginiams ir taip toliau, kol jis pasiekia koordinatorių ir gali būti išsiųstas į internetą.

> 🐝 Pavadinimas „Zigbee“ siejamas su medunešių bičių šokiu, kuriuo jos praneša apie grįžimą į avilį.

## Dirvožemio drėgmės lygio matavimas

Dirvožemio drėgmės lygį galite išmatuoti naudodami dirvožemio drėgmės jutiklį, IoT įrenginį ir kambarinį augalą arba netoliese esantį dirvožemio plotelį.

### Užduotis – išmatuoti dirvožemio drėgmę

Atlikite atitinkamame vadove nurodytus veiksmus, kad išmatuotumėte dirvožemio drėgmę naudodami savo IoT įrenginį:

* [„Arduino“ – „Wio Terminal“](wio-terminal-soil-moisture.md)
* [Vienos plokštės kompiuteris – „Raspberry Pi“](pi-soil-moisture.md)
* [Vienos plokštės kompiuteris – virtualus įrenginys](virtual-device-soil-moisture.md)

## Jutiklio kalibravimas

Jutikliai matuoja elektrines savybes, pavyzdžiui, varžą arba talpą.

> 🎓 Varža, matuojama omais (Ω), nusako, kiek medžiaga priešinasi ja tekančiai elektros srovei. Kai medžiagai pritaikoma įtampa, ja tekančios srovės dydis priklauso nuo medžiagos varžos. Daugiau galite paskaityti [„Wikipedia“ puslapyje apie elektrinę varžą](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Talpa, matuojama faradais (F), yra komponento arba grandinės gebėjimas kaupti ir saugoti elektros energiją. Daugiau apie talpą galite paskaityti [„Wikipedia“ puslapyje apie talpą](https://wikipedia.org/wiki/Capacitance).

Šie matavimai ne visada yra naudingi – įsivaizduokite temperatūros jutiklį, kuris pateikia 22,5 kΩ matavimo rezultatą! Vietoj to išmatuotą reikšmę reikia kalibruoti ir paversti naudingu matavimo vienetu, t. y. susieti išmatuotas reikšmes su matuojamu dydžiu, kad naujus matavimus būtų galima perskaičiuoti į tinkamą vienetą.

Kai kurie jutikliai būna iš anksto sukalibruoti. Pavyzdžiui, ankstesnėje pamokoje naudotas temperatūros jutiklis jau buvo sukalibruotas taip, kad galėtų pateikti temperatūros matavimą °C. Gamykloje pirmasis sukurtas jutiklis būtų veikiamas įvairios žinomos temperatūros, o jo varža būtų išmatuojama. Tuomet pagal tai būtų sudarytas skaičiavimas, kuris išmatuotą reikšmę Ω (varžos vienetais) paverstų °C.

> 💁 Varžos apskaičiavimo pagal temperatūrą formulė vadinama [Steinharto–Harto lygtimi](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Dirvožemio drėgmės jutiklio kalibravimas

Dirvožemio drėgmė matuojama gravimetriniu arba tūriniu vandens kiekiu.

* Gravimetrinis vandens kiekis – išmatuotas vandens svoris dirvožemio svorio vienete, išreiškiamas kilogramais vandens vienam kilogramui sauso dirvožemio
* Tūrinis vandens kiekis – išmatuotas vandens tūris dirvožemio tūrio vienete, išreiškiamas kubiniais metrais vandens vienam kubiniam metrui sauso dirvožemio

> 🇺🇸 Amerikiečiai šiuos dydžius dėl matavimo vienetų nuoseklumo gali matuoti svarais, o ne kilogramais, arba kubinėmis pėdomis, o ne kubiniais metrais.

Dirvožemio drėgmės jutikliai matuoja elektrinę varžą arba talpą – šie dydžiai kinta ne tik priklausomai nuo dirvožemio drėgmės, bet ir nuo dirvožemio tipo, nes jo sudedamosios dalys gali pakeisti elektrines savybes. Idealiu atveju jutikliai turėtų būti kalibruojami, t. y. paimami jutiklio rodmenys ir palyginami su matavimais, gautais taikant moksliškesnį metodą. Pavyzdžiui, laboratorija gali apskaičiuoti gravimetrinį dirvožemio drėgmės kiekį, naudodama konkretaus lauko mėginius, paimtus kelis kartus per metus, o šie skaičiai gali būti naudojami jutikliui kalibruoti, susiejant jutiklio rodmenis su gravimetriniu dirvožemio drėgmės kiekiu.

![Įtampos ir dirvožemio drėgmės kiekio grafikas](../../../../../translated_images/lt/soil-moisture-to-voltage.df86d80cda158700.webp)

Aukščiau pateiktame grafike parodyta, kaip kalibruoti jutiklį. Įtampa užfiksuojama dirvožemio mėginyje, kuris vėliau laboratorijoje matuojamas palyginant drėgno ir sauso mėginio svorį (pirmiausia pasveriant drėgną, tada išdžiovinant orkaitėje ir pasveriant sausą mėginį). Gavus kelis rodmenis, juos galima pažymėti grafike ir pritaikyti taškams tiesę. Šią tiesę vėliau galima naudoti IoT įrenginio dirvožemio drėgmės jutiklio rodmenims paversti tikraisiais dirvožemio drėgmės matavimais.

💁 Rezistyviniuose dirvožemio drėgmės jutikliuose įtampa didėja didėjant dirvožemio drėgmei. Talpiniuose dirvožemio drėgmės jutikliuose įtampa mažėja didėjant dirvožemio drėgmei, todėl jų grafikai leistųsi žemyn, o ne kiltų aukštyn.

![Iš grafiko interpoliuota dirvožemio drėgmės reikšmė](../../../../../translated_images/lt/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Aukščiau pateiktame grafike rodomas dirvožemio drėgmės jutiklio įtampos rodmuo; pagal jį ir grafiko tiesę galima apskaičiuoti tikrąją dirvožemio drėgmę.

Taikant šį metodą ūkininkui tereikia atlikti kelis laboratorinius lauko matavimus, o tuomet dirvožemio drėgmei matuoti galima naudoti IoT įrenginius – taip matavimams atlikti reikalingas laikas gerokai sutrumpėja.

---

## 🚀 Iššūkis

Rezistyviniai ir talpiniai dirvožemio drėgmės jutikliai turi nemažai skirtumų. Kokie tai skirtumai ir kuris tipas (jei kuris nors) ūkininkui būtų geriausias? Ar atsakymas keičiasi besivystančiose ir išsivysčiusiose šalyse?

## Paskaitos pabaigos testas

[Paskaitos pabaigos testas](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Apžvalga ir savarankiškas mokymasis

Susipažinkite su jutiklių ir vykdiklių naudojama aparatine įranga bei protokolais:

* [„Wikipedia“ puslapis apie GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [„Wikipedia“ puslapis apie UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [„Wikipedia“ puslapis apie SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [„Wikipedia“ puslapis apie I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [„Wikipedia“ puslapis apie „Zigbee“](https://wikipedia.org/wiki/Zigbee)

## Užduotis

[Sukalibruokite savo jutiklį](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->