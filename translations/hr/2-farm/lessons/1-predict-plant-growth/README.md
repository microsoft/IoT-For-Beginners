# Predvidite rast biljaka uz IoT

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-5.42b234299279d263.webp)

> Sketchnote izradila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Uvod

Biljkama su za rast potrebni određeni uvjeti – voda, ugljikov dioksid, hranjive tvari, svjetlost i toplina. U ovoj ćete lekciji naučiti kako izračunati stope rasta i sazrijevanja biljaka mjerenjem temperature zraka.

U ovoj ćemo lekciji obraditi:

* [Digitalnu poljoprivredu](#digital-agriculture)
* [Zašto je temperatura važna u poljoprivredi?](#why-is-temperature-important-when-farming)
* [Mjerenje temperature okoliša](#measure-ambient-temperature)
* [Stupanj-dani rasta (GDD)](#growing-degree-days)
* [Izračun GDD-a pomoću podataka senzora temperature](#calculate-gdd-using-temperature-sensor-data)

## Digitalna poljoprivreda

Digitalna poljoprivreda preobražava način na koji se bavimo poljoprivredom, koristeći alate za prikupljanje, pohranu i analizu poljoprivrednih podataka. Trenutačno smo u razdoblju koje Svjetski gospodarski forum opisuje kao „Četvrtu industrijsku revoluciju”, a uspon digitalne poljoprivrede nazvan je „Četvrtom poljoprivrednom revolucijom” ili „Poljoprivredom 4.0”.

> 🎓 Pojam digitalna poljoprivreda obuhvaća i cijeli „poljoprivredno-prehrambeni lanac vrijednosti”, odnosno čitav put od farme do stola. To uključuje praćenje kvalitete proizvoda tijekom prijevoza i prerade hrane, skladišne sustave i sustave e-trgovine, pa čak i aplikacije za najam traktora!

Ove promjene poljoprivrednicima omogućuju povećanje prinosa, smanjenje upotrebe gnojiva i pesticida te učinkovitije korištenje vode. Iako se prvenstveno koriste u bogatijim zemljama, cijene senzora i drugih uređaja polako padaju, pa oni postaju dostupniji i u zemljama u razvoju.

Neke od tehnika koje omogućuje digitalna poljoprivreda:

* Mjerenje temperature – mjerenje temperature poljoprivrednicima omogućuje predviđanje rasta i sazrijevanja biljaka.
* Automatizirano zalijevanje – mjerenjem vlažnosti tla i uključivanjem sustava za navodnjavanje kada je tlo presuho, umjesto zalijevanja prema rasporedu. Zalijevanje prema rasporedu može dovesti do nedovoljnog zalijevanja usjeva tijekom vrućeg i suhog razdoblja ili do prekomjernog zalijevanja tijekom kiše. Zalijevanjem samo kada je tlu potrebno poljoprivrednici mogu optimizirati potrošnju vode.
* Suzbijanje štetnika – poljoprivrednici mogu koristiti kamere na automatiziranim robotima ili dronovima za provjeru štetnika, a zatim primijeniti pesticide samo ondje gdje su potrebni. Tako se smanjuje količina upotrijebljenih pesticida i njihovo otjecanje u lokalne izvore vode.

✅ Istražite. Koje se druge tehnike koriste za povećanje poljoprivrednih prinosa?

> 🎓 Pojam „precizna poljoprivreda” označava promatranje usjeva, mjerenje njihovih svojstava i prilagođavanje postupaka pojedinom polju ili čak njegovim dijelovima. To uključuje mjerenje količine vode, hranjivih tvari i štetnika te odgovarajuće djelovanje, primjerice zalijevanje samo malog dijela polja.

## Zašto je temperatura važna u poljoprivredi?

Kad uče o biljkama, većina učenika uči o važnosti vode, svjetlosti, ugljikova dioksida (CO<sub>2</sub>) i hranjivih tvari. Biljkama je za rast potrebna i toplina – zato biljke cvatu u proljeće s porastom temperature, zato visibabe i narcisi mogu niknuti nakon kratkog toplog razdoblja te zato su tople lijehe i staklenici toliko pogodni za uzgoj biljaka.

> 🎓 Tople lijehe i staklenici imaju sličnu namjenu, ali uz važnu razliku. Tople lijehe umjetno se zagrijavaju i poljoprivrednicima omogućuju precizniju kontrolu temperature, dok se staklenici oslanjaju na sunčevu toplinu, a obično se toplina može regulirati samo prozorima ili drugim otvorima.

Biljke imaju osnovnu ili minimalnu temperaturu, optimalnu temperaturu i maksimalnu temperaturu, a sve se one određuju na temelju prosječnih dnevnih temperatura.

* Osnovna temperatura – minimalna prosječna dnevna temperatura potrebna za rast biljke.
* Optimalna temperatura – najbolja prosječna dnevna temperatura za postizanje najvećeg rasta.
* Maksimalna temperatura – najviša temperatura koju biljka može podnijeti. Iznad te temperature biljka će zaustaviti rast kako bi pokušala sačuvati vodu i preživjeti.

> 💁 Riječ je o prosječnim temperaturama, izračunanima na temelju dnevnih i noćnih temperatura. Biljkama su potrebne i različite temperature danju i noću kako bi učinkovitije provodile fotosintezu i noću štedjele energiju.

Svaka biljna vrsta ima različite osnovne, optimalne i maksimalne temperature. Zato neke biljke uspijevaju u vrućim, a druge u hladnijim zemljama.

✅ Istražite. Za biljke u svom vrtu, školi ili lokalnom parku pokušajte pronaći njihovu osnovnu temperaturu.

![Grafikon koji prikazuje porast stope rasta s porastom temperature, a zatim njezin pad pri previsokoj temperaturi](../../../../../translated_images/hr/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Gornji grafikon prikazuje primjer ovisnosti stope rasta o temperaturi. Ispod osnovne temperature nema rasta. Stopa rasta povećava se do optimalne temperature, a zatim pada nakon dosezanja vrhunca. Pri maksimalnoj temperaturi rast prestaje.

Oblik grafikona razlikuje se od jedne biljne vrste do druge. Kod nekih se rast naglo smanjuje iznad optimalne temperature, a kod drugih se sporije povećava od osnovne do optimalne temperature.

> 💁 Kako bi postigao najbolji rast, poljoprivrednik mora znati te tri temperaturne vrijednosti i razumjeti oblik grafikona za biljke koje uzgaja.

Ako poljoprivrednik može kontrolirati temperaturu, primjerice u komercijalnom stakleniku, može je prilagoditi svojim biljkama. U komercijalnom stakleniku za uzgoj rajčica, primjerice, temperatura će danju biti postavljena na približno 25 °C, a noću na 20 °C kako bi se postigao najbrži rast.

> 🍅 Kombiniranjem tih temperatura s umjetnom rasvjetom, gnojivima i kontroliranim razinama CO<sub>2</sub> komercijalni uzgajivači mogu uzgajati i brati usjeve tijekom cijele godine.

## Mjerenje temperature okoliša

Senzori temperature mogu se upotrebljavati s IoT uređajima za mjerenje temperature okoliša.

### Zadatak – mjerenje temperature

Slijedite odgovarajući vodič za praćenje temperature pomoću svojeg IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Jednoplaticno računalo – Raspberry Pi](pi-temp.md)
* [Jednoplatično računalo – virtualni uređaj](virtual-device-temp.md)

## Stupanj-dani rasta

Stupanj-dani rasta (poznati i kao jedinice stupanj-dani rasta) način su mjerenja rasta biljaka na temelju temperature. Ako pretpostavimo da biljka ima dovoljno vode, hranjivih tvari i CO<sub>2</sub>, temperatura određuje stopu rasta.

Stupanj-dani rasta, odnosno GDD, izračunavaju se za svaki dan kao prosječna dnevna temperatura u Celzijevim stupnjevima, umanjena za osnovnu temperaturu biljke. Svakoj je biljci potreban određeni broj GDD-a da bi rasla, procvjetala ili dala i dozrela za berbu. Što je više GDD-a svakog dana, biljka će brže rasti.

> 🇺🇸 U SAD-u se stupanj-dani rasta mogu izračunavati i u Fahrenheitima. 5 GDD<sup>C</sup> (stupanj-dana rasta u Celzijevim stupnjevima) odgovara vrijednosti od 9 GDD<sup>F</sup> (stupanj-dana rasta u Fahrenheitima).

Potpuna formula za GDD malo je složena, no često se upotrebljava pojednostavljena jednadžba koja je dobra aproksimacija:

![GDD = T max + T min podijeljeno s 2, umanjeno za T base](../../../../../translated_images/hr/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – broj je stupanj-dana rasta
* **T<sub>max</sub>** – najviša je dnevna temperatura u Celzijevim stupnjevima
* **T<sub>min</sub>** – najniža je dnevna temperatura u Celzijevim stupnjevima
* **T<sub>base</sub>** – osnovna je temperatura biljke u Celzijevim stupnjevima

> 💁 Postoje inačice formule koje uzimaju u obzir T<sub>max</sub> iznad 30 °C ili T<sub>min</sub> ispod T<sub>base</sub>, no zasad ćemo ih zanemariti.

### Primjer – kukuruz/Kukuruz 🌽

Ovisno o sorti, kukuruzu (odnosno kukuruzu) potrebno je između 800 i 2700 GDD-a za sazrijevanje, a osnovna mu je temperatura 10 °C.

Prvog dana s temperaturom iznad osnovne izmjerene su sljedeće temperature:

| Mjerenje | Temp. °C |
| :---------- | :-----: |
| Maksimalna     | 16      |
| Minimalna     | 12      |

Uvrstimo ove brojeve u izračun:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Dobivamo sljedeći izračun:

![GDD = 16 + 12 podijeljeno s 2, umanjeno za 10, što daje rezultat 4](../../../../../translated_images/hr/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Kukuruz je tog dana ostvario 4 GDD-a. Ako pretpostavimo da je riječ o sorti kukuruza kojoj je za sazrijevanje potrebno 800 GDD-a, trebat će joj još 796 GDD-a do zrelosti.

✅ Istražite. Za biljke u svom vrtu, školi ili lokalnom parku pokušajte pronaći broj GDD-a potreban da sazriju ili daju usjev.

## Izračun GDD-a pomoću podataka senzora temperature

Biljke ne rastu prema unaprijed određenom rasporedu – ne možete, primjerice, posaditi sjeme i znati da će biljka donijeti plod točno 100 dana kasnije. Umjesto toga, poljoprivrednik može okvirno procijeniti koliko dugo biljci treba da naraste, a zatim je svakodnevno provjeravati kako bi utvrdio kada su usjevi spremni.

To znatno povećava količinu rada na velikoj farmi, a postoji i rizik da poljoprivrednik ne primijeti usjeve koji neočekivano rano dozriju. Mjerenjem temperature poljoprivrednik može izračunati koliko je GDD-a biljka ostvarila i provjeravati je tek kada se približi očekivana zrelost.

Prikupljanjem podataka o temperaturi pomoću IoT uređaja poljoprivrednik može automatski primiti obavijest kada se biljke približe zrelosti. Uobičajena je arhitektura takva da IoT uređaji mjere temperaturu, a zatim te telemetrijske podatke objavljuju putem interneta, primjerice koristeći MQTT. Poslužiteljski kod zatim prati te podatke i sprema ih na neko mjesto, primjerice u bazu podataka. Tako se podaci mogu naknadno analizirati, primjerice noćnim zadatkom koji izračunava GDD za taj dan, zbraja dosadašnji GDD za svaki usjev i šalje upozorenje ako se biljka približava zrelosti.

![Telemetrijski podaci šalju se poslužitelju, a zatim spremaju u bazu podataka](../../../../../translated_images/hr/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Poslužiteljski kod može i dopuniti podatke dodatnim informacijama. Primjerice, IoT uređaj može objaviti identifikator koji označava o kojem je uređaju riječ, a poslužiteljski kod može ga upotrijebiti za pronalaženje lokacije uređaja i podataka o usjevima koje prati. Može dodati i osnovne podatke, poput trenutačnog vremena, jer neki IoT uređaji nemaju potreban sklop za praćenje točnog vremena ili im je potreban dodatni kod za dohvaćanje trenutačnog vremena putem interneta.

✅ Zašto mislite da se temperature na različitim poljima mogu razlikovati?

### Zadatak – objavljivanje podataka o temperaturi

Slijedite odgovarajući vodič za objavljivanje podataka o temperaturi putem MQTT-a pomoću svojeg IoT uređaja kako bi se oni mogli naknadno analizirati:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Jednoplatično računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-temp-publish.md)

### Zadatak – prikupljanje i pohrana podataka o temperaturi

Kad IoT uređaj počne objavljivati telemetrijske podatke, može se napisati poslužiteljski kod koji će se pretplatiti na te podatke i pohraniti ih. Umjesto da ih sprema u bazu podataka, poslužiteljski kod spremit će ih u datoteku s vrijednostima odvojenima zarezima (CSV) datoteku. CSV datoteke pohranjuju podatke u tekstualnim redcima, pri čemu su vrijednosti odvojene zarezom, a svaki je zapis u novom retku. Praktičan su, čovjeku čitljiv i dobro podržan način pohrane podataka u datoteku.

CSV datoteka imat će dva stupca – *datum* i *temperatura*. Stupac *datum* sadrži datum i vrijeme kada je poslužitelj primio poruku, a stupac *temperatura* sadrži vrijednost iz telemetrijske poruke.

1. Ponovite korake iz 4. lekcije kako biste napisali poslužiteljski kod koji će se pretplatiti na telemetrijske podatke. Ne trebate dodavati kod za objavljivanje naredbi.

    Koraci su sljedeći:

    * Konfigurirajte i aktivirajte Pythonovo virtualno okruženje

    * Instalirajte pip paket paho-mqtt

    * Napišite kod za slušanje MQTT poruka objavljenih na telemetrijskoj temi

      > ⚠️ Ako zatrebate, pogledajte [upute iz 4. lekcije za izradu Pythonove aplikacije za primanje telemetrijskih podataka](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Nazovite mapu za ovaj projekt `temperature-sensor-server`.

1. Provjerite je li naziv `client_name` prilagođen ovom projektu:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Dodajte sljedeće naredbe import na vrh datoteke, ispod postojećih naredbi:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Time se uvoze biblioteka za čitanje datoteka, biblioteka za rad s CSV datotekama te biblioteka za rad s datumima i vremenima.

1. Dodajte sljedeći kod prije funkcije `handle_telemetry` :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Ovaj kod definira konstante za naziv datoteke u koju će se pisati te nazive zaglavlja stupaca CSV datoteke. Prvi redak CSV datoteke obično sadrži nazive stupaca odvojene zarezima.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Dodajte sljedeći kod na kraj `handle_telemetry` funkcije:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Ovaj kod otvara CSV datoteku, a zatim na njezin kraj dodaje novi redak. Redak sadrži trenutačni datum i vrijeme u čitljivom obliku, a zatim temperaturu primljenu s IoT uređaja. Podaci se pohranjuju u [formatu ISO 8601](https://wikipedia.org/wiki/ISO_8601) s vremenskom zonom, ali bez mikrosekundi.

1. Pokrenite ovaj kod na isti način kao i prije, pazeći da vaš IoT uređaj šalje podatke. U istoj će se mapi stvoriti CSV datoteka pod nazivom `temperature.csv` Ako je pregledate, vidjet ćete datume/i vremena te mjerenja temperature:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Pokrenite ovaj kod neko vrijeme kako biste prikupili podatke. U idealnom slučaju trebali biste ga pokretati cijeli dan da biste prikupili dovoljno podataka za izračune GDD-a.

    > 💁 Ako koristite Virtual IoT Device, označite okvir za nasumične vrijednosti i postavite raspon kako ne biste svaki put dobivali istu temperaturu.
    ![Označite okvir za nasumične vrijednosti i postavite raspon](../../../../../translated_images/hr/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Ako ovo želite pokretati cijeli dan, morate se pobrinuti da računalo na kojem se izvršava vaš poslužiteljski kod ne prijeđe u stanje mirovanja. To možete učiniti promjenom postavki napajanja ili pokretanjem nečega poput [ove Python skripte koja održava sustav aktivnim](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Ovaj kod možete pronaći u mapi [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Zadatak – izračunajte GDD pomoću pohranjenih podataka

Nakon što poslužitelj prikupi podatke o temperaturi, moguće je izračunati GDD za biljku.

Ručni postupak sastoji se od sljedećih koraka:

1. Pronađite osnovnu temperaturu za biljku. Primjerice, za jagode je osnovna temperatura 10 °C.

1. U datoteci `temperature.csv`, pronađite najvišu i najnižu temperaturu za taj dan

1. Izračunajte GDD pomoću formule za izračun GDD-a koju smo ranije naveli

Primjerice, ako je najviša temperatura tog dana 25 °C, a najniža 12 °C:

![GDD = zbroj 25 i 12 podijeljen s 2, a zatim se od rezultata oduzme 10, što daje 8,5](../../../../../translated_images/hr/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Dakle, jagode su primile **8.5** GDD-a. Jagodama je potrebno oko 250 GDD-a da bi donijele plod, pa će do toga proći još neko vrijeme.

---

## 🚀 Izazov

Biljkama za rast nije potrebna samo toplina. Što im je još potrebno?

Za te potrebe istražite postoje li senzori kojima ih je moguće mjeriti. Što je s aktuatorima za regulaciju tih uvjeta? Kako biste povezali jedan ili više IoT uređaja da biste optimizirali rast biljaka?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Ponavljanje i samostalno učenje

* Pročitajte više o digitalnoj poljoprivredi na stranici Wikipedije o [digitalnoj poljoprivredi](https://wikipedia.org/wiki/Digital_agriculture). Pročitajte i više o preciznoj poljoprivredi na stranici Wikipedije o [preciznoj poljoprivredi](https://wikipedia.org/wiki/Precision_agriculture).
* Potpuni izračun temperaturnih suma za rast mnogo je složeniji od ovdje prikazanog pojednostavljenog izračuna. Više o složenijoj jednadžbi i postupanju s temperaturama ispod osnovne vrijednosti pročitajte na stranici Wikipedije o [temperaturnim sumama za rast](https://wikipedia.org/wiki/Growing_degree-day).
* U budućnosti bi moglo nedostajati hrane ako nastavimo koristiti iste metode uzgoja. U ovom [videozapisu o visokotehnološkim farmama budućnosti na YouTubeu](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Zadatak

[Vizualizirajte podatke o GDD-u pomoću Jupyter Notebooka](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->