# Anduri abil viljade kvaliteedikontrolli käivitamine

![Selle õppetunni sketšmärkmete ülevaade](../../../../../translated_images/et/lesson-18.92c32ed1d354caa5.webp)

> Sketšmärkmed: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsake pildil.

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Sissejuhatus

Asjade interneti rakendus ei koosne ainult ühest seadmest, mis andmeid kogub ja pilve saadab. Enamasti töötavad mitu seadet koos, et koguda andurite abil andmeid füüsilisest maailmast, teha nende andmete põhjal otsuseid ning suhelda füüsilise maailmaga täiturite või visualiseeringute kaudu.

Selles õppetunnis õpite keerukaid asjade interneti rakendusi kavandama, kasutades mitut andurit ja mitut pilveteenust andmete analüüsimiseks ja talletamiseks ning kuvades vastuse täituri kaudu. Õpite kavandama viljade kvaliteedikontrollisüsteemi prototüüpi, sealhulgas kasutama lähedusandureid asjade interneti rakenduse käivitamiseks ning mõistma, milline võiks olla selle prototüübi arhitektuur.

Selles õppetunnis käsitleme järgmist:

* [Keerukate asjade interneti rakenduste arhitektuuri kavandamine](#architect-complex-iot-applications)
* [Viljade kvaliteedikontrollisüsteemi kavandamine](#design-a-fruit-quality-control-system)
* [Viljade kvaliteedikontrolli käivitamine anduri abil](#trigger-fruit-quality-checking-from-a-sensor)
* [Viljakvaliteedi tuvastis kasutatavad andmed](#data-used-for-a-fruit-quality-detector)
* [Arendusseadmete kasutamine mitme asjade interneti seadme simuleerimiseks](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Tootmiskeskkonnale üleminek](#moving-to-production)

> 🗑 See on selle projekti viimane õppetund, seega ärge unustage pärast selle õppetunni ja ülesande lõpetamist oma pilveteenuseid koristada. Ülesande täitmiseks läheb neid teenuseid vaja, seega lõpetage kindlasti esmalt ülesanne.
>
> Vajaduse korral vaadake juhiseid siit: [projekti koristamise juhend](../../../clean-up.md) .

## Keerukate asjade interneti rakenduste arhitektuuri kavandamine

Asjade interneti rakendused koosnevad paljudest komponentidest. Nende hulka kuuluvad mitmesugused asjad ja mitmesugused internetiteenused.

Asjade interneti rakendusi võib kirjeldada nii: *asjad* (seadmed) saadavad andmeid, millest saadakse *teadmisi*. Need *teadmised* annavad alust *tegevusteks* ettevõtte või protsessi täiustamiseks. Näiteks mootor (asi) saadab temperatuuriandmeid. Neid andmeid kasutatakse hindamaks, kas mootor töötab ootuspäraselt (teadmine). Selle teadmise põhjal seatakse mootori hoolduskava ennetavalt tähtsuse järjekorda (tegevus).

* Erinevad asjad koguvad erinevaid andmeid.
* Asjade interneti teenused annavad nende andmete põhjal teadmisi, täiendades neid mõnikord muudest allikatest pärinevate andmetega.
* Need teadmised viivad tegevusteni, sealhulgas seadmete täiturite juhtimiseni või andmete visualiseerimiseni.

### Asjade interneti etalonarhitektuur

![Asjade interneti etalonarhitektuur](../../../../../translated_images/et/iot-reference-architecture.2278b98b55c6d4e8.webp)

Ülaltoodud diagrammil on kujutatud asjade interneti etalonarhitektuur.

> 🎓 *Etalonarhitektuur* on näidis-arhitektuur, mida saate uute süsteemide kavandamisel eeskujuks võtta. Kui ehitate uut asjade interneti süsteemi, saate järgida seda etalonarhitektuuri, asendades sobivates kohtades seadmed ja teenused enda omadega.

* **Asjad** on seadmed, mis koguvad andurite abil andmeid ja võivad nende tõlgendamiseks kasutada servateenuseid, näiteks pildiandmete tõlgendamiseks mõeldud pildiklassifikaatoreid. Seadmetest saadetakse andmed asjade interneti teenusesse.
* **Teadmised** saadakse serverita rakendustest või talletatud andmete põhjal tehtud analüüsist.
* **Tegevused** võivad olla seadmetele saadetavad käsud või andmete visualiseerimine, mis aitab inimestel otsuseid teha.

![Asjade interneti etalonarhitektuur](../../../../../translated_images/et/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Ülaltoodud diagrammil on kujutatud mõningaid teenustes ja komponentides, mida oleme nendes õppetundides käsitlenud, ning nende omavahelist seost asjade interneti etalonarhitektuuris.

* **Asjad** – kirjutasite seadmekoodi, et koguda anduritelt andmeid ja analüüsida pilte Custom Visioni abil nii pilves kui ka servaseadmes. Need andmed saadeti IoT Hubi.
* **Teadmised** – kasutasite Azure Functionsi IoT Hubi saadetud sõnumitele reageerimiseks ning talletasite andmed hilisema analüüsi jaoks Azure Storage'is.
* **Tegevused** – juhtisite pilves tehtud otsuste ja seadmetele saadetud käskude põhjal täitureid ning visualiseerisite andmeid Azure Mapsi abil.


✅ Mõelge teistele asjade interneti seadmetele, mida olete kasutanud, näiteks nutikodu seadmetele. Millised asjad, teadmised ja tegevused on selle seadme ja selle tarkvaraga seotud?

Seda lahendust saab vastavalt vajadusele laiendada suuremaks või väiksemaks, lisades rohkem seadmeid ja teenuseid.

### Andmed ja turvalisus

Süsteemi arhitektuuri määratledes peate pidevalt arvestama andmete ja turvalisusega.

* Milliseid andmeid teie seade saadab ja vastu võtab?
* Kuidas tuleks neid andmeid turvata ja kaitsta?
* Kuidas tuleks juhtida juurdepääsu seadmele ja pilveteenusele?

✅ Mõelge oma asjade interneti seadmete andmeturbele. Kui suur osa neist andmetest on isiklikud ja neid tuleks hoida privaatsena nii edastamise kui ka talletamise ajal? Milliseid andmeid ei tohiks talletada?

## Viljade kvaliteedikontrollisüsteemi kavandamine

Rakendame nüüd asjade, teadmiste ja tegevuste mõistet viljakvaliteedi tuvastile, et kavandada suurem terviklik rakendus.

Kujutage ette, et teie ülesandeks on ehitada tootmisettevõttes kasutatav viljakvaliteedi tuasti. Viljad liiguvad konveierilindil ning praegu kulutavad töötajad aega viljade käsitsi kontrollimisele ja toorete viljade eemaldamisele. Kulude vähendamiseks soovib ettevõtte omanik automatiseeritud süsteemi.

✅ Üks asjade interneti levikuga kaasnev suundumus (ja üldisemalt tehnoloogia arenguga) on see, et masinad asendavad käsitsitööd. Uurige: kui palju töökohti arvatakse asjade interneti tõttu kaduvat? Kui palju uusi töökohti luuakse asjade interneti seadmete ehitamiseks?

Peate ehitama süsteemi, mis tuvastab viljad nende konveierilindile jõudmisel, pildistab need ja kontrollib neid servas töötava tehisintellekti mudeli abil. Seejärel saadetakse tulemused pilve talletamiseks ning kui vili on toores, antakse teavitus, et selle saaks eemaldada.

|   |   |
| - | - |
| **Asjad** | Konveierilindile saabuvaid vilju tuvastav seade<br>Kaamera viljade pildistamiseks ja klassifitseerimiseks<br>Klassifikaatorit käitav servaseade<br>Seade tooretest viljadest teavitamiseks |
| **Teadmised** | Otsus viljade küpsust kontrollida<br>Küpsusklassifikatsiooni tulemuste talletamine<br>Otsus, kas toorestest viljadest tuleb teavitada |
| **Tegevused** | Käsu saatmine seadmele vilja pildistamiseks ja pildiklassifikaatoriga kontrollimiseks<br>Käsu saatmine seadmele, et anda märku vilja toorusest |

### Rakenduse prototüübi loomine

![Viljade kvaliteedikontrolli asjade interneti etalonarhitektuur](../../../../../translated_images/et/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Ülaltoodud diagrammil on kujutatud selle prototüüprakenduse etalonarhitektuuri.

* Lähedusanduriga asjade interneti seade tuvastab vilja saabumise. See saadab pilve sõnumi, et vili on tuvastatud.
* Pilves töötav serverita rakendus saadab teisele seadmele käsu pildistada ja pilti klassifitseerida.
* Kaameraga asjade interneti seade teeb pildi ja saadab selle servas töötavale pildiklassifikaatorile. Seejärel saadetakse tulemused pilve.
* Pilves töötav serverita rakendus talletab selle teabe, et seda hiljem analüüsida ja teada saada, kui suur osa viljadest on toored. Kui vili on toores, saadab rakendus teisele asjade interneti seadmele käsu teavitada tehase töötajaid LED-i abil toorest viljast.

> 💁 Kogu selle asjade interneti rakenduse saaks rakendada ühes seadmes, kuhu oleks sisse ehitatud kogu pildiklassifikatsiooni käivitamise ja LED-i juhtimise loogika. IoT Hubi saaks kasutada vaid tuvastatud toorete viljade arvu jälgimiseks ja seadme konfigureerimiseks. Selles õppetunnis laiendatakse rakendust, et näidata suuremahuliste asjade interneti rakenduste põhimõtteid.

Prototüübi puhul rakendate selle kõik ühes seadmes. Kui kasutate mikrokontrollerit, kasutate pildiklassifikaatori käitamiseks eraldi servaseadet. Olete juba õppinud suurema osa sellest, mida selle ehitamiseks vaja läheb.

## Viljade kvaliteedikontrolli käivitamine anduri abil

Asjade interneti seade vajab mingit päästikut, mis annaks märku, et vili on klassifitseerimiseks valmis. Üks võimalus on mõõta kaugust andurini, et tuvastada, millal vili asub konveierilindil õiges kohas.

![Lähedusandurid suunavad laserkiire sellistele objektidele nagu banaanid ja mõõdavad, kui kaua kulub aega, kuni kiir tagasi peegeldub](../../../../../translated_images/et/proximity-sensor.f5cd752c77fb62fe.webp)

Lähedusanduritega saab mõõta anduri ja objekti vahelist kaugust. Tavaliselt saadavad need välja elektromagnetkiire, näiteks laserkiire või infrapunavalguse, ning tuvastavad seejärel objektilt tagasi peegelduva kiirguse. Laserkiire väljasaatmise ja signaali tagasipeegeldumise vahelist aega saab kasutada kauguse arvutamiseks.

> 💁 Tõenäoliselt olete lähedusandureid kasutanud seda teadmata. Enamik nutitelefone lülitab ekraani välja, kui hoiate telefoni kõrva ääres, et te ei lõpetaks kogemata kõnet kõrvalestaga. See toimib lähedusanduri abil, mis tuvastab kõne ajal ekraani lähedal oleva objekti ja lülitab puutefunktsioonid välja, kuni telefon on objektist piisavalt kaugel.

### Ülesanne – viljade kvaliteedi tuvastamise käivitamine kaugusanduri abil

Lähedusanduri abil objekti tuvastamiseks järgige oma asjade interneti seadme kasutamise vastavat juhendit:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Ühe plaadi arvuti – Raspberry Pi](pi-proximity.md)
* [Ühe plaadi arvuti – virtuaalne seade](virtual-device-proximity.md)

## Viljakvaliteedi tuvastis kasutatavad andmed

Viljakvaliteedi tuasti prototüüp koosneb mitmest omavahel suhtlevast komponendist.

![Omavahel suhtlevad komponendid](../../../../../translated_images/et/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Lähedusandur mõõdab kaugust viljani ja saadab selle teabe IoT Hubi
* IoT Hubist kaameraseadmele saadetav kaamera juhtimise käsk
* IoT Hubi saadetavad pildiklassifikatsiooni tulemused
* IoT Hubist LED-iga seadmele saadetav käsk, millega antakse märku vilja toorusest

Sõnumite struktuur tuleks määratleda enne rakenduse ehitamist.

> 💁 Peaaegu iga kogenud arendaja on oma karjääri jooksul kulutanud tunde, päevi või isegi nädalaid vigade otsimisele, mida põhjustavad saadetavate andmete erinevused võrreldes oodatud andmetega.

Näiteks: kui saadate temperatuuriandmeid, kuidas määratleksite JSON-i? Võiksite lisada välja nimega `temperature`, või kasutada levinud lühendit `temp`.

```json
{
    "temperature": 20.7
}
```

võrreldes:

```json
{
    "temp": 20.7
}
```

Arvestada tuleb ka ühikutega: kas temperatuur on °C või °F? Kui mõõdate temperatuuri tarbijaseadmega ja muudate selle kuvamisühikuid, peate tagama, et pilve saadetavad ühikud jäävad samaks.

✅ Uurige: kuidas põhjustasid ühikuprobleemid selle, et $125 miljoni dollari suurune Mars Climate Orbiter hävis?

Mõelge viljakvaliteedi tuasti jaoks saadetavatele andmetele. Kuidas määratleksite iga sõnumi? Kus analüüsiksite andmeid ja otsustaksite, milliseid andmeid saata?

Näiteks pildiklassifikatsiooni käivitamine lähedusanduri abil. Asjade interneti seade mõõdab kaugust, aga kus tehakse otsus? Kas seade otsustab, et vili on piisavalt lähedal, ja saadab sõnumi, mis käsib IoT Hubil klassifikatsioon käivitada? Või saadab see kaugusmõõtmised ja jätab otsuse IoT Hubi teha?

Sellistele küsimustele on vastus: see sõltub olukorrast. Iga kasutusjuht on erinev, mistõttu peab asjade interneti arendajana mõistma ehitatavat süsteemi, selle kasutusviisi ja tuvastatavaid andmeid.

* Kui otsuse teeb IoT Hub, peate saatma mitu kaugusmõõtmist.
* Liiga paljude sõnumite saatmine suurendab IoT Hubi maksumust ja asjade interneti seadmete jaoks vajaliku ribalaiuse hulka (eriti miljonite seadmetega tehases). See võib ka teie seadet aeglustada.
* Kui teete otsuse seadmes, peate tagama võimaluse seadme konfigureerimiseks, et masinat täppishäälestada.

## Arendusseadmete kasutamine mitme asjade interneti seadme simuleerimiseks

Prototüübi ehitamiseks peate oma asjade interneti arenduskomplekti panema käituma nagu mitu seadet, mis saadavad telemeetriat ja reageerivad käskudele.

### Mitme asjade interneti seadme simuleerimine Raspberry Pi või virtuaalse asjade interneti riistvaraga

Ühe plaadi arvuti, näiteks Raspberry Pi kasutamisel saate korraga käitada mitut rakendust. See tähendab, et saate simuleerida mitut asjade interneti seadet, luues mitu rakendust – ühe iga seadme jaoks. Näiteks saate iga seadme rakendada eraldi Pythoni failina ja käitada neid eri terminaliseanssides.

> 💁 Pidage meeles, et mõni riistvara ei tööta, kui mitu rakendust sellele korraga juurde pääsevad.

### Mitme seadme simuleerimine mikrokontrolleris

Mikrokontrollerite puhul on mitme seadme simuleerimine keerulisem. Erinevalt ühe plaadi arvutitest ei saa neis korraga käitada mitut rakendust; kogu eraldi asjade interneti seadmete loogika tuleb lisada ühte rakendusse.

Mõned soovitused selle lihtsustamiseks:

* Loo iga IoT-seadme jaoks üks või mitu klassi – näiteks klassid nimega `DistanceSensor`, `ClassifierCamera`, `LEDController`. Igal neist võib olla oma `setup` ja `loop` meetodid, mida kutsub peamine `setup` ja `loop` funktsioonid.
* Käsitle käske ühes kohas ja suuna need vajaduse korral vastavasse seadmeklassi.
* Peamises `loop` funktsioonis peate arvestama iga seadme ajastusega. Näiteks kui üks seadmeklass peab töötlema andmeid iga 10 sekundi järel ja teine iga 1 sekundi järel, siis kasutage peamises `loop` funktsioonis 1-sekundilist viivitust. Iga `loop` kutse käivitab vastava koodi seadme jaoks, mis peab töötlema andmeid iga sekundi järel. Kasutage iga tsükli loendamiseks loendurit ja töödelge teist seadet siis, kui loendur jõuab 10-ni ((seejärel lähtestage loendur)).

## Tootmisse üleminek

Prototüüp on lõpliku tootmissüsteemi alus. Tootmisele üleminekul oleksid mõned erinevused järgmised:

* Tugevdatud komponendid – kasutage riistvara, mis on loodud taluma tehases esinevat müra, kuumust, vibratsiooni ja koormust.
* Sisekommunikatsiooni kasutamine – osa komponente suhtleks otse, vältides andmete liikumist pilve kaudu, ning saadaks pilve ainult salvestamist vajavad andmed. See, kuidas seda tehakse, sõltub tehase seadistusest: kasutada võib kas otseühendust või käitada osa IoT-teenusest servas lüüsseadme abil.
* Konfigureerimisvalikud – iga tehas ja kasutusjuht on erinev, seega peab riistvara olema konfigureeritav. Näiteks võib lähedusanduril olla vaja tuvastada erinevaid puuvilju eri kaugustelt. Selle asemel et tuvastamise käivitamiseks vajalik kaugus koodi sisse kirjutada, peaks see olema konfigureeritav pilve kaudu, näiteks seadmekaksiku abil.
* Puuviljade automaatne eemaldamine – ebaküpsest puuviljast märku andva LED-i asemel eemaldaksid selle automaatsed seadmed.

✅ Uuri järele: mille poolest võiksid tootmisseadmed veel arenduskomplektidest erineda?

---

## 🚀 Väljakutse

Selles õppetunnis õppisid mõningaid põhimõtteid, mida pead IoT-süsteemi arhitektuuri kavandamisel teadma. Mõtle tagasi eelmistele projektidele. Kuidas sobituksid need eespool näidatud viitearhitektuuriga?

Vali üks seni tehtud projektidest ja mõtle, kuidas kavandada keerukamat lahendust, mis ühendaks projektides käsitletust rohkem võimalusi. Joonista arhitektuur ning mõtle läbi kõik vajalikud seadmed ja teenused.

Näiteks sõiduki jälgimisseade, mis ühendab GPS-i anduritega, et jälgida näiteks külmutusveoki temperatuuri, mootori sisse- ja väljalülitusaegu ning juhi isikut. Millised seadmed ja teenused on kaasatud, milliseid andmeid edastatakse ning milliseid turvalisuse ja privaatsusega seotud asjaolusid tuleb arvestada?

## Loengu lõpu test

[Loengu lõpu test](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Kordamine ja iseseisev õpe

* Loe IoT-arhitektuuri kohta lähemalt [Microsoft Docsi Azure'i IoT viitearhitektuuri dokumentatsioonist](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Loe seadmekaksikute kohta lähemalt [Microsoft Docsi IoT Hubi dokumentatsioonist, kus selgitatakse seadmekaksikute mõistmist ja kasutamist](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Loe OPC-UA kohta – see on tööstusautomaatikas kasutatav masinatevahelise side protokoll – [Wikipedia OPC-UA lehelt](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Ülesanne

[Koosta puuviljade kvaliteedi tuvastaja](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->