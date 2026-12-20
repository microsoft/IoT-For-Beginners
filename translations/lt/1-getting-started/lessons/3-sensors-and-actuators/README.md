# Sąveika su fiziniu pasauliu naudojant jutiklius ir vykdiklius

![Šios pamokos apžvalga, pavaizduota sketchnote stiliumi](../../../../../translated_images/lt/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnę versiją.

Ši pamoka buvo vedama kaip dalis [„Hello IoT“ serijos](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) iš [„Microsoft Reactor“](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pamoka buvo pateikta kaip 2 vaizdo įrašai – 1 valandos pamoka ir 1 valandos konsultacijų sesija, kurioje išsamiau aptartos kai kurios pamokos dalys ir atsakyta į klausimus.

[![3 pamoka: sąveika su fiziniu pasauliu naudojant jutiklius ir vykdiklius](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![3 pamoka: sąveika su fiziniu pasauliu naudojant jutiklius ir vykdiklius – konsultacijų valandos](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Spustelėkite paveikslėlius viršuje, kad peržiūrėtumėte vaizdo įrašus

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Įvadas

Šioje pamokoje pristatomos dvi svarbios jūsų IoT įrenginio sąvokos – jutikliai ir vykdikliai. Taip pat praktiškai išbandysite juos abu: prie IoT projekto prijungsite šviesos jutiklį, o tada pridėsite šviesos lygio valdomą LED, taip sukurdami naktinę lemputę.

Šioje pamokoje aptarsime:

* [Kas yra jutikliai?](#what-are-sensors)
* [Jutiklio naudojimas](#use-a-sensor)
* [Jutiklių tipai](#sensor-types)
* [Kas yra vykdikliai?](#what-are-actuators)
* [Vykdiklio naudojimas](#use-an-actuator)
* [Vykdiklių tipai](#actuator-types)

## Kas yra jutikliai?

Jutikliai – tai aparatinės įrangos įrenginiai, kurie jaučia fizinį pasaulį, t. y. matuoja vieną ar kelias aplinkos savybes ir siunčia informaciją IoT įrenginiui. Jutikliai apima labai įvairius įrenginius, nes galima išmatuoti daugybę dalykų – nuo gamtinių savybių, pavyzdžiui, oro temperatūros, iki fizinės sąveikos, pavyzdžiui, judėjimo.

Keletas įprastų jutiklių:

* Temperatūros jutikliai – jie matuoja oro arba terpės, į kurią yra panardinti, temperatūrą. Mėgėjams ir kūrėjams skirti jutikliai dažnai sujungia temperatūros, oro slėgio ir drėgmės matavimą viename įrenginyje.
* Mygtukai – jie nustato, kada yra paspaudžiami.
* Šviesos jutikliai – jie nustato šviesos lygį; gali būti skirti konkrečioms spalvoms, UV šviesai, IR šviesai arba bendrai matomai šviesai.
* Kameros – jos fiksuoja pasaulio vaizdą fotografuodamos arba transliuodamos vaizdo įrašą.
* Akselerometrai – jie nustato judėjimą keliomis kryptimis.
* Mikrofonai – jie fiksuoja garsą: bendrą garso lygį arba garsą iš konkrečios krypties.

✅ Pasidomėkite. Kokius jutiklius turi jūsų telefonas?

Visus jutiklius sieja viena savybė – jie paverčia tai, ką aptinka, elektriniu signalu, kurį gali interpretuoti IoT įrenginys. Kaip interpretuojamas šis elektrinis signalas, priklauso nuo jutiklio ir ryšio protokolo, naudojamo informacijai perduoti į IoT įrenginį.

## Jutiklio naudojimas

Vadovaudamiesi toliau pateiktomis atitinkamomis instrukcijomis, prijunkite jutiklį prie IoT įrenginio:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Vienplokštis kompiuteris – Raspberry Pi](pi-sensor.md)
* [Vienplokštis kompiuteris – virtualusis įrenginys](virtual-device-sensor.md)

## Jutiklių tipai

Jutikliai būna analoginiai arba skaitmeniniai.

### Analoginiai jutikliai

Kai kurie paprasčiausi jutikliai yra analoginiai. IoT įrenginys tiekia įtampą šiems jutikliams, jų komponentai ją pakeičia, o iš jutiklio grįžusi įtampa išmatuojama ir pagal ją nustatoma jutiklio vertė.

> 🎓 Įtampa nusako, kokia jėga stumiama elektra, kad ji tekėtų iš vienos vietos į kitą, pavyzdžiui, nuo teigiamo baterijos gnybto iki neigiamo. Pavyzdžiui, standartinės AA baterijos įtampa yra 1,5 V (V yra voltų simbolis) ir ji gali stumti elektrą 1,5 V jėga nuo teigiamo gnybto iki neigiamo. Skirtingai elektros įrangai veikti reikia skirtingos įtampos: pavyzdžiui, LED gali šviesti esant 2–3 V įtampai, o 100 W kaitrinei lemputei reikėtų 240 V. Daugiau apie įtampą galite paskaityti [Vikipedijos puslapyje apie įtampą](https://wikipedia.org/wiki/Voltage).

Vienas iš pavyzdžių – potenciometras. Tai rankenėlė, kurią galima pasukti tarp dviejų padėčių, o jutiklis išmatuoja pasukimo kampą.

![Potenciometras nustatytas į vidurinę padėtį: į jį tiekiama 5 voltų įtampa, o išėjime gaunama 3,8 volto](../../../../../translated_images/lt/potentiometer.35a348b9ce22f6ec.webp)

IoT įrenginys į potenciometrą siųs elektrinį signalą, kurio įtampa gali būti, pavyzdžiui, 5 voltai (5 V). Reguliuojant potenciometrą, keičiasi įtampa, išvedama iš kitos jo pusės. Įsivaizduokite, kad turite potenciometrą, pažymėtą skalėje nuo 0 iki [11](https://wikipedia.org/wiki/Up_to_eleven), pavyzdžiui, stiprintuvo garsumo rankenėlę. Kai potenciometras yra visiškai išjungtoje padėtyje (0) tuomet bus 0 V (0 voltų) bus išvesta. Kai jis bus visiškai įjungtoje padėtyje (11), 5 V (5 voltai) bus išvesta.

> 🎓 Tai supaprastintas paaiškinimas. Daugiau apie potenciometrus ir kintamuosius rezistorius galite paskaityti [Vikipedijos puslapyje apie potenciometrus](https://wikipedia.org/wiki/Potentiometer).

Tada IoT įrenginys nuskaito iš jutiklio gaunamą įtampą ir gali į ją reaguoti. Priklausomai nuo jutiklio, ši įtampa gali būti bet kokia vertė arba atitikti standartinį matavimo vienetą. Pavyzdžiui, analoginis temperatūros jutiklis, pagrįstas [termistoriumi](https://wikipedia.org/wiki/Thermistor) keičia savo varžą priklausomai nuo temperatūros. Išėjimo įtampą pagal skaičiavimus kode galima paversti temperatūra kelvinais, o atitinkamai ir °C arba °F.

✅ Kaip manote, kas nutiktų, jei jutiklis pateiktų didesnę įtampą, nei buvo jam tiekiama (pavyzdžiui, iš išorinio maitinimo šaltinio)? ⛔️ NEBANDYKITE to patikrinti.

#### Analoginio signalo keitimas į skaitmeninį

IoT įrenginiai yra skaitmeniniai – jie negali apdoroti analoginių verčių, tik 0 ir 1. Todėl analoginių jutiklių vertes prieš apdorojant reikia paversti skaitmeniniu signalu. Daugelyje IoT įrenginių yra analoginio ir skaitmeninio signalo keitikliai (ADC) analoginiams įėjimams paversti skaitmeniniu jų verčių atvaizdu. Jutikliai taip pat gali naudoti ADC per jungčių plokštę. Pavyzdžiui, „Seeed Grove“ ekosistemoje, naudojant Raspberry Pi, analoginiai jutikliai jungiami prie konkrečių prievadų plokštėje, kuri uždedama ant Pi ir prijungiama prie jo GPIO kontaktų. Šioje plokštėje yra ADC, paverčiantis įtampą skaitmeniniu signalu, kurį galima perduoti per Pi GPIO kontaktus.

Įsivaizduokite, kad prie IoT įrenginio, veikiančio 3,3 V įtampa, prijungtas analoginis šviesos jutiklis, kurio išėjimo vertė yra 1 V. Skaitmeniniame pasaulyje ši 1 V vertė nieko nereiškia, todėl ją reikia konvertuoti. Įtampa, atsižvelgiant į įrenginį ir jutiklį, bus paversta analogine verte pagal tam tikrą skalę. Pavyzdžiui, „Seeed Grove“ šviesos jutiklis pateikia vertes nuo 0 iki 1 023. Šiam jutikliui veikiant 3,3 V įtampa, 1 V išėjimo įtampa atitiktų 300 vertę. IoT įrenginys negali apdoroti 300 kaip analoginės vertės, todėl ji būtų konvertuota į `0000000100101100`, dvejetainį 300 atvaizdą, naudojant „Grove“ plokštę. Tada IoT įrenginys jį apdorotų.

✅ Jei nežinote, kas yra dvejetainė sistema, šiek tiek pasidomėkite, kaip skaičiai vaizduojami naudojant 0 ir 1. Puiki pradžia – [BBC Bitesize įvadinė pamoka apie dvejetainę sistemą](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Programavimo požiūriu visa tai paprastai atlieka su jutikliais pateikiamos bibliotekos, todėl jums nereikia patiems rūpintis šiuo konvertavimu. Naudojant „Grove“ šviesos jutiklį, reikėtų naudoti Python biblioteką ir iškviesti `light` savybę arba naudoti Arduino biblioteką ir iškviesti `analogRead` norint gauti 300 vertę.

### Skaitmeniniai jutikliai

Kaip ir analoginiai jutikliai, skaitmeniniai jutikliai aptinka aplinkinį pasaulį pagal elektros įtampos pokyčius. Jie skiriasi tuo, kad pateikia skaitmeninį signalą: arba matuoja tik dvi būsenas, arba naudoja įtaisytąjį ADC. Skaitmeniniai jutikliai vis dažniau naudojami, kad nereikėtų ADC jungčių plokštėje arba pačiame IoT įrenginyje.

Paprasčiausias skaitmeninis jutiklis yra mygtukas arba jungiklis. Toks jutiklis turi dvi būsenas – įjungta arba išjungta.

![Į mygtuką tiekiama 5 voltų įtampa. Kai jis nepaspaustas, grąžinama 0 voltų įtampa, o paspaudus – 5 voltai](../../../../../translated_images/lt/button.eadb560b77ac45e5.webp)

IoT įrenginių kontaktai, pavyzdžiui, GPIO kontaktai, šį signalą gali tiesiogiai nuskaityti kaip 0 arba 1. Jei tiekiama įtampa sutampa su grįžtamąja įtampa, nuskaitoma vertė yra 1, kitu atveju – 0. Signalo konvertuoti nereikia, nes jo vertė gali būti tik 1 arba 0.

> 💁 Įtampa niekada nėra visiškai tiksli, ypač dėl tam tikros jutiklio komponentų varžos, todėl paprastai taikoma leistinoji nuokrypa. Pavyzdžiui, Raspberry Pi GPIO kontaktai veikia esant 3,3 V įtampai ir grįžtamąjį signalą, kurio įtampa viršija 1,8 V, nuskaito kaip 1, o mažesnę nei 1,8 V įtampą – kaip 0.

* Į mygtuką tiekiama 3,3 V įtampa. Mygtukas išjungtas, todėl išėjime gaunama 0 V ir nuskaitoma 0 reikšmė
* Į mygtuką tiekiama 3,3 V įtampa. Mygtukas įjungtas, todėl išėjime gaunama 3,3 V ir nuskaitoma 1 reikšmė

Pažangesni skaitmeniniai jutikliai nuskaito analogines vertes, o tada, naudodami įtaisytąjį ADC, paverčia jas skaitmeniniais signalais. Pavyzdžiui, skaitmeninis temperatūros jutiklis, kaip ir analoginis, vis tiek naudoja termoporą ir matuoja dėl jos varžos esant dabartinei temperatūrai pakitusios įtampos pokytį. Užuot pateikęs analoginę vertę ir palikęs įrenginiui arba jungčių plokštei ją paversti skaitmeniniu signalu, jutiklyje įtaisytas ADC paverčia vertę ir siunčia ją IoT įrenginiui kaip 0 ir 1 seką. Šie 0 ir 1 siunčiami taip pat, kaip skaitmeninis mygtuko signalas: 1 reiškia visą įtampą, o 0 – 0 V.

![Skaitmeninis temperatūros jutiklis analoginį rodmenį paverčia dvejetainiais duomenimis: 0 reiškia 0 voltų, o 1 – 5 voltus; tada duomenys siunčiami į IoT įrenginį](../../../../../translated_images/lt/temperature-as-digital.85004491b977bae1.webp)

Perduodant skaitmeninius duomenis jutikliai gali būti sudėtingesni ir siųsti išsamesnius duomenis, net užšifruotus, jei jutiklis turi būti saugus. Vienas iš pavyzdžių – kamera. Šis jutiklis užfiksuoja vaizdą ir siunčia jį kaip skaitmeninius duomenis, kuriuose paprastai būna suspaustas JPEG formato vaizdas, kad IoT įrenginys galėtų jį nuskaityti. Kamera gali net transliuoti vaizdo įrašą: fiksuoti vaizdus ir siųsti visus kadrus iš eilės arba suspaustą vaizdo srautą.

## Kas yra vykdikliai?

Vykdikliai yra jutiklių priešingybė – jie paverčia IoT įrenginio elektrinį signalą sąveika su fiziniu pasauliu, pavyzdžiui, šviesos ar garso skleidimu arba variklio judėjimu.

Keletas įprastų vykdiklių:

* LED – jie įjungti skleidžia šviesą
* Garsiakalbis – jis pagal gaunamą signalą skleidžia garsą: nuo paprasto zirzeklio iki muziką grojančio garso kolonėlės garsiakalbio
* Žingsninis variklis – jis paverčia signalą nustatytu pasukimo kampu, pavyzdžiui, pasuka rankenėlę 90°
* Relė – tai jungiklis, kurį galima įjungti arba išjungti elektriniu signalu. Ji leidžia IoT įrenginio maža įtampa įjungti didesnės įtampos grandinę.
* Ekranai – tai sudėtingesni vykdikliai, rodantys informaciją kelių segmentų ekrane. Ekranai gali būti nuo paprastų LED ekranų iki didelės raiškos vaizdo monitorių.

✅ Pasidomėkite. Kokius vykdiklius turi jūsų telefonas?

## Vykdiklio naudojimas

Vadovaudamiesi atitinkamomis toliau pateiktomis instrukcijomis, prijunkite prie IoT įrenginio jutikliu valdomą vykdiklį ir sukurkite IoT naktinę lemputę. Ji nuskaitys šviesos lygį šviesos jutikliu ir naudos LED kaip vykdiklį, kuris skleis šviesą, kai aptiktas šviesos lygis bus per žemas.

![Užduoties eigos schema: nuskaitomas ir tikrinamas šviesos lygis, o tada įjungiamas LED](../../../../../translated_images/lt/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Vienplokštis kompiuteris – Raspberry Pi](pi-actuator.md)
* [Vienplokštis kompiuteris – virtualusis įrenginys](virtual-device-actuator.md)

## Vykdiklių tipai

Kaip ir jutikliai, vykdikliai būna analoginiai arba skaitmeniniai.

### Analoginiai vykdikliai

Analoginiai vykdikliai priima analoginį signalą ir paverčia jį tam tikra sąveika, kuri keičiasi priklausomai nuo tiekiamos įtampos.

Vienas iš pavyzdžių – pritemdoma lemputė, tokia kaip galbūt turite namuose. Tiekiamos įtampos dydis lemia, kaip ryškiai ji šviečia.

![Šviesa pritemdyta esant žemai įtampai ir šviečia ryškiau esant aukštesnei įtampai](../../../../../translated_images/lt/dimmable-light.9ceffeb195dec1a8.webp)

Kaip ir jutikliai, pats IoT įrenginys veikia su skaitmeniniais, o ne analoginiais signalais. Tai reiškia, kad norint siųsti analoginį signalą, IoT įrenginiui reikia skaitmeninio į analoginį keitiklio (DAC), įtaisyto pačiame IoT įrenginyje arba jungties plokštėje. Jis konvertuos IoT įrenginio siunčiamus 0 ir 1 į analoginę įtampą, kurią gali naudoti vykdiklis.

✅ Kaip manote, kas nutiktų, jei IoT įrenginys siųstų didesnę įtampą, nei gali atlaikyti vykdiklis?
⛔️ NEBANDYKITE to patikrinti.

#### Impulso pločio moduliacija

Kitas būdas konvertuoti skaitmeninius IoT įrenginio signalus į analoginį signalą – impulso pločio moduliacija. Taikant šį būdą siunčiama daug trumpų skaitmeninių impulsų, kurie veikia taip, tarsi būtų analoginis signalas.

Pavyzdžiui, PWM galite naudoti variklio greičiui valdyti.

Įsivaizduokite, kad valdote variklį, maitinamą 5 V įtampa. Varikliui siunčiate trumpą impulsą ir perjungiate įtampą į aukštą lygį (5 V) dviem šimtosioms sekundės dalims (0.02s). Per tą laiką variklis gali apsisukti dešimtadalį apsisukimo arba 36°. Tada signalas daro dviejų šimtųjų sekundės dalių pauzę (0.02s), siųsdamas žemą signalą (0V). Kiekvienas įjungimo ir išjungimo ciklas trunka 0,04 s. Tada ciklas kartojasi.

![Impulso pločio moduliacija valdomo variklio sukimasis esant 150 aps./min.](../../../../../translated_images/lt/pwm-motor-150rpm.83347ac04ca38482.webp)

Tai reiškia, kad per vieną sekundę turite 25 5 V impulsus, trunkančius po 0,02 s, kurie suka variklį; po kiekvieno jų seka 0,02 s 0 V pauzė, kurios metu variklis nesisuka. Kiekvienas impulsas pasuka variklį dešimtadalį apsisukimo, taigi variklis atlieka 2,5 apsisukimo per sekundę arba 150 [apsisukimų per minutę](https://wikipedia.org/wiki/Revolutions_per_minute) (nestandartinis sukimosi greičio matavimo vienetas).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Kai PWM signalas pusę laiko būna įjungtas, o pusę – išjungtas, tai vadinama [50 % darbo ciklu](https://wikipedia.org/wiki/Duty_cycle). Darbo ciklai išreiškiami procentine laiko dalimi, kurią signalas būna įjungtas, palyginti su išjungimo būsena.

![Impulso pločio moduliacija valdomo variklio sukimasis esant 75 aps./min.](../../../../../translated_images/lt/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Variklio greitį galite pakeisti keisdami impulsų trukmę. Pavyzdžiui, tam pačiam varikliui galite palikti tą patį 0,04 s ciklo laiką, perpus sutrumpinti įjungimo impulsą iki 0,01 s ir pailginti išjungimo impulsą iki 0,03 s. Impulsų skaičius per sekundę išlieka toks pat (25), tačiau kiekvienas įjungimo impulsas trunka perpus trumpiau. Perpus trumpesnis impulsas pasuka variklį tik dvidešimtadalį apsisukimo, o per sekundę siunčiant 25 impulsus variklis apsisuks 1,25 karto per sekundę arba 75 kartus per minutę. Pakeitę skaitmeninio signalo impulsų dažnį, perpus sumažinote analoginio variklio greitį.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Kaip užtikrintumėte tolygų variklio sukimąsi, ypač esant mažam greičiui? Ar naudotumėte nedaug ilgų impulsų su ilgomis pauzėmis, ar daug labai trumpų impulsų su labai trumpomis pauzėmis?

> 💁 Kai kurie jutikliai taip pat naudoja PWM analoginiams signalams konvertuoti į skaitmeninius.

> 🎓 Daugiau apie impulso pločio moduliaciją galite perskaityti [Vikipedijos puslapyje apie impulso pločio moduliaciją](https://wikipedia.org/wiki/Pulse-width_modulation).

### Skaitmeniniai vykdikliai

Skaitmeniniai vykdikliai, kaip ir skaitmeniniai jutikliai, arba turi dvi būsenas, valdomas aukšta arba žema įtampa, arba turi įtaisytą DAC, todėl gali konvertuoti skaitmeninį signalą į analoginį.

Vienas paprastas skaitmeninis vykdiklis yra LED. Kai įrenginys siunčia skaitmeninį signalą 1, perduodama aukšta įtampa ir LED užsidega. Kai siunčiamas skaitmeninis signalas 0, įtampa nukrinta iki 0 V ir LED užgęsta.

![LED išjungtas esant 0 V ir įjungtas esant 5 V](../../../../../translated_images/lt/led.ec6d94f66676a174.webp)

✅ Kokius kitus paprastus dviejų būsenų vykdiklius galite sugalvoti? Vienas pavyzdys – solenoidas, t. y. elektromagnetas, kurį galima įjungti, kad jis atliktų įvairius veiksmus, pavyzdžiui, pajudintų durų skląstį ir užrakintų/atrakintų duris.

Sudėtingesniems skaitmeniniams vykdikliams, pavyzdžiui, ekranams, reikia siųsti tam tikro formato skaitmeninius duomenis. Paprastai jie pateikiami su bibliotekomis, kurios palengvina tinkamų duomenų siuntimą jiems valdyti.

---

## 🚀 Iššūkis

Per dvi ankstesnes pamokas jūsų užduotis buvo išvardyti kuo daugiau IoT įrenginių, esančių namuose, mokykloje ar darbovietėje, ir nuspręsti, ar jie sukurti naudojant mikrovaldiklius, vienplokščius kompiuterius, ar abiejų tipų įrenginius.

Prie kokių jutiklių ir vykdiklių prijungtas kiekvienas jūsų išvardytas įrenginys? Kokia kiekvieno prie šių įrenginių prijungto jutiklio ir vykdiklio paskirtis?

## Žinių patikrinimo testas po paskaitos

[Žinių patikrinimo testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Kartojimas ir savarankiškas mokymasis

* Paskaitykite apie elektrą ir elektros grandines svetainėje [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Paskaitykite apie skirtingus temperatūros jutiklių tipus vadove [„Seeed Studios“ temperatūros jutiklių vadovas](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Paskaitykite apie LED svetainėje [Vikipedijos puslapis apie LED](https://wikipedia.org/wiki/Light-emitting_diode)

## Užduotis

[Ištirkite jutiklius ir vykdiklius](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->