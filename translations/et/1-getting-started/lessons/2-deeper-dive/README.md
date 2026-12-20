# IoT-i põhjalikum käsitlus

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-2.324b0580d620c25e.webp)

> Visuaalse kokkuvõtte autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pilti.

See õppetund toimus sarja [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) raames, mida korraldas [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Õppetund koosnes kahest videost: ühe tunni pikkusest õppetunnist ja ühe tunni pikkusest konsultatsioonitunnist, kus käsitleti õppetunni osi põhjalikumalt ja vastati küsimustele.

[![2. õppetund: IoT-i põhjalikum käsitlus](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![2. õppetund: IoT-i põhjalikum käsitlus – konsultatsioonitund](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Videote vaatamiseks klõpsake ülalolevaid pilte

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Sissejuhatus

Selles õppetunnis käsitletakse põhjalikumalt mõnda eelmises õppetunnis tutvustatud mõistet.

Selles õppetunnis käsitleme järgmist:

* [IoT-rakenduse komponendid](#components-of-an-iot-application)
* [Mikrokontrollerite põhjalikum käsitlus](#deeper-dive-into-microcontrollers)
* [Üheplaadiarvutite põhjalikum käsitlus](#deeper-dive-into-single-board-computers)

## IoT-rakenduse komponendid

IoT-rakenduse kaks komponenti on *Internet* ja *asi*. Vaatame neid kahte komponenti veidi üksikasjalikumalt.

### Asi

![Raspberry Pi 4](../../../../../translated_images/et/raspberry-pi-4.fd4590d308c3d456.webp)

IoT-rakenduse **asi** osa viitab seadmele, mis suudab füüsilise maailmaga suhelda. Need seadmed on tavaliselt väikesed ja odavad arvutid, mis töötavad madalal taktsagedusel ja tarbivad vähe energiat – näiteks lihtsad mikrokontrollerid, mille RAM-i maht on kilobaitides (erinevalt gigabaitidest personaalarvutis) ja mis töötavad vaid mõnesaja megahertsi taktsagedusel (erinevalt gigahertsidest personaalarvutis), kuid tarbivad mõnikord nii vähe energiat, et saavad patareidel töötada nädalaid, kuid või isegi aastaid.

Need seadmed suhtlevad füüsilise maailmaga kas ümbritsevast andurite abil andmeid kogudes või väljundeid ehk täitureid juhtides, et füüsilisi muutusi esile kutsuda. Tüüpiline näide on nutikas termostaat – seade, millel on temperatuuriandur, soovitud temperatuuri seadistamise võimalus (näiteks ketta või puuteekraani abil) ning ühendus kütte- või jahutussüsteemiga, mida saab sisse lülitada, kui tuvastatud temperatuur jääb soovitud vahemikust välja. Temperatuuriandur tuvastab, et ruum on liiga külm, ja täitur lülitab kütte sisse.

![Joonis, millel temperatuur ja ketas on IoT-seadme sisendid ning kütteseadme juhtimine väljund](../../../../../translated_images/et/basic-thermostat.a923217fd1f37e5a.webp)

IoT-seadmetena võib toimida väga lai valik erinevaid seadmeid, alates spetsiaalsest riistvarast, mis tuvastab vaid üht asja, kuni üldotstarbeliste seadmeteni, sealhulgas sinu nutitelefonini! Nutitelefon saab andurite abil ümbritsevat maailma tuvastada ja täiturite abil sellega suhelda – näiteks tuvastada GPS-anduriga sinu asukoha ning anda kõlari abil sihtkohta jõudmiseks navigeerimisjuhiseid.

✅ Mõtle teistele sind ümbritsevatele süsteemidele, mis loevad andurilt andmeid ja kasutavad neid otsuste tegemiseks. Üks näide on ahju termostaat. Kas leiad veel näiteid?

### Internet

IoT-rakenduse **Interneti** osa koosneb rakendustest, millega IoT-seade saab andmete saatmiseks ja vastuvõtmiseks ühenduda, ning muudest rakendustest, mis saavad IoT-seadmelt saadud andmeid töödelda ja aidata otsustada, milliseid päringuid IoT-seadmete täituritele saata.

Tüüpilise lahenduse puhul ühendub IoT-seade mõne pilveteenusega, mis tegeleb näiteks turvalisusega, võtab vastu IoT-seadmelt saabunud sõnumeid ja saadab seadmele sõnumeid tagasi. See pilveteenus ühendub seejärel teiste rakendustega, mis saavad andurite andmeid töödelda või talletada või kasutada neid koos teiste süsteemide andmetega otsuste tegemiseks.

Seadmed ei loo alati ise otse Wi-Fi või juhtmega ühenduse kaudu Interneti-ühendust. Mõned seadmed kasutavad omavahel suhtlemiseks võrgustikvõrku ja selliseid tehnoloogiaid nagu Bluetooth ning ühenduvad Interneti-ühendusega jaotusseadme kaudu.

Nutika termostaadi näite puhul ühenduks termostaat koduse Wi-Fi kaudu pilves töötava pilveteenusega. See saadaks temperatuurinäidud pilveteenusele, kust need kirjutataks andmebaasi, mis võimaldaks majaomanikul telefonirakenduse abil praegust ja varasemat temperatuuri vaadata. Teine pilveteenus teaks, millist temperatuuri majaomanik soovib, ning saadaks pilveteenuse kaudu IoT-seadmele sõnumeid, et käskida küttesüsteem sisse või välja lülitada.

![Joonis, millel temperatuur ja ketas on IoT-seadme sisendid, IoT-seade suhtleb pilvega kahes suunas, pilv suhtleb omakorda kahes suunas telefoniga ning IoT-seadme väljundina juhitakse kütteseadet](../../../../../translated_images/et/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Veel nutikam versioon võiks kasutada pilves tehisintellekti ning teiste IoT-seadmetega ühendatud andurite, näiteks kasutatavaid ruume tuvastavate kohalolekuandurite andmeid, samuti ilmaandmeid ja isegi sinu kalendrit, et teha otsuseid temperatuuri nutikaks seadistamiseks. Näiteks võib see kütte välja lülitada, kui kalendrist selgub, et oled puhkusel, või lülitada kütte välja ruumide kaupa, olenevalt sellest, milliseid ruume kasutad, ning õppida andmete põhjal aja jooksul üha täpsemalt toimima.

![Joonis, millel mitu temperatuuriandurit ja ketas on IoT-seadme sisendid, IoT-seade suhtleb pilvega kahes suunas, pilv suhtleb omakorda kahes suunas telefoni, kalendri ja ilmateenusega ning IoT-seadme väljundina juhitakse kütteseadet](../../../../../translated_images/et/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Millised muud andmed võiksid Interneti-ühendusega termostaadi nutikamaks muuta?

### IoT äärealal

Kuigi IoT-i I tähistab Internetti, ei pea need seadmed Interneti-ühendust kasutama. Mõnel juhul saavad seadmed ühenduda ääreseadmetega – need on sinu kohalikus võrgus töötavad lüüsiseadmed, mis võimaldavad andmeid töödelda ilma Interneti kaudu päringut tegemata. See võib olla kiirem, kui andmeid on palju või Interneti-ühendus on aeglane; samuti võimaldab see töötada võrguühenduseta kohtades, kus Interneti-ühendus pole võimalik, näiteks laeval või humanitaarkriisile reageerides katastroofipiirkonnas, ning aitab hoida andmeid privaatsena. Mõnes seadmes on pilvetööriistade abil loodud töötlemiskood, mis käivitatakse kohapeal, et andmeid koguda ja neile reageerida ilma otsuste tegemiseks Interneti-ühendust kasutamata.

Üks näide on nutikodu seade, näiteks Apple HomePod, Amazon Alexa või Google Home, mis kuulab sinu häält pilves treenitud, kuid seadmes kohapeal töötavate tehisintellekti mudelite abil. Need seadmed aktiveeruvad teatud sõna või fraasi ütlemisel ning saadavad alles seejärel sinu kõne töötlemiseks Interneti kaudu edasi. Seade lõpetab kõne saatmise sobival hetkel, näiteks siis, kui tuvastab sinu kõnes pausi. Kõike, mida ütled enne seadme äratamist äratussõnaga, ja kõike, mida ütled pärast seda, kui seade on kuulamise lõpetanud, ei saadeta Interneti kaudu seadme pakkujale ning see jääb seetõttu privaatseks.

✅ Mõtle muudele olukordadele, kus privaatsus on oluline ja andmeid oleks parem töödelda äärealal, mitte pilves. Vihjeks mõtle kaameratega või muude pildiseadmetega IoT-seadmetele.

### IoT turvalisus

Iga Interneti-ühenduse puhul on turvalisus oluline. On üks vana nali: „IoT-i S tähistab turvalisust” – IoT-is pole aga tähte S, mis vihjab sellele, et see pole turvaline.

IoT-seadmed ühenduvad pilveteenusega ning on seetõttu sama turvalised kui see pilveteenus – kui pilveteenus lubab ühenduda mis tahes seadmel, saab saata pahatahtlikke andmeid või korraldada viiruserünnakuid. Sellel võivad olla väga reaalsed tagajärjed, sest IoT-seadmed suhtlevad teiste seadmetega ja juhivad neid. Näiteks [Stuxneti ussviirus](https://wikipedia.org/wiki/Stuxnet) manipuleeris tsentrifuugide ventiilidega, et neid kahjustada. Häkkerid on ära kasutanud ka [nõrka turvalisust, et pääseda ligi beebimonitoridele](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) ja teistele kodustele jälgimisseadmetele.

> 💁 Mõnikord töötavad IoT-seadmed ja ääreseadmed Internetist täielikult eraldatud võrgus, et hoida andmeid privaatsena ja turvaliselt. Seda nimetatakse [füüsiliseks eraldamiseks](https://wikipedia.org/wiki/Air_gap_(networking)).

## Mikrokontrollerite põhjalikum käsitlus

Eelmises õppetunnis tutvustasime mikrokontrollereid. Vaatame neid nüüd põhjalikumalt.

### CPU

CPU on mikrokontrolleri „aju”. See on protsessor, mis käivitab sinu koodi ning saab ühendatud seadmetest andmeid vastu võtta ja neile andmeid saata. CPU-l võib olla üks või mitu tuuma – sisuliselt üks või mitu CPU-d, mis saavad sinu koodi käivitamiseks koos töötada.

CPU-d vajavad kella, mis tiksub mitu miljonit või miljardit korda sekundis. Iga tiks ehk tsükkel sünkroonib toiminguid, mida CPU saab teha. Iga tiksi ajal saab CPU täita programmi käsu, näiteks tuua andmeid välisseadmest või teha matemaatilise arvutuse. See korrapärane tsükkel võimaldab kõik toimingud lõpule viia enne järgmise käsu töötlemist.

Mida kiirem on taktsükkel, seda rohkem käske saab sekundis töödelda ja seda kiirem on CPU. CPU kiirust mõõdetakse ühikuga [herts (Hz)](https://wikipedia.org/wiki/Hertz), mis on standardühik: 1 Hz tähendab üht tsüklit ehk üht taksit sekundis.

> 🎓 CPU kiirust väljendatakse sageli ühikutes MHz või GHz. 1 MHz on 1 miljon Hz ja 1 GHz on 1 miljard Hz.

> 💁 CPU-d käivitavad programme [käsutsüklit kasutades](https://wikipedia.org/wiki/Instruction_cycle). Iga taksi ajal toob CPU järgmise käsu mälust, dekodeerib selle ja seejärel täidab, näiteks aritmeetika-loogikaüksuse abil (ALU) kahe arvu liitmiseks. Mõne käsu täitmiseks kulub mitu taksi, nii et järgmine tsükkel algab alles pärast käsu lõpetamist, järgmisel taksil.

![Joonis käsutsüklist: käsk tuuakse RAM-is salvestatud programmist, seejärel dekodeeritakse ja täidetakse CPU-s](../../../../../translated_images/et/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontrollerite taktsagedus on palju väiksem kui laua- või sülearvutitel ja isegi enamikul nutitelefonidel. Näiteks Wio Terminali CPU töötab sagedusel 120 MHz ehk 120 000 000 tsüklit sekundis.

✅ Keskmisel PC-l või Macil on mitmetuumaline CPU, mis töötab mitme gigahertsi sagedusel; see tähendab, et kell tiksub miljardeid kordi sekundis. Uuri välja oma arvuti taktsagedus ja võrdle, mitu korda kiirem see on Wio Terminalist.

Iga taktsükkel tarbib energiat ja tekitab soojust. Mida kiiremini kell tiksub, seda rohkem energiat kulub ja seda rohkem soojust tekib. PC-del on jahutusradiaatorid ja ventilaatorid soojuse eemaldamiseks, ilma milleta kuumeneksid need üle ja lülituksid mõne sekundi jooksul välja. Mikrokontrolleritel pole sageli kumbagi, sest need töötavad palju jahedamalt ja seega ka palju aeglasemalt. PC-d töötavad vooluvõrgust või suurte akudega mõne tunni, mikrokontrollerid aga väikeste patareidega päevi, kuid või isegi aastaid. Mikrokontrollerite tuumad võivad töötada ka eri kiirustel: kui CPU koormus on väike, lülitutakse energiatarbe vähendamiseks aeglasematele ja väiksema energiakuluga tuumadele.

> 💁 Mõned PC-d ja Macid kasutavad samuti kiirete ja suure energiatarbega tuumade ning aeglasemate ja väiksema energiakuluga tuumade kombinatsiooni, et aku säästmiseks nende vahel ümber lülituda. Näiteks saab uusimate Apple'i sülearvutite M1-kiip olenevalt käimasolevast ülesandest aku kestvuse või kiiruse optimeerimiseks lülituda nelja jõudlustuuma ja nelja energiatõhusa tuuma vahel.

✅ Uuri veidi: loe CPU-de kohta [Wikipedia CPU-d käsitlevast artiklist](https://wikipedia.org/wiki/Central_processing_unit)

#### Ülesanne

Uuri Wio Terminali.

Kui kasutad nendes õppetundides Wio Terminali, proovi leida CPU. Otsi üles *Riistvara ülevaate* jaotis [Wio Terminali tootelehel](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) olev sisemuse pilt ning proovi leida CPU tagaküljel oleva läbipaistva plastakna kaudu.

### Mälu

Mikrokontrolleritel on tavaliselt kahte tüüpi mälu: programmimälu ja muutmälu (RAM).

Programmimälu on püsimälu, mis tähendab, et sinna kirjutatu säilib ka siis, kui seadmel pole toidet. Selles mälus hoitakse sinu programmi koodi.

RAM on mälu, mida programm töötamiseks kasutab. See sisaldab sinu programmi eraldatud muutujaid ja välisseadmetest kogutud andmeid. RAM on muutmälu: toite katkemisel selle sisu kaob ja programm lähtestatakse.

> 🎓 Programmimälus hoitakse sinu koodi ning see säilib ka siis, kui toide puudub.

> 🎓 RAM-i kasutatakse programmi käivitamiseks ja toite katkemisel selle sisu lähtestatakse.

Nagu protsessor, on ka mikrokontrolleri mälu mitu suurusjärku väiksem kui PC-l või Macil. Tüüpilisel PC-l võib olla 8 gigabaiti (GB) muutmälu ehk RAM-i või 8 000 000 000 baiti; igasse baiti mahub üks täht või arv vahemikus 0–255. Mikrokontrolleril on aga ainult kilobaite (KB) RAM-i, kus üks kilobait on 1000 baiti. Eespool mainitud Wio terminalil on 192 KB RAM-i ehk 192 000 baiti – üle 40 000 korra vähem kui keskmisel PC-l!

Allolev joonis näitab 192 KB ja 8 GB suhtelist suuruse erinevust – keskel olev väike täpp tähistab 192 KB.

![192 KB ja 8 GB võrdlus – üks on teisest üle 40 000 korra suurem](../../../../../translated_images/et/ram-comparison.6beb73541b42ac6f.webp)

Ka programmide salvestusruum on väiksem kui PC-l. Tüüpilisel PC-l võib programmide salvestamiseks olla 500 GB kõvaketas, mikrokontrolleril aga ainult kilobaite või ehk mõni megabait (MB) salvestusruumi (1 MB on 1000 KB ehk 1 000 000 baiti). Wio terminalil on programmide salvestamiseks 4 MB.

✅ Uuri veidi järele: kui palju RAM-i ja salvestusruumi on arvutil, millega seda loed? Kuidas see mikrokontrolleriga võrreldes on?

### Sisend/Väljund

Mikrokontrollerid vajavad sisend- ja väljund (I/O) ühendusi, et lugeda andmeid anduritelt ja saata juhtsignaale täituritele. Tavaliselt on neil mitu üldotstarbelist sisend-/väljund- (GPIO) viiku. Tarkvaras saab need viigud seadistada sisendiks (ehk need võtavad signaali vastu)või väljundiks (ehk saadavad signaali).

🧠⬅️ Sisendviike kasutatakse anduritelt väärtuste lugemiseks

🧠➡️ Väljundviigud saadavad täituritele juhiseid

✅ Saad selle kohta rohkem teada järgmises õppetunnis.

#### Ülesanne

Uuri Wio Terminali.

Kui kasutad nendes õppetundides Wio Terminali, leia GPIO-viigud. Vaata *viikude skeemi* jaotist [Wio Terminali tootelehel](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) et teada saada, millised viigud on millised. Wio Terminaliga on kaasas kleebis, mille saab kinnitada seadme tagaküljele ja millel on viikude numbrid. Kui sa pole seda veel teinud, kleebi see nüüd külge.

### Füüsiline suurus

Mikrokontrollerid on tavaliselt väikesed; kõige väiksem, näiteks [Freescale Kinetis KL03 MCU, mahub golfipalli lohukesse](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Ainuüksi PC protsessor võib olla mõõtmetega 40 mm × 40 mm; see ei hõlma jahutusradiaatoreid ja ventilaatoreid, mida on vaja, et protsessor saaks ülekuumenemata töötada kauem kui mõne sekundi. See on tervest mikrokontrollerist märksa suurem. Mikrokontrolleri, korpuse, ekraani ning mitmesuguste ühenduste ja komponentidega Wio Terminali arenduskomplekt pole palju suurem kui paljas Intel i9 protsessor ning on märksa väiksem kui jahutusradiaatori ja ventilaatoriga protsessor!

| Seade                          | Suurus                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm × 2 mm × 1 mm     |
| Wio Terminal                    | 72 mm × 57 mm × 12 mm    |
| Intel i9 protsessor koos jahutusradiaatori ja ventilaatoriga | 136 mm × 145 mm × 103 mm |

### Raamistikud ja operatsioonisüsteemid

Väikese kiiruse ja vähese mälu tõttu ei käita mikrokontrollerid operatsioonisüsteemi (OS-i) töölaua tähenduses. Operatsioonisüsteem, mis paneb arvuti tööle (Windows, Linux või macOS) vajab palju mälu ja arvutusvõimsust, et täita ülesandeid, mida mikrokontrolleril üldse vaja pole. Pea meeles, et mikrokontrollerid programmeeritakse tavaliselt täitma üht või mitut väga kindlat ülesannet, erinevalt üldotstarbelisest arvutist, nagu PC või Mac, mis peab toetama kasutajaliidest, esitama muusikat või filme, pakkuma tööriistu dokumentide või koodi kirjutamiseks, võimaldama mängida mänge või sirvida internetti.

Mikrokontrolleri programmeerimiseks ilma operatsioonisüsteemita vajad tööriistu, mis võimaldavad koodi koostada nii, et mikrokontroller saaks seda käitada, ning kasutada API-sid, mille abil saab suhelda välisseadmetega. Iga mikrokontroller on erinev, seega toetavad tootjad tavaliselt standardseid raamistikke, mis võimaldavad järgida kindlat „retsepti“, et koostada kood ja käitada seda kõigil vastavat raamistikku toetavatel mikrokontrolleritel.

Mikrokontrollereid saab programmeerida ka operatsioonisüsteemiga – sageli nimetatakse seda reaalaja operatsioonisüsteemiks (RTOS-iks), sest need on loodud välisseadmetele ja neilt andmete reaalajas edastamiseks. Need operatsioonisüsteemid on väga kerged ja pakuvad näiteks järgmisi võimalusi:

* Mitmelõimeline töötlus, mis võimaldab koodil käitada korraga rohkem kui üht koodiplokki kas mitmel tuumal või ühel tuumal kordamööda
* Võrgundus, mis võimaldab interneti kaudu turvaliselt suhelda
* Graafilise kasutajaliidese (GUI) komponendid kasutajaliideste loomiseks (UI) ekraaniga seadmetes.

✅ Tutvu mõne RTOS-iga: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino logo](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) on ilmselt kõige populaarsem mikrokontrollerite raamistik, eriti õpilaste, harrastajate ja isetegijate seas. Arduino on avatud lähtekoodiga elektroonikaplatvorm, mis ühendab tarkvara ja riistvara. Arduino ühilduvaid plaate saab osta nii Arduinolt endalt kui ka teistelt tootjatelt ning seejärel programmeerida Arduino raamistikku kasutades.

Arduino plaadid programmeeritakse C- või C++-keeles. C/C++ võimaldab kompileerida koodi väga väikeseks ja panna selle kiiresti tööle, mis on vajalik piiratud ressurssidega seadmes, näiteks mikrokontrolleris. Arduino rakenduse põhiosa nimetatakse visandiks (sketch) ja see on C/C++-kood kahe funktsiooniga – `setup` ja `loop`. Kui plaat käivitub, käitab Arduino raamistiku kood kõigepealt funktsiooni `setup` üks kord ja seejärel käitab `loop` funktsiooni ikka ja jälle, jätkates seda seni, kuni toide välja lülitatakse.

Seadistuskoodi kirjutad `setup` funktsiooni, näiteks WiFi ja pilveteenustega ühenduse loomiseks või sisend- ja väljundviikude lähtestamiseks. Tsüklis käitatav kood sisaldab seejärel töötlemistoiminguid, näiteks andurilt väärtuse lugemist ja selle pilve saatmist. Tavaliselt lisad igasse tsüklisse viivituse. Näiteks kui tahad, et anduriandmeid saadetaks iga 10 sekundi järel, lisad tsükli lõppu 10-sekundilise viivituse, et mikrokontroller saaks energiat säästes uinuda. Seejärel käivitab see 10 sekundi pärast tsükli uuesti.

![Arduino visand, mis käivitab esmalt setup-funktsiooni ja seejärel käitab loop-funktsiooni korduvalt](../../../../../translated_images/et/arduino-sketch.79590cb837ff7a7c.webp)

✅ Seda programmi ülesehitust nimetatakse *sündmussilmuseks* või *sõnumisilmuseks*. Paljud rakendused kasutavad seda taustal ning see on standardne lahendus enamikus töölauarakendustes, mis töötavad operatsioonisüsteemides nagu Windows, macOS või Linux. `loop` kuulab kasutajaliidese komponentide, näiteks nuppude või seadmete, näiteks klaviatuuri sõnumeid ja reageerib neile. Lisateavet leiad sellest [sündmussilmust rääkivast artiklist](https://wikipedia.org/wiki/Event_loop).

Arduino pakub standardteeke mikrokontrollerite ja sisend-/väljundviikudega suhtlemiseks. Nende tegelik teostus erineb mikrokontrolleriti. Näiteks [`delay` funktsioon](https://www.arduino.cc/reference/en/language/functions/time/delay/) peatab programmi määratud ajaks ning [`digitalRead` funktsioon](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) loeb antud viigult väärtuse `HIGH` või `LOW` olenemata sellest, millisel plaadil koodi käitatakse. Tänu standardteekidele saab ühele plaadile kirjutatud Arduino koodi teiste Arduino plaatide jaoks uuesti kompileerida ja käitada, kui viigud on samad ning plaadid toetavad samu võimalusi.

Arduino jaoks on olemas suur kolmandate osapoolte teekide ökosüsteem, mis võimaldab lisada projektidele funktsioone, näiteks kasutada andureid ja täitureid või luua ühenduse pilvepõhiste IoT-teenustega.

##### Ülesanne

Uuri Wio Terminali.

Kui kasutad nendes õppetundides Wio Terminali, loe eelmises õppetunnis kirjutatud kood uuesti läbi. Leia `setup` ja `loop` funktsioon. Jälgi jadaväljundit ja vaata, kuidas loop-funktsiooni korduvalt välja kutsutakse. Proovi lisada koodi `setup` funktsiooni, mis kirjutab jadaporti, ja jälgi, et see kood käivitatakse ainult üks kord iga taaskäivituse ajal. Taaskäivita seade külje peal oleva toitelülitiga, et näha, et kood käivitatakse iga kord, kui seade taaskäivitub.

## Süveneme üheplaadiarvutitesse

Eelmises õppetunnis tutvustasime üheplaadiarvuteid. Vaatame neid nüüd lähemalt.

### Raspberry Pi

![Raspberry Pi logo](../../../../../translated_images/et/raspberry-pi-logo.4efaa16605cee054.webp)

Raspberry Pi [Sihtasutus](https://www.raspberrypi.org) on 2009. aastal Ühendkuningriigis asutatud heategevusorganisatsioon, mille eesmärk on edendada arvutiteaduse õpet, eriti koolides. Selle eesmärgi osana töötas sihtasutus välja üheplaadiarvuti nimega Raspberry Pi. Raspberry Pi arvuteid on praegu saadaval kolmes variandis: täissuuruses versioon, väiksem Pi Zero ja arvutusmoodul, mille saab integreerida oma IoT-seadmesse.

![Raspberry Pi 4](../../../../../translated_images/et/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi täissuuruses mudeli uusim versioon on Raspberry Pi 4B. Sellel on neljatuumaline (4-tuumaline) 1,5 GHz protsessor, 2, 4 või 8 GB RAM-i, gigabitine Ethernet, WiFi, kaks 4K-ekraane toetavat HDMI-porti, heli- ja komposiitvideosignaali väljund, USB-pordid (2 USB 2.0 ja 2 USB 3.0), 40 GPIO-viiku, Raspberry Pi kaameramooduli ühenduspesa ja SD-kaardi pesa. Kõik see on 88 mm × 58 mm × 19,5 mm suurusel plaadil, mille toiteks kasutatakse 3 A USB-C toiteallikat. Nende hind algab USA dollarist$35, mis on palju odavam kui PC või Mac.

> 💁 Olemas on ka Pi400 – kõik-ühes-arvuti, milles Pi4 on klaviatuuri sisse ehitatud.

![Raspberry Pi Zero](../../../../../translated_images/et/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero on palju väiksem ja tarbib vähem energiat. Sellel on ühetuumaline 1 GHz protsessor, 512 MB RAM-i ja WiFi (Zero W mudelil), üks HDMI-port, mikro-USB-port, 40 GPIO-viiku, Raspberry Pi kaameramooduli ühenduspesa ja SD-kaardi pesa. Selle mõõtmed on 65 mm × 30 mm × 5 mm ning see tarbib väga vähe energiat. Zero hind on USA dollarit$5; WiFi-ga W-versiooni hind on USA dollarit$10.

> 🎓 Mõlema seadme protsessorid põhinevad ARM-i arhitektuuril, mitte Inteli/või AMD x86- või x64-protsessoritel, mida leidub enamikus PC-des ja Macides. Need sarnanevad protsessoritega, mida kasutatakse mõnes mikrokontrolleris, samuti peaaegu kõigis mobiiltelefonides, Microsoft Surface X-is ning uutes Apple Siliconi põhistes Apple Macides.

Kõigis Raspberry Pi variantides töötab Debiani Linuxi versioon nimega Raspberry Pi OS. Saadaval on töölauata lihtversioon, mis sobib suurepäraselt projektidele, kus ekraani pole vaja, ning täisversioon koos töölauakeskkonna, veebibrauseri, kontorirakenduste, programmeerimistööriistade ja mängudega. Kuna operatsioonisüsteem põhineb Debian Linuxil, saab paigaldada kõiki Debiani jaoks loodud ja Pi sees oleva ARM-protsessoriga ühilduvaid rakendusi ning tööriistu.

#### Ülesanne

Uuri Raspberry Pi-d.

Kui kasutad nendes õppetundides Raspberry Pi-d, tutvu plaadi erinevate riistvarakomponentidega.

* Teavet kasutatavate protsessorite kohta leiad [Raspberry Pi riistvara dokumentatsiooni lehelt](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Uuri, millist protsessorit sinu kasutatavas Pi-s kasutatakse.
* Leia GPIO-viigud. Loe nende kohta lisateavet [Raspberry Pi GPIO dokumentatsioonist](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Kasuta [GPIO-viikude kasutamise juhendit](https://www.raspberrypi.org/documentation/usage/gpio/README.md) oma Pi eri viikude tuvastamiseks.

### Üheplaadiarvutite programmeerimine

Üheplaadiarvutid on täisväärtuslikud arvutid, milles töötab täisväärtuslik operatsioonisüsteem. See tähendab, et nende programmeerimiseks saab kasutada paljusid programmeerimiskeeli, raamistikke ja tööriistu. See erineb mikrokontrolleritest, mille puhul sõltub võimaluste valik plaati toetavatest raamistikest, näiteks Arduinost. Enamiku programmeerimiskeelte jaoks on olemas teegid, mille abil saab GPIO-viikude kaudu anduritelt ja täituritelt andmeid vastu võtta ning neile andmeid saata.

✅ Milliseid programmeerimiskeeli tunned? Kas neid Linuxis toetatakse?

Kõige levinum programmeerimiskeel Raspberry Pi jaoks IoT-rakenduste loomiseks on Python. Pi jaoks loodud riistvara ökosüsteem on tohutu ning peaaegu kõigi seadmetega on kaasas nende kasutamiseks vajalik kood Pythoni teekidena. Mõni selline ökosüsteem põhineb „hatidel“ ehk laiendusplaatidel, mida nimetatakse nii, sest need asuvad Pi peal nagu müts ja ühenduvad 40 GPIO-viiguga suure pistiku kaudu. Need laiendusplaadid lisavad võimalusi, näiteks ekraane, andureid, kaugjuhitavaid autosid või adaptereid, mille abil saab andureid ühendada standardsete kaablitega

### Üheplaadiarvutite kasutamine professionaalsetes IoT juurutustes

Üheplaadiarvuteid kasutatakse professionaalsetes asjade interneti (IoT) lahendustes, mitte ainult arenduskomplektidena. Need võimaldavad riistvara võimsalt juhtida ja täita keerukaid ülesandeid, näiteks käitada masinõppemudeleid. Näiteks on olemas [Raspberry Pi 4 arvutusmoodul](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) mis pakub kogu Raspberry Pi 4 võimsust kompaktses ja odavamas vormis, ilma enamiku portideta ning on mõeldud paigaldamiseks eritellimusel valmistatud riistvarasse.

---

## 🚀 Väljakutse

Eelmise tunni ülesanne oli loetleda nii palju asjade interneti seadmeid kui võimalik, mida leidub sinu kodus, koolis või töökohas. Kas arvad iga loetletud seadme puhul, et see põhineb mikrokontrolleril või üheplaadiarvutil, või kasutab isegi mõlemat?

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Kordamine ja iseseisev õppimine

* Loe [Arduino alustamisjuhendit](https://www.arduino.cc/en/Guide/Introduction) et Arduino platvormi kohta rohkem teada saada.
* Loe [Raspberry Pi 4 tutvustust](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) et Raspberry Pi arvutite kohta rohkem teada saada.
* Loe lisateavet mõningate mõistete ja lühendite kohta artiklist [„Mis kuradi asjad on CPU-d, MPU-d, MCU-d ja GPU-d?” ajakirjas Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Kasuta neid juhendeid koos kuludega, mis on näidatud [riistvarajuhendis](../../../hardware.md) olevaid linke järgides, et otsustada, millist riistvaraplatvormi soovid kasutada või kas eelistaksid virtuaalseadet.

## Ülesanne

[Võrdle mikrokontrollereid ja üheplaadiarvuteid, tuues välja nende sarnasused ja erinevused](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->