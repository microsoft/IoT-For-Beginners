# Praćenje lokacije

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote izradila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Uvod

Glavni postupak dostave hrane od poljoprivrednika do potrošača uključuje utovar sanduka s proizvodima u kamione, brodove, zrakoplove ili druga komercijalna prijevozna sredstva te dostavu hrane na određeno mjesto — izravno kupcu ili u središnje čvorište ili skladište na obradu. Cijeli postupak od početka do kraja, od poljoprivrednog gospodarstva do potrošača, dio je postupka koji se naziva *opskrbni lanac*. U videozapisu u nastavku W. P. Carey School of Business Sveučilišta Arizona State detaljnije govori o pojmu opskrbnog lanca i načinu njegova upravljanja.

[![Što je upravljanje opskrbnim lancem? Videozapis W. P. Carey School of Business Sveučilišta Arizona State](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Kliknite gornju sliku da biste pogledali videozapis

Dodavanje IoT uređaja može znatno unaprijediti vaš opskrbni lanac, omogućujući vam da upravljate lokacijom artikala, bolje planirate prijevoz i rukovanje robom te brže reagirate na probleme.

Pri upravljanju voznim parkom vozila, primjerice kamiona, korisno je znati gdje se svako vozilo nalazi u određenom trenutku. Vozila se mogu opremiti GPS senzorima koji šalju svoju lokaciju IoT sustavima, što vlasnicima omogućuje da točno odrede njihov položaj, vide kojom su se rutom kretala i znaju kada će stići na odredište. Većina vozila prometuje izvan područja pokrivenosti Wi-Fi mrežom, pa za slanje takvih podataka upotrebljavaju mobilne mreže. Ponekad je GPS senzor ugrađen u složenije IoT uređaje, kao što su elektronički putni dnevnici. Ti uređaji prate koliko je dugo kamion u prijevozu kako bi se osiguralo da vozači poštuju lokalne zakone o radnom vremenu.

U ovoj ćete lekciji naučiti kako pratiti lokaciju vozila pomoću sustava za globalno pozicioniranje (GPS) senzora.

U ovoj ćemo lekciji obraditi:

* [Povezana vozila](#connected-vehicles)
* [Geoprostorne koordinate](#geospatial-coordinates)
* [Sustave za globalno pozicioniranje (GPS)](#global-positioning-systems-gps)
* [Čitanje podataka GPS senzora](#read-gps-sensor-data)
* [NMEA GPS podaci](#nmea-gps-data)
* [Dekodiranje podataka GPS senzora](#decode-gps-sensor-data)

## Povezana vozila

IoT mijenja način prijevoza robe stvaranjem voznih parkova *povezanih vozila*. Ta su vozila povezana sa središnjim IT sustavima kojima šalju podatke o svojoj lokaciji i druge podatke sa senzora. Vozni park povezanih vozila donosi brojne prednosti:

* Praćenje lokacije – možete točno odrediti gdje se vozilo nalazi u bilo kojem trenutku, što vam omogućuje da:

  * primite upozorenje kada se vozilo približava odredištu kako biste pripremili ekipu za istovar
  * pronađete ukradena vozila
  * kombinirate podatke o lokaciji i ruti s informacijama o prometnim problemima kako biste preusmjerili vozila tijekom putovanja
  * poštujete porezne propise. Neke države naplaćuju vozilima naknadu na temelju prijeđene kilometraže na javnim cestama (kao što je [novozelandski RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), pa je poznavanje toga vozi li se vozilo javnim ili privatnim cestama korisno za lakši izračun dugovanog poreza.
  * znate gdje poslati ekipe za održavanje u slučaju kvara

* Telemetrija vozača – mogućnost provjere pridržavaju li se vozači ograničenja brzine, prolaze li zavoje odgovarajućom brzinom, koče li pravodobno i učinkovito te voze li sigurno. Povezana vozila mogu imati i kamere za snimanje događaja. To se može povezati s osiguranjem, pa dobri vozači mogu ostvariti niže premije.

* Poštovanje ograničenja radnog vremena vozača – osiguravanje da vozači voze samo onoliko sati koliko im je zakonski dopušteno, na temelju vremena uključivanja i isključivanja motora.

Te se prednosti mogu kombinirati. Primjerice, poštovanje ograničenja radnog vremena vozača može se kombinirati s praćenjem lokacije kako bi se vozači preusmjerili ako ne mogu stići na odredište unutar dopuštenog vremena vožnje. To se može kombinirati i s drugim telemetrijskim podacima specifičnima za vozilo, kao što su podaci o temperaturi iz kamiona s kontroliranom temperaturom, pa se vozila mogu preusmjeriti ako se njihovom trenutačnom rutom roba ne bi mogla održavati na odgovarajućoj temperaturi.

> 🎓 Logistika je postupak prijevoza robe s jednog mjesta na drugo, primjerice s poljoprivrednog gospodarstva do supermarketa preko jednog ili više skladišta. Poljoprivrednik pakira sanduke rajčica koji se utovaruju u kamion i dostavljaju u središnje skladište, a zatim se stavljaju u drugi kamion, koji može prevoziti različite vrste proizvoda, i dostavljaju u supermarket.

Ključna komponenta praćenja vozila jest GPS – senzori koji mogu odrediti njihovu lokaciju bilo gdje na Zemlji. U ovoj ćete lekciji naučiti kako upotrebljavati GPS senzor, počevši od učenja o određivanju lokacije na Zemlji.

## Geoprostorne koordinate

Geoprostorne koordinate služe za određivanje točaka na Zemljinoj površini, slično kao što se koordinate mogu upotrijebiti za crtanje piksela na zaslonu računala ili za određivanje položaja šavova u križićima. Jedna se točka određuje parom koordinata. Primjerice, Microsoftov kampus u Redmondu, Washington, SAD, nalazi se na koordinatama 47.6423109, -122.1390293.

### Zemljopisna širina i dužina

Zemlja je kugla — trodimenzionalni krug. Zato se točke određuju dijeljenjem kruga na 360 stupnjeva, kao i u geometriji kruga. Zemljopisna širina mjeri broj stupnjeva od juga prema sjeveru, a zemljopisna dužina broj stupnjeva od zapada prema istoku.

> 💁 Nitko zapravo ne zna izvorni razlog zbog kojeg su krugovi podijeljeni na 360 stupnjeva. Stranica o [stupnju (kuta) na Wikipediji](https://wikipedia.org/wiki/Degree_(angle)) opisuje neke od mogućih razloga.

![Crte zemljopisne širine: 90° na Sjevernom polu, 45° na pola puta između Sjevernog pola i ekvatora, 0° na ekvatoru, -45° na pola puta između ekvatora i Južnog pola te -90° na Južnom polu](../../../../../translated_images/hr/latitude-lines.11d8d91dfb2014a5.webp)

Zemljopisna širina mjeri se crtama koje kruže oko Zemlje i usporedne su s ekvatorom te dijele sjevernu i južnu polutku na po 90°. Ekvator je na 0°, Sjeverni pol na 90°, što se naziva i 90° sjeverne širine, a Južni pol na -90°, odnosno 90° južne širine.

Zemljopisna dužina mjeri se brojem stupnjeva prema istoku i zapadu. Ishodišna crta na 0° zemljopisne dužine naziva se *početni meridijan*, i određena je 1884. kao crta od Sjevernog do Južnog pola koja prolazi kroz [Kraljevski opservatorij u Greenwichu u Engleskoj](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Crte zemljopisne dužine koje se protežu od -180° zapadno od početnog meridijana, preko 0° na početnom meridijanu, do 180° istočno od početnog meridijana](../../../../../translated_images/hr/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Meridijan je zamišljena ravna crta koja se proteže od Sjevernog do Južnog pola i tvori polukrug.

Da biste izmjerili zemljopisnu dužinu neke točke, izmjerite broj stupnjeva duž ekvatora od početnog meridijana do meridijana koji prolazi kroz tu točku. Zemljopisna dužina kreće se od -180°, odnosno 180° zapadne dužine, preko 0° na početnom meridijanu, do 180°, odnosno 180° istočne dužine. 180° i -180° označavaju istu točku, antimeridijan ili 180. meridijan. To je meridijan na suprotnoj strani Zemlje od početnog meridijana.

> 💁 Antimeridijan ne treba miješati s Međunarodnom datumsko-vremenskom granicom. Nalazi se približno na istom mjestu, ali nije ravna crta i vijuga kako bi pratila geopolitičke granice.

✅ Istražite: pokušajte pronaći zemljopisnu širinu i dužinu svoje trenutačne lokacije.

### Stupnjevi, minute i sekunde u odnosu na decimalne stupnjeve

Tradicionalno su se mjerenja zemljopisne širine i dužine izražavala seksagezimalnim zapisom, odnosno brojevnim sustavom s bazom 60. Taj su sustav upotrebljavali drevni Babilonci, koji su prvi mjerili i bilježili vrijeme i udaljenost. Vjerojatno se svakodnevno služite seksagezimalnim sustavom, a da toga niste ni svjesni – sate dijelite na 60 minuta, a minute na 60 sekundi.

jedna minuta iznosi 1/60 stupnja, a jedna sekunda iznosi 1/60 minute.

Primjerice, na ekvatoru:

* 1° zemljopisne širine iznosi **111,3 kilometra**
* 1 minuta zemljopisne širine iznosi 111,3/60 = **1,855 kilometra**
* 1 sekunda zemljopisne širine iznosi 1,855/60 = **0,031 kilometra**

Minuta se označava jednostrukim navodnikom, a sekunda dvostrukim navodnikom. Primjerice, 2 stupnja, 17 minuta i 43 sekunde zapisuje se kao 2°17'43". Dijelovi sekunde zapisuju se decimalno; primjerice, pola sekunde iznosi 0°0'0.5".

Računala ne rade s bazom 60, pa se te koordinate pri upotrebi GPS podataka u većini računalnih sustava navode u decimalnim stupnjevima. Primjerice, 2°17'43" iznosi 2.295277. Znak za stupanj obično se izostavlja.

Koordinate točke uvijek se navode kao `latitude, longitude`, pa je raniji primjer Microsoftova kampusa na koordinatama 47.6423109,-122.117198 sljedeći:

* Zemljopisna širina iznosi 47.6423109 (47.6423109 stupnjeva sjeverno od ekvatora)
* Zemljopisna dužina iznosi -122.1390293 (122.1390293 stupnjeva zapadno od početnog meridijana).

![Microsoftov kampus na koordinatama 47.6423109,-122.117198](../../../../../translated_images/hr/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Sustavi za globalno pozicioniranje (GPS)

GPS sustavi upotrebljavaju više satelita koji kruže oko Zemlje kako bi odredili vašu lokaciju. Vjerojatno ste se koristili GPS sustavima, a da toga niste ni znali – kako biste pronašli svoju lokaciju u aplikaciji za karte na telefonu, kao što su Apple Maps ili Google Maps, kako biste vidjeli gdje se nalazi vaše vozilo u aplikaciji za naručivanje prijevoza, kao što su Uber ili Lyft, ili pri upotrebi satelitske navigacije (sat-nav) u automobilu.

> 🎓 Sateliti u sustavu satelitske navigacije jesu GPS sateliti!

GPS sustavi funkcioniraju tako da više satelita šalje signal s trenutačnim položajem svakog satelita i točnom vremenskom oznakom. Ti se signali šalju radiovalovima, a detektira ih antena u GPS senzoru. GPS senzor prima te signale i, prema trenutačnom vremenu, mjeri koliko je signalu trebalo da od satelita stigne do senzora. Budući da je brzina radiovalova stalna, GPS senzor može upotrijebiti poslanu vremensku oznaku kako bi izračunao udaljenost senzora od satelita. Kombiniranjem podataka o položaju s najmanje 3 satelita GPS senzor može precizno odrediti svoju lokaciju na Zemlji.

> 💁 GPS senzorima potrebne su antene za detekciju radiovalova. Antene ugrađene u kamione i automobile s ugrađenim GPS-om smještene su tako da imaju dobar signal, obično na vjetrobranskom staklu ili krovu. Ako se koristite zasebnim GPS sustavom, primjerice pametnim telefonom ili IoT uređajem, pobrinite se da ugrađena antena GPS sustava ili telefona ima neometan pogled na nebo, primjerice tako da uređaj postavite na vjetrobransko staklo.

![Poznavanjem udaljenosti senzora od više satelita može se izračunati njegova lokacija](../../../../../translated_images/hr/gps-satellites.04acf1148fe25fbf.webp)

GPS sateliti kruže oko Zemlje, a ne nalaze se na fiksnoj točki iznad senzora, pa podaci o lokaciji uključuju nadmorsku visinu te zemljopisnu širinu i dužinu.

GPS je nekad imao ograničenja točnosti koja je nametnula američka vojska, pa je točnost bila ograničena na oko 5 metara. To je ograničenje ukinuto 2000. godine, čime je omogućena točnost od 30 centimetara. Takvu točnost nije uvijek moguće postići zbog smetnji u signalima.

✅ Ako imate pametni telefon, otvorite aplikaciju za karte i provjerite koliko je točna vaša lokacija. Možda će trebati kratko vrijeme da telefon detektira više satelita i odredi točniju lokaciju.

> 💁 Sateliti imaju atomske satove koji su iznimno točni, ali zaostaju 38 mikrosekundi (0,0000038 sekundi) dnevno u odnosu na atomske satove na Zemlji, jer se vrijeme usporava s porastom brzine, kako predviđaju Einsteinove teorije posebne i opće relativnosti – sateliti se kreću brže od Zemljine rotacije. To je odstupanje poslužilo kao dokaz predviđanja posebne i opće relativnosti, pa se pri izradi GPS sustava mora uzeti u obzir. Vrijeme doslovno sporije prolazi na GPS satelitu.

GPS sustave razvile su i u rad pustile brojne države i političke unije, među kojima su SAD, Rusija, Japan, Indija, EU i Kina. Suvremeni GPS senzori mogu se povezati s većinom tih sustava kako bi brže i točnije odredili lokaciju.

> 🎓 Skupine satelita u svakom sustavu nazivaju se konstelacijama.

## Čitanje podataka GPS senzora

Većina GPS senzora šalje GPS podatke putem UART-a.

> ⚠️ UART je obrađen u [projektu 2, lekciji 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Po potrebi se vratite na tu lekciju.

GPS senzor na svom IoT uređaju možete upotrijebiti za dobivanje GPS podataka.

### Zadatak – povežite GPS senzor i pročitajte GPS podatke

Slijedite odgovarajuće upute za čitanje GPS podataka pomoću svojeg IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Računalo s jednom pločicom – Raspberry Pi](pi-gps-sensor.md)
* [Računalo s jednom pločicom – virtualni uređaj](virtual-device-gps-sensor.md)

## NMEA GPS podaci

Kad ste pokrenuli svoj kod, u izlazu ste mogli vidjeti ono što bi moglo izgledati kao besmislice. To su zapravo standardni GPS podaci i sve u njima ima značenje.

GPS senzori šalju podatke putem NMEA poruka, prema standardu NMEA 0183. NMEA je kratica za [National Marine Electronics Association](https://www.nmea.org), američku trgovinsku organizaciju koja utvrđuje standarde za komunikaciju između brodske elektronike.

> 💁 Ovaj je standard vlasnički i prodaje se za najmanje$2.000, ali dovoljno je informacija o njemu javno dostupno da je većina standarda rekonstruirana i može se upotrebljavati u otvorenom kodu i drugom nekomercijalnom kodu.

Te se poruke temelje na tekstu. Svaka se poruka sastoji od *rečenice* koja počinje `$` znakom, nakon kojeg slijede 2 znaka koji označavaju izvor poruke (npr. GP za američki GPS sustav, GN za GLONASS, ruski GPS sustav), te 3 znaka koji označavaju vrstu poruke. Ostatak poruke čine polja odvojena zarezima, a završava znakom za novi redak.

Neke od vrsta poruka koje se mogu primati su:

| Vrsta | Opis |
| ---- | ----------- |
| GGA | Podaci o GPS položaju, uključujući geografsku širinu, geografsku dužinu i nadmorsku visinu GPS senzora, kao i broj satelita vidljivih za izračun tog položaja. |
| ZDA | Trenutačni datum i vrijeme, uključujući lokalnu vremensku zonu |
| GSV | Pojedinosti o vidljivim satelitima – definirani kao sateliti od kojih GPS senzor može primati signale |

> 💁 GPS podaci uključuju vremenske oznake, pa vaš IoT uređaj može po potrebi preuzeti vrijeme s GPS senzora, umjesto da se oslanja na NTP poslužitelj ili interni sat stvarnog vremena.

Poruka GGA uključuje trenutačnu lokaciju u `(dd)dmm.mmmm` formatu, zajedno s jednim znakom koji označava smjer. U `d` formatu su stupnjevi, a `m` su minute, pri čemu su sekunde izražene decimalnim dijelom minuta. Na primjer, 2°17'43" iznosilo bi 217.716666667 – 2 stupnja i 17.716666667 minuta.

Znak smjera može biti `N` ili `S` za geografsku širinu, što označava sjever ili jug, te `E` ili `W` za geografsku dužinu, što označava istok ili zapad. Na primjer, geografska širina od 2°17'43" imala bi znak smjera `N`, a -2°17'43" imala bi znak smjera `S`.

Na primjer, NMEA rečenica `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Dio koji označava geografsku širinu iznosi `4738.538654,N`, što se pretvara u 47.6423109 decimalnih stupnjeva. `4738.538654` iznosi 47.6423109, a smjer je `N` (sjever), pa je geografska širina pozitivna.

* Dio koji označava geografsku dužinu iznosi `12208.341758,W`, što se pretvara u -122.1390293 decimalnih stupnjeva. `12208.341758` iznosi 122.1390293°, a smjer je `W` (zapad), pa je geografska dužina negativna.

## Dekodiranje podataka GPS senzora

Umjesto upotrebe sirovih NMEA podataka, bolje ih je dekodirati u korisniji format. Dostupno je više biblioteka otvorenog koda koje vam mogu pomoći izdvojiti korisne podatke iz sirovih NMEA poruka.

### Zadatak – dekodirajte podatke GPS senzora

Slijedite odgovarajući vodič za dekodiranje podataka GPS senzora pomoću svojeg IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Jedn pločno računalo – Raspberry Pi/virtualni IoT uređaj](single-board-computer-gps-decode.md)

---

## Izazov

Napišite vlastiti NMEA dekoder! Umjesto da se oslanjate na biblioteke trećih strana za dekodiranje NMEA rečenica, možete li napisati vlastiti dekoder za izdvajanje geografske širine i dužine iz NMEA rečenica?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Ponavljanje i samostalno učenje

* Pročitajte više o geoprostornim koordinatama na stranici [Geografski koordinatni sustav na Wikipediji](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Pročitajte o početnim meridijanima na drugim nebeskim tijelima osim Zemlje na stranici [Početni meridijan na Wikipediji](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Istražite različite GPS sustave raznih svjetskih vlada i političkih unija, kao što su EU, Japan, Rusija, Indija i SAD.

## Zadatak

[Istražite druge GPS podatke](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->