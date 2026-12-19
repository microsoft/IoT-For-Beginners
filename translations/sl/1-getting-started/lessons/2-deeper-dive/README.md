# Poglobljen vpogled v IoT

![Sketchnote s pregledom te lekcije](../../../../../translated_images/sl/lesson-2.324b0580d620c25e.webp)

> Sketchnote je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta lekcija je bila izvedena v okviru serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) pri [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je bila izvedena v obliki dveh videoposnetkov – enourne lekcije in enournih uradnih ur, na katerih so se podrobneje posvetili nekaterim delom lekcije in odgovarjali na vprašanja.

[![Lekcija 2: Poglobljen vpogled v IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lekcija 2: Poglobljen vpogled v IoT – uradne ure](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Kliknite zgornji sliki za ogled videoposnetkov

## Kvizi pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Uvod

V tej lekciji se bomo podrobneje posvetili nekaterim konceptom iz prejšnje lekcije.

V tej lekciji bomo obravnavali:

* [komponente aplikacije IoT](#components-of-an-iot-application)
* [podrobnejši vpogled v mikrokontrolerje](#deeper-dive-into-microcontrollers)
* [podrobnejši vpogled v enoploščne računalnike](#deeper-dive-into-single-board-computers)

## Komponente aplikacije IoT

Dve komponenti aplikacije IoT sta *internet* in *stvar*. Oglejmo si ti dve komponenti nekoliko podrobneje.

### Stvar

![Raspberry Pi 4](../../../../../translated_images/sl/raspberry-pi-4.fd4590d308c3d456.webp)

Del **stvar** v IoT se nanaša na napravo, ki lahko deluje v fizičnem svetu. Te naprave so običajno majhni, poceni računalniki, ki delujejo pri nizkih hitrostih in porabijo malo energije – na primer preprosti mikrokontrolerji z nekaj kilobajti pomnilnika RAM (v nasprotju z gigabajti v osebnem računalniku) ki delujejo le pri nekaj sto megahercih (v nasprotju z gigaherci v osebnem računalniku), vendar včasih porabijo tako malo energije, da lahko delujejo na baterije več tednov, mesecev ali celo let.

Te naprave delujejo v fizičnem svetu: s senzorji zbirajo podatke iz okolice ali pa z upravljanjem izhodov oziroma aktuatorjev povzročajo fizične spremembe. Značilen primer je pametni termostat – naprava s temperaturnim senzorjem, možnostjo nastavitve želene temperature, na primer z vrtljivim gumbom ali zaslonom na dotik, in povezavo z ogrevalnim ali hladilnim sistemom, ki se lahko vklopi, ko je zaznana temperatura zunaj želenega območja. Temperaturni senzor zazna, da je v prostoru premrzlo, aktuator pa vklopi ogrevanje.

![Diagram, ki prikazuje temperaturo in vrtljivi gumb kot vhoda v napravo IoT ter upravljanje grelnika kot njen izhod](../../../../../translated_images/sl/basic-thermostat.a923217fd1f37e5a.webp)

Naprave IoT so lahko zelo različne – od namenske strojne opreme, ki zaznava eno samo stvar, do večnamenskih naprav, med katere spada tudi vaš pametni telefon! Pametni telefon lahko s senzorji zaznava svet okoli sebe, z aktuatorji pa z njim deluje – na primer s senzorjem GPS zazna vašo lokacijo, z zvočnikom pa vam poda navodila za pot do cilja.

✅ Pomislite na druge sisteme v svoji okolici, ki berejo podatke senzorja in se na njihovi podlagi odločajo. Primer je termostat v pečici. Se lahko spomnite še kakšnega?

### Internet

Del **internet** aplikacije IoT sestavljajo aplikacije, s katerimi se lahko naprava IoT poveže za pošiljanje in prejemanje podatkov, ter druge aplikacije, ki lahko podatke iz naprave IoT obdelajo in pomagajo določiti, katere zahteve naj se pošljejo aktuatorjem naprav IoT.

Značilna postavitev bi vključevala neko storitev v oblaku, s katero se poveže naprava IoT. Ta storitev v oblaku skrbi za stvari, kot je varnost, ter sprejema sporočila naprave IoT in ji pošilja sporočila. Storitev v oblaku se nato poveže z drugimi aplikacijami, ki lahko obdelujejo ali shranjujejo podatke senzorjev oziroma jih združijo s podatki iz drugih sistemov, da sprejemajo odločitve.

Naprave se tudi ne povezujejo vedno neposredno z internetom prek Wi-Fi ali žičnih povezav. Nekatere naprave za medsebojno komunikacijo uporabljajo prepleteno omrežje prek tehnologij, kot je Bluetooth, in se povezujejo prek zvezdiščne naprave, ki ima internetno povezavo.

V primeru pametnega termostata bi se termostat prek domačega omrežja Wi-Fi povezal s storitvijo v oblaku. Tej storitvi bi pošiljal podatke o temperaturi, od tam pa bi se ti shranili v podatkovno zbirko, ki bi lastniku doma omogočala pregled trenutnih in preteklih temperatur v telefonski aplikaciji. Druga storitev v oblaku bi vedela, kakšno temperaturo želi lastnik doma, ter prek storitve v oblaku napravi IoT pošiljala sporočila, naj vklopi ali izklopi ogrevanje.

![Diagram, ki prikazuje temperaturo in vrtljivi gumb kot vhoda v napravo IoT, dvosmerno komunikacijo naprave IoT z oblakom, dvosmerno komunikacijo oblaka s telefonom ter upravljanje grelnika kot izhod naprave IoT](../../../../../translated_images/sl/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Še pametnejša različica bi lahko uporabljala umetno inteligenco v oblaku ter podatke drugih senzorjev, povezanih z drugimi napravami IoT, kot so senzorji zasedenosti, ki zaznavajo, kateri prostori so v uporabi, pa tudi podatke o vremenu in celo vaš koledar, da bi se odločila, kako nastaviti temperaturo na pameten način. Ogrevanje bi lahko na primer izklopila, če bi iz vašega koledarja razbrala, da ste na počitnicah, ali pa bi ga izklopila v posameznih prostorih glede na to, katere uporabljate, in se sčasoma na podlagi podatkov vse natančneje prilagajala.

![Diagram, ki prikazuje več temperaturnih senzorjev in vrtljivi gumb kot vhoda v napravo IoT, dvosmerno komunikacijo naprave IoT z oblakom, dvosmerno komunikacijo oblaka s telefonom, koledarjem in vremensko storitvijo ter upravljanje grelnika kot izhod naprave IoT](../../../../../translated_images/sl/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Kateri drugi podatki bi lahko pomagali narediti termostat z internetno povezavo pametnejši?

### IoT na robu omrežja

Čeprav črka I v kratici IoT pomeni internet, se tem napravam ni treba povezovati z internetom. V nekaterih primerih se lahko povežejo z napravami na robu omrežja – prehodi, ki delujejo v vašem lokalnem omrežju in omogočajo obdelavo podatkov brez povezave z internetom. To je lahko hitreje, kadar imate veliko podatkov ali počasno internetno povezavo. Omogoča delovanje brez povezave tam, kjer internetna povezava ni mogoča, na primer na ladji ali na območju nesreče med odzivanjem na humanitarno krizo, poleg tega pa omogoča ohranjanje zasebnosti podatkov. Nekatere naprave vsebujejo programsko kodo za obdelavo, ustvarjeno z orodji v oblaku, ki se izvaja lokalno ter zbira podatke in se nanje odziva brez uporabe internetne povezave pri odločanju.

Primer je pametna naprava za dom, kot so Apple HomePod, Amazon Alexa ali Google Home. Z umetnointeligenčnimi modeli, naučenimi v oblaku, posluša vaš glas, vendar se modeli izvajajo lokalno v napravi. Te naprave se »zbudijo«, ko izgovorite določeno besedo ali frazo, šele nato pa pošljejo vaš govor prek interneta v obdelavo. Naprava preneha pošiljati govor ob primernem trenutku, na primer ko zazna premor v vašem govoru. Vse, kar izgovorite, preden napravo zbudite z aktivacijsko besedo, in vse, kar izgovorite potem, ko naprava neha poslušati, ponudniku naprave ne bo poslano prek interneta, zato bo ostalo zasebno.

✅ Pomislite na druge primere, ko je zasebnost pomembna in bi bilo zato podatke bolje obdelati na robu omrežja kot v oblaku. Namig: pomislite na naprave IoT s kamerami ali drugimi napravami za zajemanje slik.

### Varnost IoT

Pri vsaki internetni povezavi je varnost pomembna. Obstaja stara šala, da črka »S« v kratici IoT pomeni Security (varnost) – vendar kratice IoT črke »S« sploh ne vsebujejo, kar namiguje, da ni varna.

Naprave IoT se povezujejo s storitvijo v oblaku, zato so varne le toliko, kot je varna ta storitev. Če storitev v oblaku dovoli povezavo kateri koli napravi, je mogoče pošiljati zlonamerne podatke ali izvesti virusne napade. To ima lahko zelo resne posledice v resničnem svetu, saj naprave IoT delujejo z drugimi napravami in jih upravljajo. Črv [Stuxnet](https://wikipedia.org/wiki/Stuxnet) je manipuliral z ventili v centrifugah, da bi jih poškodoval. Hekerji so izkoristili tudi [pomanjkljivo varnost in dostopali do otroških varušk z videonadzorom](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) ter drugih naprav za nadzor doma.

> 💁 Naprave IoT in naprave na robu omrežja včasih delujejo v omrežju, ki je v celoti ločeno od interneta, da ostanejo podatki zasebni in varni. Temu pravimo [fizična ločitev od omrežja](https://wikipedia.org/wiki/Air_gap_(networking)).

## Podrobnejši vpogled v mikrokontrolerje

V prejšnji lekciji smo predstavili mikrokontrolerje. Zdaj si jih oglejmo podrobneje.

### CPE

CPE je »možgani« mikrokontrolerja. To je procesor, ki izvaja vašo kodo ter lahko pošilja podatke povezanim napravam in jih od njih prejema. CPE-ji lahko vsebujejo eno ali več jeder – v bistvu enega ali več procesorjev, ki lahko skupaj izvajajo vašo kodo.

CPE-ji se za delovanje zanašajo na uro, ki odda milijone ali milijarde taktov na sekundo. Vsak takt oziroma cikel sinhronizira dejanja, ki jih lahko izvede CPE. Ob vsakem taktu lahko CPE izvede ukaz iz programa, na primer pridobi podatke iz zunanje naprave ali opravi matematični izračun. Ta enakomerni cikel omogoča, da se vsa dejanja dokončajo, preden se obdela naslednji ukaz.

Čim hitrejši je takt ure, tem več ukazov je mogoče obdelati vsako sekundo, zato je CPE hitrejši. Hitrost CPE-ja merimo v [hercih (Hz)](https://wikipedia.org/wiki/Hertz), standardni enoti, pri kateri 1 Hz pomeni en cikel oziroma takt ure na sekundo.

> 🎓 Hitrost CPE-ja je pogosto podana v MHz ali GHz. 1 MHz je 1 milijon Hz, 1 GHz pa 1 milijarda Hz.

> 💁 CPE-ji izvajajo programe s pomočjo [cikla zajema-dekodiranja-izvajanja](https://wikipedia.org/wiki/Instruction_cycle). Ob vsakem taktu CPE iz pomnilnika zajame naslednji ukaz, ga dekodira in nato izvede, na primer z uporabo aritmetično-logične enote (ALU) za seštevanje dveh števil. Izvajanje nekaterih ukazov traja več taktov, zato se naslednji cikel začne ob naslednjem taktu, ko je ukaz dokončan.

![Cikli zajema, dekodiranja in izvajanja: ukaz se zajame iz programa, shranjenega v RAM-u, nato pa ga CPE dekodira in izvede](../../../../../translated_images/sl/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontrolerji imajo veliko nižjo frekvenco ure kot namizni ali prenosni računalniki, pa tudi kot večina pametnih telefonov. CPE naprave Wio Terminal na primer deluje pri 120 MHz oziroma 120.000.000 ciklih na sekundo.

✅ Povprečen osebni računalnik ali Mac ima CPE z več jedri, ki delujejo pri več gigahercih, kar pomeni, da ura odda milijarde taktov na sekundo. Raziščite frekvenco ure svojega računalnika in primerjajte, kolikokrat hitrejši je od naprave Wio Terminal.

Vsak cikel ure porablja energijo in ustvarja toploto. Čim hitrejši so takti, tem več energije se porabi in tem več toplote nastane. Osebni računalniki imajo hladilnike in ventilatorje za odvajanje toplote, sicer bi se v nekaj sekundah pregreli in ugasnili. Mikrokontrolerji pogosto nimajo ne enega ne drugega, saj se segrejejo veliko manj in zato delujejo veliko počasneje. Osebni računalniki se napajajo iz električnega omrežja ali velikih baterij, ki zdržijo nekaj ur, mikrokontrolerji pa lahko z majhnimi baterijami delujejo več dni, mesecev ali celo let. Mikrokontrolerji imajo lahko tudi jedra, ki delujejo z različnimi hitrostmi, in ob majhni obremenitvi CPE-ja preklopijo na počasnejša jedra z manjšo porabo energije, da zmanjšajo porabo.

> 💁 Nekateri osebni računalniki in računalniki Mac uporabljajo podobno kombinacijo hitrih jeder z visoko porabo in počasnejših jeder z nizko porabo ter med njimi preklapljajo, da varčujejo z baterijo. Čip M1 v najnovejših prenosnikih Apple lahko na primer preklaplja med štirimi zmogljivimi in štirimi energijsko učinkovitimi jedri ter tako glede na opravilo optimizira trajanje baterije ali hitrost.

✅ Malo raziščite: preberite o CPE-jih v članku o CPE-ju na [Wikipediji](https://wikipedia.org/wiki/Central_processing_unit)

#### Naloga

Raziščite napravo Wio Terminal.

Če pri teh lekcijah uporabljate napravo Wio Terminal, poskusite poiskati CPE. Poiščite razdelek *Pregled strojne opreme* na [strani izdelka Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) s sliko notranjosti in poskusite skozi prozorno plastično okence na zadnji strani poiskati CPE.

### Pomnilnik

Mikrokontrolerji imajo običajno dve vrsti pomnilnika – programski pomnilnik in pomnilnik z naključnim dostopom (RAM).

Programski pomnilnik je nevolatilen, kar pomeni, da podatki, zapisani vanj, ostanejo shranjeni tudi, ko naprava ni napajana. V tem pomnilniku je shranjena programska koda.

RAM je pomnilnik, ki ga program uporablja med izvajanjem. Vsebuje spremenljivke, ki jih dodeli program, in podatke, zbrane iz perifernih naprav. RAM je volatilen: ob prekinitvi napajanja se njegova vsebina izgubi, s čimer se program dejansko ponastavi.

> 🎓 Programska koda je shranjena v programskem pomnilniku, kjer ostane tudi brez napajanja.

> 🎓 RAM se uporablja za izvajanje programa in se ob prekinitvi napajanja ponastavi.

Tako kot pri CPE je tudi pomnilnik v mikrokontrolerju za več velikostnih redov manjši kot v PC-ju ali Macu. Tipičen PC ima lahko 8 gigabajtov (GB) pomnilnika RAM ali 8.000.000.000 bajtov, pri čemer je v vsakem bajtu dovolj prostora za eno črko ali število od 0 do 255. Mikrokontroler ima lahko le nekaj kilobajtov (KB) pomnilnika RAM, pri čemer je kilobajt 1.000 bajtov. Zgoraj omenjeni Wio terminal ima 192 KB pomnilnika RAM oziroma 192.000 bajtov – več kot 40.000-krat manj kot povprečen PC!

Spodnji diagram prikazuje razliko v relativni velikosti med 192 KB in 8 GB – majhna pika v sredini predstavlja 192 KB.

![Primerjava med 192 KB in 8 GB – več kot 40.000-krat večje](../../../../../translated_images/sl/ram-comparison.6beb73541b42ac6f.webp)

Tudi prostor za shranjevanje programov je manjši kot v PC-ju. Tipičen PC ima lahko 500 GB prostora na trdem disku za shranjevanje programov, medtem ko ima mikrokontroler lahko le nekaj kilobajtov ali morda nekaj megabajtov (MB) prostora za shranjevanje (1 MB je 1.000 KB oziroma 1.000.000 bajtov). Wio terminal ima 4 MB prostora za shranjevanje programov.

✅ Malo razišči: Koliko pomnilnika RAM in prostora za shranjevanje ima računalnik, s katerim bereš to besedilo? Kako se to primerja z mikrokontrolerjem?

### Vhod/Izhod

Mikrokontrolerji potrebujejo vhodne in izhodne (I/O) priključke za branje podatkov s senzorjev in pošiljanje krmilnih signalov aktuatorjem. Običajno imajo več vhodov in izhodov splošnega namena/izhodnih (GPIO) nožic. Te nožice je mogoče v programski opremi nastaviti kot vhodne (torej sprejemajo signal), ali kot izhodne (pošiljajo signal).

🧠⬅️ Vhodne nožice se uporabljajo za branje vrednosti s senzorjev

🧠➡️ Izhodne nožice pošiljajo navodila aktuatorjem

✅ Več o tem boš izvedel v naslednji lekciji.

#### Naloga

Razišči Wio Terminal.

Če pri teh lekcijah uporabljaš Wio Terminal, poišči nožice GPIO. Na strani izdelka *shemo razporeditve nožic* v razdelku [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) poišči, katere nožice so katere. Wio Terminalu je priložena nalepka s številkami nožic, ki jo lahko namestiš na zadnjo stran, zato jo namesti, če tega še nisi storil.

### Fizična velikost

Mikrokontrolerji so običajno majhni, najmanjši pa je na primer [mikrokontroler Freescale Kinetis KL03, ki je dovolj majhen, da ga lahko namestimo v vdolbino žogice za golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Že sama CPE v PC-ju lahko meri 40 mm × 40 mm, pri tem pa niso všteti hladilniki in ventilatorji, potrebni za preprečevanje pregrevanja CPE po nekaj sekundah delovanja. Zato je precej večja od celotnega mikrokontrolerja. Razvojni komplet Wio Terminal z mikrokontrolerjem, ohišjem, zaslonom ter različnimi priključki in komponentami ni veliko večji od gole CPE Intel i9, hkrati pa je precej manjši od CPE s hladilnikom in ventilatorjem!

| Naprava                          | Velikost                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm × 2 mm × 1 mm     |
| Wio Terminal                    | 72 mm × 57 mm × 12 mm    |
| CPE Intel i9, hladilnik in ventilator | 136 mm × 145 mm × 103 mm |

### Ogrodja in operacijski sistemi

Zaradi majhne hitrosti in malo pomnilnika mikrokontrolerji ne poganjajo operacijskega sistema (OS) v običajnem pomenu te besede. Operacijski sistem, zaradi katerega deluje tvoj računalnik (Windows, Linux ali macOS) za delovanje potrebuje veliko pomnilnika in procesorske moči, saj izvaja opravila, ki so za mikrokontroler povsem nepotrebna. Ne pozabi, da so mikrokontrolerji običajno programirani za izvajanje enega ali več zelo določenih opravil. To se razlikuje od računalnika za splošno rabo, kot sta PC ali Mac, ki mora podpirati uporabniški vmesnik, predvajati glasbo ali filme, omogočati pisanje dokumentov ali kode, poganjati igre ali brskati po internetu.

Za programiranje mikrokontrolerja brez operacijskega sistema potrebuješ orodja, s katerimi lahko sestaviš kodo tako, da jo mikrokontroler lahko izvaja, in uporabiš API-je za komunikacijo z zunanjimi napravami. Vsak mikrokontroler je drugačen, zato proizvajalci običajno podpirajo standardna ogrodja. Ta ti omogočajo, da slediš standardnemu »receptu« za sestavljanje kode in njeno izvajanje na katerem koli mikrokontrolerju, ki podpira to ogrodje.

Mikrokontrolerje lahko programiraš tudi z operacijskim sistemom, pogosto imenovanim operacijski sistem za delo v realnem času (RTOS), saj so ti zasnovani za obdelavo pošiljanja podatkov zunanjim napravam in od njih v realnem času. Ti operacijski sistemi so zelo lahki in ponujajo funkcije, kot so:

* Večnitnost, ki omogoča, da se hkrati izvaja več blokov tvoje kode, bodisi v več jedrih bodisi izmenično v enem jedru
* Omrežno povezovanje za varno komunikacijo prek interneta
* Grafični uporabniški vmesnik (GUI) komponente za izdelavo uporabniških vmesnikov (UI) v napravah z zasloni.

✅ Preberi nekaj o različnih RTOS-ih: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logotip Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) je verjetno najbolj priljubljeno ogrodje za mikrokontrolerje, zlasti med učenci, ljubitelji elektronike in ustvarjalci. Arduino je odprtokodna elektronska platforma, ki združuje programsko in strojno opremo. Združljive plošče Arduino lahko kupiš pri podjetju Arduino ali drugih proizvajalcih, nato pa programiraš z ogrodjem Arduino.

Plošče Arduino se programirajo v jeziku C ali C++. Z uporabo jezika C/C++ lahko kodo prevedeš v zelo majhno in hitro izvedljivo obliko, kar je potrebno v omejeni napravi, kot je mikrokontroler. Osrednji del aplikacije Arduino se imenuje skica in je koda v jeziku C/C++ z dvema funkcijama – `setup` in `loop`. Ko se plošča zažene, koda ogrodja Arduino enkrat izvede funkcijo `setup` , nato pa znova in znova izvaja funkcijo `loop` ter jo neprekinjeno ponavlja, dokler naprave ne izklopiš.

Kodo za nastavitev napišeš v funkciji `setup` , na primer za povezavo z omrežjem Wi-Fi in storitvami v oblaku ali nastavitev nožic za vhod in izhod. V zanki nato izvedeš obdelavo, na primer branje podatkov s senzorja in pošiljanje vrednosti v oblak. Običajno v vsako ponovitev zanke vključiš zakasnitev. Če želiš na primer podatke senzorja poslati le vsakih 10 sekund, na konec zanke dodaš 10-sekundno zakasnitev, da lahko mikrokontroler preide v način mirovanja in varčuje z energijo. Zanko nato po potrebi znova izvede čez 10 sekund.

![Skica Arduino najprej izvede setup, nato pa znova in znova izvaja loop](../../../../../translated_images/sl/arduino-sketch.79590cb837ff7a7c.webp)

✅ Takšna zgradba programa je znana kot *zanka dogodkov* ali *zanka sporočil*. Številne aplikacije to uporabljajo v ozadju; to je standard za večino namiznih aplikacij, ki delujejo v operacijskih sistemih, kot so Windows, macOS ali Linux. Zanka `loop` sprejema sporočila od komponent uporabniškega vmesnika, kot so gumbi, ali naprav, kot je tipkovnica, in se nanje odziva. Več o tem lahko prebereš v tem [članku o zanki dogodkov](https://wikipedia.org/wiki/Event_loop).

Arduino ponuja standardne knjižnice za delo z mikrokontrolerji in nožicami I/O, pri čemer se izvedba v ozadju razlikuje glede na mikrokontroler. Funkcija [`delay` bo na primer](https://www.arduino.cc/reference/en/language/functions/time/delay/) za določen čas zaustavila izvajanje programa, funkcija [`digitalRead` pa](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) prebere vrednost `HIGH` ali `LOW` z določene nožice, ne glede na to, na kateri plošči se izvaja koda. Te standardne knjižnice omogočajo, da kodo Arduino, napisano za eno ploščo, znova prevedeš za katero koli drugo ploščo Arduino in jo zaženeš, če so nožice enake in plošče podpirajo iste funkcije.

Na voljo je velik ekosistem knjižnic Arduino drugih ponudnikov, s katerimi lahko projektom Arduino dodaš dodatne funkcije, na primer uporabo senzorjev in aktuatorjev ali povezovanje s storitvami IoT v oblaku.

##### Naloga

Razišči Wio Terminal.

Če pri teh lekcijah uporabljaš Wio Terminal, znova preberi kodo, ki si jo napisal v prejšnji lekciji. Poišči funkciji `setup` in `loop` . Spremljaj izhod serijskega vmesnika in preveri, ali se funkcija loop večkrat zaporedoma kliče. Poskusi dodati kodo v funkcijo `setup` , da bo zapisovala v serijska vrata, in opazuj, da se ta koda izvede samo enkrat ob vsakem ponovnem zagonu. Napravo znova zaženi s stikalom za vklop na strani in preveri, da se to zgodi ob vsakem ponovnem zagonu.

## Poglobljen pogled na enoploščne računalnike

V prejšnji lekciji smo predstavili enoploščne računalnike. Zdaj si jih oglejmo podrobneje.

### Raspberry Pi

![Logotip Raspberry Pi](../../../../../translated_images/sl/raspberry-pi-logo.4efaa16605cee054.webp)

Fundacija [Raspberry Pi](https://www.raspberrypi.org) je dobrodelna organizacija iz Združenega kraljestva, ustanovljena leta 2009 za spodbujanje učenja računalništva, zlasti v šolah. V okviru tega poslanstva je razvila enoploščni računalnik Raspberry Pi. Raspberry Pi je trenutno na voljo v treh različicah: v polni velikosti, v manjši različici Pi Zero in kot računalniški modul, ki ga je mogoče vgraditi v končno napravo IoT.

![Raspberry Pi 4](../../../../../translated_images/sl/raspberry-pi-4.fd4590d308c3d456.webp)

Najnovejša različica Raspberry Pi polne velikosti je Raspberry Pi 4B. Ima štirijedrni (4-jedrni) procesor s frekvenco 1,5 GHz, 2, 4 ali 8 GB pomnilnika RAM, gigabitni ethernet, Wi-Fi, dva priključka HDMI za zaslone 4K, priključek za zvočni in kompozitni video izhod ter priključke USB (2 priključka USB 2.0 in 2 priključka USB 3.0), 40 nožic GPIO, priključek za kamero Raspberry Pi in režo za kartico SD. Vse to je na plošči velikosti 88 mm × 58 mm × 19,5 mm, ki se napaja s 3-A napajalnikom USB-C. Cena se začne pri$35 USD, kar je precej manj kot za PC ali Mac.

> 💁 Na voljo je tudi Pi 400, računalnik vse v enem s Pi 4, vgrajenim v tipkovnico.

![Raspberry Pi Zero](../../../../../translated_images/sl/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero je precej manjši in porabi manj energije. Ima enojedrni procesor s frekvenco 1 GHz, 512 MB pomnilnika RAM in Wi-Fi (v modelu Zero W), en priključek HDMI, priključek micro-USB, 40 nožic GPIO, priključek za kamero Raspberry Pi in režo za kartico SD. Meri 65 mm × 30 mm × 5 mm in porabi zelo malo energije. Cena modela Zero je$5 USD, različice W z Wi-Fi pa$10.

> 🎓 Procesorja v obeh napravah temeljita na arhitekturi ARM, v nasprotju s procesorji Intel/in AMD z arhitekturo x86 ali x64, ki jih najdemo v večini PC-jev in Macov. Podobne procesorje najdemo v nekaterih mikrokontrolerjih, skoraj vseh mobilnih telefonih, napravi Microsoft Surface X in novih računalnikih Apple Mac s čipi Apple Silicon.

Vse različice Raspberry Pi poganjajo različico Linuxa Debian, imenovano Raspberry Pi OS. Na voljo je lahka različica brez namiznega okolja, primerna za »brezglave« projekte, pri katerih zaslona ne potrebuješ, in polna različica s celotnim namiznim okoljem, spletnim brskalnikom, pisarniškimi aplikacijami, orodji za programiranje in igrami. Ker je OS različica Linuxa Debian, lahko namestiš katero koli aplikacijo ali orodje, ki deluje v Debianu in je izdelano za procesor ARM v napravi Pi.

#### Naloga

Razišči Raspberry Pi.

Če pri teh lekcijah uporabljaš Raspberry Pi, preberi več o različnih strojnih komponentah na plošči.

* Podrobnosti o uporabljenih procesorjih najdeš na [strani z dokumentacijo strojne opreme Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Preberi več o procesorju, ki ga uporablja tvoj Pi.
* Poišči nožice GPIO. Več o njih lahko prebereš v [dokumentaciji GPIO za Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Uporabi [vodnik za uporabo nožic GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) za določitev posameznih nožic na svojem Pi.

### Programiranje enoploščnih računalnikov

Enoploščni računalniki so polni računalniki, ki poganjajo poln operacijski sistem. Zato lahko za programiranje uporabljaš široko paleto programskih jezikov, ogrodij in orodij. To se razlikuje od mikrokontrolerjev, ki so odvisni od podpore za ploščo v ogrodjih, kot je Arduino. Večina programskih jezikov ima knjižnice za dostop do nožic GPIO, prek katerih lahko pošiljaš in sprejemaš podatke s senzorjev in aktuatorjev.

✅ Katere programske jezike poznaš? Ali so podprti v Linuxu?

Najpogostejši programski jezik za izdelavo aplikacij IoT na Raspberry Pi je Python. Za Pi je na voljo ogromen ekosistem strojne opreme, skoraj vse naprave pa vključujejo ustrezno kodo za uporabo v obliki knjižnic Python. Nekateri deli tega ekosistema temeljijo na dodatkih »HAT« – tako se imenujejo, ker so nameščeni na vrhu Pi-ja kot klobuk in se z velikim priključkom povežejo s 40 nožicami GPIO. Ti dodatki ponujajo dodatne možnosti, kot so zasloni, senzorji, avtomobili na daljinsko upravljanje ali adapterji za priključitev senzorjev s standardiziranimi kabli

### Uporaba enoploščnih računalnikov v profesionalnih uvedbah IoT

Enoploščni računalniki se uporabljajo za profesionalne uvedbe interneta stvari, ne le kot razvojni kompleti. Omogočajo zmogljiv način za krmiljenje strojne opreme in izvajanje zahtevnih opravil, kot je poganjanje modelov strojnega učenja. Na primer, obstaja [računalniški modul Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) ki zagotavlja vso zmogljivost računalnika Raspberry Pi 4, vendar je kompaktnejši in cenejši ter nima večine priključkov, saj je zasnovan za vgradnjo v strojno opremo po meri.

---

## 🚀 Izziv

Izziv v prejšnji lekciji je bil našteti čim več naprav interneta stvari, ki jih imate doma, v šoli ali na delovnem mestu. Ali menite, da vsako napravo s tega seznama poganja mikrokrmilnik ali enoploščni računalnik oziroma kombinacija obojega?

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Ponovitev in samostojno učenje

* Preberite [vodnik za začetek uporabe Arduina](https://www.arduino.cc/en/Guide/Introduction) in se bolje seznanite s platformo Arduino.
* Preberite [uvod v Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) in izvedite več o računalnikih Raspberry Pi.
* Več o nekaterih pojmih in kraticah preberite v članku [What the FAQ are CPUs, MPUs, MCUs, and GPUs v reviji Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ S temi vodniki in cenami, prikazanimi na povezavah v [vodniku za strojno opremo](../../../hardware.md) se odločite, katero strojno platformo želite uporabiti oziroma ali bi raje uporabili navidezno napravo.

## Naloga

[Primerjajte mikrokrmilnike in enoploščne računalnike ter opišite njihove razlike](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->