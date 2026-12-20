# Füüsilise maailmaga suhtlemine andurite ja täiturite abil

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-3.cc3b7b4cd646de59.webp)

> Visuaalse kokkuvõtte autor: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pildil.

Seda õppetundi õpetati sarja [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) raames, mille korraldas [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Õppetund koosnes kahest videost: ühetunnisest õppetunnist ja ühetunnisest konsultatsioonist, kus käsitleti õppetunni teemasid põhjalikumalt ning vastati küsimustele.

[![Õppetund 3: füüsilise maailmaga suhtlemine andurite ja täiturite abil](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Õppetund 3: füüsilise maailmaga suhtlemine andurite ja täiturite abil – konsultatsioon](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Videote vaatamiseks klõpsake ülalolevatel piltidel

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Sissejuhatus

Selles õppetunnis tutvustatakse kaht olulist mõistet, mis puudutavad teie asjade interneti seadet: andureid ja täitureid. Saate mõlemat ka ise proovida: lisate oma asjade interneti projektile valgusanduri ja seejärel lisate valguse taseme järgi juhitava LED-i, et ehitada öölamp.

Selles õppetunnis käsitleme järgmist:

* [Mis on andurid?](#what-are-sensors)
* [Anduri kasutamine](#use-a-sensor)
* [Andurite tüübid](#sensor-types)
* [Mis on täiturid?](#what-are-actuators)
* [Täiturseadme kasutamine](#use-an-actuator)
* [Täiturite tüübid](#actuator-types)

## Mis on andurid?

Andurid on riistvaraseadmed, mis tajuvad füüsilist maailma ehk mõõdavad üht või mitut ümbritsevat omadust ja saadavad teabe asjade interneti seadmesse. Andurite valik on väga lai, sest mõõta saab väga paljusid asju – looduslikest omadustest, näiteks õhutemperatuurist, kuni füüsiliste toiminguteni, näiteks liikumiseni.

Levinud andurite hulka kuuluvad:

* Temperatuuriandurid – mõõdavad õhutemperatuuri või keskkonna temperatuuri, millesse need on asetatud. Harrastajatele ja arendajatele mõeldud andurid ühendavad sageli ühte seadmesse temperatuuri, õhurõhu ja niiskuse mõõtmise.
* Nupud – tuvastavad, kui neid vajutatakse.
* Valgusandurid – tuvastavad valguse tugevuse ning võivad mõõta kindlaid värve, UV-valgust, IR-valgust või üldist nähtavat valgust.
* Kaamerad – tajuvad maailma visuaalset kujutist, tehes fotosid või voogedastades videot.
* Kiirendusmõõturid – tuvastavad liikumist mitmes suunas.
* Mikrofonid – tuvastavad heli, olgu selleks siis üldine helitugevus või kindlast suunast tulev heli.

✅ Uurige veidi. Millised andurid on teie telefonil?

Kõigil anduritel on üks ühine omadus: need teisendavad tajutava elektrisignaaliks, mida asjade interneti seade saab tõlgendada. Elektrisignaali tõlgendamine sõltub nii andurist kui ka asjade interneti seadmega suhtlemiseks kasutatavast sideprotokollist.

## Anduri kasutamine

Lisage oma asjade interneti seadmele andur, järgides sobivat allolevat juhendit:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-sensor.md)
* [Üheplaadiarvuti – virtuaalseade](virtual-device-sensor.md)

## Andurite tüübid

Andurid on kas analoog- või digitaalandurid.

### Analoogandurid

Ühed kõige lihtsamad andurid on analoogandurid. Asjade interneti seade saadab andurile pinge, anduri komponendid muudavad seda pinget ning anduri tagastatavat pinget mõõdetakse anduri väärtuse leidmiseks.

> 🎓 Pinge näitab, kui suur jõud paneb elektri ühest kohast teise liikuma, näiteks aku positiivsest klemmist negatiivsesse klemmi. Näiteks tavalise AA-patarei pinge on 1,5 V (V on voltide tähis) ning see suudab juhtida elektrit jõuga 1,5 V oma positiivsest klemmist negatiivsesse klemmi. Erinevad elektriseadmed vajavad töötamiseks erinevat pinget. Näiteks LED süttib pingel 2–3 V, kuid 100 W hõõglamp vajab 240 V. Pinge kohta saab rohkem lugeda [Vikipeedia pinget käsitlevalt lehelt](https://wikipedia.org/wiki/Voltage).

Üks näide on potentsiomeeter. See on ketas, mida saab kahe asendi vahel keerata, ning andur mõõdab pöördenurka.

![Potentsiomeeter on seatud keskasendisse: sellele antakse 5 volti ja see tagastab 3,8 volti](../../../../../translated_images/et/potentiometer.35a348b9ce22f6ec.webp)

Asjade interneti seade saadab potentsiomeetrile elektrisignaali kindla pingega, näiteks (5 V). Potentsiomeetri reguleerimisel muutub selle teisest otsast väljuv pinge. Kujutage ette, et potentsiomeeter on märgistatud kettana, mille väärtused ulatuvad nullist kuni [11](https://wikipedia.org/wiki/Up_to_eleven), näiteks võimendi helitugevuse nupp. Kui potentsiomeeter on keeratud täielikult välja (0) siis väljub sellest 0 V (0 volti) . Kui see on keeratud täielikult sisse (11), 5 V (5 volti) väljub sellest.

> 🎓 See on lihtsustus. Potentsiomeetrite ja muutuvtakistite kohta saab rohkem lugeda [Vikipeedia potentsiomeetrit käsitlevalt lehelt](https://wikipedia.org/wiki/Potentiometer).

Andurist väljuvat pinget loeb asjade interneti seade ning seade saab sellele reageerida. Olenevalt andurist võib see pinge olla suvaline väärtus või vastata kindlale mõõtühikule. Näiteks [termistoril](https://wikipedia.org/wiki/Thermistor) muutub takistus sõltuvalt temperatuurist. Väljundpinge saab koodis tehtavate arvutuste abil teisendada Kelvini temperatuuriks ning vastavalt ka °C- või °F-temperatuuriks.

✅ Mis teie arvates juhtub, kui andur tagastab saadetust suurema pinge (näiteks välisest toiteallikast tuleva pinge tõttu)? ⛔️ ÄRGE seda katsetage.

#### Analoog-digitaalmuundur

Asjade interneti seadmed on digitaalsed: need ei saa analoogväärtustega töötada, vaid kasutavad ainult nulle ja ühtesid. Seetõttu tuleb analooganduri väärtused enne töötlemist digitaalsignaaliks teisendada. Paljudel asjade interneti seadmetel on analoog-digitaalmuundurid (ADC-d) analoogsisendite teisendamiseks nende väärtuste digitaalseteks esitusteks. Andurid saavad ADC-dega töötada ka ühendusplaadi kaudu. Näiteks Seeed Grove'i ökosüsteemis ühendatakse Raspberry Pi-ga kasutatavad analoogandurid kindlatesse portidesse Pi külge kinnitataval laiendusplaadil, mis ühendatakse Pi GPIO-viikudega. Sellel laiendusplaadil on ADC, mis teisendab pinge digitaalsignaaliks, mille saab Pi GPIO-viikude kaudu edasi saata.

Kujutage ette, et asjade interneti seadmega, mis kasutab pinget 3,3 V, on ühendatud analoogne valgusandur, mis tagastab väärtuse 1 V. See 1 V ei tähenda digitaalses maailmas midagi, seega tuleb see teisendada. Pinge teisendatakse analoogväärtuseks seadme ja anduri põhjal määratud skaalat kasutades. Näiteks Seeed Grove'i valgusandur väljastab väärtusi vahemikus 0 kuni 1023. Kui selle anduri tööpinge on 3,3 V, vastab 1 V väljund väärtusele 300. Asjade interneti seade ei saa käsitleda väärtust 300 analoogväärtusena, seega teisendaks Grove'i laiendusplaat selle väärtuseks `0000000100101100`, mis on arvu 300 kahendkuju. Seejärel töötleks asjade interneti seade seda väärtust.

✅ Kui te ei tunne kahendsüsteemi, uurige veidi, kuidas arve nullide ja ühtede abil esitatakse. Hea koht alustamiseks on [BBC Bitesize'i sissejuhatav õppetund kahendsüsteemi kohta](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

Programmeerimise seisukohast teevad seda kõike tavaliselt anduritega kaasas olevad teegid, seega ei pea te ise selle teisenduse pärast muretsema. Grove'i valgusanduri kasutamiseks kasutaksite Pythoni teeki ja kutsuksite `light` atribuuti või kasutaksite Arduino teeki ja kutsuksite `analogRead` väärtuse 300 saamiseks.

### Digitaalandurid

Digitaalandurid, nagu ka analoogandurid, tajuvad ümbritsevat maailma elektripinge muutuste abil. Erinevus seisneb selles, et digitaalandurid väljastavad digitaalsignaali, mõõtes kas ainult kahte olekut või kasutades sisseehitatud ADC-d. Digitaalandurid muutuvad üha tavalisemaks, sest nii ei ole vaja ADC-d ei ühendusplaadil ega asjade interneti seadmes endas.

Lihtsaim digitaalne andur on nupp või lüliti. Sellel anduril on kaks olekut: sees või väljas.

![Nupule antakse 5 volti. Kui seda ei vajutata, tagastab see 0 volti; vajutamisel tagastab see 5 volti](../../../../../translated_images/et/button.eadb560b77ac45e5.webp)

Asjade interneti seadme viigud, näiteks GPIO-viigud, saavad seda signaali otse nulli või ühena mõõta. Kui saadetud pinge võrdub tagastatud pingega, on loetud väärtus 1; vastasel juhul on loetud väärtus 0. Signaali pole vaja teisendada, sest see saab olla ainult 1 või 0.

> 💁 Pinged pole kunagi täpsed, eriti kuna anduri komponentidel on teatav takistus, seega on neis tavaliselt lubatud hälve. Näiteks Raspberry Pi GPIO-viigud töötavad pingel 3,3 V ja loevad üle 1,8 V tagastussignaali väärtusena 1 ning alla 1,8 V signaali väärtusena 0.

* Nupule antakse 3,3 V. Nupp on väljas, seega väljub sellest 0 V ja saadakse väärtus 0
* Nupule antakse 3,3 V. Nupp on sees, seega väljub sellest 3,3 V ja saadakse väärtus 1

Keerukamad digitaalandurid loevad analoogväärtusi ja teisendavad need seejärel pardasiseste ADC-de abil digitaalsignaalideks. Näiteks kasutab digitaalne temperatuuriandur endiselt termopaari nagu analoogandur ning mõõdab ka pinge muutust, mille põhjustab termopaari takistus hetketemperatuuril. Selle asemel et tagastada analoogväärtus ja jätta digitaalsignaaliks teisendamine seadme või ühendusplaadi hooleks, teisendab andurisse ehitatud ADC väärtuse ning saadab selle asjade interneti seadmesse nullide ja ühtede jadana. Need nullid ja ühed saadetakse samamoodi nagu nupu digitaalsignaal: 1 tähistab täispinget ja 0 pinget 0 V.

![Digitaalne temperatuuriandur teisendab analoogmõõtmise kahendandmeteks, kus 0 vastab pingele 0 volti ja 1 pingele 5 volti, ning saadab andmed seejärel asjade interneti seadmesse](../../../../../translated_images/et/temperature-as-digital.85004491b977bae1.webp)

Digitaalandmete saatmine võimaldab anduritel olla keerukamad ja saata üksikasjalikumat teavet, sealhulgas turvaliste andurite puhul krüptitud andmeid. Üks näide on kaamera. See andur jäädvustab pildi ja saadab selle asjade interneti seadmesse digitaalandmetena, mis sisaldavad tavaliselt tihendatud vormingus, näiteks JPEG-vormingus pilti. Kaamera võib ka videot voogedastada, jäädvustades pilte ja saates kas iga kaadri eraldi või tihendatud videovoona.

## Mis on täiturid?

Täiturid on anduritele vastupidised: need teisendavad asjade interneti seadmest tuleva elektrisignaali füüsiliseks toiminguks, näiteks valguse või heli tekitamiseks või mootori liigutamiseks.

Levinud täiturite hulka kuuluvad:

* LED-id – tekitavad sisselülitatuna valgust
* Kõlarid – tekitavad neile saadetud signaali põhjal heli, alates lihtsast helisignaalist kuni muusikat esitava kõlarini
* Samm-mootorid – teisendavad signaali kindlaks pöördenurgaks, näiteks keeravad ketast 90°
* Releed – lülitid, mida saab elektrisignaali abil sisse või välja lülitada. Need võimaldavad asjade interneti seadme väikesel pingel lülitada sisse suurema pinge.
* Ekraanid – keerukamad täiturid, mis kuvavad teavet mitme segmendiga ekraanil. Ekraanid varieeruvad lihtsatest LED-kuvaritest kuni kõrge eraldusvõimega videomonitorideni.

✅ Uurige veidi. Millised täiturid on teie telefonil?

## Täiturseadme kasutamine

Lisage allolevat sobivat juhendit järgides oma asjade interneti seadmele anduri juhitav täitur, et ehitada asjade interneti öölamp. Seade kogub valgusanduri abil teavet valguse taseme kohta ja kasutab LED-i valguse tekitamiseks, kui tuvastatud valguse tase on liiga madal.

![Töövooskeem ülesande kohta: loetakse ja kontrollitakse valgustaset ning juhitakse LED-i](../../../../../translated_images/et/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-actuator.md)
* [Üheplaadiarvuti – virtuaalseade](virtual-device-actuator.md)

## Täiturite tüübid

Nagu anduridki, on täiturid kas analoog- või digitaalseadmed.

### Analoogtäiturid

Analoogtäiturid võtavad vastu analoogsignaali ja teisendavad selle mingiks toiminguks, mille ulatus muutub vastavalt rakendatud pingele.

Üks näide on hämardatav valgusti, näiteks selline, mis võib olla teie kodus. Valgustile antav pinge määrab selle heleduse.

![Valgus on väiksema pinge korral tuhmim ja suurema pinge korral eredam](../../../../../translated_images/et/dimmable-light.9ceffeb195dec1a8.webp)

Nagu andurite puhul, töötab ka tegelik asjade interneti seade digitaalsignaalidega, mitte analoogsignaalidega. See tähendab, et analoogsignaali saatmiseks vajab asjade interneti seade digitaalanaloogmuundurit (DAC), kas otse seadmel või ühendusplaadil. See muudab seadme 0-d ja 1-d analoogpingeks, mida täiturseade saab kasutada.

✅ Mis sa arvad, mis juhtub, kui asjade interneti seade saadab täiturseadme jaoks liiga kõrge pinge?
⛔️ ÄRA seda järele proovi.

#### Impulsi laiuse modulatsioon

Teine võimalus asjade interneti seadme digitaalsignaalide analoogsignaaliks muutmiseks on impulsi laiuse modulatsioon. Selle puhul saadetakse palju lühikesi digitaalseid impulsse, mis toimivad nii, nagu oleks tegemist analoogsignaaliga.

Näiteks saad PWM-i abil mootori kiirust juhtida.

Kujuta ette, et juhid mootorit 5 V toitepingega. Saadad mootorile lühikese impulsi, lülitades pinge kõrgeks (5 V) kaheks sajandikuks sekundiks (0,02 s). Selle aja jooksul saab mootor pöörduda kümnendiku pöörde ehk 36°. Seejärel signaal peatub kaheks sajandikuks sekundiks (0,02 s), saates madala signaali (0 V). Iga sisse- ja väljalülitustsükkel kestab 0,04 s. Seejärel tsükkel kordub.

![Impulsi laiuse modulatsiooniga juhitav mootori pöörlemine kiirusel 150 p/min](../../../../../translated_images/et/pwm-motor-150rpm.83347ac04ca38482.webp)

See tähendab, et ühe sekundi jooksul saadad 25 5 V impulssi, millest igaüks kestab 0,02 s ja paneb mootori pöörlema; iga impulsile järgneb 0,02-sekundiline 0 V paus, mille ajal mootor ei pöörle. Iga impulss pöörab mootorit kümnendiku pöörde võrra, seega teeb mootor 2,5 pööret sekundis. Digitaalsignaali abil panid mootori pöörlema kiirusega 2,5 pööret sekundis ehk 150 [pööret minutis](https://wikipedia.org/wiki/Revolutions_per_minute) (ebastandardne pöörlemiskiiruse mõõtühik).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Kui PWM-signaal on pool ajast sisse lülitatud ja pool ajast välja lülitatud, nimetatakse seda [50% täiteteguriks](https://wikipedia.org/wiki/Duty_cycle). Täitetegurit mõõdetakse protsendina sellest ajast, mil signaal on sisse lülitatud, võrreldes kogu tsükli kestusega.

![Impulsi laiuse modulatsiooniga juhitav mootori pöörlemine kiirusel 75 p/min](../../../../../translated_images/et/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Mootori kiirust saab muuta impulsside pikkust muutes. Näiteks saad sama mootori puhul jätta tsükli kestuseks endiselt 0,04 s, lühendada sisselülitusimpulsi poole võrra ehk 0,01 s-ni ja pikendada väljalülitusimpulsi 0,03 s-ni. Impulsse on sekundis sama palju (25), kuid iga sisselülitusimpulss on poole lühem. Poole lühem impulss pöörab mootorit vaid ühe kahekümnendiku pöörde võrra ning 25 impulsiga sekundis teeb mootor 1,25 pööret sekundis ehk 75 p/min. Digitaalsignaali impulsside kiirust muutes vähendasid analoogmootori kiirust poole võrra.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Kuidas hoiaksid mootori pöörlemise sujuvana, eriti väikestel kiirustel? Kas kasutaksid väikest arvu pikki impulsse pikkade pausidega või palju väga lühikesi impulsse väga lühikeste pausidega?

> 💁 Mõned andurid kasutavad samuti PWM-i analoogsignaalide digitaalsignaalideks muutmiseks.

> 🎓 Impulsi laiuse modulatsiooni kohta saad lähemalt lugeda [Vikipeedia impulsi laiuse modulatsiooni lehelt](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitaalsed täiturseadmed

Digitaalsetel täiturseadmetel, nagu ka digitaalsetel anduritel, on kas kaks olekut, mida juhitakse kõrge või madala pingega, või on neisse ehitatud DAC, mis võimaldab digitaalsignaali analoogsignaaliks muuta.

Üks lihtne digitaalne täiturseade on LED. Kui seade saadab digitaalsignaali 1, rakendatakse kõrge pinge ja LED süttib. Kui saadetakse digitaalsignaal 0, langeb pinge 0 voldini ja LED kustub.

![LED on 0 voldi juures kustunud ja 5 V juures põleb](../../../../../translated_images/et/led.ec6d94f66676a174.webp)

✅ Milliseid teisi lihtsaid kahe olekuga täiturseadmeid oskad nimetada? Üks näide on solenoid ehk elektromagnet, mida saab aktiveerida näiteks ukse riivi liigutamiseks, et ust lukustada/või lukust avada.

Keerukamad digitaalsed täiturseadmed, näiteks ekraanid, vajavad kindlas vormingus digitaalandmeid. Nendega on tavaliselt kaasas teegid, mis hõlbustavad nende juhtimiseks vajalike andmete saatmist.

---

## 🚀 Väljakutse

Kahe eelmise tunni ülesanne oli loetleda võimalikult palju sinu kodus, koolis või töökohas olevaid asjade interneti seadmeid ning otsustada, kas need põhinevad mikrokontrolleritel, üheplaadiarvutitel või mõlema kombinatsioonil.

Milliste andurite ja täiturseadmetega on iga sinu loetletud seade ühendatud? Mis on iga nende seadmetega ühendatud anduri ja täiturseadme otstarve?

## Loengu järel tehtav viktoriin

[Loengu järel tehtav viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Kordamine ja iseseisev õppimine

* Loe elektri ja elektriahelate kohta lehel [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Loe eri tüüpi temperatuuriandurite kohta juhendist [Seeed Studios Temperature Sensors](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Loe LED-ide kohta lehel [Vikipeedia LED-i leht](https://wikipedia.org/wiki/Light-emitting_diode)

## Ülesanne

[Uuri andureid ja täiturseadmeid](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->