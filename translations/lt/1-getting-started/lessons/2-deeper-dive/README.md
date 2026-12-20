# Gilesnis žvilgsnis į daiktų internetą

![Šios pamokos apžvalga eskizu](../../../../../translated_images/lt/lesson-2.324b0580d620c25e.webp)

> Eskizą sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę versiją.

Ši pamoka buvo dėstoma kaip [Hello IoT serijos dalis](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) iš [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pamoka buvo pateikta dviejuose vaizdo įrašuose: vienos valandos pamokoje ir vienos valandos konsultacijoje, kurioje išsamiau aptartos kai kurios pamokos dalys ir atsakyta į klausimus.

[![2 pamoka: Gilesnis žvilgsnis į daiktų internetą](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![2 pamoka: Gilesnis žvilgsnis į daiktų internetą – konsultacija](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Spustelėkite viršuje esančius vaizdus, kad peržiūrėtumėte vaizdo įrašus

## Pasiruošimo pamokai testas

[Pasiruošimo pamokai testas](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Įvadas

Šioje pamokoje išsamiau aptarsime kai kurias praėjusioje pamokoje nagrinėtas sąvokas.

Šioje pamokoje aptarsime:

* [Daiktų interneto programos komponentus](#components-of-an-iot-application)
* [Išsamiau apie mikrovaldiklius](#deeper-dive-into-microcontrollers)
* [Išsamiau apie vienos plokštės kompiuterius](#deeper-dive-into-single-board-computers)

## Daiktų interneto programos komponentai

Du daiktų interneto programos komponentai yra *internetas* ir *daiktas*. Pažvelkime į šiuos du komponentus šiek tiek išsamiau.

### Daiktas

![Raspberry Pi 4](../../../../../translated_images/lt/raspberry-pi-4.fd4590d308c3d456.webp)

„ **daikto“** dalis IoT programoje reiškia įrenginį, galintį sąveikauti su fiziniu pasauliu. Šie įrenginiai paprastai yra maži, nebrangūs kompiuteriai, veikiantys nedideliu greičiu ir naudojantys mažai energijos, pavyzdžiui, paprasti mikrovaldikliai, turintys kilobaitus RAM (o ne gigabaitus, kaip kompiuteris) veikiantys vos kelių šimtų megahercų dažniu (o ne gigahercų dažniu, kaip kompiuteris), tačiau kartais naudojantys tiek mažai energijos, kad gali veikti baterijomis savaites, mėnesius ar net metus.

Šie įrenginiai sąveikauja su fiziniu pasauliu: renka duomenis iš aplinkos naudodami jutiklius arba valdo išvestis ar vykdiklius, kad atliktų fizinius pakeitimus. Tipinis pavyzdys – išmanusis termostatas: įrenginys, turintis temperatūros jutiklį, priemonę norimai temperatūrai nustatyti, pavyzdžiui, ratuką ar jutiklinį ekraną, ir jungtį su šildymo arba vėsinimo sistema, kurią galima įjungti, kai nustatyta temperatūra neatitinka norimos. Temperatūros jutiklis aptinka, kad kambaryje per šalta, o vykdiklis įjungia šildymą.

![Diagrama, kurioje temperatūros jutiklis ir ratukas yra IoT įrenginio įvestys, o šildytuvo valdymas – išvestis](../../../../../translated_images/lt/basic-thermostat.a923217fd1f37e5a.webp)

IoT įrenginiais gali būti labai įvairūs daiktai – nuo specializuotos įrangos, kuri matuoja vieną dalyką, iki universalių įrenginių, netgi jūsų išmaniojo telefono! Išmanusis telefonas gali naudoti jutiklius aplinkiniam pasauliui aptikti, o vykdiklius – sąveikauti su juo. Pavyzdžiui, GPS jutikliu nustatyti jūsų buvimo vietą, o garsiakalbiu pateikti navigacijos nurodymus, kaip pasiekti kelionės tikslą.

✅ Pagalvokite apie kitas aplink esančias sistemas, kurios nuskaito jutiklio duomenis ir pagal juos priima sprendimus. Pavyzdžiui, orkaitės termostatas. Ar galite sugalvoti daugiau pavyzdžių?

### Internetas

„ **interneto“** pusę sudaro programos, prie kurių IoT įrenginys gali prisijungti, kad siųstų ir gautų duomenis, taip pat kitos programos, galinčios apdoroti IoT įrenginio duomenis ir padėti nuspręsti, kokias užklausas siųsti į IoT įrenginių vykdiklius.

Tipinė sąranka galėtų būti tokia: IoT įrenginys prisijungia prie kokios nors debesijos paslaugos, kuri rūpinasi tokiais dalykais kaip saugumas, priima pranešimus iš IoT įrenginio ir siunčia jam pranešimus. Tada ši debesijos paslauga prisijungia prie kitų programų, kurios gali apdoroti arba saugoti jutiklių duomenis ar naudoti juos kartu su duomenimis iš kitų sistemų, kad priimtų sprendimus.

Įrenginiai taip pat ne visada tiesiogiai prisijungia prie interneto per Wi-Fi ar laidinį ryšį. Kai kurie įrenginiai naudoja tinklinį ryšį, kad galėtų bendrauti tarpusavyje tokiomis technologijomis kaip Bluetooth, o prie interneto jungiasi per šakotuvą.

Išmaniojo termostato pavyzdžiu: termostatas per namų Wi-Fi prisijungtų prie debesijoje veikiančios paslaugos. Jis siųstų temperatūros duomenis šiai debesijos paslaugai, o ši įrašytų juos į kokią nors duomenų bazę, kad būsto savininkas galėtų telefono programėlėje peržiūrėti esamą ir ankstesnę temperatūrą. Kita debesijos paslauga žinotų, kokios temperatūros pageidauja būsto savininkas, ir per debesijos paslaugą siųstų pranešimus IoT įrenginiui, nurodydama įjungti arba išjungti šildymo sistemą.

![Diagrama, kurioje temperatūros jutiklis ir ratukas yra IoT įrenginio įvestys; IoT įrenginys abipusiu ryšiu susietas su debesija, o ši – su telefonu; IoT įrenginio išvestis yra šildytuvo valdymas](../../../../../translated_images/lt/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Dar išmanesnė sistema galėtų naudoti debesijoje veikiantį DI ir duomenis iš kitų jutiklių, prijungtų prie kitų IoT įrenginių, pavyzdžiui, užimtumo jutiklių, nustatančių, kurie kambariai naudojami. Ji taip pat galėtų atsižvelgti į orų duomenis ir net jūsų kalendorių, kad išmaniai nustatytų temperatūrą. Pavyzdžiui, jei kalendoriuje matytų, kad atostogaujate, ji galėtų išjungti šildymą arba išmokti, kuriuos kambarius naudojate, ir pagal tai kiekviename kambaryje šildymą valdyti atskirai, laikui bėgant vis tiksliau.

![Diagrama, kurioje keli temperatūros jutikliai ir ratukas yra IoT įrenginio įvestys; IoT įrenginys abipusiu ryšiu susietas su debesija, o ši – su telefonu, kalendoriumi ir orų paslauga; IoT įrenginio išvestis yra šildytuvo valdymas](../../../../../translated_images/lt/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Kokie kiti duomenys galėtų padėti išmaniau valdyti prie interneto prijungtą termostatą?

### IoT įrenginiai tinklo paribyje

Nors IoT raidė I reiškia internetą, šie įrenginiai neprivalo prie jo jungtis. Kai kuriais atvejais įrenginiai gali jungtis prie „paribio“ įrenginių – šliuzų, veikiančių jūsų vietiniame tinkle, todėl duomenis galima apdoroti nesiunčiant užklausos internetu. Tai gali būti greičiau, kai turite daug duomenų arba lėtą interneto ryšį; taip pat galima dirbti neprisijungus, kai interneto ryšys neįmanomas, pavyzdžiui, laive arba nelaimės vietoje teikiant humanitarinę pagalbą, ir užtikrinti duomenų privatumą. Kai kuriuose įrenginiuose yra apdorojimo kodas, sukurtas naudojant debesijos įrankius, bet vykdomas vietoje, kad duomenys būtų renkami ir į juos reaguojama nepriimant sprendimų per interneto ryšį.

Vienas iš pavyzdžių – išmaniųjų namų įrenginys, pavyzdžiui, Apple HomePod, Amazon Alexa ar Google Home. Jis klausosi jūsų balso naudodamas debesijoje apmokytus DI modelius, bet veikia vietoje, pačiame įrenginyje. Tokie įrenginiai „pabunda“, kai ištariamas tam tikras žodis ar frazė, ir tik tada siunčia jūsų kalbą internetu apdoroti. Įrenginys nustoja siųsti kalbą tinkamu metu, pavyzdžiui, aptikęs pauzę. Viskas, ką pasakote prieš pažadindami įrenginį pažadinimo žodžiu, ir viskas, ką pasakote įrenginiui nustojus klausytis, jo tiekėjui internetu nesiunčiama, todėl lieka privatu.

✅ Pagalvokite apie kitas situacijas, kuriose svarbus privatumas ir duomenis geriau apdoroti tinklo paribyje, o ne debesijoje. Užuomina: pagalvokite apie IoT įrenginius su kameromis ar kitais vaizdo fiksavimo įrenginiais.

### IoT saugumas

Naudojant bet kokį interneto ryšį svarbu atsižvelgti į saugumą. Yra senas juokelis, kad S raidė IoT santrumpoje reiškia saugumą (angl. security) – bet IoT santrumpoje raidės S nėra, vadinasi, tai nesaugu.

IoT įrenginiai jungiasi prie debesijos paslaugos, todėl jų saugumas priklauso nuo šios paslaugos saugumo. Jei prie debesijos paslaugos gali jungtis bet kuris įrenginys, gali būti siunčiami kenkėjiški duomenys arba vykdomos virusų atakos. Tai gali turėti labai realių pasekmių, nes IoT įrenginiai sąveikauja su kitais įrenginiais ir juos valdo. Pavyzdžiui, [Stuxnet kirminas](https://wikipedia.org/wiki/Stuxnet) manipuliavo centrifugų vožtuvais ir jas sugadino. Įsilaužėliai taip pat pasinaudojo [silpna apsauga, kad pasiektų kūdikių stebėjimo kameras](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) ir kitus namų stebėjimo įrenginius.

> 💁 Kartais IoT įrenginiai ir tinklo paribio įrenginiai veikia tinkle, visiškai atskirtame nuo interneto, kad duomenys išliktų privatūs ir saugūs. Tai vadinama [fiziniu tinklo atskyrimu](https://wikipedia.org/wiki/Air_gap_(networking)).

## Išsamiau apie mikrovaldiklius

Praėjusioje pamokoje pristatėme mikrovaldiklius. Dabar panagrinėkime juos išsamiau.

### CPU

CPU yra mikrovaldiklio „smegenys“. Tai procesorius, kuris vykdo jūsų kodą ir gali siųsti duomenis į bet kurį prijungtą įrenginį bei gauti iš jo duomenis. CPU gali turėti vieną ar daugiau branduolių – iš esmės vieną ar daugiau CPU, galinčių kartu vykdyti jūsų kodą.

CPU veikimą sinchronizuoja laikrodis, tiksintis milijonus ar milijardus kartų per sekundę. Kiekvienas tiktelėjimas, arba ciklas, sinchronizuoja CPU veiksmus. Per kiekvieną tiktelėjimą CPU gali įvykdyti programos komandą, pavyzdžiui, gauti duomenis iš išorinio įrenginio arba atlikti matematinį skaičiavimą. Šis reguliarus ciklas leidžia atlikti visus veiksmus prieš apdorojant kitą komandą.

Kuo greitesnis laikrodžio ciklas, tuo daugiau komandų galima apdoroti per sekundę, taigi tuo greitesnis CPU. CPU greitis matuojamas [hercais (Hz)](https://wikipedia.org/wiki/Hertz), standartiniu vienetu, kur 1 Hz reiškia vieną ciklą arba laikrodžio tiktelėjimą per sekundę.

> 🎓 CPU greitis dažnai nurodomas MHz arba GHz. 1 MHz yra 1 milijonas Hz, o 1 GHz – 1 milijardas Hz.

> 💁 CPU programos vykdomos naudojant [komandų išrinkimo, dekodavimo ir vykdymo ciklą](https://wikipedia.org/wiki/Instruction_cycle). Per kiekvieną laikrodžio tiktelėjimą CPU iš atminties išrenka kitą komandą, ją dekoduoja ir įvykdo, pavyzdžiui, naudodamas aritmetinį loginį įtaisą (ALU) dviem skaičiams sudėti. Kai kurioms komandoms įvykdyti reikia kelių tiktelėjimų, todėl kitas ciklas prasidės tik po to tiktelėjimo, kuriuo komanda bus užbaigta.

![Komandų išrinkimo, dekodavimo ir vykdymo ciklai: komanda išrenkama iš RAM saugomos programos, tada CPU ją dekoduoja ir įvykdo](../../../../../translated_images/lt/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrovaldiklių laikrodžio dažnis daug mažesnis nei stalinių ar nešiojamųjų kompiuterių ir net daugumos išmaniųjų telefonų. Pavyzdžiui, Wio Terminal CPU veikia 120 MHz dažniu, tai yra 120 000 000 ciklų per sekundę.

✅ Vidutinis PC arba Mac turi kelių branduolių CPU, veikiantį kelių gigahercų dažniu, todėl laikrodis tiksi milijardus kartų per sekundę. Išsiaiškinkite savo kompiuterio laikrodžio dažnį ir palyginkite, kiek kartų jis didesnis nei Wio Terminal.

Kiekvienas laikrodžio ciklas naudoja energiją ir išskiria šilumą. Kuo dažniau tiksi laikrodis, tuo daugiau energijos sunaudojama ir tuo daugiau šilumos išsiskiria. PC turi radiatorius ir ventiliatorius šilumai pašalinti, kitaip jie perkaistų ir išsijungtų per kelias sekundes. Mikrovaldikliai dažnai neturi nei radiatorių, nei ventiliatorių, nes jie veikia daug vėsiau, taigi ir lėčiau. PC maitinami iš elektros tinklo arba didelių baterijų, kurios veikia kelias valandas, o mikrovaldikliai gali veikti dienas, mėnesius ar net metus naudodami mažas baterijas. Mikrovaldikliai taip pat gali turėti skirtingu greičiu veikiančius branduolius: esant mažai CPU apkrovai, jie persijungia į lėtesnius, mažai energijos naudojančius branduolius, kad sumažintų energijos sąnaudas.

> 💁 Kai kuriuose PC ir Mac kompiuteriuose taip pat naudojami ir galingi, greiti, ir lėtesni, mažiau energijos naudojantys branduoliai, tarp kurių persijungiama siekiant taupyti bateriją. Pavyzdžiui, naujausiuose Apple nešiojamuosiuose kompiuteriuose esantis M1 lustas gali persijungti tarp 4 našumo branduolių ir 4 efektyviųjų branduolių, kad pagal vykdomą užduotį optimizuotų baterijos veikimo trukmę arba greitį.

✅ Šiek tiek pasidomėkite: paskaitykite apie CPU [Wikipedia straipsnyje apie CPU](https://wikipedia.org/wiki/Central_processing_unit)

#### Užduotis

Išnagrinėkite Wio Terminal.

Jei šiose pamokose naudojate Wio Terminal, pabandykite surasti CPU. Raskite *aparatinės įrangos apžvalgos* skiltį [Wio Terminal produkto puslapyje](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) , kurioje pateikta vidinių komponentų nuotrauka, ir pabandykite pro permatomą galinį dangtelį surasti CPU.

### Atmintis

Mikrovaldikliai paprastai turi dviejų tipų atmintį: programų atmintį ir tiesioginės kreipties atmintį (RAM).

Programų atmintis yra nekintamoji, o tai reiškia, kad joje įrašyti duomenys išlieka net tada, kai įrenginys negauna maitinimo. Šioje atmintyje saugomas jūsų programos kodas.

RAM – tai atmintis, kurią programa naudoja veikdama. Joje saugomi jūsų programos paskirti kintamieji ir iš periferinių įrenginių surinkti duomenys. RAM yra kintamoji: nutrūkus maitinimui jos turinys prarandamas, todėl programa iš esmės nustatoma iš naujo.

> 🎓 Programų atmintyje saugomas jūsų kodas, kuris išlieka ir nutrūkus maitinimui.

> 🎓 RAM naudojama programai vykdyti ir nutrūkus maitinimui išvaloma.

Kaip ir procesorius, mikrovaldiklio atmintis yra keliais dydžio laipsniais mažesnė nei asmeninio kompiuterio ar „Mac“. Įprastame asmeniniame kompiuteryje gali būti 8 gigabaitai (GB) operatyviosios atminties arba 8 000 000 000 baitų; kiekviename baite telpa viena raidė arba skaičius nuo 0 iki 255. Mikrovaldiklyje gali būti tik keli kilobaitai (KB) operatyviosios atminties, o kilobaitą sudaro 1 000 baitų. Anksčiau minėtame „Wio Terminal“ yra 192 KB operatyviosios atminties, arba 192 000 baitų – daugiau nei 40 000 kartų mažiau nei vidutiniame asmeniniame kompiuteryje!

Toliau pateiktoje diagramoje parodytas santykinis 192 KB ir 8 GB dydžių skirtumas – mažas taškas centre žymi 192 KB.

![192 KB ir 8 GB palyginimas – pastarasis daugiau nei 40 000 kartų didesnis](../../../../../translated_images/lt/ram-comparison.6beb73541b42ac6f.webp)

Programoms skirta atmintis taip pat mažesnė nei asmeniniame kompiuteryje. Įprastame asmeniniame kompiuteryje programoms saugoti gali būti 500 GB standusis diskas, o mikrovaldiklyje gali būti tik keli kilobaitai ar galbūt keli megabaitai (MB) atminties (1 MB yra 1 000 KB arba 1 000 000 baitų). „Wio Terminal“ turi 4 MB programų atminties.

✅ Šiek tiek pasidomėkite: kiek operatyviosios atminties ir saugyklos vietos turi kompiuteris, kuriuo skaitote šį tekstą? Kaip tai palyginama su mikrovaldikliu?

### Įvestis/Išvestis

Mikrovaldikliams reikia įvesties ir išvesties (Į/Iš) jungčių, kad būtų galima nuskaityti duomenis iš jutiklių ir siųsti valdymo signalus vykdikliams. Paprastai juose yra keletas bendrosios paskirties įvesties/išvesties (GPIO) kontaktų. Programiškai šiuos kontaktus galima sukonfigūruoti kaip įvesties (tai yra, jie priima signalą), arba išvesties (jie siunčia signalą).

🧠⬅️ Įvesties kontaktai naudojami jutiklių reikšmėms nuskaityti

🧠➡️ Išvesties kontaktai siunčia komandas vykdikliams

✅ Daugiau apie tai sužinosite kitoje pamokoje.

#### Užduotis

Išsamiau susipažinkite su „Wio Terminal“.

Jei šioms pamokoms naudojate „Wio Terminal“, suraskite GPIO kontaktus. Peržiūrėkite *kontaktų išdėstymo diagramą* „ [Wio Terminal“ produkto puslapio](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) skyriuje ir sužinokite, kurie yra kurie kontaktai. „Wio Terminal“ komplekte yra lipdukas, kurį galima priklijuoti galinėje pusėje ir kuriame nurodyti kontaktų numeriai, tad priklijuokite jį dabar, jei dar to nepadarėte.

### Fizinis dydis

Mikrovaldikliai paprastai yra maži; mažiausias iš jų, [„Freescale Kinetis KL03“ mikrovaldiklis, telpa golfo kamuoliuko įduboje](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Vien procesorius asmeniniame kompiuteryje gali būti 40 mm x 40 mm dydžio, neskaitant radiatorių ir ventiliatorių, reikalingų tam, kad procesorius galėtų veikti ilgiau nei kelias sekundes neperkaistamas. Taigi jis yra gerokai didesnis už visą mikrovaldiklį. „Wio Terminal“ kūrimo rinkinys su mikrovaldikliu, korpusu, ekranu ir įvairiomis jungtimis bei komponentais nėra daug didesnis už pliką „Intel i9“ procesorių ir yra gerokai mažesnis už procesorių su radiatoriumi ir ventiliatoriumi!

| Įrenginys                          | Dydis                  |
| ------------------------------- | --------------------- |
| „Freescale Kinetis KL03“          | 1,6 mm x 2 mm x 1 mm     |
| „Wio Terminal“                    | 72 mm x 57 mm x 12 mm    |
| „Intel i9“ procesorius, radiatorius ir ventiliatorius | 136 mm x 145 mm x 103 mm |

### Programinės įrangos karkasai ir operacinės sistemos

Dėl mažo greičio ir nedidelės atminties mikrovaldikliuose neveikia operacinė sistema (OS) įprasta šio termino prasme, kaip asmeniniuose kompiuteriuose. Operacinei sistemai, kuri leidžia veikti jūsų kompiuteriui („Windows“, „Linux“ arba „macOS“) reikia daug atminties ir skaičiavimo galios, kad būtų vykdomos užduotys, kurios mikrovaldikliui visiškai nereikalingos. Atminkite, kad mikrovaldikliai paprastai programuojami vienai ar kelioms labai konkrečioms užduotims atlikti, kitaip nei bendrosios paskirties kompiuteriai, pavyzdžiui, asmeniniai kompiuteriai ar „Mac“, kuriuose turi veikti naudotojo sąsaja, būti galima klausytis muzikos ar žiūrėti filmus, naudotis dokumentų ar kodo rašymo įrankiais, žaisti žaidimus ar naršyti internete.

Norint programuoti mikrovaldiklį be operacinės sistemos, reikia tam tikrų įrankių, kurie leistų parengti kodą taip, kad mikrovaldiklis galėtų jį vykdyti, naudojant API, galinčias sąveikauti su įvairiais išoriniais įrenginiais. Kiekvienas mikrovaldiklis yra skirtingas, todėl gamintojai paprastai palaiko standartinius programinės įrangos karkasus. Jie leidžia vadovautis standartiniu „receptu“, kad sukurtumėte kodą ir paleistumėte jį bet kuriame tą karkasą palaikančiame mikrovaldiklyje.

Mikrovaldiklius galima programuoti ir naudojant operacinę sistemą – dažnai vadinamą realaus laiko operacine sistema (RTOS), nes tokios sistemos sukurtos duomenims į išorinius įrenginius ir iš jų perduoti realiuoju laiku. Šios operacinės sistemos yra labai lengvos ir turi tokių funkcijų kaip:

* Daugiagijis apdorojimas, leidžiantis kodui vienu metu vykdyti daugiau nei vieną kodo bloką – keliuose branduoliuose arba paeiliui viename branduolyje
* Tinklo funkcijos, leidžiančios saugiai bendrauti internetu
* Grafinės naudotojo sąsajos (GUI) komponentai, skirti naudotojo sąsajoms kurti (UI) įrenginiuose su ekranais.

✅ Pasidomėkite keliomis RTOS: [„Azure RTOS“](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [„FreeRTOS“](https://www.freertos.org), [„Zephyr“](https://www.zephyrproject.org)

#### „Arduino“

![„Arduino“ logotipas](../../../../../images/arduino-logo.svg)

[„Arduino“](https://www.arduino.cc) tikriausiai yra populiariausias mikrovaldiklių programinės įrangos karkasas, ypač tarp mokinių, mėgėjų ir kūrėjų. „Arduino“ yra atvirojo kodo elektronikos platforma, apjungianti programinę ir aparatinę įrangą. Galite įsigyti „Arduino“ suderinamų plokščių iš pačios „Arduino“ arba kitų gamintojų, o tada programuoti naudodami „Arduino“ karkasą.

„Arduino“ plokštės programuojamos C arba C++ kalbomis. Naudojant C/C++ kalba kodą galima sukompiliuoti į labai mažą programą, kuri veikia greitai – tai būtina ribotų išteklių įrenginyje, pavyzdžiui, mikrovaldiklyje. Pagrindinė „Arduino“ programos dalis vadinama eskizu ir yra C/C++ kodas su 2 funkcijomis – `setup` ir `loop`. Paleidus plokštę, „Arduino“ karkaso kodas vieną kartą vykdys `setup` funkciją, o tada vėl ir vėl vykdys `loop` funkciją, kartodamas ją tol, kol bus išjungtas maitinimas.

Sąrankos kodą rašytumėte `setup` funkcijoje, pavyzdžiui, prisijungimo prie „Wi-Fi“ ir debesijos paslaugų arba įvesties ir išvesties kontaktų inicializavimo kodą. Ciklo kode būtų apdorojimo kodas, pavyzdžiui, jutiklio duomenų nuskaitymas ir reikšmės siuntimas į debesiją. Paprastai kiekviename cikle įterpiama pauzė. Pavyzdžiui, jei jutiklio duomenis norite siųsti tik kas 10 sekundžių, ciklo pabaigoje pridėtumėte 10 sekundžių pauzę, kad mikrovaldiklis galėtų užmigti ir taupyti energiją, o po 10 sekundžių vėl vykdytų ciklą.

![„Arduino“ eskizas: pirmiausia vykdoma setup, tada loop vykdoma pakartotinai](../../../../../translated_images/lt/arduino-sketch.79590cb837ff7a7c.webp)

✅ Ši programos architektūra vadinama *įvykių ciklu* arba *pranešimų ciklu*. Daugelis programų tai naudoja viduje; tai įprastas daugumos darbalaukio programų, veikiančių tokiose operacinėse sistemose kaip „Windows“, „macOS“ ar „Linux“, veikimo principas. Jis `loop` klausosi pranešimų iš naudotojo sąsajos komponentų, pavyzdžiui, mygtukų, arba įrenginių, pavyzdžiui, klaviatūros, ir į juos reaguoja. Daugiau apie tai galite paskaityti šiame [straipsnyje apie įvykių ciklą](https://wikipedia.org/wiki/Event_loop).

„Arduino“ turi standartines bibliotekas, skirtas sąveikai su mikrovaldikliais ir Į/Iš kontaktais; jų įgyvendinimas viduje skiriasi, kad jos veiktų su įvairiais mikrovaldikliais. Pavyzdžiui, [`delay` funkcija](https://www.arduino.cc/reference/en/language/functions/time/delay/) pristabdo programą nurodytam laikotarpiui, o [`digitalRead` funkcija](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) nuskaito nurodyto kontakto reikšmę `HIGH` arba `LOW` išvestį, nepriklausomai nuo to, kurioje plokštėje vykdomas kodas. Šios standartinės bibliotekos leidžia vienai plokštei parašytą „Arduino“ kodą iš naujo sukompiliuoti ir paleisti bet kurioje kitoje „Arduino“ plokštėje, jei tik kontaktai sutampa ir plokštės palaiko tas pačias funkcijas.

Egzistuoja didelė trečiųjų šalių „Arduino“ bibliotekų ekosistema, leidžianti „Arduino“ projektuose pridėti papildomų funkcijų, pavyzdžiui, naudoti jutiklius ir vykdiklius arba prisijungti prie debesijos daiktų interneto paslaugų.

##### Užduotis

Išsamiau susipažinkite su „Wio Terminal“.

Jei šioms pamokoms naudojate „Wio Terminal“, dar kartą peržiūrėkite praėjusioje pamokoje parašytą kodą. Suraskite `setup` ir `loop` funkciją. Stebėkite nuosekliojo prievado išvestį ir patikrinkite, ar ciklo funkcija kviečiama pakartotinai. Pabandykite pridėti kodą į `setup` funkciją, kad būtų rašoma į nuoseklųjį prievadą, ir įsitikinkite, kad šis kodas iškviečiamas tik vieną kartą kiekvieną kartą paleidus įrenginį iš naujo. Iš naujo paleiskite įrenginį šone esančiu maitinimo jungikliu ir įsitikinkite, kad kodas iškviečiamas kaskart įrenginiui paleidžiant iš naujo.

## Išsamiau apie vienplokščius kompiuterius

Praėjusioje pamokoje pristatėme vienplokščius kompiuterius. Dabar panagrinėkime juos išsamiau.

### „Raspberry Pi“

![„Raspberry Pi“ logotipas](../../../../../translated_images/lt/raspberry-pi-logo.4efaa16605cee054.webp)

„ [Raspberry Pi Foundation](https://www.raspberrypi.org) yra 2009 m. Jungtinėje Karalystėje įsteigta labdaros organizacija, kurios tikslas – skatinti informatikos mokymąsi, ypač mokyklose. Vykdydama šią misiją, ji sukūrė vienplokštį kompiuterį, pavadintą „Raspberry Pi“. Šiuo metu siūlomi 3 variantai: standartinio dydžio modelis, mažesnis „Pi Zero“ ir skaičiavimo modulis, kurį galima integruoti į galutinį daiktų interneto įrenginį.

![„Raspberry Pi 4“](../../../../../translated_images/lt/raspberry-pi-4.fd4590d308c3d456.webp)

Naujausias standartinio dydžio „Raspberry Pi“ modelis yra „Raspberry Pi 4B“. Jame yra keturių branduolių (4 branduolių) 1,5 GHz dažniu veikiantis procesorius, 2, 4 arba 8 GB operatyviosios atminties, gigabitinis eternetas, „Wi-Fi“, 2 HDMI prievadai, palaikantys 4K ekranus, garso ir sudėtinio vaizdo išvesties prievadas, USB prievadai (2 USB 2.0, 2 USB 3.0), 40 GPIO kontaktų, kameros jungtis, skirta „Raspberry Pi“ kameros moduliui, ir SD kortelės lizdas. Visa tai telpa 88 mm x 58 mm x 19,5 mm plokštėje, maitinamoje 3 A USB-C maitinimo šaltiniu. Kaina prasideda nuo US$35 – tai gerokai pigiau nei asmeninis kompiuteris ar „Mac“.

> 💁 Taip pat yra „Pi400“ – universalus kompiuteris su „Pi4“, įtaisytu klaviatūroje.

![„Raspberry Pi Zero“](../../../../../translated_images/lt/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

„Pi Zero“ yra gerokai mažesnis ir naudoja mažiau energijos. Jame yra vieno branduolio 1 GHz procesorius, 512 MB operatyviosios atminties, „Wi-Fi“ („Zero W“ modelyje), vienas HDMI prievadas, „micro-USB“ prievadas, 40 GPIO kontaktų, kameros jungtis, skirta „Raspberry Pi“ kameros moduliui, ir SD kortelės lizdas. Jo matmenys – 65 mm x 30 mm x 5 mm, o energijos jis naudoja labai mažai. „Zero“ kainuoja US$5, o „Wi-Fi“ turintis W modelis – US$10.

> 🎓 Abiejų šių įrenginių procesoriai yra ARM, o ne „Intel“/ar AMD x86 arba x64 procesoriai, kuriuos rasite daugumoje asmeninių kompiuterių ir „Mac“. Jie panašūs į procesorius, naudojamus kai kuriuose mikrovaldikliuose ir beveik visuose mobiliuosiuose telefonuose, „Microsoft Surface X“ bei naujuose „Apple Mac“ kompiuteriuose su „Apple Silicon“ procesoriais.

Visuose „Raspberry Pi“ variantuose veikia „Debian Linux“ pagrindu sukurta operacinė sistema „Raspberry Pi OS“. Galima rinktis supaprastintą versiją be darbalaukio aplinkos, idealiai tinkančią „headless“ projektams, kuriems nereikia ekrano, arba pilną versiją su darbalaukio aplinka, žiniatinklio naršykle, biuro programomis, programavimo įrankiais ir žaidimais. Kadangi ši OS yra „Debian Linux“ versija, galite įdiegti bet kurią „Debian“ veikiančią programą ar įrankį, sukurtą „Pi“ viduje esančiam ARM procesoriui.

#### Užduotis

Išsamiau susipažinkite su „Raspberry Pi“.

Jei šioms pamokoms naudojate „Raspberry Pi“, pasidomėkite įvairiais plokštės aparatinės įrangos komponentais.

* Informacijos apie naudojamus procesorius rasite [„Raspberry Pi“ aparatinės įrangos dokumentacijos puslapyje](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Pasidomėkite, koks procesorius naudojamas jūsų „Pi“.
* Suraskite GPIO kontaktus. Daugiau apie juos skaitykite [„Raspberry Pi“ GPIO dokumentacijoje](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Naudodamiesi [GPIO kontaktų naudojimo vadovu](https://www.raspberrypi.org/documentation/usage/gpio/README.md) nustatykite, kokie yra skirtingi jūsų „Pi“ kontaktai.

### Vienplokščių kompiuterių programavimas

Vienplokščiai kompiuteriai yra visaverčiai kompiuteriai su pilna operacine sistema. Todėl juos galima programuoti įvairiomis kalbomis, naudojant daugybę karkasų ir įrankių, kitaip nei mikrovaldiklius, kuriems reikia tokių karkasų kaip „Arduino“ palaikymo konkrečiai plokštei. Dauguma programavimo kalbų turi bibliotekas, leidžiančias pasiekti GPIO kontaktus ir siųsti duomenis iš jutiklių bei vykdiklių arba juos gauti.

✅ Kokias programavimo kalbas mokate? Ar jos palaikomos „Linux“ sistemoje?

Dažniausiai „Raspberry Pi“ skirtos daiktų interneto programos kuriamos „Python“ kalba. Egzistuoja didžiulė „Pi“ skirtos aparatinės įrangos ekosistema, ir beveik visa ši įranga turi reikiamą kodą, kad ją būtų galima naudoti kaip „Python“ bibliotekas. Kai kurios ekosistemos pagrįstos vadinamosiomis „hat“ plokštėmis – jos taip pavadintos todėl, kad uždedamos ant „Pi“ tarsi skrybėlė ir didele jungtimi jungiamos prie 40 GPIO kontaktų. Šios plokštės suteikia papildomų galimybių, pavyzdžiui, prijungti ekranus, jutiklius, nuotoliniu būdu valdomus automobilius arba adapterius, prie kurių galima jungti jutiklius standartizuotais kabeliais

### Vienplokščių kompiuterių naudojimas profesionaliuose daiktų interneto projektuose

Vienplokščiai kompiuteriai naudojami profesionaliems daiktų interneto diegimams, ne vien kaip kūrėjų rinkiniai. Jie gali būti galinga priemonė aparatinei įrangai valdyti ir sudėtingoms užduotims, pavyzdžiui, mašininio mokymosi modeliams vykdyti. Pavyzdžiui, yra [Raspberry Pi 4 skaičiavimo modulis](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) kuris suteikia visą Raspberry Pi 4 galią, tačiau yra kompaktiškesnio ir pigesnio formato, be daugumos jungčių, ir skirtas įmontuoti į specialiai pritaikytą aparatinę įrangą.

---

## 🚀 Iššūkis

Praėjusios pamokos iššūkis buvo išvardyti kuo daugiau daiktų interneto įrenginių, esančių jūsų namuose, mokykloje ar darbovietėje. Ar manote, kad visi šie įrenginiai sukurti mikrovaldiklių ar vienplokščių kompiuterių pagrindu, o gal juose naudojamas abiejų derinys?

## Paskaitos pabaigos viktorina

[Paskaitos pabaigos viktorina](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Apžvalga ir savarankiškas mokymasis

* Perskaitykite [„Arduino“ darbo pradžios vadovą](https://www.arduino.cc/en/Guide/Introduction) kad daugiau sužinotumėte apie „Arduino“ platformą.
* Perskaitykite [įvadą į „Raspberry Pi 4“](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) kad daugiau sužinotumėte apie „Raspberry Pi“.
* Sužinokite daugiau apie kai kurias sąvokas ir santrumpas, aptariamas straipsnyje [„Kas per CPU, MPU, MCU ir GPU?“ žurnale „Electrical Engineering Journal“](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Naudokitės šiais vadovais ir kainomis, kurias rasite sekdami nuorodomis, pateiktomis [aparatūros vadove](../../../hardware.md) kad nuspręstumėte, kurią aparatinės įrangos platformą norite naudoti arba gal verčiau naudotumėte virtualų įrenginį.

## Užduotis

[Palyginkite mikrovaldiklius ir vienplokščius kompiuterius](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->