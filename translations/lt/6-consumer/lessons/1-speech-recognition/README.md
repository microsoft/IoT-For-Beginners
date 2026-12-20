# Kalbos atpažinimas naudojant IoT įrenginį

![Šios pamokos vaizdinė santrauka](../../../../../translated_images/lt/lesson-21.e34de51354d6606f.webp)

> Vaizdinę santrauką sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnį variantą.

Šiame vaizdo įraše apžvelgiama „Azure“ kalbos tarnyba – tema, kurią nagrinėsime šioje pamokoje:

[![Kaip pradėti naudoti „Cognitive Services Speech“ išteklių iš „Microsoft Azure“ „YouTube“ kanalo](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Spustelėkite aukščiau esantį paveikslėlį, kad peržiūrėtumėte vaizdo įrašą

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Įvadas

„Alexa, nustatyk 12 minučių laikmatį“

„Alexa, kiek liko laiko?“

„Alexa, nustatyk 8 minučių laikmatį pavadinimu „Brokolių virimas garuose““

Išmanieji įrenginiai tampa vis labiau paplitę. Jie yra ne tik išmanieji garsiakalbiai, tokie kaip „HomePod“, „Echo“ ir „Google Home“, bet ir įmontuoti į mūsų telefonus, laikrodžius ir net šviestuvus bei termostatus.

> 💁 Mano namuose yra bent 19 įrenginių su balso asistentais, ir tai tik tie, apie kuriuos žinau!

Valdymas balsu didina prieinamumą, nes riboto judumo žmonės gali sąveikauti su įrenginiais. Nesvarbu, ar tai nuolatinė negalia, pavyzdžiui, įgimtas rankų nebuvimas, ar laikina negalia, pavyzdžiui, lūžusios rankos, ar tiesiog pilnos rankos pirkinių arba mažų vaikų, galimybė balsu, o ne rankomis valdyti namus atveria naujų galimybių. Šūktelėti „Ei, Siri, uždaryk garažo duris“, kai keiti kūdikiui sauskelnes ir prižiūri neklusnų mažylį, gali būti nedidelis, bet reikšmingas gyvenimo pagerinimas.

Viena populiariausių balso asistentų funkcijų – laikmačių nustatymas, ypač virtuvės laikmačių. Galimybė nustatyti kelis laikmačius vien balsu labai praverčia virtuvėje – nereikia liautis minkyti tešlos, maišyti sriubos ar nusivalyti nuo rankų koldūnų įdaro, kad galėtum naudotis įprastu laikmačiu.

Šioje pamokoje sužinosite, kaip integruoti balso atpažinimą į IoT įrenginius. Sužinosite apie mikrofonus kaip jutiklius, kaip įrašyti garsą mikrofonu, prijungtu prie IoT įrenginio, ir kaip naudojant DI paversti girdimus garsus tekstu. Likusioje šio projekto dalyje sukursite išmanųjį virtuvės laikmatį, kuriame laikmačius galėsite nustatyti balsu keliomis kalbomis.

Šioje pamokoje aptarsime:

* [Mikrofonus](#microphones)
* [Garso įrašymą IoT įrenginyje](#capture-audio-from-your-iot-device)
* [Kalbos vertimą į tekstą](#speech-to-text)
* [Kalbos vertimą į tekstą](#convert-speech-to-text)

## Mikrofonai

Mikrofonai yra analoginiai jutikliai, garso bangas paverčiantys elektriniais signalais. Dėl ore sklindančių virpesių mikrofono dalys šiek tiek juda, o tai sukelia nedidelius elektrinių signalų pokyčius. Šie pokyčiai sustiprinami ir sukuriamas elektrinis išėjimo signalas.

### Mikrofonų tipai

Mikrofonai būna įvairių tipų:

* Dinaminiai – dinaminių mikrofonų judanti membrana yra sujungta su magnetu, kuris juda vielos ritėje ir sukuria elektros srovę. Tai priešingas principas nei daugumos garsiakalbių, kuriuose elektros srovė judina vielos ritėje esantį magnetą, o šis judina membraną ir sukuria garsą. Tai reiškia, kad garsiakalbius galima naudoti kaip dinaminius mikrofonus, o dinaminius mikrofonus – kaip garsiakalbius. Tokiuose įrenginiuose kaip domofonai, kuriuose naudotojas arba klausosi, arba kalba, bet nedaro abiejų dalykų vienu metu, tas pats įrenginys gali veikti ir kaip garsiakalbis, ir kaip mikrofonas.

    Dinaminiams mikrofonams veikti nereikia maitinimo – elektrinis signalas sukuriamas vien pačiame mikrofone.

    ![Patti Smith dainuoja į „Shure SM58“ mikrofoną (dinaminio kardioidinio tipo) mikrofonas](../../../../../translated_images/lt/dynamic-mic.8babac890a2d80df.webp)

* Juostiniai – juostiniai mikrofonai panašūs į dinaminius, tik juose vietoj membranos naudojama metalinė juostelė. Ši juostelė juda magnetiniame lauke ir sukuria elektros srovę. Kaip ir dinaminiams mikrofonams, juostiniams mikrofonams veikti nereikia maitinimo.

    ![Amerikiečių aktorius Edmundas Lowe stovi prie radijo mikrofono (pažymėtas kaip (NBC) Blue Network), laiko scenarijų, 1942 m.](../../../../../translated_images/lt/ribbon-mic.eacc8e092c7441ca.webp)

* Kondensatoriniai – kondensatoriniuose mikrofonuose yra plona metalinė membrana ir nejudanti metalinė galinė plokštelė. Joms abiem tiekiama elektros srovė, o membranai vibruojant kinta statinis krūvis tarp plokštelių ir sukuriamas signalas. Kondensatoriniams mikrofonams veikti reikia maitinimo, vadinamo *fantominiu maitinimu*.

    ![„AKG Acoustics“ mažos diafragmos kondensatorinis mikrofonas C451B](../../../../../translated_images/lt/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS – mikroelektromechaninių sistemų (MEMS) mikrofonai yra mikroschemoje įtaisyti mikrofonai. Jų slėgiui jautri membrana išėsdinama ant silicio mikroschemos, o veikimo principas panašus į kondensatorinio mikrofono. Šie mikrofonai gali būti labai maži ir integruojami į elektronines grandines.

    ![MEMS mikrofonas montažinėje plokštėje](../../../../../translated_images/lt/mems-microphone.80574019e1f5e4d9.webp)

    Aukščiau esančiame paveikslėlyje mikroschema, pažymėta **LEFT** yra MEMS mikrofonas su mažesne nei vieno milimetro pločio membrana.

✅ Pasidomėkite: kokius mikrofonus turite šalia – kompiuteryje, telefone, ausinėse ar kituose įrenginiuose? Kokio tipo jie?

### Skaitmeninis garsas

Garsas yra analoginis signalas, perduodantis itin smulkią informaciją. Kad šį signalą paverstume skaitmeniniu, garsą reikia daug tūkstančių kartų per sekundę diskretizuoti.

> 🎓 Diskretizavimas – tai garso signalo pavertimas skaitmenine verte, kuri tuo laiko momentu atitinka signalą.

![Linijinė diagrama, kurioje pavaizduotas signalas ir vienodais intervalais pažymėti atskiri taškai](../../../../../translated_images/lt/sampling.6f4fadb3f2d9dfe7.webp)

Skaitmeninis garsas diskretizuojamas naudojant impulsinio kodo moduliaciją (PCM). Taikant PCM nuskaitoma signalo įtampa ir pagal nustatytą skiriamąją gebą parenkama artimiausia diskrečioji vertė.

> 💁 PCM galima laikyti jutikliams skirtu impulsų pločio moduliacijos (PWM) atitikmeniu (PWM aptarėme [3-ioje įvadinio projekto pamokoje](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM analoginį signalą paverčia skaitmeniniu, o PWM skaitmeninį signalą paverčia analoginiu.

Pavyzdžiui, dauguma muzikos srautinio perdavimo paslaugų siūlo 16 arba 24 bitų garsą. Tai reiškia, kad įtampa paverčiama verte, kuri telpa į 16 arba 24 bitų sveikąjį skaičių. 16 bitų garso vertės svyruoja nuo -32 768 iki 32 767, o 24 bitų – nuo −8 388 608 iki 8 388 607. Kuo daugiau bitų, tuo tiksliau diskretizuotas garsas atitinka tai, ką iš tikrųjų girdi mūsų ausys.

> 💁 Galbūt esate girdėję apie 8 bitų garsą, dažnai vadinamą „LoFi“. Tai garsas, diskretizuotas naudojant tik 8 bitus, taigi jo vertės svyruoja nuo -128 iki 127. Pirmųjų kompiuterių garsas dėl aparatinės įrangos apribojimų buvo tik 8 bitų, todėl toks garsas dažnai sutinkamas retro žaidimuose.

Šie mėginiai imami daug tūkstančių kartų per sekundę, naudojant tiksliai apibrėžtus diskretizavimo dažnius, matuojamus KHz (tūkstančiai nuskaitymų per sekundę). Muzikos srautinio perdavimo paslaugos daugumai garso įrašų naudoja 48 KHz dažnį, tačiau kai kurių „be nuostolių“ garso įrašų dažnis siekia net 96 KHz ar 192 KHz. Kuo didesnis diskretizavimo dažnis, tuo garsas tiksliau atitinka originalą, bent jau iki tam tikros ribos. Diskutuojama, ar žmonės gali išgirsti skirtumą, kai dažnis viršija 48 KHz.

✅ Pasidomėkite: jei naudojatės muzikos srautinio perdavimo paslauga, kokį diskretizavimo dažnį ir bitų skaičių ji naudoja? Jei klausotės CD, koks yra CD garso diskretizavimo dažnis ir bitų skaičius?

Yra keli skirtingi garso duomenų formatai. Tikriausiai esate girdėję apie MP3 failus – tai garso duomenys, suspausti taip, kad užimtų mažiau vietos neprarandant kokybės. Nesuspaustas garsas dažnai saugomas WAV faile – jį sudaro 44 baitų antraštė, po kurios eina neapdoroti garso duomenys. Antraštėje pateikiama tokia informacija kaip diskretizavimo dažnis (pavyzdžiui, 16 KHz dažniui naudojama 16000) ir mėginio dydis (16, jei garsas 16 bitų), taip pat kanalų skaičius. Po antraštės WAV faile saugomi neapdoroti garso duomenys.

> 🎓 Kanalai nurodo, iš kelių skirtingų garso srautų sudarytas garsas. Pavyzdžiui, stereofoniniame garse yra kairysis ir dešinysis kanalai, taigi iš viso 2 kanalai. Namų kino sistemų 7.1 erdvinis garsas turi 8 kanalus.

### Garso duomenų dydis

Garso duomenų apimtis gana didelė. Pavyzdžiui, įrašant nesuspaustą 16 bitų garsą 16 KHz dažniu (pakankamu dažniu kalbos vertimo į tekstą modeliui naudoti), kiekvienai garso sekundei reikia 32 KB duomenų:

* 16 bitų reiškia 2 baitus vienam mėginiui (1 baitas yra 8 bitai).
* 16 KHz reiškia 16 000 mėginių per sekundę.
* 16 000 x 2 baitai = 32 000 baitų per sekundę.

Tai gali atrodyti nedaug, tačiau naudojant ribotos atminties mikrovaldiklį, duomenų gali būti labai daug. Pavyzdžiui, „Wio Terminal“ turi 192 KB atminties, kurioje dar reikia saugoti programos kodą ir kintamuosius. Net jei programos kodas būtų labai mažas, negalėtumėte įrašyti daugiau nei 5 sekundžių garso.

Mikrovaldikliai gali naudoti papildomą saugyklą, pavyzdžiui, SD korteles arba „flash“ atmintį. Kuriant garsą įrašantį IoT įrenginį, reikia ne tik pasirūpinti papildoma saugykla, bet ir užtikrinti, kad kodas į ją tiesiogiai įrašytų mikrofonu užfiksuotą garsą, o siunčiant jį į debesiją, duomenys būtų perduodami iš saugyklos į žiniatinklio užklausą. Taip nepritrūksite atminties, bandydami vienu metu laikyti visą garso duomenų bloką atmintyje.

## Garso įrašymas IoT įrenginyje

Prie IoT įrenginio galite prijungti mikrofoną ir įrašyti garsą, kurį vėliau bus galima paversti tekstu. Taip pat galite prijungti garsiakalbius garsui atkurti. Vėlesnėse pamokose jie bus naudojami garso grįžtamajam ryšiui pateikti, tačiau verta juos prijungti jau dabar, kad galėtumėte išbandyti mikrofoną.

### Užduotis – konfigūruokite mikrofoną ir garsiakalbius

Vadovaudamiesi atitinkamomis instrukcijomis, sukonfigūruokite IoT įrenginio mikrofoną ir garsiakalbius:

* [Arduino – Wio Terminal](wio-terminal-microphone.md)
* [Vienos plokštės kompiuteris – Raspberry Pi](pi-microphone.md)
* [Vienos plokštės kompiuteris – virtualusis įrenginys](virtual-device-microphone.md)

### Užduotis – įrašykite garsą

Vadovaudamiesi atitinkamomis instrukcijomis, įrašykite garsą IoT įrenginyje:

* [Arduino – Wio Terminal](wio-terminal-audio.md)
* [Vienos plokštės kompiuteris – Raspberry Pi](pi-audio.md)
* [Vienos plokštės kompiuteris – virtualusis įrenginys](virtual-device-audio.md)

## Kalbos vertimas į tekstą

Kalbos vertimas į tekstą, arba kalbos atpažinimas, – tai DI naudojimas žodžiams garso signale paversti tekstu.

### Kalbos atpažinimo modeliai

Norint kalbą paversti tekstu, garso signalo mėginiai sugrupuojami ir perduodami mašininio mokymosi modeliui, pagrįstam pasikartojančiuoju neuroniniu tinklu (RNN). Tai mašininio mokymosi modelio tipas, kuris gali pasitelkti ankstesnius duomenis, kad priimtų sprendimą dėl gaunamų duomenų. Pavyzdžiui, RNN gali atpažinti vieną garso mėginių bloką kaip garsą „Hel“, o gavęs kitą bloką, kurį atpažįsta kaip „lo“, susieti jį su ankstesniu garsu, nustatyti, kad „Hello“ yra tinkamas žodis, ir pasirinkti jį kaip rezultatą.

ML modeliai kiekvieną kartą priima tokio paties dydžio duomenis. Ankstesnėje pamokoje sukurtas vaizdų klasifikatorius keičia vaizdų dydį į nustatytą ir juos apdoroja. Tas pats galioja ir kalbos modeliams – jie turi apdoroti fiksuoto dydžio garso fragmentus. Kalbos modeliai turi gebėti sujungti kelių prognozių rezultatus, kad gautų atsakymą ir galėtų atskirti, pavyzdžiui, „Hi“ nuo „Highway“ arba „flock“ nuo „floccinaucinihilipilification“.

Kalbos modeliai taip pat pakankamai pažangūs, kad suprastų kontekstą ir apdorojant daugiau garsų galėtų pataisyti atpažintus žodžius. Pavyzdžiui, sakinyje „I went to the shops to get two bananas and an apple too“ pavartoti trys vienodai skambantys, bet skirtingai rašomi žodžiai – „to“, „two“ ir „too“. Kalbos modeliai geba suprasti kontekstą ir parinkti tinkamą žodžio rašybą.

> 💁 Kai kurias kalbos tarnybas galima pritaikyti taip, kad jos geriau veiktų triukšmingoje aplinkoje, pavyzdžiui, gamyklose, arba atpažintų konkrečiai pramonės šakai būdingus žodžius, pavyzdžiui, cheminių medžiagų pavadinimus. Šios pritaikymo galimybės apmokomos pateikiant garso pavyzdžius ir jų išrašus, o veikia perkėlimo mokymosi principu – taip pat kaip ankstesnėje pamokoje išmokėte vaizdų klasifikatorių naudodami vos kelis vaizdus.

### Privatumas

Naudojant kalbos vertimą į tekstą vartotojams skirtame IoT įrenginyje, privatumas yra itin svarbus. Šie įrenginiai nuolat klausosi garso, todėl vartotojai nenori, kad viskas, ką jie sako, būtų siunčiama į debesiją ir verčiama tekstu. Tai ne tik sunaudoja daug interneto duomenų, bet ir kelia rimtų privatumo problemų, ypač kai kai kurie išmaniųjų įrenginių gamintojai atsitiktinai atrenka garso įrašus, kad [žmonės palygintų juos su sugeneruotu tekstu ir padėtų tobulinti modelį](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Norite, kad išmanusis įrenginys siųstų garsą į debesiją apdoroti tik tada, kai juo naudojatės, o ne kaskart, kai jis namuose girdi garsą, kuriame gali būti privačių pokalbių ar intymių akimirkų. Dauguma išmaniųjų įrenginių veikia naudodami *žadinimo žodį*, – tai pagrindinė frazė, pavyzdžiui, „Alexa“, „Hey Siri“ arba „OK Google“, kuri pažadina įrenginį ir priverčia jį klausytis, ką sakote, kol jis aptinka kalbos pauzę, rodančią, kad baigėte kalbėti su įrenginiu.

> Pažadinimo žodžio aptikimas dar vadinamas *raktinių žodžių aptikimu* arba *raktinių žodžių atpažinimu*.

Šie pažadinimo žodžiai aptinkami įrenginyje, o ne debesyje. Šiuose išmaniuosiuose įrenginiuose veikia nedideli DI modeliai, kurie klausosi pažadinimo žodžio, o jį aptikę pradeda siųsti garso srautą į debesį, kad būtų atpažintas. Šie modeliai yra labai specializuoti ir klausosi tik pažadinimo žodžio.

> 💁 Kai kurios technologijų įmonės didina savo įrenginių privatumą ir dalį kalbos vertimo į tekstą atlieka pačiame įrenginyje. „Apple“ paskelbė, kad 2021 m. „iOS“ ir „macOS“ naujinimuose bus palaikomas kalbos vertimas į tekstą įrenginyje, todėl daugelį užklausų bus galima apdoroti nenaudojant debesies. Tai įmanoma dėl galingų įrenginiuose esančių procesorių, galinčių vykdyti ML modelius.

✅ Kaip manote, kokių privatumo ir etikos klausimų kyla saugant į debesį siunčiamą garsą? Ar šį garsą reikėtų saugoti ir, jei taip, kaip? Ar manote, kad įrašų naudojimas teisėsaugos reikmėms yra tinkamas kompromisas už prarastą privatumą?

Pažadinimo žodžio aptikimui paprastai naudojama technika, vadinama TinyML. Ji leidžia pritaikyti ML modelius taip, kad jie veiktų mikrovaldikliuose. Šie modeliai yra nedideli ir jiems veikti reikia labai mažai energijos.

Kad nereikėtų mokyti ir naudoti pažadinimo žodžio modelio, šiame projekte kuriamas išmanusis laikmatis kalbos atpažinimą įjungs mygtuku.

> 💁 Jei norite pabandyti sukurti pažadinimo žodžio aptikimo modelį, kuris veiktų „Wio Terminal“ arba „Raspberry Pi“, peržiūrėkite šią [„Edge Impulse“ mokymo priemonę „Reagavimas į jūsų balsą“](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Jei norite tai atlikti kompiuteriu, galite išbandyti [„Microsoft Docs“ greitosios pradžios vadovą „Darbo su tinkintais raktiniais žodžiais pradžia“](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Kalbos vertimas į tekstą

![„Speech Services“ logotipas](../../../../../translated_images/lt/azure-speech-logo.a1f08c4befb0159f.webp)

Kaip ir ankstesniame projekte naudotoje vaizdų klasifikacijoje, yra iš anksto sukurtų DI paslaugų, kurios gali priimti garso failą su kalba ir paversti jį tekstu. Viena iš tokių paslaugų yra „Speech Service“ – „Cognitive Services“ rinkinio dalis. Tai iš anksto sukurta DI paslauga, kurią galite naudoti savo programose.

### Užduotis – sukonfigūruoti kalbos DI išteklių

1. Sukurkite šiam projektui išteklių grupę, pavadintą `smart-timer`

1. Norėdami sukurti nemokamą kalbos išteklių, naudokite šią komandą:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Pakeiskite `<location>` vietove, kurią nurodėte kurdami išteklių grupę.

1. Kad galėtumėte savo kode pasiekti kalbos išteklių, reikės API rakto. Norėdami gauti raktą, paleiskite šią komandą:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Nukopijuokite vieną iš raktų.

### Užduotis – paversti kalbą tekstu

Atlikite atitinkamame vadove nurodytus veiksmus, kad savo IoT įrenginyje paverstumėte kalbą tekstu:

* [„Arduino“ – „Wio Terminal“](wio-terminal-speech-to-text.md)
* [Vieno plokštės kompiuteris – „Raspberry Pi“](pi-speech-to-text.md)
* [Vieno plokštės kompiuteris – virtualus įrenginys](virtual-device-speech-to-text.md)

---

## 🚀 Iššūkis

Kalbos atpažinimas egzistuoja jau seniai ir nuolat tobulėja. Išsiaiškinkite, kokios yra dabartinės jo galimybės, ir palyginkite, kaip jos keitėsi laikui bėgant, įskaitant mašininio kalbos atpažinimo tikslumą, palyginti su žmogaus atliekamu atpažinimu.

Kaip manote, kokia kalbos atpažinimo ateitis?

## Paskaitos pabaigos testas

[Paskaitos pabaigos testas](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Apžvalga ir savarankiškas mokymasis

* Skaitykite apie skirtingus mikrofonų tipus ir jų veikimą straipsnyje [„Kuo skiriasi dinaminiai ir kondensatoriniai mikrofonai?“ svetainėje „Musician’s HQ“](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Daugiau apie „Cognitive Services“ kalbos paslaugą skaitykite [„Microsoft Docs“ kalbos paslaugos dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Apie raktinių žodžių aptikimą skaitykite [„Microsoft Docs“ raktinių žodžių atpažinimo dokumentacijoje](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Užduotis

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->