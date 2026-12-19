# Interakcija s fizičkim svijetom pomoću senzora i aktuatora

![Pregled ove lekcije u obliku vizualnih bilješki](../../../../../translated_images/hr/lesson-3.cc3b7b4cd646de59.webp)

> Vizualne bilješke izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veću verziju.

Ova se lekcija održala u sklopu serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) platforme [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je održana u obliku dvaju videozapisa – jednosatne lekcije i jednosatnog termina za konzultacije, tijekom kojeg se detaljnije obrađuju dijelovi lekcije i odgovara na pitanja.

[![Lekcija 3: Interakcija s fizičkim svijetom pomoću senzora i aktuatora](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lekcija 3: Interakcija s fizičkim svijetom pomoću senzora i aktuatora – termin za konzultacije](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Kliknite slike iznad da biste pogledali videozapise

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Uvod

Ova lekcija predstavlja dva važna koncepta za vaš IoT uređaj – senzore i aktuatore. Također ćete se praktično upoznati s objema vrstama: dodat ćete svjetlosni senzor svom IoT projektu, a zatim i LED diodu kojom se upravlja na temelju razine osvjetljenja te tako izraditi noćno svjetlo.

U ovoj ćemo lekciji obraditi:

* [Što su senzori?](#what-are-sensors)
* [Upotreba senzora](#use-a-sensor)
* [Vrste senzora](#sensor-types)
* [Što su aktuatori?](#what-are-actuators)
* [Upotreba aktuatora](#use-an-actuator)
* [Vrste aktuatora](#actuator-types)

## Što su senzori?

Senzori su hardverski uređaji koji opažaju fizički svijet – odnosno mjere jedno ili više svojstava u svojoj okolini i šalju te informacije IoT uređaju. Senzori obuhvaćaju velik raspon uređaja jer se može mjeriti mnogo toga, od prirodnih svojstava poput temperature zraka do fizičkih interakcija poput kretanja.

Neki uobičajeni senzori uključuju:

* Senzori temperature – mjere temperaturu zraka ili temperaturu tvari u koju su uronjeni. Za hobiste i razvojne inženjere često se kombiniraju sa senzorima tlaka zraka i vlažnosti u jednom senzoru.
* Gumbi – detektiraju kada ih se pritisne.
* Svjetlosni senzori – detektiraju razinu osvjetljenja; mogu biti namijenjeni određenim bojama, UV svjetlu, IR svjetlu ili općenito vidljivom svjetlu.
* Kamere – bilježe vizualni prikaz svijeta snimanjem fotografije ili videosnimke.
* Akcelerometri – detektiraju kretanje u više smjerova.
* Mikrofoni – detektiraju zvuk, bilo opću razinu zvuka ili zvuk iz određenog smjera.

✅ Istražite. Koje senzore ima vaš telefon?

Svim je senzorima zajedničko to da sve što detektiraju pretvaraju u električni signal koji IoT uređaj može protumačiti. Način tumačenja tog električnog signala ovisi o senzoru i komunikacijskom protokolu koji se upotrebljava za komunikaciju s IoT uređajem.

## Upotreba senzora

Slijedite odgovarajući vodič u nastavku da biste dodali senzor svom IoT uređaju:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Jednoplčano računalo – Raspberry Pi](pi-sensor.md)
* [Jednoplčano računalo – virtualni uređaj](virtual-device-sensor.md)

## Vrste senzora

Senzori su analogni ili digitalni.

### Analogni senzori

Neki od najjednostavnijih senzora analogni su senzori. Ti senzori primaju napon od IoT uređaja, komponente senzora prilagođavaju taj napon, a napon koji senzor vraća mjeri se kako bi se dobila vrijednost senzora.

> 🎓 Napon je mjera električnog potiska koji pokreće elektricitet s jednog mjesta na drugo, primjerice od pozitivnog pola baterije do negativnog. Standardna AA baterija, primjerice, ima napon od 1,5 V (V je oznaka za volte) i može potiskivati elektricitet silom od 1,5 V od svojeg pozitivnog pola do negativnog. Različita električna oprema za rad zahtijeva različite napone; primjerice, LED dioda može svijetliti pri naponu od 2 do 3 V, dok bi žarulji sa žarnom niti od 100 W trebalo 240 V. Više o naponu možete pročitati na stranici [Napon na Wikipediji](https://wikipedia.org/wiki/Voltage).

Jedan je primjer potenciometar. To je kotačić koji možete okretati između dva položaja, a senzor mjeri kut zakretanja.

![Potenciometar postavljen na srednji položaj: na ulaz dolazi 5 volti, a izlazni napon iznosi 3,8 volta](../../../../../translated_images/hr/potentiometer.35a348b9ce22f6ec.webp)

IoT uređaj šalje električni signal određenog napona, primjerice 5 volti, potenciometru (5 V). Dok podešavate potenciometar, mijenja se napon koji izlazi s druge strane. Zamislite potenciometar s brojčanikom označenim od 0 do [11](https://wikipedia.org/wiki/Up_to_eleven), primjerice gumb za glasnoću na pojačalu. Kad je potenciometar u potpuno isključenom položaju (0) tada će izlazni napon biti 0 V (0 volti) Kad je u potpuno uključenom položaju (11), 5 V (5 volti) će izlaziti.

> 🎓 Ovo je pojednostavljeno objašnjenje; više o potenciometrima i promjenjivim otpornicima možete pročitati na [stranici o potenciometrima na Wikipediji](https://wikipedia.org/wiki/Potentiometer).

IoT uređaj zatim očitava napon koji dolazi iz senzora i može reagirati na njega. Ovisno o senzoru, taj napon može biti proizvoljna vrijednost ili odgovarati standardnoj mjernoj jedinici. Primjerice, analogni senzor temperature koji se temelji na [termistoru](https://wikipedia.org/wiki/Thermistor) mijenja svoj otpor ovisno o temperaturi. Izlazni napon zatim se izračunima u kodu može pretvoriti u temperaturu u kelvinima, odnosno u °C ili °F.

✅ Što mislite, što se dogodi ako senzor vrati viši napon od onog koji mu je poslan (primjerice, ako je napon dobiven iz vanjskog napajanja)? ⛔️ NEMOJTE to isprobavati.

#### Pretvorba analognog u digitalno

IoT uređaji su digitalni – ne mogu raditi s analognim vrijednostima, već samo s nulama i jedinicama. Zato se vrijednosti analognih senzora prije obrade moraju pretvoriti u digitalni signal. Mnogi IoT uređaji imaju analogno-digitalne pretvarače (ADC-ove) za pretvorbu analognih ulaza u digitalne prikaze njihovih vrijednosti. Senzori mogu raditi i s ADC-ovima putem priključne pločice. Primjerice, u ekosustavu Seeed Grove s Raspberry Pi računalom analogni se senzori spajaju na određene priključke na dodatnoj pločici koja se postavlja na Pi i spaja na njegove GPIO priključke. Ta dodatna pločica sadrži ADC koji pretvara napon u digitalni signal koji se može poslati putem GPIO priključaka Raspberry Pi računala.

Zamislite da je analogni svjetlosni senzor spojen na IoT uređaj koji koristi napon od 3,3 V, a vraća vrijednost od 1 V. Ta vrijednost od 1 V nema značenje u digitalnom svijetu, pa je treba pretvoriti. Napon će se, ovisno o uređaju i senzoru, pomoću ljestvice pretvoriti u analognu vrijednost. Jedan su primjer svjetlosni senzori Seeed Grove, koji daju vrijednosti od 0 do 1 023. Za taj senzor koji radi pri naponu od 3,3 V, izlazni napon od 1 V dao bi vrijednost 300. IoT uređaj ne može obrađivati 300 kao analognu vrijednost, pa bi se ta vrijednost pretvorila u `0000000100101100`, binarni prikaz broja 300 koji stvara dodatna pločica Grove. IoT uređaj zatim bi ga obradio.

✅ Ako ne znate binarni sustav, malo istražite kako se brojevi prikazuju nulama i jedinicama. Dobar početak je lekcija [BBC Bitesize o uvodu u binarni sustav](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) .

S gledišta programiranja, sve se to obično obrađuje bibliotekama koje dolaze sa senzorima, pa se ne morate brinuti o toj pretvorbi. Za svjetlosni senzor Grove upotrijebili biste biblioteku za Python i pozvali `light` svojstvo ili biblioteku za Arduino i pozvali `analogRead` kako biste dobili vrijednost 300.

### Digitalni senzori

Digitalni senzori, baš kao i analogni, detektiraju okolni svijet promjenama električnog napona. Razlika je u tome što daju digitalni signal, bilo mjerenjem samo dvaju stanja ili upotrebom ugrađenog ADC-a. Digitalni senzori sve su češći jer uklanjaju potrebu za ADC-om, bilo na priključnoj pločici ili u samom IoT uređaju.

Najjednostavniji digitalni senzor jest gumb ili prekidač. To je senzor s dvama stanjima: uključenim i isključenim.

![Na gumb se dovodi 5 volti. Kad nije pritisnut, vraća 0 volti, a kad je pritisnut, vraća 5 volti](../../../../../translated_images/hr/button.eadb560b77ac45e5.webp)

GPIO priključci na IoT uređajima mogu izravno očitati taj signal kao 0 ili 1. Ako je poslani napon jednak vraćenom naponu, očitana vrijednost je 1; u suprotnom je 0. Signal ne treba pretvarati jer može biti samo 1 ili 0.

> 💁 Naponi nikad nisu potpuno točni, osobito zato što komponente senzora imaju određeni otpor, pa se obično dopušta tolerancija. Primjerice, GPIO priključci Raspberry Pi računala rade s naponom od 3,3 V, a povratni signal iznad 1,8 V očitavaju kao 1, dok signal ispod 1,8 V očitavaju kao 0.

* Na gumb se dovodi 3,3 V. Gumb je isključen, pa izlazi 0 V i dobiva se vrijednost 0
* Na gumb se dovodi 3,3 V. Gumb je uključen, pa izlazi 3,3 V i dobiva se vrijednost 1

Napredniji digitalni senzori očitavaju analogne vrijednosti, a zatim ih pomoću ugrađenih ADC-ova pretvaraju u digitalne signale. Primjerice, digitalni senzor temperature i dalje će upotrebljavati termopar na isti način kao analogni senzor te će mjeriti promjenu napona koju uzrokuje otpor termopara pri trenutačnoj temperaturi. Umjesto da vraća analognu vrijednost i oslanja se na uređaj ili priključnu pločicu za pretvorbu u digitalni signal, ADC ugrađen u senzor pretvorit će vrijednost i poslati je IoT uređaju kao niz nula i jedinica. Te se nule i jedinice šalju na isti način kao digitalni signal gumba: 1 predstavlja puni napon, a 0 napon od 0 V.

![Digitalni senzor temperature pretvara analogno očitanje u binarne podatke, pri čemu 0 označava 0 volti, a 1 označava 5 volti, pa ih šalje IoT uređaju](../../../../../translated_images/hr/temperature-as-digital.85004491b977bae1.webp)

Slanje digitalnih podataka omogućuje izradu složenijih senzora koji šalju detaljnije podatke, pa čak i šifrirane podatke za sigurnu upotrebu senzora. Jedan je primjer kamera. Taj senzor snima sliku i šalje je IoT uređaju kao digitalne podatke koji sadrže tu sliku, obično u komprimiranom formatu poput JPEG-a. Može čak prenositi i video tako da snima slike i šalje ih kao cijele kadrove ili kao komprimirani videosadržaj.

## Što su aktuatori?

Aktuatori su suprotnost senzorima – električni signal iz IoT uređaja pretvaraju u interakciju s fizičkim svijetom, primjerice emitiranjem svjetla ili zvuka ili pokretanjem motora.

Neki uobičajeni aktuatori uključuju:

* LED dioda – emitira svjetlost kad se uključi
* Zvučnik – emitira zvuk na temelju poslanog signala, od jednostavnog zujala do audiozvučnika koji može reproducirati glazbu
* Koračni motor – pretvara signal u određeni kut zakretanja, primjerice okretanje kotačića za 90°
* Relej – prekidač koji se može uključiti ili isključiti električnim signalom. Omogućuje da se malim naponom iz IoT uređaja uključe uređaji koji rade s višim naponima.
* Zasloni – složeniji aktuatori koji prikazuju informacije na višedijelnom zaslonu. Zasloni se kreću od jednostavnih LED zaslona do videomonitora visoke razlučivosti.

✅ Istražite. Koje aktuatore ima vaš telefon?

## Upotreba aktuatora

Slijedite odgovarajući vodič u nastavku da biste svom IoT uređaju dodali aktuator kojim se upravlja senzorom i tako izradili IoT noćno svjetlo. Ono će prikupljati podatke o razini osvjetljenja sa svjetlosnog senzora i upotrebljavati LED diodu kao aktuator koji emitira svjetlost kada je razina osvjetljenja preniska.

![Dijagram toka zadatka koji prikazuje očitavanje i provjeru razine osvjetljenja te uključivanje LED diode](../../../../../translated_images/hr/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Jednoplčano računalo – Raspberry Pi](pi-actuator.md)
* [Jednoplčano računalo – virtualni uređaj](virtual-device-actuator.md)

## Vrste aktuatora

Poput senzora, aktuatori su analogni ili digitalni.

### Analogni aktuatori

Analogni aktuatori primaju analogni signal i pretvaraju ga u neku vrstu interakcije, pri čemu se interakcija mijenja ovisno o dovedenom naponu.

Jedan je primjer svjetlo s mogućnošću prigušivanja, poput onih koje možda imate kod kuće. Napon doveden do svjetla određuje njegovu jačinu.

![Svjetlo prigušeno pri niskom naponu i jače pri višem naponu](../../../../../translated_images/hr/dimmable-light.9ceffeb195dec1a8.webp)

Kao i senzori, stvarni IoT uređaj radi s digitalnim, a ne analognim signalima. To znači da je za slanje analognog signala IoT uređaju potreban digitalno-analogni pretvarač (DAC), bilo izravno na IoT uređaju ili na priključnoj pločici. On će jedinice i nule s IoT uređaja pretvoriti u analogni napon koji aktuator može upotrijebiti.

✅ Što mislite da se događa ako IoT uređaj pošalje napon veći od onoga koji aktuator može podnijeti?
⛔️ NEMOJTE ovo isprobavati.

#### Modulacija širine impulsa

Druga mogućnost pretvaranja digitalnih signala s IoT uređaja u analogni signal jest modulacija širine impulsa. To podrazumijeva slanje niza kratkih digitalnih impulsa koji djeluju kao analogni signal.

Na primjer, PWM možete upotrijebiti za upravljanje brzinom motora.

Zamislite da upravljate motorom s napajanjem od 5 V. Motoru šaljete kratki impuls i prebacujete napon na visoku razinu (5 V) na dvije stotinke sekunde (0,02 s). Za to vrijeme vaš se motor može okrenuti za desetinu kruga ili 36°. Zatim se signal pauzira na dvije stotinke sekunde (0,02 s), pri čemu se šalje signal niske razine (0 V). Svaki ciklus uključivanja pa isključivanja traje 0,04 s. Ciklus se zatim ponavlja.

![Okretanje motora uz modulaciju širine impulsa pri 150 o/min](../../../../../translated_images/hr/pwm-motor-150rpm.83347ac04ca38482.webp)

To znači da u jednoj sekundi imate 25 impulsa od 5 V koji traju 0,02 s i pokreću motor, a nakon svakog slijedi stanka od 0,02 s uz napon od 0 V, tijekom koje se motor ne okreće. Svaki impuls okrene motor za desetinu kruga, što znači da motor napravi 2,5 okretaja u sekundi, odnosno 150 [okretaja u minuti](https://wikipedia.org/wiki/Revolutions_per_minute) (nestandardna mjera brzine vrtnje).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Kada je PWM signal uključen pola vremena, a isključen drugu polovicu, riječ je o [radnom ciklusu od 50 %](https://wikipedia.org/wiki/Duty_cycle). Radni ciklusi mjere se kao postotak vremena tijekom kojeg je signal uključen u odnosu na vrijeme tijekom kojeg je isključen.

![Okretanje motora uz modulaciju širine impulsa pri 75 o/min](../../../../../translated_images/hr/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Brzinu motora možete promijeniti promjenom duljine impulsa. Na primjer, s istim motorom možete zadržati trajanje ciklusa od 0,04 s, prepoloviti trajanje uključenog impulsa na 0,01 s i produljiti trajanje isključenog impulsa na 0,03 s. Broj impulsa u sekundi ostaje isti (25), ali je svaki uključeni impuls upola kraći. Impuls upola kraćeg trajanja okreće motor za samo dvadeseti dio kruga, a pri 25 impulsa u sekundi motor napravi 1,25 okretaja u sekundi ili 75 o/min. Promjenom brzine impulsa digitalnog signala prepolovili ste brzinu analognog motora.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Kako biste održali ravnomjerno okretanje motora, osobito pri malim brzinama? Biste li upotrijebili mali broj dugih impulsa s dugim stankama ili mnogo vrlo kratkih impulsa s vrlo kratkim stankama?

> 💁 Neki senzori također upotrebljavaju PWM za pretvaranje analognih signala u digitalne signale.

> 🎓 Više o modulaciji širine impulsa možete pročitati na stranici [o modulaciji širine impulsa na Wikipediji](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitalni aktuatori

Digitalni aktuatori, poput digitalnih senzora, imaju ili dva stanja kojima upravlja visoki ili niski napon ili ugrađeni DAC koji može pretvoriti digitalni signal u analogni.

Jedan jednostavan digitalni aktuator jest LED dioda. Kada uređaj pošalje digitalni signal 1, šalje se visoki napon koji uključuje LED diodu. Kada se pošalje digitalni signal 0, napon pada na 0 V i LED dioda se isključuje.

![LED dioda isključena je pri 0 V, a uključena pri 5 V](../../../../../translated_images/hr/led.ec6d94f66676a174.webp)

✅ Koje se još jednostavne aktuatore s dva stanja možete sjetiti? Jedan je primjer solenoid, odnosno elektromagnet koji se može aktivirati kako bi, primjerice, pomicao zasun za/zaključavanje ili otključavanje vrata.

Napredniji digitalni aktuatori, kao što su zasloni, zahtijevaju slanje digitalnih podataka u određenim formatima. Obično dolaze s bibliotekama koje olakšavaju slanje ispravnih podataka za upravljanje njima.

---

## 🚀 Izazov

Izazov iz prethodna dva predavanja bio je navesti što više IoT uređaja u vašem domu, školi ili na radnom mjestu te odrediti temelje li se na mikrokontrolerima, jednopločnim računalima ili čak na kombinaciji obojega.

S kojim su senzorima i aktuatorima povezani svi uređaji koje ste naveli? Koja je svrha svakog senzora i aktuatora povezanog s tim uređajima?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Ponavljanje i samostalno učenje

* Pročitajte o elektricitetu i strujnim krugovima na stranici [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Pročitajte o različitim vrstama temperaturnih senzora u vodiču [tvrtke Seeed Studios o temperaturnim senzorima](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Pročitajte o LED diodama na stranici [Wikipedije o LED diodama](https://wikipedia.org/wiki/Light-emitting_diode)

## Zadatak

[Istražite senzore i aktuatore](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->