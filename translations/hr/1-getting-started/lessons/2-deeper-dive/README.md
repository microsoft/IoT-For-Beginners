# Detaljniji pogled na IoT

![Sketchnote s pregledom ove lekcije](../../../../../translated_images/hr/lesson-2.324b0580d620c25e.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ova je lekcija održana u sklopu serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) na [Microsoft Reactoru](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je održana u obliku dvaju videozapisa – jednosatne lekcije i jednosatnog termina za pitanja, u kojem su detaljnije obrađeni dijelovi lekcije i odgovoreno na pitanja.

[![Lekcija 2: Detaljniji pogled na IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lekcija 2: Detaljniji pogled na IoT – termin za pitanja](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Kliknite slike iznad za gledanje videozapisa

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Uvod

U ovoj ćemo lekciji detaljnije razmotriti neke koncepte obrađene u prethodnoj lekciji.

U ovoj ćemo lekciji obraditi:

* [Komponente IoT aplikacije](#components-of-an-iot-application)
* [Detaljniji pogled na mikrokontrolere](#deeper-dive-into-microcontrollers)
* [Detaljniji pogled na jednopločna računala](#deeper-dive-into-single-board-computers)

## Komponente IoT aplikacije

Dvije komponente IoT aplikacije su *internet* i *stvar*. Pogledajmo te dvije komponente malo detaljnije.

### Stvar

![Raspberry Pi 4](../../../../../translated_images/hr/raspberry-pi-4.fd4590d308c3d456.webp)

Dio **stvar** u IoT-u odnosi se na uređaj koji može komunicirati s fizičkim svijetom. Ti su uređaji obično mala i jeftina računala koja rade pri niskim brzinama i troše malo energije – primjerice, jednostavni mikrokontroleri s nekoliko kilobajta RAM-a (za razliku od računala s nekoliko gigabajta) koji rade na samo nekoliko stotina megaherca (za razliku od računala koja rade na gigahercima), ali ponekad troše toliko malo energije da mogu raditi na baterije tjednima, mjesecima ili čak godinama.

Ti uređaji stupaju u interakciju s fizičkim svijetom: senzorima prikupljaju podatke iz okoline ili upravljaju izlazima odnosno aktuatorima kako bi izazvali fizičke promjene. Tipičan je primjer pametni termostat – uređaj koji ima temperaturni senzor, način postavljanja željene temperature, primjerice kotačić ili zaslon osjetljiv na dodir, te vezu sa sustavom grijanja ili hlađenja koji se može uključiti kada je izmjerena temperatura izvan željenog raspona. Temperaturni senzor otkriva da je u prostoriji prehladno, a aktuator uključuje grijanje.

![Dijagram koji prikazuje temperaturu i kotačić kao ulaze u IoT uređaj te upravljanje grijalicom kao izlaz](../../../../../translated_images/hr/basic-thermostat.a923217fd1f37e5a.webp)

Postoji velik raspon različitih uređaja koji mogu služiti kao IoT uređaji, od namjenskog hardvera koji očitava jednu stvar do višenamjenskih uređaja, pa čak i vašeg pametnog telefona! Pametni telefon može upotrebljavati senzore za prepoznavanje okoline, a aktuatore za interakciju sa svijetom – primjerice, GPS senzor može utvrditi vašu lokaciju, a zvučnik vam dati upute za navigaciju do odredišta.

✅ Razmislite o drugim sustavima oko sebe koji očitavaju podatke sa senzora i na temelju njih donose odluke. Jedan je primjer termostat u pećnici. Možete li pronaći još primjera?

### Internet

Strana **interneta** IoT aplikacije sastoji se od aplikacija s kojima se IoT uređaj može povezati radi slanja i primanja podataka, kao i drugih aplikacija koje mogu obrađivati podatke s IoT uređaja i pomoći pri donošenju odluka o tome koje zahtjeve treba poslati aktuatorima IoT uređaja.

Tipična postava mogla bi uključivati neku vrstu usluge u oblaku s kojom se IoT uređaj povezuje. Ta usluga u oblaku upravlja, primjerice, sigurnošću, prima poruke s IoT uređaja i šalje poruke natrag uređaju. Zatim se povezuje s drugim aplikacijama koje mogu obrađivati ili pohranjivati podatke senzora ili ih upotrebljavati zajedno s podacima iz drugih sustava za donošenje odluka.

Uređaji se ne povezuju uvijek izravno na internet putem Wi-Fi-ja ili žičane veze. Neki uređaji upotrebljavaju isprepletenu mrežu za međusobnu komunikaciju putem tehnologija kao što je Bluetooth, povezujući se preko čvorišnog uređaja koji ima internetsku vezu.

U primjeru s pametnim termostatom, termostat bi se kućnom Wi-Fi vezom povezao s uslugom u oblaku. Podatke o temperaturi slao bi toj usluzi, a ona bi ih zapisivala u neku vrstu baze podataka kako bi vlasnik mogao putem aplikacije na telefonu provjeriti trenutačne i prethodne temperature. Druga bi usluga u oblaku znala koju temperaturu vlasnik želi i slala bi poruke IoT uređaju preko usluge u oblaku, dajući sustavu grijanja upute za uključivanje ili isključivanje.

![Dijagram koji prikazuje temperaturu i kotačić kao ulaze u IoT uređaj, dvosmjernu komunikaciju IoT uređaja s oblakom, dvosmjernu komunikaciju oblaka s telefonom te upravljanje grijalicom kao izlaz IoT uređaja](../../../../../translated_images/hr/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Još pametnija inačica mogla bi upotrebljavati umjetnu inteligenciju u oblaku i podatke s drugih senzora povezanih s drugim IoT uređajima, kao što su senzori prisutnosti koji otkrivaju koje se prostorije koriste, kao i podatke o vremenu, pa čak i vaš kalendar, kako bi pametno odlučila kako postaviti temperaturu. Primjerice, mogla bi isključiti grijanje ako iz vašeg kalendara zaključi da ste na odmoru ili isključivati grijanje u pojedinim prostorijama, ovisno o tome koje upotrebljavate, učeći iz podataka i s vremenom postajući sve preciznija.

![Dijagram koji prikazuje više temperaturnih senzora i kotačić kao ulaze u IoT uređaj, dvosmjernu komunikaciju IoT uređaja s oblakom, dvosmjernu komunikaciju oblaka s telefonom, kalendarom i vremenskom službom te upravljanje grijalicom kao izlaz IoT uređaja](../../../../../translated_images/hr/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Koji bi još podaci mogli pomoći da termostat povezan s internetom bude pametniji?

### IoT na rubu mreže

Iako slovo I u kratici IoT označava internet, ti se uređaji ne moraju povezivati s internetom. U nekim se slučajevima uređaji mogu povezati s rubnim uređajima – pristupnicima koji rade u vašoj lokalnoj mreži, pa podatke možete obrađivati bez slanja zahtjeva putem interneta. To može biti brže kada imate mnogo podataka ili sporu internetsku vezu, omogućuje rad izvan mreže kada internetska veza nije dostupna, primjerice na brodu ili u području katastrofe tijekom humanitarne krize, a omogućuje i očuvanje privatnosti podataka. Neki uređaji sadržavat će kod za obradu izrađen pomoću alata u oblaku, koji se pokreće lokalno za prikupljanje podataka i odgovor na njih bez internetske veze pri donošenju odluka.

Jedan je primjer pametni kućni uređaj kao što su Apple HomePod, Amazon Alexa ili Google Home, koji sluša vaš glas pomoću modela umjetne inteligencije treniranih u oblaku, ali pokrenutih lokalno na uređaju. Ti se uređaji „bude” kada se izgovori određena riječ ili fraza i tek tada šalju vaš govor putem interneta na obradu. Uređaj prestaje slati govor u odgovarajućem trenutku, primjerice kada otkrije stanku u vašem govoru. Sve što kažete prije nego što uređaj probudite riječju za aktivaciju i sve što kažete nakon što uređaj prestane slušati neće se slati putem interneta pružatelju usluge te će stoga ostati privatno.

✅ Razmislite o drugim situacijama u kojima je privatnost važna i u kojima bi bilo bolje obrađivati podatke na rubu mreže, a ne u oblaku. Kao naznaku, razmislite o IoT uređajima s kamerama ili drugim uređajima za snimanje slike.

### Sigurnost IoT-a

Sigurnost je važna stavka kod svake internetske veze. Postoji stara šala da slovo S u kratici IoT znači sigurnost (engl. Security) – u kratici IoT nema slova S, što implicira da nije siguran.

IoT uređaji povezuju se s uslugom u oblaku i zato su sigurni samo onoliko koliko i ta usluga – ako vaša usluga u oblaku dopušta povezivanje bilo kojem uređaju, mogu se slati zlonamjerni podaci ili se mogu dogoditi napadi virusima. To može imati vrlo stvarne posljedice jer IoT uređaji komuniciraju s drugim uređajima i upravljaju njima. Primjerice, crv [Stuxnet](https://wikipedia.org/wiki/Stuxnet) manipulirao je ventilima u centrifugama kako bi ih oštetio. Hakeri su također iskoristili [slabu sigurnost za pristup monitorima za bebe](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) i drugim kućnim nadzornim uređajima.

> 💁 Ponekad IoT uređaji i rubni uređaji rade u mreži koja je potpuno odvojena od interneta kako bi podaci ostali privatni i sigurni. To se naziva [fizičko odvajanje od mreže](https://wikipedia.org/wiki/Air_gap_(networking)).

## Detaljniji pogled na mikrokontrolere

U prethodnoj smo lekciji predstavili mikrokontrolere. Pogledajmo ih sada detaljnije.

### CPU

CPU je „mozak” mikrokontrolera. To je procesor koji pokreće vaš kod te može slati podatke povezanim uređajima i primati ih od njih. CPU može imati jednu ili više jezgri – u biti, jedan ili više CPU-a koji mogu zajedno pokretati vaš kod.

CPU-ovi se oslanjaju na takt koji otkucava milijunima ili milijardama puta u sekundi. Svaki takt, odnosno ciklus, usklađuje radnje koje CPU može poduzeti. Pri svakom otkucaju CPU može izvršiti naredbu iz programa, primjerice dohvatiti podatke s vanjskog uređaja ili obaviti matematički izračun. Taj pravilni ciklus omogućuje dovršetak svih radnji prije obrade sljedeće naredbe.

Što je takt brži, to se više naredbi može obraditi svake sekunde, pa je CPU brži. Brzine CPU-a mjere se u [hercima (Hz)](https://wikipedia.org/wiki/Hertz), standardnoj jedinici u kojoj 1 Hz znači jedan ciklus ili otkucaj takta u sekundi.

> 🎓 Brzine CPU-a često se navode u MHz ili GHz. 1 MHz iznosi milijun Hz, a 1 GHz milijardu Hz.

> 💁 CPU-ovi izvršavaju programe pomoću [ciklusa dohvaćanja, dekodiranja i izvršavanja](https://wikipedia.org/wiki/Instruction_cycle). Pri svakom otkucaju takta CPU dohvaća sljedeću naredbu iz memorije, dekodira je, a zatim je izvršava, primjerice pomoću aritmetičko-logičke jedinice (ALU) za zbrajanje dvaju brojeva. Za izvršavanje nekih naredbi potrebno je više taktova, pa će se sljedeći ciklus pokrenuti pri otkucaju nakon dovršetka naredbe.

![Ciklusi dohvaćanja, dekodiranja i izvršavanja: dohvaćanje naredbe iz programa pohranjenog u RAM-u, zatim njezino dekodiranje i izvršavanje na CPU-u](../../../../../translated_images/hr/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontroleri imaju mnogo niže taktne frekvencije od stolnih ili prijenosnih računala, pa čak i od većine pametnih telefona. Primjerice, Wio Terminal ima CPU koji radi na 120 MHz, odnosno 120 000 000 ciklusa u sekundi.

✅ Prosječno računalo PC ili Mac ima CPU s više jezgri koje rade na nekoliko gigaherca, što znači da takt otkucava milijardama puta u sekundi. Istražite taktno frekvenciju svojeg računala i usporedite koliko je puta brže od uređaja Wio Terminal.

Svaki taktni ciklus troši energiju i stvara toplinu. Što su otkucaji brži, troši se više energije i stvara više topline. Računala PC imaju hladnjake i ventilatore za odvođenje topline, bez kojih bi se pregrijala i ugasila u nekoliko sekundi. Mikrokontroleri ih često nemaju jer rade na nižoj temperaturi, a time i mnogo sporije. Računala PC rade na mrežnom napajanju ili velikim baterijama koje traju nekoliko sati, dok mikrokontroleri mogu raditi danima, mjesecima ili čak godinama na malim baterijama. Mikrokontroleri mogu imati i jezgre koje rade različitim brzinama, prebacujući se na sporije, štedljive jezgre kada je opterećenje CPU-a malo kako bi se smanjila potrošnja energije.

> 💁 Neka računala PC i Mac usvajaju sličnu kombinaciju brzih jezgri visokih performansi i sporijih štedljivih jezgri te se prebacuju između njih radi uštede baterije. Primjerice, čip M1 u najnovijim prijenosnim računalima Apple može se prebacivati između 4 jezgre visokih performansi i 4 učinkovite jezgre kako bi optimizirao trajanje baterije ili brzinu, ovisno o zadatku.

✅ Malo istražite: pročitajte o CPU-ovima u [članku o CPU-u na Wikipediji](https://wikipedia.org/wiki/Central_processing_unit)

#### Zadatak

Istražite Wio Terminal.

Ako u ovim lekcijama upotrebljavate Wio Terminal, pokušajte pronaći CPU. Pronađite odjeljak *Pregled hardvera* na stranici proizvoda [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) za sliku unutrašnjosti i pokušajte pronaći CPU kroz prozirni plastični prozorčić na stražnjoj strani.

### Memorija

Mikrokontroleri obično imaju dvije vrste memorije – programsku memoriju i memoriju s izravnim pristupom (RAM).

Programska memorija nije hlapljiva, što znači da se njezin sadržaj zadržava i kada uređaj nema napajanje. U njoj se pohranjuje programski kod.

RAM je memorija koju program upotrebljava tijekom rada, a sadrži varijable koje je program dodijelio i podatke prikupljene s perifernih uređaja. RAM je hlapljiva memorija; kada nestane napajanja, njezin se sadržaj gubi, čime se program zapravo ponovno pokreće.

> 🎓 Programska memorija pohranjuje vaš kod i čuva ga kada nema napajanja.

> 🎓 RAM se upotrebljava za pokretanje programa i briše se kada nestane napajanja.

Kao i procesor, memorija mikrokontrolera višestruko je manja od memorije PC-ja ili Maca. Tipični PC mogao bi imati 8 gigabajta (GB) RAM-a, odnosno 8 000 000 000 bajtova, pri čemu svaki bajt ima dovoljno prostora za pohranu jednog slova ili broja od 0 do 255. Mikrokontroler bi imao samo kilobajte (KB) RAM-a, pri čemu kilobajt iznosi 1 000 bajtova. Gore spomenuti Wio terminal ima 192 KB RAM-a, odnosno 192 000 bajtova – više od 40 000 puta manje od prosječnog PC-ja!

Na donjem dijagramu prikazana je razlika u veličini između 192 KB i 8 GB – mala točka u središtu predstavlja 192 KB.

![Usporedba 192 KB i 8 GB – potonje je više od 40 000 puta veće](../../../../../translated_images/hr/ram-comparison.6beb73541b42ac6f.webp)

I prostor za pohranu programa manji je nego na PC-ju. Tipični PC mogao bi imati tvrdi disk od 500 GB za pohranu programa, dok bi mikrokontroler mogao imati samo kilobajte ili možda nekoliko megabajta (MB) prostora za pohranu (1 MB iznosi 1 000 KB, odnosno 1 000 000 bajtova). Wio terminal ima 4 MB prostora za pohranu programa.

✅ Malo istražite: Koliko RAM-a i prostora za pohranu ima računalo na kojem čitate ovaj tekst? Kako se to uspoređuje s mikrokontrolerom?

### Ulaz/Izlaz

Mikrokontrolerima su potrebni ulazni i izlazni (I/O) priključci za očitavanje podataka sa senzora i slanje upravljačkih signala aktuatorima. Obično sadrže više višenamjenskih ulaznih/izlaznih (GPIO) pinova. Ti se pinovi mogu konfigurirati softverom kao ulazni (odnosno za primanje signala), ili kao izlazni (za slanje signala).

🧠⬅️ Ulazni pinovi služe za očitavanje vrijednosti sa senzora

🧠➡️ Izlazni pinovi šalju naredbe aktuatorima

✅ O tome ćete naučiti više u sljedećoj lekciji.

#### Zadatak

Istražite Wio Terminal.

Ako za ove lekcije koristite Wio Terminal, pronađite GPIO pinove. Pronađite odjeljak *Dijagram rasporeda pinova* na stranici proizvoda [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) kako biste saznali koji je pin koji. Uz Wio Terminal dolazi naljepnica koju možete zalijepiti na stražnju stranu, a na kojoj su navedeni brojevi pinova. Ako to još niste učinili, zalijepite je sada.

### Fizička veličina

Mikrokontroleri su obično maleni, a najmanji, poput [mikrokontrolera Freescale Kinetis KL03, dovoljno je malen da stane u udubinu loptice za golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Samo procesor u PC-ju može biti dimenzija 40 mm x 40 mm, a to ne uključuje hladnjake i ventilatore potrebne da bi procesor mogao raditi dulje od nekoliko sekundi bez pregrijavanja, pa je znatno veći od cijelog mikrokontrolera. Razvojni komplet Wio Terminal, koji sadrži mikrokontroler, kućište, zaslon te niz priključaka i komponenti, nije mnogo veći od samog procesora Intel i9, a znatno je manji od procesora s hladnjakom i ventilatorom!

| Uređaj                          | Veličina                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| Procesor Intel i9, hladnjak i ventilator | 136 mm x 145 mm x 103 mm |

### Okviri i operacijski sustavi

Zbog male brzine i male količine memorije mikrokontroleri ne pokreću operacijski sustav (OS) u uobičajenom značenju te riječi. Operacijski sustav koji pokreće vaše računalo (Windows, Linux ili macOS) za rad zahtijeva mnogo memorije i procesorske snage potrebne za izvođenje zadataka koji mikrokontroleru uopće nisu potrebni. Imajte na umu da se mikrokontroleri obično programiraju za obavljanje jednog ili više vrlo specifičnih zadataka, za razliku od računala opće namjene poput PC-ja ili Maca, koje mora podržavati korisničko sučelje, reproducirati glazbu ili filmove, nuditi alate za pisanje dokumenata ili koda, pokretati igre ili pregledavati internet.

Za programiranje mikrokontrolera bez OS-a potrebni su vam alati koji omogućuju izgradnju koda tako da ga mikrokontroler može pokretati, koristeći API-je koji mogu komunicirati s perifernim uređajima. Svaki je mikrokontroler drukčiji, pa proizvođači obično podržavaju standardne okvire koji vam omogućuju da slijedite standardni „recept” za izgradnju koda i njegovo pokretanje na bilo kojem mikrokontroleru koji podržava taj okvir.

Mikrokontrolere možete programirati i uz OS – često nazvan operacijskim sustavom u stvarnom vremenu (RTOS), jer su takvi sustavi osmišljeni za obradu slanja podataka perifernim uređajima i primanja podataka od njih u stvarnom vremenu. Ti su operacijski sustavi vrlo lagani i nude značajke kao što su:

* Višenitnost, koja omogućuje istodobno pokretanje više blokova koda, bilo na više jezgri ili izmjenjivanjem na jednoj jezgri
* Umrežavanje za sigurnu komunikaciju putem interneta
* Grafičko korisničko sučelje (GUI) komponente za izradu korisničkih sučelja (UI) na uređajima sa zaslonima.

✅ Pročitajte o nekim različitim RTOS-ovima: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logotip Arduina](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) vjerojatno je najpopularniji okvir za mikrokontrolere, osobito među učenicima, hobistima i kreativcima. Arduino je elektronička platforma otvorenog koda koja objedinjuje softver i hardver. Možete kupiti ploče kompatibilne s Arduinom od samog Arduina ili drugih proizvođača, a zatim pisati kod koristeći okvir Arduino.

Ploče Arduino programiraju se u jeziku C ili C++. Korištenjem jezika C/C++ omogućuje da se vaš kod kompajlira u vrlo malen program i brzo izvodi, što je potrebno na uređaju s ograničenim resursima kao što je mikrokontroler. Jezgra aplikacije Arduino naziva se skica i to je kod u jeziku C/C++ s 2 funkcije – `setup` i `loop`. Kada se ploča pokrene, kod okvira Arduino jednom će izvršiti `setup` funkciju, a zatim će iznova i iznova izvršavati `loop` funkciju, neprekidno je pokrećući sve dok se napajanje ne isključi.

Kod za postavljanje napisali biste u `setup` funkciji, primjerice za povezivanje s Wi-Fi mrežom i uslugama u oblaku ili inicijalizaciju pinova za ulaz i izlaz. Kod petlje zatim bi sadržavao kod za obradu, primjerice očitavanje vrijednosti sa senzora i slanje te vrijednosti u oblak. Obično biste u svaku petlju uključili čekanje; na primjer, ako želite slati podatke senzora svakih 10 sekundi, na kraj petlje dodali biste čekanje od 10 sekundi kako bi mikrokontroler mogao prijeći u stanje mirovanja i štedjeti energiju, a zatim ponovno pokrenuti petlju nakon 10 sekundi.

![Skica za Arduino koja najprije izvršava setup, a zatim neprekidno ponavlja loop](../../../../../translated_images/hr/arduino-sketch.79590cb837ff7a7c.webp)

✅ Ova arhitektura programa poznata je kao *petlja događaja* ili *petlja poruka*. Mnoge aplikacije koriste je u pozadini, a standardna je za većinu aplikacija za stolna računala koje se izvode na operacijskim sustavima kao što su Windows, macOS ili Linux. Ona `loop` osluškuje poruke komponenti korisničkog sučelja, poput gumba, ili uređaja poput tipkovnice te reagira na njih. Više o tome možete pročitati u ovom [članku o petlji događaja](https://wikipedia.org/wiki/Event_loop).

Arduino nudi standardne biblioteke za interakciju s mikrokontrolerima i njihovim ulazno/izlaznim pinovima, s različitim implementacijama u pozadini za rad na različitim mikrokontrolerima. Primjerice, funkcija [`delay` funkcija](https://www.arduino.cc/reference/en/language/functions/time/delay/) pauzirat će program na određeno vrijeme, a [`digitalRead` funkcija](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) očitava vrijednost `HIGH` ili `LOW` s određenog pina, neovisno o tome na kojoj se ploči izvodi kod. Zahvaljujući tim standardnim bibliotekama, kod za Arduino napisan za jednu ploču može se ponovno kompajlirati za bilo koju drugu ploču Arduino i na njoj će se izvoditi, pod uvjetom da su pinovi isti i da ploče podržavaju iste značajke.

Postoji velik ekosustav biblioteka Arduino drugih proizvođača koje omogućuju dodavanje novih značajki u vaše projekte Arduino, primjerice upotrebu senzora i aktuatora ili povezivanje s oblačnim uslugama IoT-a.

##### Zadatak

Istražite Wio Terminal.

Ako za ove lekcije koristite Wio Terminal, ponovno pročitajte kod koji ste napisali u prošloj lekciji. Pronađite funkcije `setup` i `loop` . Pratite serijski izlaz i provjerite da se funkcija loop poziva iznova i iznova. Pokušajte dodati kod u funkciju `setup` za ispis na serijski priključak i provjerite da se taj kod poziva samo jednom pri svakom ponovnom pokretanju uređaja. Ponovno pokrenite uređaj prekidačem za napajanje sa strane i provjerite da se kod izvršava pri svakom ponovnom pokretanju uređaja.

## Detaljniji pregled jednopločnih računala

U prošloj lekciji predstavili smo jednopločna računala. Pogledajmo ih sada pobliže.

### Raspberry Pi

![Logotip Raspberry Pi](../../../../../translated_images/hr/raspberry-pi-logo.4efaa16605cee054.webp)

Zaklada [Raspberry Pi](https://www.raspberrypi.org) dobrotvorna je organizacija iz Ujedinjenog Kraljevstva, osnovana 2009. radi promicanja proučavanja računarstva, osobito u školama. U sklopu te misije razvila je jednopločno računalo nazvano Raspberry Pi. Raspberry Pi trenutačno je dostupan u 3 inačice – standardnoj veličini, manjem Pi Zero i računalnom modulu koji se može ugraditi u vaš konačni IoT uređaj.

![Raspberry Pi 4](../../../../../translated_images/hr/raspberry-pi-4.fd4590d308c3d456.webp)

Najnovija inačica Raspberry Pi-ja standardne veličine jest Raspberry Pi 4B. Ima četverojezgreni procesor (s 4 jezgre) koji radi na 1,5 GHz, 2, 4 ili 8 GB RAM-a, gigabitni Ethernet, Wi-Fi, 2 HDMI priključka s podrškom za 4K zaslone, priključak za audio i kompozitni videoizlaz, USB priključke (2 USB 2.0, 2 USB 3.0), 40 GPIO pinova, priključak za kameru Raspberry Pi i utor za SD karticu. Sve to nalazi se na ploči dimenzija 88 mm x 58 mm x 19,5 mm, a napaja se putem USB-C napajanja od 3 A. Cijena počinje od$35 američkih dolara, što je mnogo jeftinije od PC-ja ili Maca.

> 💁 Postoji i Pi400, računalo sve u jednom s Pi4 ugrađenim u tipkovnicu.

![Raspberry Pi Zero](../../../../../translated_images/hr/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero mnogo je manji i troši manje energije. Ima jednojezgreni procesor od 1 GHz, 512 MB RAM-a, Wi-Fi (u modelu Zero W), jedan HDMI priključak, mikro-USB priključak, 40 GPIO pinova, priključak za kameru Raspberry Pi i utor za SD karticu. Dimenzije su mu 65 mm x 30 mm x 5 mm i troši vrlo malo energije. Cijena modela Zero iznosi$5 američkih dolara, a inačice W s Wi-Fi mrežom$10.

> 🎓 Procesori u oba ova uređaja procesori su ARM, za razliku od procesora Intel/i AMD x86 ili x64 koje nalazimo u većini PC-jeva i Macova. Slični su procesorima u nekim mikrokontrolerima, kao i u gotovo svim mobilnim telefonima, uređaju Microsoft Surface X te novim Macovima Apple s čipovima Apple Silicon.

Sve inačice Raspberry Pi-ja pokreću inačicu Linuxa Debian pod nazivom Raspberry Pi OS. Dostupna je pojednostavljena inačica bez radne površine, savršena za projekte bez zaslona, ili puna inačica s potpunim okruženjem radne površine, web-preglednikom, uredskim aplikacijama, alatima za programiranje i igrama. Budući da je taj OS inačica Linuxa Debian, možete instalirati bilo koju aplikaciju ili alat koji radi na Debianu i izrađen je za ARM procesor u uređaju Pi.

#### Zadatak

Istražite Raspberry Pi.

Ako za ove lekcije koristite Raspberry Pi, pročitajte o različitim hardverskim komponentama na ploči.

* Pojedinosti o procesorima koji se koriste možete pronaći na [stranici dokumentacije za hardver Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Pročitajte o procesoru koji se koristi u vašem modelu Pi-ja.
* Pronađite GPIO pinove. Više o njima pročitajte u [dokumentaciji za GPIO Raspberry Pi-ja](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Upotrijebite [vodič za korištenje GPIO pinova](https://www.raspberrypi.org/documentation/usage/gpio/README.md) kako biste prepoznali pojedine pinove na svom uređaju Pi.

### Programiranje jednopločnih računala

Jednopločna računala potpuna su računala koja pokreću potpuni operacijski sustav. To znači da za njihovo programiranje možete koristiti širok raspon programskih jezika, okvira i alata, za razliku od mikrokontrolera koji ovise o podršci okvira kao što je Arduino za pojedinu ploču. Većina programskih jezika ima biblioteke koje mogu pristupiti GPIO pinovima radi slanja i primanja podataka sa senzora i aktuatora.

✅ Koje programske jezike poznajete? Podržani su na Linuxu?

Najčešći programski jezik za izradu IoT aplikacija na Raspberry Pi-ju jest Python. Postoji golem ekosustav hardvera osmišljenog za Pi, a gotovo svi ti uređaji obuhvaćaju odgovarajući kod potreban za njihovu upotrebu u obliku biblioteka za Python. Neki dijelovi tog ekosustava temelje se na dodacima „hat” – tako nazvanima jer se postavljaju na Pi poput šešira i povezuju velikim priključkom s 40 GPIO pinova. Ti dodaci pružaju dodatne mogućnosti, kao što su zasloni, senzori, autići na daljinsko upravljanje ili adapteri koji omogućuju priključivanje senzora standardiziranim kabelima

### Upotreba jednopločnih računala u profesionalnim implementacijama IoT-a

Jednopločna računala upotrebljavaju se za profesionalne implementacije IoT-a, a ne samo kao razvojni kompleti. Mogu biti moćan način upravljanja hardverom i izvršavanja složenih zadataka, primjerice pokretanja modela strojnog učenja. Primjerice, postoji [Raspberry Pi 4 Compute Module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) koji pruža svu snagu računala Raspberry Pi 4, ali u kompaktnijem i jeftinijem obliku, bez većine priključaka, a namijenjen je ugradnji u prilagođeni hardver.

---

## 🚀 Izazov

Izazov iz prošle lekcije bio je navesti što više IoT uređaja koje imate kod kuće, u školi ili na radnom mjestu. Što mislite, jesu li uređaji s tog popisa izrađeni oko mikrokontrolera ili jednopločnih računala, ili čak kombinacije obojega?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Ponavljanje i samostalno učenje

* Pročitajte [vodič za početak rada s Arduinom](https://www.arduino.cc/en/Guide/Introduction) kako biste saznali više o platformi Arduino.
* Pročitajte [uvod u Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) kako biste saznali više o računalima Raspberry Pi.
* Saznajte više o nekim pojmovima i kraticama u članku [„Što su, zaboga, CPU-i, MPU-i, MCU-i i GPU-i?” u časopisu Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Pomoću ovih vodiča i cijena navedenih na poveznicama u [vodiču za hardver](../../../hardware.md) odlučite koju hardversku platformu želite upotrijebiti ili biste radije koristili virtualni uređaj.

## Zadatak

[Usporedite mikrokontrolere i jednopločna računala](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->