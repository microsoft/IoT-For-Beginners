# Asjade interneti (IoT) sissejuhatus

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-1.2606670fa61ee904.webp)

> Visuaalse kokkuvõtte autor: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsake pildil.

Seda õppetundi õpetati sarja [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) raames, mille korraldas [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Õppetund koosnes kahest videost: ühetunnisest õppetunnist ja ühetunnisest konsultatsioonist, kus süveneti õppetunni osadesse ja vastati küsimustele.

[![1. õppetund: sissejuhatus asjade internetti](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![1. õppetund: sissejuhatus asjade internetti – konsultatsioon](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Videote vaatamiseks klõpsake ülalolevatel piltidel

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Sissejuhatus

Selles õppetunnis käsitletakse asjade interneti sissejuhatavaid teemasid ning alustatakse riistvara seadistamisega.

Selles õppetunnis käsitleme järgmist:

* [Mis on asjade internet?](#what-is-the-internet-of-things)
* [IoT-seadmed](#iot-devices)
* [Seadme seadistamine](#set-up-your-device)
* [IoT rakendused](#applications-of-iot)
* [Näiteid IoT-seadmetest, mis võivad teie ümber olla](#examples-of-iot-devices-you-may-have-around-you)

## Mis on asjade internet?

Mõiste „asjade internet” võttis kasutusele [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) 1999. aastal, et kirjeldada interneti ühendamist füüsilise maailmaga andurite abil. Sellest ajast alates on seda mõistet kasutatud kõigi seadmete kohta, mis suhtlevad neid ümbritseva füüsilise maailmaga kas anduritelt andmeid kogudes või täiturite kaudu pärismaailmas toiminguid tehes (seadmed, mis teevad midagi, näiteks lülitavad sisse lüliti või LED-i), mis on tavaliselt ühendatud teiste seadmete või internetiga.

> **Andurid** koguvad teavet maailmast, näiteks mõõdavad kiirust, temperatuuri või asukohta.
>
> **Täiturid** muundavad elektrisignaalid pärismaailmas toiminguteks, näiteks käivitavad lüliti, süütavad tuled, tekitavad helisid või saadavad juhtsignaale teistele riistvaraseadmetele, näiteks pistikupesa sisselülitamiseks.

IoT kui tehnoloogiavaldkond hõlmab enamat kui lihtsalt seadmeid – see hõlmab pilvepõhiseid teenuseid, mis saavad andurite andmeid töödelda või saata päringuid IoT-seadmetega ühendatud täituritele. Samuti kuuluvad siia seadmed, millel puudub internetiühendus või mis seda ei vaja ning mida nimetatakse sageli servaseadmeteks. Need seadmed saavad ise andurite andmeid töödelda ja neile reageerida, kasutades tavaliselt pilves treenitud tehisintellekti mudeleid.

IoT on kiiresti kasvav tehnoloogiavaldkond. Hinnanguliselt oli 2020. aasta lõpuks kasutusele võetud ja internetiga ühendatud 30 miljardit IoT-seadet. Tulevikku vaadates arvatakse, et 2025. aastaks koguvad IoT-seadmed peaaegu 80 zettabaiti ehk 80 triljonit gigabaiti andmeid. Seda on väga palju!

![Graafik, mis näitab aktiivsete IoT-seadmete arvu kasvu: 2015. aasta alla 5 miljardilt enam kui 30 miljardini 2025. aastal](../../../../../images/connected-iot-devices.svg)

✅ Uurige veidi: kui palju IoT-seadmete loodud andmetest tegelikult kasutatakse ja kui palju läheb raisku? Miks nii palju andmeid eiratakse?

Need andmed on IoT edu võti. Et olla edukas IoT-arendaja, peate mõistma, milliseid andmeid koguda, kuidas neid koguda, kuidas nende põhjal otsuseid teha ning kuidas vajaduse korral neid otsuseid kasutada füüsilise maailmaga suhtlemiseks.

## IoT-seadmed

IoT-s tähistab täht **T** sõna **Things** – seadmeid, mis suhtlevad neid ümbritseva füüsilise maailmaga, kogudes andmeid anduritelt või tehes pärismaailmas toiminguid täiturite abil.

Tootmis- või ärikasutuseks mõeldud seadmed, näiteks tarbijatele mõeldud aktiivsusmonitorid või tööstusmasinate juhtseadmed, valmistatakse tavaliselt eritellimusel. Neis kasutatakse kohandatud trükkplaate ja vahel ka eritellimusel valmistatud protsessoreid, mis on kavandatud konkreetse ülesande vajaduste järgi – olgu eesmärk piisavalt väike mõõt, et seade mahuks randmele, või piisav vastupidavus töötamiseks kõrge temperatuuri, suure koormuse või tugeva vibratsiooniga tehases.

IoT-d õppiva või seadet prototüüpiva arendajana peate alustama arenduskomplektist. Need on üldotstarbelised IoT-seadmed, mis on mõeldud arendajatele kasutamiseks. Sageli on neil omadusi, mida tootmisseadmel ei oleks, näiteks välised kontaktid andurite või täiturite ühendamiseks, silumist toetav riistvara või lisavõimalused, mis suurendaksid masstootmisel tarbetult kulusid.

Need arenduskomplektid jagunevad tavaliselt kahte kategooriasse: mikrokontrollerid ja üheplaadiarvutid. Tutvustame neid siin ning süveneme järgmises õppetunnis üksikasjadesse.

> 💁 Teie telefoni võib samuti pidada üldotstarbeliseks IoT-seadmeks, millel on sisseehitatud andurid ja täiturid ning mille erinevad rakendused kasutavad neid eri viisil ja eri pilveteenustega. Leidub isegi IoT õppejuhendeid, kus IoT-seadmena kasutatakse telefonirakendust.

### Mikrokontrollerid

Mikrokontroller (mida nimetatakse ka MCU-ks (lühend sõnadest microcontroller unit)) on väike arvuti, mis koosneb järgmisest:

🧠 Üks või mitu keskprotsessorit (CPU-d) – mikrokontrolleri „aju”, mis käivitab teie programmi

💾 Mälu (RAM ja programmimälu) – kuhu salvestatakse teie programm, andmed ja muutujad

Programmeeritavad sisend/väljund (I/O) ühendused välisseadmetega suhtlemiseks (ühendatud seadmed) näiteks andurid ja täiturid

Mikrokontrollerid on tavaliselt odavad arvutusseadmed ning eritellimusel valmistatud riistvaras kasutatavate seadmete keskmine hind on langenud umbes$0,50 USA dollarini; mõne seadme hind on vaid$0,03 USA dollarit. Arenduskomplektide hinnad algavad umbes$4 dollarist ning tõusevad funktsioonide lisamisel. Näiteks [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), Seeed Studiosi mikrokontrolleri arenduskomplekt, millel on andurid, täiturid, WiFi ja ekraan, maksab umbes [Seeed Studios](https://www.seeedstudio.com) komplekt, millel on andurid, täiturid, WiFi ja ekraan, maksab umbes 30 USA$30.

![Wio Terminal](../../../../../translated_images/et/wio-terminal.b8299ee16587db9a.webp)

> 💁 Mikrokontrollerite kohta internetist otsides olge ettevaatlik, kui kasutate otsingusõna **MCU** , sest see annab palju vasteid Marveli kinouniversumi, mitte mikrokontrollerite kohta.

Mikrokontrollerid on loodud programmeerimiseks nii, et nad täidaksid piiratud hulga väga konkreetseid ülesandeid, mitte ei toimiks üldotstarbeliste arvutitena nagu PC-d või Macid. Väga konkreetseid erandjuhtumeid välja arvatud, ei saa nendega ühendada monitori, klaviatuuri ja hiirt ning kasutada neid üldotstarbelisteks ülesanneteks.

Mikrokontrollerite arenduskomplektidel on tavaliselt kaasas täiendavad andurid ja täiturid. Enamikul plaatidel on üks või mitu programmeeritavat LED-i ning muud seadmed, näiteks standardsed pesad andurite või täiturite lisamiseks eri tootjate ökosüsteemidest, või sisseehitatud andurid (tavaliselt kõige populaarsemad, näiteks temperatuuriandurid). Mõnel mikrokontrolleril on sisseehitatud traadita ühendus, näiteks Bluetooth või WiFi, või on plaadile paigaldatud täiendavad mikrokontrollerid selle ühenduvuse lisamiseks.

> 💁 Mikrokontrollereid programmeeritakse tavaliselt C- või/C++ keeles.

### Üheplaadiarvutid

Üheplaadiarvuti on väike arvutusseade, mille ühel väikesel plaadil on olemas kõik arvuti täielikuks toimimiseks vajalikud osad. Nende näitajad sarnanevad laua- või sülearvuti PC või Maci omadega; need käitavad täisväärtuslikku operatsioonisüsteemi, kuid on väiksemad, tarbivad vähem energiat ja maksavad märksa vähem.

![Raspberry Pi 4](../../../../../translated_images/et/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi on üks populaarsemaid üheplaadiarvuteid.

Sarnaselt mikrokontrollerile on üheplaadiarvutil keskprotsessor, mälu ja sisend-/väljundviigud, kuid lisaks on sellel näiteks graafikakiip monitori ühendamiseks, heliväljundid ning USB-pordid klaviatuuri, hiire ja muude standardsete USB-seadmete, näiteks veebikaamerate või väliste andmekandjate ühendamiseks. Programme ja operatsioonisüsteemi hoitakse SD-kaartidel või kõvaketastel, mitte plaadi sisse ehitatud mälukiibil.

> 🎓 Üheplaadiarvutit võib pidada väiksemaks ja odavamaks versiooniks sellest PC-st või Macist, millel seda teksti loete, kuid sellel on lisaks GPIO- (üldotstarbelise sisendi/väljundi) viigud andurite ja täituritega suhtlemiseks.

Üheplaadiarvutid on täisfunktsionaalsed arvutid, seega saab neid programmeerida mis tahes keeles. IoT-seadmeid programmeeritakse tavaliselt Pythonis.

### Riistvara valimine ülejäänud õppetundideks

Kõigis järgnevates õppetundides on ülesanded, kus kasutatakse IoT-seadet füüsilise maailmaga suhtlemiseks ja pilvega ühenduse loomiseks. Igas õppetunnis saab valida kolme seadme vahel: Arduino (kasutades Seeed Studiosi Wio Terminali), või üheplaadiarvuti, kas füüsiline seade (Raspberry Pi 4) või virtuaalne üheplaadiarvuti, mis töötab teie PC-s või Macis.

Kõigi ülesannete täitmiseks vajaliku riistvara kohta saate lugeda [riistvara juhendist](../../../hardware.md).

> 💁 Ülesannete täitmiseks ei pea te IoT-riistvara ostma – kõike saab teha virtuaalse üheplaadiarvutiga.

Riistvara valik on teie teha – see sõltub sellest, milline seade on teil kodus või koolis olemas ning millist programmeerimiskeelt oskate või soovite õppida. Mõlemad riistvaravariandid kasutavad sama andurite ökosüsteemi, seega saate ühe variandiga alustades teisele üle minna, ilma et peaksite suurema osa komplektist välja vahetama. Virtuaalse üheplaadiarvuti kasutamine sarnaneb Raspberry Pi peal õppimisega ning suurema osa koodist saab Pi-le üle kanda, kui te lõpuks seadme ja andurid hangite.

### Arduino arenduskomplekt

Kui soovite õppida mikrokontrollerite arendust, saate ülesanded teha Arduino seadmega. Teil peab olema algteadmine C- ja/C++ programmeerimisest, sest õppetundides õpetatakse ainult koodi, mis on seotud Arduino raamistiku, kasutatavate andurite ja täiturite ning pilvega suhtlevate teekidega.

Ülesannetes kasutatakse [Visual Studio Code'i](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) koos [mikrokontrollerite arenduseks mõeldud PlatformIO laiendusega](https://platformio.org). Kogenumad kasutajad võivad kasutada ka Arduino IDE-t, kuid selle kohta juhiseid ei anta.

### Üheplaadiarvuti arenduskomplekt

Kui soovite õppida IoT-arendust üheplaadiarvutitega, saate ülesanded teha Raspberry Pi või teie PC-s või Macis töötava virtuaalse seadmega.

Teil peab olema algteadmine Pythoni programmeerimisest, sest õppetundides õpetatakse ainult koodi, mis on seotud kasutatavate andurite ja täiturite ning pilvega suhtlevate teekidega.

> 💁 Kui soovite õppida Pythonis programmeerima, vaadake järgmisi kahte videosarja:
>
> * [Python algajatele](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Veel Pythonit algajatele](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Ülesannetes kasutatakse [Visual Studio Code'i](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Kui kasutate Raspberry Pi-d, saate käivitada selle Raspberry Pi OS-i täisversiooniga ning teha kogu programmeerimise otse Pi-s, kasutades [Raspberry Pi OS-i jaoks mõeldud VS Code'i versiooni](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), või käivitada Pi peata seadmena ning programmeerida oma PC-st või Macist, kasutades VS Code'i ja [Remote SSH laiendust](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , mis võimaldab Pi-ga ühenduse luua ning koodi redigeerida, siluda ja käivitada nii, nagu programmeeriksite otse selles.

Virtuaalse seadme valiku korral programmeerite otse oma arvutis. Andurite ja täituritega suhtlemise asemel kasutate tööriista, mis simuleerib seda riistvara: see esitab teie määratud anduriväärtusi ning kuvab ekraanil täiturite toimimise tulemused.

## Seadme seadistamine

Enne IoT-seadme programmeerimise alustamist peate tegema mõned ettevalmistused. Järgige allolevaid juhiseid vastavalt sellele, millist seadet kasutate.

> 💁 Kui teil pole veel seadet, lugege [riistvara juhendit](../../../hardware.md) , et otsustada, millist seadet kasutada ja millist lisariistvara peate ostma. Riistvara ostmine pole vajalik, sest kõiki projekte saab käivitada virtuaalsel riistvaral.

Need juhised sisaldavad ka linke kasutatava riistvara või tööriistade loojate kolmandate osapoolte veebisaitidele. Nii saate alati kasutada nende tööriistade ja riistvara kõige ajakohasemaid juhiseid.

Seadistage oma seade vastava juhendi järgi ja tehke läbi „Hello Worldi” projekt. See on esimene samm IoT-öövalgusti loomisel selle alustajatele mõeldud osa nelja õppetunni jooksul.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Üheplaadiarvuti – Raspberry Pi](pi.md)
* [Üheplaadiarvuti – virtuaalne seade](virtual-device.md)

✅ Nii Arduino kui ka üheplaadiarvutite puhul kasutate VS Code'i. Kui te pole seda varem kasutanud, lugege selle kohta lähemalt [VS Code'i veebisaidilt](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## IoT rakendused

IoT hõlmab väga mitmesuguseid kasutusjuhtumeid, mis jagunevad mõneks laiaks rühmaks:

* Tarbijate IoT
* Äri-IoT
* Tööstuslik IoT
* Taristu-IoT

✅ Uuri veidi: leia iga allpool kirjeldatud valdkonna kohta üks konkreetne näide, mida tekstis pole toodud.

### Tarbijate asjade internet

Tarbijate asjade internet hõlmab IoT-seadmeid, mida tarbijad ostavad ja kodus kasutavad. Mõned neist seadmetest on uskumatult kasulikud, näiteks nutikõlarid, nutikad küttesüsteemid ja robottolmuimejad. Teiste kasulikkus on küsitav, näiteks hääljuhtimisega kraanid, mida ei saa siis välja lülitada, sest hääljuhtimine ei kuule sind jooksva vee müra tõttu.

Tarbijatele mõeldud IoT-seadmed aitavad inimestel oma ümbruses rohkem korda saata, eriti neil miljardil inimesel, kellel on puue. Robottolmuimejad aitavad liikumisraskustega inimestel, kes ise tolmu imeda ei saa, põrandaid puhtana hoida; hääljuhtimisega ahjud võimaldavad piiratud nägemise või motoorikaga inimestel ahju üksnes hääle abil soojendada; tervisemonitorid võimaldavad patsientidel ise kroonilisi haigusi jälgida ning saada oma terviseseisundi kohta sagedasemaid ja üksikasjalikumaid värskendusi. Need seadmed muutuvad nii üldlevinuks, et isegi väikesed lapsed kasutavad neid igapäevaelus. Näiteks kasutasid õpilased COVID-pandeemia ajal virtuaalõppes nutikodu seadmetel taimereid koolitööde jälgimiseks või alarme, mis tuletasid meelde lähenevaid tunde.

✅ Milliseid tarbijatele mõeldud IoT-seadmeid sul endal kaasas on või kodus leidub?

### Äriline asjade internet

Äriline asjade internet hõlmab IoT kasutamist töökohal. Kontoris võivad valgustuse ja kütte haldamiseks olla kohaloluandurid ja liikumisandurid, et tuled ja küte oleksid välja lülitatud, kui neid pole vaja, vähendades nii kulusid ja süsinikuheidet. Tehases saavad IoT-seadmed jälgida ohte, näiteks töötajaid, kes ei kanna kaitsekiivrit, või ohtlikule tasemele tõusnud müra. Jaemüügis saavad IoT-seadmed mõõta külmhoonete temperatuuri ja teavitada poeomanikku, kui külmiku või sügavkülmiku temperatuur ei jää nõutud vahemikku, või jälgida riiulitel olevaid kaupu ning suunata töötajaid täitma riiuleid müüdud toodetega. Transporditööstus kasutab üha enam IoT-d sõidukite asukoha jälgimiseks, teedel läbitud kilomeetrite arvestamiseks teekasutustasude puhul, juhi töö- ja puhkeaja nõuete täitmise jälgimiseks või töötajate teavitamiseks, kui sõiduk läheneb depoole, et laadimiseks või mahalaadimiseks valmistuda.

✅ Milliseid ärilisi IoT-seadmeid leidub sinu koolis või töökohas?

### Tööstuslik asjade internet (IIoT)

Tööstuslik asjade internet ehk IIoT tähendab IoT-seadmete kasutamist masinate juhtimiseks ja haldamiseks suures ulatuses. See hõlmab paljusid kasutusvaldkondi tehastest digitaalse põllumajanduseni.

Tehased kasutavad IoT-seadmeid mitmel eri moel. Masinaid saab jälgida mitme anduri abil, mis mõõdavad näiteks temperatuuri, vibratsiooni ja pöörlemiskiirust. Neid andmeid saab jälgida, et masin peatada, kui selle näitajad teatud piiridest väljuvad – näiteks kui see läheb liiga kuumaks ja lülitub välja. Andmeid saab ka aja jooksul koguda ja analüüsida ennustava hoolduse tarbeks: tehisintellekti mudelid uurivad rikkeni viinud andmeid ning kasutavad neid teiste rikete ennustamiseks enne nende tekkimist.

Digitaalne põllumajandus on oluline, kui planeet peab toitma kasvavat rahvastikku, eriti nende 2 miljardi inimese jaoks 500 miljonis leibkonnas, kes elatuvad [elatuspõllumajandusest](https://wikipedia.org/wiki/Subsistence_agriculture). Digitaalne põllumajandus võib hõlmata kõike alates mõnest üksikust mõne dollari maksvast andurist kuni hiiglaslike äriliste lahendusteni. Talunik võib alustada temperatuuri jälgimisest ja kasutada [kasvukraadpäevi](https://wikipedia.org/wiki/Growing_degree-day) saagi koristusvalmiduse ennustamiseks. Nad saavad ühendada mulla niiskuse jälgimise automaatse kastmissüsteemiga, et anda taimedele nii palju vett kui vaja, kuid mitte rohkem, vältimaks saagi kuivamist ja vee raiskamist. Talunikud lähevad veelgi kaugemale ning kasutavad droone, satelliidiandmeid ja tehisintellekti, et jälgida saagi kasvu, haigusi ja mulla kvaliteeti tohututel põllumaadel.

✅ Millised muud IoT-seadmed võiksid talunikke aidata?

### Taristu asjade internet

Taristu asjade internet tähendab kohaliku ja üleilmse taristu jälgimist ja juhtimist – taristu on see, mida inimesed iga päev kasutavad.

[Nutikad linnad](https://wikipedia.org/wiki/Smart_city) on linnapiirkonnad, kus kasutatakse IoT-seadmeid linna kohta andmete kogumiseks ja nende abil linna toimimise parandamiseks. Neid linnu juhitakse tavaliselt kohalike omavalitsuste, akadeemiliste asutuste ja kohalike ettevõtete koostöös ning jälgitakse ja hallatakse kõike alates transpordist kuni parkimise ja saasteni. Näiteks on Taanis Kopenhaageni elanike jaoks õhusaaste oluline teema, mistõttu seda mõõdetakse ja andmeid kasutatakse puhtaimate jalgratta- ja jooksuradade kohta teabe jagamiseks.

[Nutikad elektrivõrgud](https://wikipedia.org/wiki/Smart_grid) võimaldavad elektritarbimise nõudlust paremini analüüsida, kogudes kasutusandmeid üksikute kodude tasandil. Need andmed aitavad langetada otsuseid riigi tasandil, sealhulgas selle kohta, kuhu ehitada uusi elektrijaamu, ning isiklikul tasandil, andes kasutajatele ülevaate, kui palju ja millal nad elektrit tarbivad, ning soovitusi kulude vähendamiseks, näiteks elektriautode öiseks laadimiseks.

✅ Kui saaksid lisada enda elukohta IoT-seadmeid ükskõik mille mõõtmiseks, mida sa mõõdaksid?

## Näiteid IoT-seadmetest, mis võivad sinu ümber olla

Sa oleksid üllatunud, kui palju IoT-seadmeid sinu ümber leidub. Kirjutan seda kodus ning mul on internetiga ühendatud järgmised nutifunktsioonidega seadmed, näiteks rakenduse või hääljuhtimine või võimalus saata andmeid minu telefoni:

* Mitu nutikõlarit
* Külmkapp, nõudepesumasin, ahi ja mikrolaineahi
* Päikesepaneelide elektritarbimise monitor
* Nutikad pistikupesad
* Videoga uksekell ja turvakaamerad
* Nutikas termostaat mitme nutika ruumianduriga
* Garaažiukse avaja
* Kodused meelelahutussüsteemid ja hääljuhtimisega telerid
* Valgustid
* Treeningu- ja tervisejälgijad

Kõigil seda tüüpi seadmetel on andurid ja//või täiturmehhanismid ning need suhtlevad internetiga. Näen telefonist, kas mu garaažiuks on lahti, ja saan paluda nutikõlaril see sulgeda. Saan isegi taimeri seadistada, nii et kui uks on öösel ikka lahti, sulgub see automaatselt. Kui uksekell heliseb, näen telefonist, kes ukse taga on, ükskõik kus ma maailmas viibin, ning saan uksekella sisse ehitatud kõlari ja mikrofoni kaudu temaga rääkida. Saan jälgida oma veresuhkrut, pulssi ja unemustreid ning otsida andmetest mustreid, mis aitaksid tervist parandada. Saan oma tulesid pilve kaudu juhtida ja istuda pimedas, kui internetiühendus katkeb.

---

## 🚀 Väljakutse

Pane kirja nii palju IoT-seadmeid kui suudad, mida leidub sinu kodus, koolis või töökohas – neid võib olla rohkem, kui arvad!!

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Kordamine ja iseseisev õpe

Uuri tarbijatele mõeldud IoT-projektide eeliseid ja ebaõnnestumisi. Otsi uudistesaitidelt artikleid juhtumite kohta, kus midagi on valesti läinud, näiteks privaatsusprobleemid, riistvaraprobleemid või ühenduse puudumisest tingitud mured.

Mõned näited:

* Vaata Twitteri kontot **[Internet of Sh*t](https://twitter.com/internetofshit)** *(roppuste hoiatus)* heade näidete leidmiseks tarbijatele mõeldud IoT ebaõnnestumistest.
* [C|NET – minu Apple Watch päästis mu elu: 5 inimest jagavad oma lugusid](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [C|NET – ADT tehnik tunnistas end süüdi klientide kaameravoogude aastaid jälgimises](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(hoiatus – loata piilumine)*

## Ülesanne

[Uuri üht IoT-projekti](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->