# Otkrivanje vlažnosti tla

![Pregled ove lekcije u obliku vizualne bilješke](../../../../../translated_images/hr/lesson-6.3e493b60eee85adc.webp)

> Vizualnu bilješku izradila je [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ova je lekcija održana u sklopu [serije IoT za početnike, projekt 2 – Digitalna poljoprivreda](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) u organizaciji [Microsoft Reactora](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Senzori vlažnosti tla i digitalna poljoprivreda](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Uvod

U prošloj smo lekciji pogledali mjerenje svojstva okoline i njegovo korištenje za predviđanje rasta biljaka. Temperaturu je moguće kontrolirati, ali to je skupo jer zahtijeva kontrolirane uvjete. Voda je svojstvo okoline koje je najlakše kontrolirati za biljke – njome se svakodnevno upravlja svime, od velikih sustava za navodnjavanje do male djece koja kantama za zalijevanje zalijevaju svoje vrtove.

![Dijete zalijeva vrt](../../../../../translated_images/hr/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

U ovoj ćete lekciji naučiti kako mjeriti vlažnost tla, a u sljedećoj ćete naučiti kako upravljati automatiziranim sustavom za zalijevanje. Ova lekcija predstavlja treći senzor. Već ste koristili senzor svjetlosti i senzor temperature, pa ćete u ovoj lekciji naučiti i više o tome kako senzori i aktuatori komuniciraju s IoT uređajima, da biste bolje razumjeli kako senzor vlažnosti tla može slati podatke IoT uređaju.

U ovoj ćemo lekciji obraditi:

* [Vlažnost tla](#soil-moisture)
* [Kako senzori komuniciraju s IoT uređajima](#how-sensors-communicate-with-iot-devices)
* [Mjerenje razine vlažnosti tla](#measure-the-moisture-levels-in-soil)
* [Kalibracija senzora](#sensor-calibration)

## Vlažnost tla

Biljkama je za rast potrebna voda. Upijaju je kroz cijelu biljku, a najveći se dio upija korijenovim sustavom. Biljka koristi vodu za tri stvari:

* [Fotosinteza](https://wikipedia.org/wiki/Photosynthesis) – biljke stvaraju kemijsku reakciju uz vodu, ugljikov dioksid i svjetlost kako bi proizvele ugljikohidrate i kisik.
* [Transpiracija](https://wikipedia.org/wiki/Transpiration) – biljke koriste vodu za difuziju ugljikova dioksida iz zraka u biljku kroz pore na lišću. Taj proces također prenosi hranjive tvari kroz biljku i hladi je, slično kao što se ljudi znoje.
* Građa – biljkama je voda potrebna i za održavanje njihove građe – sastoje se od 90 % vode (za razliku od ljudi, koji se sastoje od samo 60 % vode), a ta voda održava čvrstoću stanica. Ako biljka nema dovoljno vode, uvenut će i naposljetku uginuti.

![Voda se upija kroz korijen biljke, a zatim prenosi kroz biljku, gdje se koristi za fotosintezu i održavanje njezine građe](../../../../../translated_images/hr/transpiration.b735aa34e4372e65.webp)

✅ Istražite: koliko se vode gubi transpiracijom?

Korijenov sustav opskrbljuje biljku vodom iz vlage u tlu u kojem raste. Ako u tlu ima premalo vode, biljka ne može upiti dovoljno vode za rast; ako je vode previše, korijenje ne može upiti dovoljno kisika potrebnog za funkcioniranje. Zbog toga korijenje odumire, a biljka ne može dobiti dovoljno hranjivih tvari za preživljavanje.

Kako bi biljke što bolje rasle, tlo ne smije biti ni prevlažno ni presuho. IoT uređaji mogu pomoći tako da mjere vlažnost tla, čime poljoprivrednik može zalijevati samo kad je to potrebno.

### Načini mjerenja vlažnosti tla

Postoji niz različitih vrsta senzora kojima možete mjeriti vlažnost tla:

* Otporni – otporni senzor ima dvije sonde koje se zabadaju u tlo. Električna struja šalje se jednoj sondi, a prima je druga. Senzor zatim mjeri otpor tla – mjeri koliko se struja smanjuje na drugoj sondi. Voda je dobar vodič električne energije, pa što je veći udio vode u tlu, to je otpor manji.

    ![Otporni senzor vlažnosti tla](../../../../../translated_images/hr/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Možete izraditi otporni senzor vlažnosti tla od dva komada metala, primjerice čavala, razmaknuta nekoliko centimetara, te multimetrom izmjeriti otpor između njih.

* Kapacitivni – kapacitivni senzor vlažnosti mjeri količinu električnog naboja koji se može pohraniti između pozitivne i negativne električne ploče, odnosno [kapacitet](https://wikipedia.org/wiki/Capacitance). Kapacitet tla mijenja se s promjenom razine vlage, što se može pretvoriti u napon koji može mjeriti IoT uređaj. Što je tlo vlažnije, to je izlazni napon niži.

    ![Kapacitivni senzor vlažnosti tla](../../../../../translated_images/hr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Oba su senzora analogna i vraćaju napon koji označava vlažnost tla. Kako taj napon dolazi do vašeg koda? Prije nego što nastavimo s ovim senzorima, pogledajmo kako senzori i aktuatori komuniciraju s IoT uređajima.

## Kako senzori komuniciraju s IoT uređajima

Dosad ste u ovim lekcijama upoznali brojne senzore i aktuatore koji komuniciraju s vašim IoT razvojnim kompletom ako ste radili vježbe s fizičkim hardverom. No kako ta komunikacija funkcionira? Kako se mjerenje otpora senzorom vlažnosti tla pretvara u broj koji možete upotrijebiti u kodu?

Za komunikaciju s većinom senzora i aktuatora potreban vam je hardver i komunikacijski protokol – odnosno dobro definiran način slanja i primanja podataka. Uzmimo za primjer kapacitivni senzor vlažnosti tla:

* Kako se taj senzor povezuje s IoT uređajem?
* Ako mjeri napon koji je analogni signal, trebat će mu ADC za stvaranje digitalnog prikaza vrijednosti, a ta se vrijednost šalje kao izmjenični napon za prijenos nula i jedinica – ali koliko se dugo šalje svaki bit?
* Ako senzor vraća digitalnu vrijednost, to će biti niz nula i jedinica. Koliko se dugo šalje svaki bit?
* Ako je napon visok tijekom 0,1 s, predstavlja li to jedan bit 1, dva uzastopna bita 1 ili njih deset?
* Gdje počinje broj? Je li `00001101` 25 ili je prvih 5 bitova kraj prethodne vrijednosti?

Hardver omogućuje fizičku vezu putem koje se šalju podaci, a različiti komunikacijski protokoli osiguravaju da se podaci šalju ili primaju na ispravan način kako bi ih se moglo protumačiti.

### Priključci opće namjene za ulaz i izlaz (GPIO)

GPIO je skup priključaka koje možete upotrijebiti za povezivanje hardvera s IoT uređajem. Često su dostupni na IoT razvojnim kompletima kao što su Raspberry Pi ili Wio Terminal. Putem GPIO priključaka možete upotrebljavati različite komunikacijske protokole obrađene u ovom odjeljku. Neki GPIO priključci daju napon, obično 3.3V ili 5V, neki su uzemljeni, a druge je moguće programski postaviti da šalju napon (izlaz) ili primaju napon (ulaz).

> 💁 Električni krug mora povezivati napon s uzemljenjem putem elektroničkih sklopova koje koristite. Napon možete zamisliti kao pozitivni (+ve) pol baterije, a uzemljenje kao negativni (-ve) pol.

GPIO priključke možete izravno upotrebljavati s nekim digitalnim senzorima i aktuatorima kad vas zanimaju samo vrijednosti uključeno ili isključeno – uključeno se naziva visoko, a isključeno nisko. Primjeri uključuju:

* Gumb. Gumb možete spojiti između priključka od 5V i priključka postavljenog kao ulaz. Kad pritisnete gumb, zatvara se strujni krug između priključka od 5V i ulaznog priključka, preko gumba. U kodu možete očitati napon na ulaznom priključku. Ako je visok (5V), gumb je pritisnut; ako je nizak (0v), gumb nije pritisnut. Imajte na umu da se sam napon zapravo ne očitava, već se dobiva digitalni signal 1 ili 0, ovisno o tome je li napon iznad određene granice.

    ![Gumb prima 5 volti. Kad nije pritisnut, vraća 0 volti ili 0; kad je pritisnut, vraća 5 volti ili 1](../../../../../translated_images/hr/button-with-digital.3749edea8eb885af.webp)

* LED. LED možete spojiti između izlaznog priključka i uzemljenog priključka (uz upotrebu otpornika, inače će LED pregorjeti). U kodu možete postaviti izlazni priključak na visoku razinu i on će slati 3.3V, čime se uspostavlja strujni krug od priključka od 3.3V, preko LED-a, do uzemljenog priključka. LED će zasvijetliti.

    ![LED prima signal 0 (3.3V), zbog čega svijetli. Ako primi 0 (0v), LED ne svijetli.](../../../../../translated_images/hr/led-digital-control.13b9be14077ea49f.webp)

Za naprednije senzore možete upotrebljavati GPIO priključke za izravno slanje i primanje digitalnih podataka s digitalnim senzorima i aktuatorima ili putem upravljačkih ploča s ADC-ovima i DAC-ovima za komunikaciju s analognim senzorima i aktuatorima.

> 💁 Ako za ove vježbe koristite Raspberry Pi, Grove Base Hat sadrži hardver koji pretvara signale analognih senzora u digitalne kako bi se slali putem GPIO priključaka.

✅ Ako imate IoT uređaj s GPIO priključcima, pronađite te priključke i dijagram koji pokazuje koji su priključci za napon, uzemljenje ili programsko upravljanje.

### Analogni priključci

Neki uređaji, poput uređaja Arduino, imaju analogne priključke. Oni su jednaki GPIO priključcima, ali umjesto da podržavaju samo digitalni signal, imaju ADC koji pretvara raspone napona u brojčane vrijednosti. ADC obično ima razlučivost od 10 bitova, što znači da napone pretvara u vrijednosti od 0 do 1,023.

Primjerice, na ploči od 3.3V, ako senzor vrati 3.3V, vraćena vrijednost bila bi 1,023. Kad bi vraćeni napon bio 1.65v, vraćena vrijednost bila bi 511.

![Senzor vlažnosti tla prima 3.3V i vraća 1.65v, odnosno očitanje od 511](../../../../../translated_images/hr/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 U noćnom svjetlu iz 3. lekcije senzor svjetlosti vraćao je vrijednosti od 0 do 1,023. Ako koristite Wio Terminal, senzor je bio spojen na analogni priključak. Ako koristite Raspberry Pi, senzor je bio spojen na analogni priključak na osnovnoj ploči s ugrađenim ADC-om za komunikaciju putem GPIO priključaka. Virtualni je uređaj bio postavljen tako da šalje vrijednosti od 0 do 1,023 kako bi simulirao analogni priključak.

Senzori vlažnosti tla oslanjaju se na napon, pa koriste analogne priključke i daju vrijednosti od 0 do 1,023.

### Serijska sabirnica s više uređaja (I<sup>2</sup>C)

I<sup>2</sup>C, izgovara se *I-squared-C*, višekontrolerski je i višeperiferni protokol u kojem svaki povezani uređaj može djelovati kao kontroler ili periferija te komunicirati putem sabirnice I<sup>2</sup>C (naziv za komunikacijski sustav koji prenosi podatke). Podaci se šalju u adresiranim paketima, pri čemu svaki paket sadržava adresu povezanog uređaja kojemu je namijenjen.

> 💁 Taj se model nekad nazivao master/slave, ali se ta terminologija napušta zbog povezanosti s ropstvom. [Udruga Open Source Hardware Association prihvatila je nazive kontroler/periferija](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), no još uvijek možete naići na staru terminologiju.

Uređaji imaju adresu koja se upotrebljava pri povezivanju sa sabirnicom I<sup>2</sup>C, a ona je obično unaprijed određena na uređaju. Primjerice, svaki tip senzora Grove tvrtke Seeed ima istu adresu, pa svi senzori svjetlosti imaju istu adresu, a svi gumbi imaju istu adresu koja se razlikuje od adrese senzora svjetlosti. Neki uređaji omogućuju promjenu adrese promjenom postavki kratkospojnika ili lemljenjem pinova.

Sabirnicu I<sup>2</sup>C čine dvije glavne žice i dvije žice za napajanje:

| Žica | Naziv | Opis |
| ---- | --------- | ----------- |
| SDA | Serijski podaci | Ova žica služi za slanje podataka između uređaja. |
| SCL | Serijski takt | Ova žica šalje taktni signal brzinom koju određuje kontroler. |
| VCC | Zajednički naponski kolektor | Napajanje uređaja. Povezan je sa žicama SDA i SCL kako bi im osigurao napajanje putem podiznog otpornika koji isključuje signal kad nijedan uređaj nije kontroler. |
| GND | Uzemljenje | Omogućuje zajedničko uzemljenje električnog kruga. |

![Sabirnica I2C s tri uređaja spojenima na žice SDA i SCL te zajedničkom žicom za uzemljenje](../../../../../translated_images/hr/i2c.83da845dde02256b.webp)

Za slanje podataka jedan uređaj šalje uvjet početka kako bi pokazao da je spreman slati podatke. Zatim postaje kontroler. Kontroler potom šalje adresu uređaja s kojim želi komunicirati te navodi želi li čitati ili pisati podatke. Nakon prijenosa podataka kontroler šalje uvjet zaustavljanja kako bi naznačio da je završio. Nakon toga drugi uređaj može postati kontroler te slati ili primati podatke.

Sabirnica I<sup>2</sup>C ima ograničenja brzine, uz tri različita načina rada s fiksnim brzinama. Najbrži je način rada velike brzine s najvećom brzinom od 3.4Mbps (megabita u sekundi), iako vrlo malo uređaja podržava tu brzinu. Primjerice, Raspberry Pi ograničen je na brzi način rada od 400Kbps (kilobita u sekundi). Standardni način rada ima brzinu od 100Kbps.

> 💁 Ako kao IoT hardver upotrebljavate Raspberry Pi s Grove Base hatom, na ploči ćete moći vidjeti nekoliko I<sup>2</sup>C utičnica koje možete upotrijebiti za komunikaciju sa senzorima I<sup>2</sup>C. Analogni senzori Grove također upotrebljavaju I<sup>2</sup>C s ADC-om za slanje analognih vrijednosti kao digitalnih podataka, pa je svjetlosni senzor koji ste upotrijebili simulirao analogni pin, a vrijednost se slala putem I<sup>2</sup>C jer Raspberry Pi podržava samo digitalne pinove.

### Univerzalni asinkroni primopredajnik (UART)

UART uključuje fizički sklop koji omogućuje komunikaciju između dvaju uređaja. Svaki uređaj ima 2 komunikacijska pina – odašiljanje (Tx) i primanje (Rx), pri čemu je Tx pin prvog uređaja povezan s Rx pinom drugog, a Tx pin drugog uređaja povezan je s Rx pinom prvog. To omogućuje slanje podataka u oba smjera.

* Uređaj 1 odašilje podatke sa svojeg Tx pina, koje uređaj 2 prima na svojem Rx pinu
* Uređaj 1 prima podatke na svojem Rx pinu koje uređaj 2 odašilje sa svojeg Tx pina

![UART s Tx pinom jednog čipa povezanim s Rx pinom drugog i obratno](../../../../../translated_images/hr/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Podaci se šalju jedan po jedan bit, a to je poznato kao *serijska* komunikacija. Većina operacijskih sustava i mikrokontrolera ima *serijske priključke*, odnosno veze koje mogu slati i primati serijske podatke dostupne vašem kodu.

UART uređaji imaju [brzinu prijenosa u baudima](https://wikipedia.org/wiki/Symbol_rate) (poznatu i kao brzina simbola), koja označava brzinu slanja i primanja podataka u bitovima u sekundi. Uobičajena brzina prijenosa iznosi 9.600 bauda, što znači da se svake sekunde šalje 9.600 bitova (0 i 1) podataka.

UART upotrebljava početne i završne bitove – šalje početni bit kako bi označio da će poslati bajt (8 bitova) podataka, a zatim završni bit nakon slanja 8 bitova.

Brzina UART-a ovisi o hardveru, ali čak ni najbrže implementacije ne prelaze 6,5 Mbps (megabita u sekundi, odnosno milijuna bitova, 0 ili 1, poslanih u sekundi).

UART možete upotrebljavati preko GPIO pinova – jedan pin možete postaviti kao Tx, a drugi kao Rx, a zatim ih povezati s drugim uređajem.

> 💁 Ako kao IoT hardver upotrebljavate Raspberry Pi s Grove Base hatom, na ploči ćete moći vidjeti UART utičnicu koju možete upotrijebiti za komunikaciju sa senzorima koji upotrebljavaju protokol UART.

### Serijsko periferno sučelje (SPI)

SPI je osmišljen za komunikaciju na kratkim udaljenostima, primjerice za komunikaciju mikrokontrolera s uređajem za pohranu kao što je flash memorija. Temelji se na modelu kontrolera i periferije, u kojem jedan kontroler (obično procesor IoT uređaja) komunicira s više perifernih uređaja. Kontroler upravlja svime tako što odabire periferni uređaj te šalje ili traži podatke.

> 💁 Kao i I<sup>2</sup>C, nazivi kontroler i periferija nedavne su promjene, pa ćete možda i dalje vidjeti starije nazive.

SPI kontroleri upotrebljavaju 3 žice, uz još 1 dodatnu žicu po perifernom uređaju. Periferni uređaji upotrebljavaju 4 žice. Te su žice:

| Žica | Naziv | Opis |
| ---- | --------- | ----------- |
| COPI | Izlaz kontrolera, ulaz periferije | Ova žica služi za slanje podataka s kontrolera perifernom uređaju. |
| CIPO | Ulaz kontrolera, izlaz periferije | Ova žica služi za slanje podataka s perifernog uređaja kontroleru. |
| SCLK | Serijski takt | Ova žica šalje taktni signal brzinom koju određuje kontroler. |
| CS   | Odabir čipa | Kontroler ima više žica, po jednu za svaki periferni uređaj, a svaka je žica povezana s CS žicom odgovarajućeg perifernog uređaja. |

![SPI s jednim kontrolerom i dva periferna uređaja](../../../../../translated_images/hr/spi.297431d6f98b386b.webp)

Žica CS služi za aktivaciju jednog perifernog uređaja odjednom, uz komunikaciju putem žica COPI i CIPO. Kada kontroler treba promijeniti periferni uređaj, deaktivira žicu CS povezanu s trenutačno aktivnim perifernim uređajem, a zatim aktivira žicu povezanu s perifernim uređajem s kojim želi sljedeće komunicirati.

SPI je *puni dupleks*, što znači da kontroler može istodobno slati i primati podatke s istog perifernog uređaja koristeći žice COPI i CIPO. SPI upotrebljava taktni signal na žici SCLK za usklađivanje uređaja pa, za razliku od izravnog slanja putem UART-a, ne treba početne i završne bitove.

Za SPI nisu definirana ograničenja brzine, a implementacije često mogu prenositi više megabajta podataka u sekundi.

Razvojni kompleti za IoT često podržavaju SPI preko nekih GPIO pinova. Na primjer, na Raspberry Pi uređaju možete upotrijebiti GPIO pinove 19, 21, 23, 24 i 26 za SPI.

### Bežična komunikacija

Neki senzori mogu komunicirati putem standardnih bežičnih protokola, kao što su Bluetooth (uglavnom Bluetooth Low Energy ili BLE), LoRaWAN (mrežni protokol male potrošnje energije za **Lo**ng **Ra**nge, odnosno velike udaljenosti) ili WiFi. Oni omogućuju upotrebu udaljenih senzora koji nisu fizički povezani s IoT uređajem.

Jedan su primjer komercijalni senzori vlažnosti tla. Oni mjere vlažnost tla na polju, a zatim šalju podatke putem LoRaWan protokola do čvorišnog uređaja koji obrađuje podatke ili ih šalje putem interneta. To omogućuje da senzor bude udaljen od IoT uređaja koji upravlja podacima, čime se smanjuje potrošnja energije i potreba za velikim WiFi mrežama ili dugim kabelima.

BLE je popularan za napredne senzore, kao što su uređaji za praćenje tjelesne aktivnosti koji se nose na zapešću. Oni objedinjuju više senzora i šalju podatke senzora IoT uređaju u obliku vašeg telefona putem BLE-a.

✅ Imate li uz sebe, u kući ili u školi Bluetooth senzore? To mogu biti senzori temperature, senzori prisutnosti, uređaji za praćenje uređaja i uređaji za praćenje tjelesne aktivnosti.

Jedan od popularnih načina povezivanja komercijalnih uređaja jest Zigbee. Zigbee upotrebljava WiFi za stvaranje isprepletenih mreža između uređaja, pri čemu se svaki uređaj povezuje sa što više obližnjih uređaja i tako stvara velik broj veza poput paukove mreže. Kada neki uređaj želi poslati poruku na internet, može je poslati najbližim uređajima, koji je zatim prosljeđuju drugim obližnjim uređajima i tako dalje, sve dok ne stigne do koordinatora i može se poslati na internet.

> 🐝 Naziv Zigbee odnosi se na ples pčela kojim one pokazuju smjer nakon povratka u košnicu.

## Mjerenje vlažnosti tla

Vlažnost tla možete mjeriti pomoću senzora vlažnosti tla, IoT uređaja i sobne biljke ili obližnjeg komada tla.

### Zadatak – mjerenje vlažnosti tla

Prođite odgovarajući vodič za mjerenje vlažnosti tla pomoću svojeg IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-soil-moisture.md)
* [Jednoplčunalsko računalo – Raspberry Pi](pi-soil-moisture.md)
* [Jednoplčunalsko računalo – virtualni uređaj](virtual-device-soil-moisture.md)

## Kalibracija senzora

Senzori se oslanjaju na mjerenje električnih svojstava kao što su otpor ili kapacitet.

> 🎓 Otpor, koji se mjeri u omima (Ω), pokazuje koliki otpor pruža nešto električnoj struji koja kroz to prolazi. Više možete pročitati na [stranici o električnom otporu na Wikipediji](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapacitet, koji se mjeri u faradima (F), sposobnost je komponente ili strujnog kruga da prikuplja i pohranjuje električnu energiju. Više o kapacitetu možete pročitati na [stranici o kapacitetu na Wikipediji](https://wikipedia.org/wiki/Capacitance).

Ta mjerenja nisu uvijek korisna – zamislite temperaturni senzor koji vam daje mjerenje od 22,5 kΩ! Umjesto toga, izmjerenu vrijednost treba pretvoriti u korisnu jedinicu kalibracijom – odnosno usklađivanjem izmjerenih vrijednosti s mjerenom veličinom kako bi se nova mjerenja mogla pretvoriti u odgovarajuću jedinicu.

Neki senzori dolaze unaprijed kalibrirani. Primjerice, temperaturni senzor koji ste upotrijebili u prošloj lekciji već je bio kalibriran tako da može vratiti mjerenje temperature u °C. U tvornici se prvi izrađeni senzor izložio rasponu poznatih temperatura i izmjerio mu se otpor. To se zatim upotrijebilo za izradu izračuna koji može pretvoriti izmjerenu vrijednost u Ω (jedinici otpora) u °C.

> 💁 Formula za izračun otpora iz temperature naziva se [Steinhart–Hartova jednadžba](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibracija senzora vlažnosti tla

Vlažnost tla mjeri se gravimetrijskim ili volumetrijskim sadržajem vode.

* Gravimetrijski sadržaj predstavlja masu vode u jedinici mase tla, izraženu kao broj kilograma vode po kilogramu suhog tla
* Volumetrijski sadržaj predstavlja volumen vode u jedinici volumena tla, izražen kao broj kubičnih metara vode po kubičnom metru suhog tla

> 🇺🇸 Za Amerikance: zbog dosljednosti jedinica, ove se vrijednosti mogu mjeriti u funtama umjesto u kilogramima ili kubičnim stopama umjesto u kubičnim metrima.

Senzori vlažnosti tla mjere električni otpor ili kapacitet – oni ne ovise samo o vlažnosti tla nego i o vrsti tla jer sastav tla može promijeniti njegova električna svojstva. U idealnom slučaju senzore treba kalibrirati – odnosno očitavanja senzora usporediti s mjerenjima dobivenima znanstvenijim pristupom. Primjerice, laboratorij može izračunati gravimetrijsku vlažnost tla koristeći uzorke određenog polja prikupljene nekoliko puta godišnje, a te se vrijednosti mogu upotrijebiti za kalibraciju senzora, usklađujući očitanje senzora s gravimetrijskom vlažnošću tla.

![Graf napona u odnosu na sadržaj vlage u tlu](../../../../../translated_images/hr/soil-moisture-to-voltage.df86d80cda158700.webp)

Gornji graf prikazuje kako kalibrirati senzor . Napon se bilježi za uzorak tla koji se zatim mjeri u laboratoriju usporedbom vlažne mase sa suhom masom (mjerenjem mase uzorka dok je vlažan, zatim sušenjem u pećnici i mjerenjem suhe mase). Nakon što se prikupi nekoliko očitanja, mogu se prikazati na grafu i kroz točke se može povući pravac. Taj se pravac zatim može upotrijebiti za pretvaranje očitanja senzora vlažnosti tla koja je prikupio IoT uređaj u stvarna mjerenja vlažnosti tla.

💁 Kod otpornih senzora vlažnosti tla napon raste s porastom vlažnosti tla. Kod kapacitivnih senzora vlažnosti tla napon se smanjuje s porastom vlažnosti tla, pa bi grafovi za njih imali silazni, a ne uzlazni nagib.

![Vrijednost vlažnosti tla interpolirana s grafa](../../../../../translated_images/hr/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Gornji graf prikazuje očitanje napona senzora vlažnosti tla; prateći ga do pravca na grafu, može se izračunati stvarna vlažnost tla.

Ovakav pristup znači da poljoprivrednik treba napraviti samo nekoliko laboratorijskih mjerenja za polje, nakon čega može upotrebljavati IoT uređaje za mjerenje vlažnosti tla – čime se vrijeme potrebno za mjerenja znatno skraćuje.

---

## 🚀 Izazov

Otporni i kapacitivni senzori vlažnosti tla imaju niz razlika. Koje su to razlike i koja je vrsta (ako ijedna) najbolja za poljoprivrednika? Mijenja li se odgovor između zemalja u razvoju i razvijenih zemalja?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Pregled i samostalno učenje

Pročitajte o hardveru i protokolima koje upotrebljavaju senzori i aktuatori:

* [Stranica o GPIO-u na Wikipediji](https://wikipedia.org/wiki/General-purpose_input/output)
* [Stranica o UART-u na Wikipediji](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Stranica o SPI-ju na Wikipediji](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Stranica o I<sup>2</sup>C-u na Wikipediji](https://wikipedia.org/wiki/I²C)
* [Stranica o Zigbeeju na Wikipediji](https://wikipedia.org/wiki/Zigbee)

## Zadatak

[Kalibrirajte svoj senzor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->