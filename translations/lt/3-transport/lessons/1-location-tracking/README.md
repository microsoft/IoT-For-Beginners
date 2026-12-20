# Vietos stebėjimas

![Šios pamokos apžvalga, pateikta sketchnote forma](../../../../../translated_images/lt/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę jo versiją.

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Įvadas

Pagrindinis maisto kelias nuo ūkininko iki vartotojo apima produkcijos dėžių pakrovimą į sunkvežimius, laivus, lėktuvus ar kitas komercines transporto priemones ir maisto pristatymą į reikiamą vietą – tiesiai klientui arba į centrinį paskirstymo centrą ar sandėlį, kur jis apdorojamas. Visas procesas nuo pradžios iki pabaigos – nuo ūkio iki vartotojo – vadinamas *tiekimo grandine*. Toliau pateiktame vaizdo įraše W. P. Carey verslo mokykla, priklausanti Arizonos valstijos universitetui, išsamiau aptaria tiekimo grandinės sąvoką ir jos valdymą.

[![Kas yra tiekimo grandinės valdymas? Vaizdo įrašas iš W. P. Carey verslo mokyklos, priklausančios Arizonos valstijos universitetui](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Spustelėkite aukščiau esantį vaizdą ir pažiūrėkite vaizdo įrašą

Pridėjus IoT įrenginių galima gerokai patobulinti tiekimo grandinę: lengviau valdyti prekių buvimo vietą, geriau planuoti transportavimą ir krovinių tvarkymą bei greičiau reaguoti į problemas.

Valdant transporto priemonių, pavyzdžiui, sunkvežimių, parką, pravartu žinoti kiekvienos transporto priemonės buvimo vietą bet kuriuo metu. Transporto priemonėse galima įrengti GPS jutiklius, kurie siunčia jų buvimo vietos duomenis į IoT sistemas. Taip savininkai gali tiksliai nustatyti jų vietą, peržiūrėti nuvažiuotą maršrutą ir žinoti, kada jos atvyks į paskirties vietą. Dauguma transporto priemonių važinėja už Wi-Fi aprėpties zonos ribų, todėl tokio pobūdžio duomenims siųsti naudojasi mobiliojo ryšio tinklais. Kartais GPS jutiklis būna įmontuotas į sudėtingesnį IoT įrenginį, pavyzdžiui, elektroninį važiavimo žurnalą. Šie įrenginiai fiksuoja, kiek laiko sunkvežimis važiuoja, kad būtų užtikrinta, jog vairuotojai laikosi vietos darbo valandų įstatymų.

Šioje pamokoje išmoksite stebėti transporto priemonės buvimo vietą naudojant visuotinės padėties nustatymo sistemos (GPS) jutiklį.

Šioje pamokoje aptarsime:

* [Prijungtos transporto priemonės](#connected-vehicles)
* [Geografinės koordinatės](#geospatial-coordinates)
* [Visuotinės padėties nustatymo sistemos (GPS)](#global-positioning-systems-gps)
* [GPS jutiklio duomenų skaitymas](#read-gps-sensor-data)
* [NMEA GPS duomenys](#nmea-gps-data)
* [GPS jutiklio duomenų dekodavimas](#decode-gps-sensor-data)

## Prijungtos transporto priemonės

IoT keičia prekių gabenimo būdą, sudarydama *prijungtų transporto priemonių*. parkus. Šios transporto priemonės yra prijungtos prie centrinių IT sistemų, kurioms teikia informaciją apie savo buvimo vietą ir kitų jutiklių duomenis. Prijungtų transporto priemonių parkas teikia daug privalumų:

* Buvimo vietos stebėjimas – bet kuriuo metu galima tiksliai nustatyti transporto priemonės vietą, todėl galima:

  * gauti įspėjimus, kai transporto priemonė netrukus atvyks į paskirties vietą, ir pasiruošti iškrovimui
  * rasti pavogtas transporto priemones
  * sujungti buvimo vietos ir maršruto duomenis su informacija apie eismo problemas, kad kelionės metu transporto priemonės galėtų būti nukreiptos kitu maršrutu
  * laikytis mokesčių reikalavimų. Kai kuriose šalyse transporto priemonės apmokestinamos pagal viešaisiais keliais nuvažiuotą atstumą, (pavyzdžiui, [Naujosios Zelandijos RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), todėl žinant, kada transporto priemonė važiuoja viešaisiais, o kada privačiais keliais, lengviau apskaičiuoti mokėtiną mokestį.
  * žinoti, kur siųsti techninės pagalbos brigadas, jei transporto priemonė sugenda

* Vairuotojo telemetrija – galimybė užtikrinti, kad vairuotojai laikytųsi greičio apribojimų, tinkamu greičiu įveiktų posūkius, stabdytų iš anksto ir efektyviai bei vairuotų saugiai. Prijungtose transporto priemonėse taip pat gali būti įrengtos incidentus fiksuojančios kameros. Šiuos duomenis galima susieti su draudimu ir gerai vairuojantiems vairuotojams taikyti mažesnius tarifus.

* Vairuotojų darbo valandų reikalavimų laikymasis – užtikrinimas, kad vairuotojai vairuotų tik tiek valandų, kiek leidžiama pagal įstatymus, remiantis variklio įjungimo ir išjungimo laiku.

Šiuos privalumus galima derinti – pavyzdžiui, vairuotojų darbo valandų reikalavimų laikymąsi galima sujungti su buvimo vietos stebėjimu ir nukreipti vairuotojus kitu maršrutu, jei jie negali pasiekti paskirties vietos per leidžiamą vairavimo laiką. Juos taip pat galima derinti su kitais konkrečiai transporto priemonei skirtais telemetrijos duomenimis, pavyzdžiui, iš temperatūrą kontroliuojančių sunkvežimių gaunamais temperatūros duomenimis. Taip transporto priemones galima nukreipti kitu maršrutu, jei dabartiniu maršrutu nepavyktų palaikyti reikiamos prekių temperatūros.

> 🎓 Logistika – tai prekių gabenimas iš vienos vietos į kitą, pavyzdžiui, iš ūkio į prekybos centrą per vieną ar kelis sandėlius. Ūkininkas supakuoja pomidorus į dėžes, kurios pakraunamos į sunkvežimį ir pristatomos į centrinį sandėlį. Ten jos perkraunamos į kitą sunkvežimį, kuriame gali būti įvairių rūšių produkcijos, ir gabenamos į prekybos centrą.

Pagrindinė transporto priemonių stebėjimo dalis yra GPS – jutikliai, galintys nustatyti jų vietą bet kurioje Žemės vietoje. Šioje pamokoje išmoksite naudoti GPS jutiklį, pirmiausia sužinosite, kaip apibrėžti vietą Žemėje.

## Geografinės koordinatės

Geografinės koordinatės naudojamos Žemės paviršiaus taškams apibrėžti, panašiai kaip koordinatės gali būti naudojamos pikseliui kompiuterio ekrane nubrėžti arba kryželiu siuvinėjamos drobės dygsniams išdėstyti. Tašką apibrėžia koordinačių pora. Pavyzdžiui, „Microsoft“ miestelis Redmonde, Vašingtono valstijoje, JAV, yra koordinatėse 47.6423109, -122.1390293.

### Platuma ir ilguma

Žemė yra rutulys – trimatė sfera. Todėl taškai apibrėžiami ją suskirsčius į 360 laipsnių, kaip ir apskritimai geometrijoje. Platuma nurodo laipsnių skaičių iš šiaurės į pietus, o ilguma – iš rytų į vakarus.

> 💁 Iš tikrųjų niekas nežino, kodėl apskritimai iš pradžių buvo padalyti į 360 laipsnių. Vikipedijos puslapyje apie [laipsnio (kampą) aptariamos](https://wikipedia.org/wiki/Degree_(angle)) kelios galimos priežastys.

![Platumos linijos: 90° ties Šiaurės ašigaliu, 45° pusiaukelėje tarp Šiaurės ašigalio ir pusiaujo, 0° ties pusiauju, -45° pusiaukelėje tarp pusiaujo ir Pietų ašigalio ir -90° ties Pietų ašigaliu](../../../../../translated_images/lt/latitude-lines.11d8d91dfb2014a5.webp)

Platuma matuojama linijomis, kurios juosia Žemę lygiagrečiai pusiaujui ir dalija ją į šiaurinį ir pietinį pusrutulius po 90°. Pusiaujas yra ties 0°, Šiaurės ašigalis – ties 90°, dar vadinamais 90° šiaurės platumos, o Pietų ašigalis – ties -90°, arba 90° pietų platumos.

Ilguma matuojama rytų ir vakarų kryptimis skaičiuojamais laipsniais. 0° ilgumos pradžios linija vadinama *Grinvičo dienovidiniu*, ir 1884 m. buvo apibrėžta kaip linija, einanti nuo Šiaurės ašigalio iki Pietų ašigalio per [Karališkąją observatoriją Grinviče, Anglijoje](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Ilgumos linijos nuo -180° į vakarus nuo Grinvičo dienovidinio iki 0° ties Grinvičo dienovidiniu ir 180° į rytus nuo Grinvičo dienovidinio](../../../../../translated_images/lt/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Dienovidinis yra įsivaizduojama tiesi linija, einanti nuo Šiaurės ašigalio iki Pietų ašigalio ir sudaranti pusapskritimį.

Norint išmatuoti taško ilgumą, skaičiuojama, kiek laipsnių aplink pusiaują nuo Grinvičo dienovidinio iki per tą tašką einančio dienovidinio. Ilguma kinta nuo -180°, arba 180° vakarų ilgumos, per 0° ties Grinvičo dienovidiniu iki 180°, arba 180° rytų ilgumos. 180° ir -180° žymi tą patį tašką – antimeridianą, arba 180-ąjį dienovidinį. Tai dienovidinis, esantis priešingoje Žemės pusėje nei Grinvičo dienovidinis.

> 💁 Antimeridiano nereikėtų painioti su Tarptautine datos keitimosi linija. Ji eina maždaug toje pačioje vietoje, tačiau nėra tiesi ir vingiuoja, kad prisitaikytų prie geopolitinių ribų.

✅ Pasidomėkite: pabandykite rasti savo dabartinės vietos platumą ir ilgumą.

### Laipsniai, minutės ir sekundės bei dešimtainiai laipsniai

Tradiciškai platumos ir ilgumos matavimams buvo naudojama šešiasdešimtainė, arba 60-ies, skaičiavimo sistema. Ją pirmiesiems laiko ir atstumo matavimams bei užrašams naudojo senovės babiloniečiai. Tikriausiai kasdien naudojate šešiasdešimtainę sistemą net nesusimąstydami – valandą dalijate į 60 minučių, o minutę – į 60 sekundžių.

Ilguma ir platuma matuojamos laipsniais, minutėmis ir sekundėmis; viena minutė yra/1/60 laipsnio, o viena sekundė – 1//60 minutės.

Pavyzdžiui, ties pusiauju:

* 1° platumos yra **111,3 kilometro**
* 1 platumos minutė yra 111,3/60 = **1,855 kilometro**
* 1 platumos sekundė yra 1,855/60 = **0,031 kilometro**

Minutės simbolis yra vienguba kabutė, o sekundės – dviguba. Pavyzdžiui, 2 laipsniai, 17 minučių ir 43 sekundės užrašomi taip: 2°17'43". Sekundės dalys nurodomos dešimtainiu skaičiumi, pavyzdžiui, pusė sekundės – 0°0'0.5".

Kompiuteriai nenaudoja 60-ies skaičiavimo sistemos, todėl naudojant GPS duomenis daugumoje kompiuterinių sistemų šios koordinatės pateikiamos dešimtainiais laipsniais. Pavyzdžiui, 2°17'43" yra 2.295277. Laipsnio simbolis paprastai praleidžiamas.

Taško koordinatės visada pateikiamos `latitude, longitude`, todėl ankstesniame pavyzdyje „Microsoft“ miestelio koordinatės 47.6423109,-122.117198 yra tokios:

* platuma – 47.6423109 (47.6423109 laipsnio į šiaurę nuo pusiaujo)
* ilguma – -122.1390293 (122.1390293 laipsnio į vakarus nuo Grinvičo dienovidinio).

![„Microsoft“ miestelis koordinatėse 47.6423109,-122.117198](../../../../../translated_images/lt/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Visuotinės padėties nustatymo sistemos (GPS)

GPS sistemos jūsų vietai nustatyti naudoja aplink Žemę skriejančius kelis palydovus. Tikriausiai naudojotės GPS sistemomis net to nežinodami – ieškodami savo vietos telefono žemėlapių programėlėje, pavyzdžiui, „Apple Maps“ ar „Google Maps“, norėdami pamatyti, kur yra jūsų iškviestas automobilis tokioje programėlėje kaip „Uber“ ar „Lyft“, arba naudodamiesi palydovine navigacija (automobilyje) .

> 🎓 „Palydovinės navigacijos“ palydovai yra GPS palydovai!

GPS sistemos veikia taip: keli palydovai siunčia signalą su savo dabartine padėtimi ir tiksliu laiko žymekliu. Signalai siunčiami radijo bangomis, o GPS jutiklio antena juos aptinka. GPS jutiklis aptinka šiuos signalus ir, naudodamas esamą laiką, išmatuoja, kiek laiko signalas keliavo nuo palydovo iki jutiklio. Kadangi radijo bangų greitis yra pastovus, pagal atsiųstą laiko žymeklį GPS jutiklis gali apskaičiuoti atstumą nuo palydovo iki jutiklio. Sujungęs bent 3 palydovų padėties duomenis, GPS jutiklis gali tiksliai nustatyti savo vietą Žemėje.

> 💁 GPS jutikliams radijo bangoms aptikti reikalingos antenos. Sunkvežimiuose ir automobiliuose su įmontuotu GPS esančios antenos įrengiamos taip, kad signalas būtų geras – paprastai ant priekinio stiklo arba stogo. Jei naudojate atskirą GPS sistemą, pavyzdžiui, išmanųjį telefoną ar IoT įrenginį, pasirūpinkite, kad į GPS sistemą ar telefoną įmontuota antena turėtų neužstotą dangaus vaizdą, pavyzdžiui, būtų pritvirtinta prie priekinio stiklo.

![Žinant atstumą nuo jutiklio iki kelių palydovų, galima apskaičiuoti buvimo vietą](../../../../../translated_images/lt/gps-satellites.04acf1148fe25fbf.webp)

GPS palydovai skrieja aplink Žemę, o ne būna fiksuotame taške virš jutiklio, todėl vietos duomenyse nurodomas ne tik aukštis virš jūros lygio, bet ir platuma bei ilguma.

Anksčiau JAV kariuomenė ribojo GPS tikslumą – jis siekė maždaug 5 metrus. Šis apribojimas panaikintas 2000 m., todėl tapo įmanomas 30 centimetrų tikslumas. Toks tikslumas pasiekiamas ne visada, nes signalams gali trukdyti įvairūs veiksniai.

✅ Jei turite išmanųjį telefoną, atidarykite žemėlapių programėlę ir patikrinkite, koks tikslus yra jūsų buvimo vietos nustatymas. Gali prireikti šiek tiek laiko, kol telefonas aptiks kelis palydovus ir nustatys tikslesnę vietą.

> 💁 Palydovuose yra itin tikslūs atominiai laikrodžiai, tačiau jų rodmenys per parą atsilieka 38 mikrosekundėmis (0,0000038 sekundės) palyginti su Žemėje esančiais atominiais laikrodžiais, nes, pagal specialiosios ir bendrosios reliatyvumo teorijų prognozes, laikui bėgant greičiui didėjant, laikas lėtėja. Palydovai skrieja greičiau nei sukasi Žemė. Šis nuokrypis panaudotas specialiosios ir bendrosios reliatyvumo teorijų prognozėms patvirtinti, todėl kuriant GPS sistemas į jį reikia atsižvelgti. Iš tiesų laikas GPS palydove teka lėčiau.

GPS sistemas sukūrė ir įdiegė kelios šalys bei politinės sąjungos, tarp jų JAV, Rusija, Japonija, Indija, ES ir Kinija. Šiuolaikiniai GPS jutikliai gali prisijungti prie daugumos šių sistemų, kad greičiau ir tiksliau nustatytų vietą.

> 🎓 Kiekvienos įdiegtos sistemos palydovų grupės vadinamos žvaigždynais.

## GPS jutiklio duomenų skaitymas

Dauguma GPS jutiklių siunčia GPS duomenis per UART.

> ⚠️ UART aptartas [2 projekto 2 pamokoje](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Jei reikia, grįžkite prie tos pamokos.

IoT įrenginyje galite naudoti GPS jutiklį ir gauti GPS duomenis.

### Užduotis – prijunkite GPS jutiklį ir nuskaitykite GPS duomenis

Atlikite atitinkamame vadove pateiktus veiksmus, kad savo IoT įrenginiu nuskaitytumėte GPS duomenis:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Vienos plokštės kompiuteris – Raspberry Pi](pi-gps-sensor.md)
* [Vienos plokštės kompiuteris – virtualus įrenginys](virtual-device-gps-sensor.md)

## GPS duomenys NMEA formatu

Kai paleidote kodą, išvestyje turėjote matyti tai, kas gali atrodyti kaip beprasmiai simboliai. Iš tikrųjų tai yra standartiniai GPS duomenys, ir visa juose esanti informacija turi prasmę.

GPS jutikliai išveda duomenis NMEA pranešimais pagal NMEA 0183 standartą. NMEA yra akronimas, reiškiantis [Nacionalinę jūrų elektronikos asociaciją](https://www.nmea.org), JAV įsikūrusią prekybos organizaciją, nustatančią jūrų elektronikos įrenginių ryšio standartus.

> 💁 Šis standartas yra nuosavybinis ir kainuoja mažiausiai JAV$2 000, tačiau pakankamai informacijos apie jį yra viešai prieinama, todėl didžioji standarto dalis buvo išanalizuota atvirkštinės inžinerijos būdu ir gali būti naudojama atvirojo kodo bei kitame nekomerciniame kode.

Šie pranešimai yra tekstiniai. Kiekvieną pranešimą sudaro *sakinys* kuris prasideda `$` ženklu, po kurio eina 2 ženklai, nurodantys pranešimo šaltinį (pvz., GP – JAV GPS sistemai, GN – GLONASS, Rusijos GPS sistemai), ir 3 ženklai, nurodantys pranešimo tipą. Likusią pranešimo dalį sudaro kableliais atskirti laukai, o pabaigoje yra naujos eilutės ženklas.

Štai keli pranešimų tipai, kuriuos galima gauti:

| Tipas | Aprašymas |
| ---- | ----------- |
| GGA | GPS padėties duomenys, įskaitant GPS jutiklio platumą, ilgumą ir aukštį, taip pat matomų palydovų, pagal kuriuos apskaičiuojama ši padėtis, skaičių. |
| ZDA | Dabartinė data ir laikas, įskaitant vietos laiko juostą |
| GSV | Duomenys apie matomus palydovus – palydovus, iš kurių GPS jutiklis gali aptikti signalus |

> 💁 GPS duomenyse yra laiko žymų, todėl prireikus jūsų IoT įrenginys gali gauti laiką iš GPS jutiklio, užuot naudojęsis NTP serveriu ar vidiniu realiojo laiko laikrodžiu.

GGA pranešime dabartinė vieta pateikiama naudojant `(dd)dmm.mmmm` formatą, taip pat vieną ženklą krypčiai nurodyti. Šiame `d` formate nurodomi laipsniai, o `m` – minutės, kuriose sekundės pateikiamos dešimtainėmis minutės dalimis. Pavyzdžiui, 2°17'43" būtų užrašoma kaip 217.716666667 – 2 laipsniai ir 17.716666667 minutės.

Krypties ženklas gali būti `N` arba `S` platumoje, nurodant šiaurę arba pietus, ir `E` arba `W` ilgumoje, nurodant rytus arba vakarus. Pavyzdžiui, 2°17'43" platumos krypties ženklas būtų `N`, o -2°17'43" platumos krypties ženklas būtų `S`.

Pavyzdžiui, NMEA sakinys `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Platumos dalis yra `4738.538654,N`, kurią perskaičiavus gaunama 47.6423109 dešimtainiais laipsniais. `4738.538654` yra 47.6423109, o kryptis – `N` (šiaurė), todėl platuma yra teigiama.

* Ilgumos dalis yra `12208.341758,W`, kurią perskaičiavus gaunama -122.1390293 dešimtainiais laipsniais. `12208.341758` yra 122.1390293°, o kryptis – `W` (vakarai), todėl ilguma yra neigiama.

## GPS jutiklio duomenų dekodavimas

Užuot naudojus neapdorotus NMEA duomenis, geriau juos iškoduoti į naudingesnį formatą. Yra keletas atvirojo kodo bibliotekų, padedančių iš neapdorotų NMEA pranešimų išgauti naudingus duomenis.

### Užduotis – iškoduoti GPS jutiklio duomenis

Vadovaudamiesi atitinkamu vadovu, iškoduokite GPS jutiklio duomenis naudodami savo IoT įrenginį:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Vienplokštis kompiuteris – Raspberry Pi/Virtualus IoT įrenginys](single-board-computer-gps-decode.md)

---

## 🚀 Iššūkis

Parašykite savo NMEA dekoderį! Užuot naudoję trečiųjų šalių bibliotekas NMEA sakiniams dekoduoti, ar galėtumėte parašyti savo dekoderį, kuris iš NMEA sakinių išgautų platumą ir ilgumą?

## Paskaitos pabaigos testas

[Paskaitos pabaigos testas](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie geografines koordinates skaitykite [Vikipedijos puslapyje apie geografinių koordinačių sistemą](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Pasidomėkite kitų dangaus kūnų, ne tik Žemės, pradiniais dienovidiniais [Vikipedijos puslapyje apie pradinį dienovidinį](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Pasidomėkite įvairiomis GPS sistemomis, kurias naudoja skirtingos pasaulio valstybinės institucijos ir politinės sąjungos, pavyzdžiui, ES, Japonija, Rusija, Indija ir JAV.

## Užduotis

[Ištirkite kitus GPS duomenis](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->