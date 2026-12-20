# Uvod u IoT

![Ilustrirani sažetak ove lekcije](../../../../../translated_images/hr/lesson-1.2606670fa61ee904.webp)

> Ilustraciju izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ova je lekcija održana u sklopu serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) na platformi [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je održana u obliku dvaju videozapisa – jednosatne lekcije i jednosatnog termina za pitanja, u kojem su detaljnije obrađeni dijelovi lekcije i odgovoreno na pitanja.

[![Lekcija 1: Uvod u IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lekcija 1: Uvod u IoT – termin za pitanja](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Kliknite slike iznad da biste pogledali videozapise

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Uvod

Ova lekcija obrađuje neke od uvodnih tema o internetu stvari i vodi vas kroz početno postavljanje hardvera.

U ovoj ćemo lekciji obraditi:

* [Što je „internet stvari”?](#what-is-the-internet-of-things)
* [IoT uređaji](#iot-devices)
* [Postavljanje uređaja](#set-up-your-device)
* [Primjene IoT-a](#applications-of-iot)
* [Primjeri IoT uređaja koje možda imate oko sebe](#examples-of-iot-devices-you-may-have-around-you)

## Što je „internet stvari”?

Pojam „internet stvari” skovao je [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) 1999. godine kako bi opisao povezivanje interneta s fizičkim svijetom putem senzora. Otad se taj pojam upotrebljava za opisivanje bilo kojeg uređaja koji djeluje na fizički svijet oko sebe – prikupljanjem podataka sa senzora ili ostvarivanjem interakcija u stvarnom svijetu putem aktuatora (uređajima koji obavljaju radnje poput uključivanja prekidača ili LED žaruljice), obično povezanima s drugim uređajima ili internetom.

> **Senzori** prikupljaju informacije iz svijeta, primjerice mjere brzinu, temperaturu ili lokaciju.
>
> **Aktuatori** pretvaraju električne signale u interakcije u stvarnom svijetu, primjerice aktiviraju prekidač, pale svjetla, proizvode zvukove ili šalju upravljačke signale drugom hardveru, primjerice za uključivanje električne utičnice.

IoT kao tehnološko područje obuhvaća više od samih uređaja – uključuje usluge u oblaku koje mogu obrađivati podatke sa senzora ili slati zahtjeve aktuatorima povezanima s IoT uređajima. Obuhvaća i uređaje koji nemaju internetsku vezu ili im ona nije potrebna, a često ih nazivamo rubnim uređajima. Ti uređaji mogu sami obrađivati podatke sa senzora i reagirati na njih, obično pomoću AI modela treniranih u oblaku.

IoT je brzorastuće tehnološko područje. Procjenjuje se da je do kraja 2020. bilo postavljeno i povezano s internetom 30 milijardi IoT uređaja. U budućnosti bi IoT uređaji do 2025. mogli prikupljati gotovo 80 zetabajta podataka, odnosno 80 bilijuna gigabajta. To je doista mnogo podataka!

![Grafikon prikazuje broj aktivnih IoT uređaja tijekom vremena, s rastom s manje od 5 milijardi 2015. na više od 30 milijardi 2025.](../../../../../images/connected-iot-devices.svg)

✅ Malo istražite: Koliko se podataka koje generiraju IoT uređaji doista upotrebljava, a koliko ih se gubi? Zašto se toliko podataka zanemaruje?

Ti su podaci ključni za uspjeh IoT-a. Da biste bili uspješan IoT programer, trebate razumjeti koje podatke treba prikupiti, kako ih prikupiti, kako na temelju njih donositi odluke i kako te odluke, prema potrebi, upotrijebiti za djelovanje na fizički svijet.

## IoT uređaji

Slovo **T** u IoT-u označava riječ **stvari** – uređaje koji djeluju na fizički svijet oko sebe prikupljanjem podataka sa senzora ili ostvarivanjem interakcija u stvarnom svijetu putem aktuatora.

Uređaji za proizvodnju ili komercijalnu upotrebu, kao što su osobni uređaji za praćenje tjelesne aktivnosti ili industrijski upravljači strojevima, obično se izrađuju po mjeri. Upotrebljavaju prilagođene tiskane pločice, a možda čak i prilagođene procesore, osmišljene za potrebe određenog zadatka – bilo da uređaj mora biti dovoljno malen da stane na zapešće ili dovoljno izdržljiv za rad u tvornici s visokim temperaturama, velikim opterećenjem ili snažnim vibracijama.

Ako ste programer koji uči o IoT-u ili izrađuje prototip uređaja, trebat će vam razvojni komplet. To su višenamjenski IoT uređaji namijenjeni programerima, često s mogućnostima koje ne bi bile dostupne u uređaju za proizvodnju, kao što su skup vanjskih pinova za povezivanje senzora ili aktuatora, hardver za otklanjanje pogrešaka ili dodatni resursi koji bi nepotrebno povećali troškove masovne proizvodnje.

Ti razvojni kompleti obično se dijele u dvije kategorije – mikrokontrolere i jednopločna računala. Ovdje ćemo ih predstaviti, a detaljnije ćemo ih obraditi u sljedećoj lekciji.

> 💁 Vaš se telefon također može smatrati višenamjenskim IoT uređajem s ugrađenim senzorima i aktuatorima. Različite aplikacije upotrebljavaju senzore i aktuatore na različite načine te se povezuju s različitim uslugama u oblaku. Postoje čak i IoT vodiči u kojima se kao IoT uređaj upotrebljava telefonska aplikacija.

### Mikrokontroleri

Mikrokontroler (koji se naziva i MCU, što je kratica za microcontroller unit) malo je računalo koje se sastoji od:

🧠 jednog ili više središnjih procesora (CPU-a) – „mozga” mikrokontrolera koji pokreće vaš program

💾 memorije (RAM-a i programske memorije) – mjesta na kojem se pohranjuju vaš program, podaci i varijable

🔌 programabilnih ulazno/izlaznih (I/O) priključaka za komunikaciju s vanjskim perifernim uređajima (povezanim uređajima) kao što su senzori i aktuatori

Mikrokontroleri su obično jeftini računalni uređaji. Prosječne cijene onih koji se upotrebljavaju u prilagođenom hardveru pale su na oko$0,50 američkih dolara, a neki uređaji stoje svega 0,03 američka dolara. Razvojni kompleti mogu stajati već od$4 američka dolara, a cijena raste dodavanjem novih značajki. Komplet$za razvoj mikrokontrolera [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), koji proizvodi Seeed Studios [Seeed Studios](https://www.seeedstudio.com) i koji ima senzore, aktuatore, Wi-Fi i zaslon, stoji oko 30 američkih dolara.$30.

![Wio Terminal](../../../../../translated_images/hr/wio-terminal.b8299ee16587db9a.webp)

> 💁 Kada na internetu tražite mikrokontrolere, pripazite ako tražite pojam **MCU** jer ćete tako pronaći mnogo rezultata o Marvelovu filmskom svemiru, a ne o mikrokontrolerima.

Mikrokontroleri su namijenjeni programiranju za obavljanje ograničenog broja vrlo specifičnih zadataka, a ne općoj upotrebi poput osobnih računala PC ili Mac. Osim u vrlo specifičnim slučajevima, na njih ne možete priključiti monitor, tipkovnicu i miš te ih upotrebljavati za općenite zadatke.

Razvojni kompleti za mikrokontrolere obično imaju ugrađene dodatne senzore i aktuatore. Većina pločica ima jednu ili više LED žaruljica koje možete programirati te druge uređaje, kao što su standardni priključci za dodavanje senzora ili aktuatora iz različitih proizvođačkih ekosustava, ili ugrađene senzore (obično one najpopularnije, kao što su temperaturni senzori). Neki mikrokontroleri imaju ugrađenu bežičnu vezu, primjerice Bluetooth ili Wi-Fi, ili dodatne mikrokontrolere na pločici koji omogućuju takvu vezu.

> 💁 Mikrokontroleri se obično programiraju u jeziku/C/C++.

### Jednopločna računala

Jednopločno je računalo mali računalni uređaj sa svim elementima potpunog računala smještenima na jednoj maloj pločici. Njegove su specifikacije slične onima stolnog ili prijenosnog računala PC ili Mac, pokreće potpuni operacijski sustav, ali je uređaj malen, troši manje energije i znatno je jeftiniji.

![Raspberry Pi 4](../../../../../translated_images/hr/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi jedno je od najpopularnijih jednopločnih računala.

Poput mikrokontrolera, jednopločna računala imaju CPU, memoriju i ulazne//izlazne pinove, ali imaju i dodatne značajke, kao što je grafički čip koji omogućuje priključivanje monitora, audioizlaze i USB priključke za povezivanje tipkovnica, miševa i drugih standardnih USB uređaja, primjerice web-kamera ili vanjskih uređaja za pohranu. Programi se pohranjuju na SD karticama ili tvrdim diskovima zajedno s operacijskim sustavom, umjesto na memorijskom čipu ugrađenom u pločicu.

> 🎓 Jednopločno računalo možete zamisliti kao manju i jeftiniju inačicu računala PC ili Mac na kojem čitate ovaj tekst, uz dodatak GPIO (ulazno/izlaznih) pinova za interakciju sa senzorima i aktuatorima.

Jednopločna računala potpuno su opremljena računala pa se mogu programirati na bilo kojem jeziku. IoT uređaji obično se programiraju u jeziku Python.

### Odabir hardvera za preostale lekcije

Sve sljedeće lekcije sadrže zadatke u kojima se IoT uređaj upotrebljava za interakciju s fizičkim svijetom i komunikaciju s oblakom. Svaka lekcija podržava tri vrste uređaja – Arduino (uz Seeed Studios Wio Terminal)ili jednopločno računalo, bilo fizički uređaj (Raspberry Pi 4) ili virtualno jednopločno računalo koje radi na vašem PC-ju ili Macu.

O hardveru potrebnom za dovršetak svih zadataka možete pročitati u [vodiču za hardver](../../../hardware.md).

> 💁 Za dovršetak zadataka ne morate kupiti IoT hardver; sve možete napraviti pomoću virtualnog jednopločnog računala.

Koji ćete hardver odabrati ovisi o vama – o tome što vam je dostupno kod kuće ili u školi te koji programski jezik poznajete ili želite naučiti. Obje vrste hardvera upotrebljavaju isti ekosustav senzora, pa možete prijeći s jednog pristupa na drugi bez zamjene većine kompleta. Virtualno jednopločno računalo omogućit će vam učenje kao da upotrebljavate Raspberry Pi, a većinu koda možete prenijeti na Pi ako poslije nabavite uređaj i senzore.

### Razvojni komplet Arduino

Ako vas zanima razvoj za mikrokontrolere, zadatke možete obavljati pomoću uređaja Arduino. Trebat će vam osnovno razumijevanje jezika C/i programiranja u C++, jer će lekcije obrađivati samo kod povezan s okvirom Arduino, senzorima i aktuatorima koji se upotrebljavaju te bibliotekama koje komuniciraju s oblakom.

U zadacima ćete upotrebljavati [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) s proširenjem [PlatformIO za razvoj mikrokontrolera](https://platformio.org). Ako već imate iskustva s alatom Arduino IDE, možete upotrebljavati i njega jer upute za njega neće biti dostupne.

### Razvojni komplet za jednopločno računalo

Ako vas zanima razvoj IoT-a pomoću jednopločnih računala, zadatke možete obavljati uz Raspberry Pi ili virtualni uređaj koji radi na vašem PC-ju ili Macu.

Trebat će vam osnovno znanje programiranja u Pythonu, jer će lekcije obrađivati samo kod povezan sa senzorima i aktuatorima koji se upotrebljavaju te bibliotekama koje komuniciraju s oblakom.

> 💁 Ako želite naučiti programirati u Pythonu, pogledajte ove dvije videoserije:
>
> * [Python za početnike](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Još sadržaja za početnike u Pythonu](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

U zadacima ćete upotrebljavati [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Ako upotrebljavate Raspberry Pi, možete pokrenuti Pi s punom stolnom verzijom sustava Raspberry Pi OS i programirati izravno na njemu pomoću [verzije VS Codea za Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), ili pokrenuti Pi kao uređaj bez zaslona i programirati na PC-ju ili Macu pomoću VS Codea s proširenjem [Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) koje vam omogućuje povezivanje s Pi-jem te uređivanje, otklanjanje pogrešaka i pokretanje koda kao da programirate izravno na njemu.

Ako odaberete virtualni uređaj, programirat ćete izravno na računalu. Umjesto pristupa senzorima i aktuatorima, upotrebljavat ćete alat koji simulira taj hardver, prikazuje vrijednosti senzora koje možete definirati i prikazuje rezultate djelovanja aktuatora na zaslonu.

## Postavljanje uređaja

Prije nego što počnete programirati IoT uređaj, morat ćete obaviti nekoliko jednostavnih koraka za postavljanje. Slijedite odgovarajuće upute u nastavku, ovisno o uređaju koji ćete upotrebljavati.

> 💁 Ako još nemate uređaj, pogledajte [vodič za hardver](../../../hardware.md) kako biste lakše odlučili koji ćete uređaj upotrebljavati i koji dodatni hardver trebate kupiti. Hardver ne morate kupovati jer se svi projekti mogu izvoditi na virtualnom hardveru.

Ove upute sadrže poveznice na web-mjesta trećih strana koje su izradili proizvođači hardvera ili alata koje ćete upotrebljavati. Tako ćete uvijek imati najnovije upute za različite alate i hardver.

Slijedite odgovarajući vodič za postavljanje uređaja i dovršite projekt „Hello World”. To će biti prvi korak u izradi IoT noćne svjetiljke tijekom četiriju lekcija ovog uvodnog dijela.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Jednopločno računalo – Raspberry Pi](pi.md)
* [Jednopločno računalo – virtualni uređaj](virtual-device.md)

✅ Za Arduino i jednopločna računala upotrebljavat ćete VS Code. Ako ga dosad niste upotrebljavali, više o njemu pročitajte na [web-mjestu VS Codea](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Primjene IoT-a

IoT obuhvaća velik raspon slučajeva upotrebe, raspoređenih u nekoliko širokih skupina:

* IoT za potrošače
* Komercijalni IoT
* Industrijski IoT
* Infrastrukturni IoT

✅ Malo istražite: za svako od područja opisanih u nastavku pronađite jedan konkretan primjer koji nije naveden u tekstu.

### Potrošački IoT

Potrošački IoT odnosi se na IoT uređaje koje potrošači kupuju i upotrebljavaju kod kuće. Neki od tih uređaja iznimno su korisni, primjerice pametni zvučnici, pametni sustavi grijanja i robotski usisavači. Korisnost drugih je upitna, kao što su slavine kojima se upravlja glasom, a koje zatim ne možete zatvoriti jer glasovno upravljanje ne može čuti vaš glas od zvuka tekuće vode.

Potrošački IoT uređaji omogućuju ljudima da više toga postignu u svojoj okolini, a posebno milijardi ljudi koji imaju invaliditet. Robotski usisavači mogu održavati podove čistima osobama s poteškoćama u kretanju koje ne mogu same usisavati, pećnice kojima se upravlja glasom omogućuju osobama s ograničenim vidom ili motoričkim sposobnostima da zagriju pećnicu samo glasovnom naredbom, a uređaji za praćenje zdravlja pacijentima omogućuju da sami prate kronična stanja te dobivaju češća i detaljnija ažuriranja o njima. Ti uređaji postaju toliko sveprisutni da ih čak i mala djeca upotrebljavaju u svakodnevnom životu. Primjerice, učenici koji su tijekom pandemije bolesti COVID-19 nastavu pohađali virtualno postavljali su mjerače vremena na pametnim kućnim uređajima kako bi pratili školske zadatke ili alarme koji su ih podsjećali na nadolazeće razredne sastanke.

✅ Koje potrošačke IoT uređaje imate uz sebe ili kod kuće?

### Komercijalni IoT

Komercijalni IoT obuhvaća upotrebu IoT-a na radnome mjestu. U uredima senzori prisutnosti i detektori pokreta mogu upravljati rasvjetom i grijanjem tako da se svjetla i grijanje uključuju samo kada su potrebni, čime se smanjuju troškovi i emisije ugljika. U tvornici IoT uređaji mogu nadzirati sigurnosne rizike, primjerice radnike koji ne nose zaštitne kacige ili buku koja je dosegla opasnu razinu. U maloprodaji IoT uređaji mogu mjeriti temperaturu rashladnih prostora i upozoriti vlasnika trgovine ako je temperatura hladnjaka ili zamrzivača izvan propisanog raspona, a mogu i nadzirati artikle na policama kako bi zaposlenicima javili koje proizvode treba nadopuniti. Prometna industrija sve se više oslanja na IoT za praćenje lokacija vozila, kilometraže na cesti radi naplate korištenja cesta, radnih sati vozača i poštovanja obveznih stanki ili za obavještavanje osoblja kada se vozilo približava depou kako bi se pripremili za utovar ili istovar.

✅ Koje komercijalne IoT uređaje imate u svojoj školi ili na radnome mjestu?

### Industrijski IoT (IIoT)

Industrijski IoT ili IIoT upotreba je IoT uređaja za upravljanje strojevima i nadzor nad njima u velikom opsegu. Obuhvaća širok raspon primjena, od tvornica do digitalne poljoprivrede.

Tvornice upotrebljavaju IoT uređaje na mnogo različitih načina. Strojevi se mogu nadzirati pomoću više senzora koji prate čimbenike poput temperature, vibracija i brzine vrtnje. Ti se podaci zatim mogu nadzirati kako bi se stroj zaustavio ako prijeđe određene dopuštene granice – primjerice, ako se previše zagrije pa se isključi. Podaci se mogu i prikupljati te analizirati tijekom vremena radi prediktivnog održavanja, pri kojem modeli umjetne inteligencije analiziraju podatke koji su prethodili kvaru i upotrebljavaju ih za predviđanje drugih kvarova prije nego što se dogode.

Digitalna poljoprivreda važna je kako bi planet mogao prehraniti rastuće stanovništvo, a posebno 2 milijarde ljudi u 500 milijuna kućanstava koji preživljavaju od [poljoprivrede za vlastite potrebe](https://wikipedia.org/wiki/Subsistence_agriculture). Digitalna poljoprivreda može obuhvaćati sve, od nekoliko senzora koji koštaju po nekoliko dolara do golemih komercijalnih sustava. Poljoprivrednik može početi praćenjem temperature i upotrebom [stupanj-dana rasta](https://wikipedia.org/wiki/Growing_degree-day) za predviđanje vremena kada će usjev biti spreman za žetvu. Može povezati sustav za praćenje vlažnosti tla s automatiziranim sustavom navodnjavanja kako bi biljke dobivale onoliko vode koliko im je potrebno, ali ne više od toga, čime se sprječava njihovo isušivanje bez nepotrebnog trošenja vode. Poljoprivrednici idu i korak dalje te upotrebljavaju dronove, satelitske podatke i umjetnu inteligenciju za praćenje rasta usjeva, bolesti i kvalitete tla na golemim poljoprivrednim površinama.

✅ Koji bi još IoT uređaji mogli pomoći poljoprivrednicima?

### IoT infrastrukture

IoT infrastrukture odnosi se na nadzor i upravljanje lokalnom i globalnom infrastrukturom koju ljudi svakodnevno upotrebljavaju.

[Pametni gradovi](https://wikipedia.org/wiki/Smart_city) urbana su područja koja upotrebljavaju IoT uređaje za prikupljanje podataka o gradu i njihovu primjenu radi poboljšanja funkcioniranja grada. Tim se gradovima obično upravlja suradnjom lokalnih vlasti, akademske zajednice i lokalnih poduzeća, a prati se i upravlja svime, od prometa do parkiranja i onečišćenja. Primjerice, u Kopenhagenu u Danskoj onečišćenje zraka važno je lokalnom stanovništvu, pa se ono mjeri, a podaci se upotrebljavaju za prikaz najčišćih ruta za vožnju biciklom i trčanje.

[Pametne električne mreže](https://wikipedia.org/wiki/Smart_grid) omogućuju bolju analizu potražnje za električnom energijom prikupljanjem podataka o potrošnji u pojedinačnim kućanstvima. Ti podaci mogu usmjeravati odluke na državnoj razini, uključujući odluke o tome gdje graditi nove elektrane, ali i na osobnoj razini, tako što korisnicima daju uvid u to koliko električne energije troše i kada je troše, pa čak i prijedloge za smanjenje troškova, primjerice punjenje električnih automobila noću.

✅ Kad biste mogli dodati IoT uređaje za mjerenje bilo čega u mjestu u kojem živite, što biste mjerili?

## Primjeri IoT uređaja koji se možda nalaze oko vas

Zapanjit će vas koliko se IoT uređaja nalazi oko vas. Ovo pišem kod kuće, a sljedeći su uređaji povezani s internetom i imaju pametne značajke kao što su upravljanje aplikacijom ili glasom te mogućnost slanja podataka na moj telefon:

* Nekoliko pametnih zvučnika
* Hladnjak, perilica posuđa, pećnica i mikrovalna pećnica
* Mjerač potrošnje električne energije za solarne panele
* Pametne utičnice
* Videopozivno zvono i nadzorne kamere
* Pametni termostat s više pametnih sobnih senzora
* Uređaj za otvaranje garažnih vrata
* Kućni sustavi za zabavu i televizori kojima se upravlja glasom
* Svjetla
* Uređaji za praćenje tjelesne kondicije i zdravlja

Sve te vrste uređaja imaju senzore i/ili aktuatore te komuniciraju s internetom. Na telefonu mogu provjeriti jesu li garažna vrata otvorena i zamoliti pametni zvučnik da ih zatvori. Mogu čak postaviti mjerač vremena tako da se vrata automatski zatvore ako su još otvorena noću. Kad mi zazvoni zvono na vratima, mogu na telefonu vidjeti tko je pred vratima, gdje god se nalazio u svijetu, i razgovarati s tom osobom putem zvučnika i mikrofona ugrađenih u zvono. Mogu pratiti razinu glukoze u krvi, srčani ritam i obrasce spavanja te tražiti obrasce u podacima kako bih poboljšao svoje zdravlje. Mogu upravljati svjetlima putem oblaka i sjediti u mraku kad mi se prekine internetska veza.

---

## 🚀 Izazov

Navedite što više IoT uređaja koji se nalaze u vašem domu, školi ili na radnome mjestu – možda ih ima više nego što mislite!

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Ponavljanje i samostalno učenje

Istražite prednosti i neuspjehe projekata potrošačkog IoT-a. Potražite članke na informativnim stranicama o slučajevima u kojima je nešto pošlo po zlu, primjerice zbog problema s privatnošću, hardverom ili nedostatkom povezivosti.

Neki primjeri:

* Pogledajte Twitter račun **[Internet of Sh*t](https://twitter.com/internetofshit)** *(upozorenje na psovke)* za neke dobre primjere neuspjeha potrošačkog IoT-a.
* [c|net – Moj Apple Watch spasio mi je život: 5 ljudi dijeli svoje priče](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net – Tehničar tvrtke ADT priznao krivnju za višegodišnje špijuniranje snimki korisničkih kamera](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(upozorenje na uznemirujući sadržaj – voajerizam bez pristanka)*

## Zadatak

[Istražite jedan IoT projekt](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->