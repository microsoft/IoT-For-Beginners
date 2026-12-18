# Predvidite rast biljaka pomoću IoT-a

![Pregled ove lekcije u obliku sketchnote bilješki](../../../../../translated_images/hr/lesson-5.42b234299279d263.webp)

> Sketchnote autora [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

## Kviz prije lekcije

[Kviz prije lekcije](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Uvod

Biljkama su za rast potrebne određene stvari – voda, ugljikov dioksid, hranjive tvari, svjetlost i toplina. U ovoj ćete lekciji naučiti kako izračunati brzinu rasta i sazrijevanja biljaka mjerenjem temperature zraka.

U ovoj ćemo lekciji obraditi:

* [Digitalnu poljoprivredu](#digital-agriculture)
* [Zašto je temperatura važna u poljoprivredi?](#why-is-temperature-important-when-farming)
* [Mjerenje temperature okoline](#measure-ambient-temperature)
* [Rastuće stupanj-dane (GDD)](#growing-degree-days)
* [Izračun GDD-a pomoću podataka temperaturnog senzora](#calculate-gdd-using-temperature-sensor-data)

## Digitalna poljoprivreda

Digitalna poljoprivreda mijenja način na koji se bavimo poljoprivredom koristeći alate za prikupljanje, pohranu i analizu poljoprivrednih podataka. Trenutačno smo u razdoblju koje Svjetski gospodarski forum opisuje kao „Četvrtu industrijsku revoluciju”, a uspon digitalne poljoprivrede naziva se „Četvrtom poljoprivrednom revolucijom” ili „Poljoprivredom 4.0”.

> 🎓 Pojam digitalna poljoprivreda obuhvaća i cijeli „poljoprivredno-prehrambeni lanac vrijednosti”, odnosno cijeli put od farme do stola. To uključuje praćenje kvalitete proizvoda tijekom prijevoza i prerade hrane, skladišne sustave i sustave e-trgovine, pa čak i aplikacije za najam traktora!

Te promjene omogućuju poljoprivrednicima povećanje prinosa, manju upotrebu gnojiva i pesticida te učinkovitije navodnjavanje. Iako se te tehnologije uglavnom upotrebljavaju u bogatijim zemljama, cijene senzora i drugih uređaja polako padaju, pa postaju dostupniji i zemljama u razvoju.

Neke od tehnika koje omogućuje digitalna poljoprivreda:

* Mjerenje temperature – mjerenje temperature poljoprivrednicima omogućuje predviđanje rasta i sazrijevanja biljaka.
* Automatizirano navodnjavanje – mjerenje vlažnosti tla i uključivanje sustava za navodnjavanje kada je tlo presuho, umjesto navodnjavanja prema rasporedu. Navodnjavanje prema rasporedu može dovesti do nedovoljnog zalijevanja usjeva tijekom vrućeg i suhog razdoblja ili prekomjernog zalijevanja tijekom kiše. Zalijevanjem samo kada je tlu potrebna voda poljoprivrednici mogu optimizirati njezinu potrošnju.
* Suzbijanje štetnika – poljoprivrednici mogu kamerama na automatiziranim robotima ili dronovima provjeravati ima li štetnika, a zatim primijeniti pesticide samo tamo gdje je to potrebno. Time se smanjuje upotreba pesticida i njihovo otjecanje u lokalne izvore vode.

✅ Istražite. Koje se još tehnike upotrebljavaju za povećanje prinosa?

> 🎓 Pojam „precizna poljoprivreda” označava promatranje, mjerenje i reagiranje na usjeve na razini pojedinačnog polja ili čak njegova dijela. To uključuje mjerenje količine vode, razine hranjivih tvari i prisutnosti štetnika te odgovarajuće reagiranje, primjerice zalijevanje samo malog dijela polja.

## Zašto je temperatura važna u poljoprivredi?

Pri učenju o biljkama većina učenika uči o važnosti vode, svjetlosti, ugljikova dioksida (CO<sub>2</sub>) i hranjivih tvari. Biljkama je za rast potrebna i toplina – zato biljke cvatu u proljeće kad temperatura poraste, zato visibabe i narcisi mogu niknuti nakon kratkog toplog razdoblja i zato su tople leje i staklenici tako dobri za uzgoj biljaka.

> 🎓 Tople leje i staklenici imaju sličnu namjenu, ali se razlikuju u jednom važnom pogledu. Tople se leje umjetno zagrijavaju i poljoprivrednicima omogućuju precizniju kontrolu temperature, dok se staklenici oslanjaju na sunčevu toplinu, a temperatura se obično regulira samo prozorima ili drugim otvorima za ispuštanje topline.

Biljke imaju osnovnu ili minimalnu temperaturu, optimalnu temperaturu i maksimalnu temperaturu, a sve se one temelje na prosječnim dnevnim temperaturama.

* Osnovna temperatura – minimalna dnevna prosječna temperatura potrebna za rast biljke.
* Optimalna temperatura – najbolja dnevna prosječna temperatura za postizanje najvećeg rasta.
* Maksimalna temperatura – najviša temperatura koju biljka može podnijeti. Iznad te temperature biljka će zaustaviti rast kako bi pokušala sačuvati vodu i preživjeti.

> 💁 To su prosječne temperature izračunate na temelju dnevnih i noćnih temperatura. Biljkama su potrebne i različite temperature danju i noću kako bi učinkovitije provodile fotosintezu i noću štedjele energiju.

Svaka biljna vrsta ima različite osnovne, optimalne i maksimalne temperature. Zato neke biljke uspijevaju u vrućim zemljama, a druge u hladnijima.

✅ Istražite. Za biljke koje imate u vrtu, školi ili obližnjem parku pokušajte pronaći njihovu osnovnu temperaturu.

![Grafikon prikazuje porast brzine rasta s porastom temperature, a zatim njezin pad kada temperatura postane previsoka](../../../../../translated_images/hr/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Gornji grafikon prikazuje primjer odnosa brzine rasta i temperature. Ispod osnovne temperature nema rasta. Brzina rasta povećava se do optimalne temperature, a zatim se smanjuje nakon što dosegne vrhunac. Na maksimalnoj temperaturi rast prestaje.

Oblik ovog grafikona razlikuje se od jedne biljne vrste do druge. Kod nekih vrsta pad iznad optimalne temperature nagliji je, a kod drugih je porast od osnovne do optimalne temperature sporiji.

> 💁 Kako bi postigao najbolji rast, poljoprivrednik mora znati te tri vrijednosti temperature i razumjeti oblik grafikona za biljke koje uzgaja.

Ako poljoprivrednik može kontrolirati temperaturu, primjerice u komercijalnom stakleniku, može je prilagoditi svojim biljkama. Primjerice, temperatura u komercijalnom stakleniku za uzgoj rajčica postavit će se na oko 25 °C danju i 20 °C noću kako bi se postigao najbrži rast.

> 🍅 Kombiniranjem tih temperatura s umjetnom rasvjetom, gnojivima i kontroliranim razinama CO<sub>2</sub> komercijalni uzgajivači mogu uzgajati i brati usjeve tijekom cijele godine.

## Mjerenje temperature okoline

Temperaturni senzori mogu se upotrebljavati s IoT uređajima za mjerenje temperature okoline.

### Zadatak – mjerenje temperature

Slijedite odgovarajući vodič za praćenje temperature pomoću svojeg IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Jednopločno računalo – Raspberry Pi](pi-temp.md)
* [Jednopločno računalo – virtualni uređaj](virtual-device-temp.md)

## Rastuće stupanj-dane

Rastući stupanj-dani (poznati i kao rastuće toplinske jedinice) način su mjerenja rasta biljaka na temelju temperature. Ako pretpostavimo da biljka ima dovoljno vode, hranjivih tvari i CO<sub>2</sub>, temperatura određuje brzinu rasta.

Rastući stupanj-dani ili GDD izračunavaju se za svaki dan kao prosječna dnevna temperatura u Celzijevim stupnjevima iznad osnovne temperature biljke. Svaka biljka treba određeni broj GDD-a da bi rasla, procvjetala ili dala i sazrela usjev. Što je veći broj GDD-a svakog dana, biljka će brže rasti.

> 🇺🇸 U Sjedinjenim Američkim Državama rastući stupanj-dani mogu se izračunati i u Fahrenheitima. 5 GDD<sup>C</sup> (rastućih stupanj-dana u Celzijevim stupnjevima) odgovara vrijednosti od 9 GDD<sup>F</sup> (rastućih stupanj-dana u Fahrenheitima).

Cjelovita formula za GDD malo je složena, no često se upotrebljava pojednostavljena jednadžba koja daje dobru približnu vrijednost:

![GDD = T max + T min podijeljeno s 2, umanjeno za T base](../../../../../translated_images/hr/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – broj rastućih stupanj-dana
* **T<sub>max</sub>** – maksimalna dnevna temperatura u Celzijevim stupnjevima
* **T<sub>min</sub>** – minimalna dnevna temperatura u Celzijevim stupnjevima
* **T<sub>base</sub>** – osnovna temperatura biljke u Celzijevim stupnjevima

> 💁 Postoje inačice formule koje uzimaju u obzir T<sub>max</sub> iznad 30 °C ili T<sub>min</sub> ispod T<sub>base</sub>, no zasad ćemo ih zanemariti.

### Primjer – kukuruz/Kukuruz 🌽

Ovisno o sorti, kukuruz (odnosno maize) treba između 800 i 2700 GDD-a da bi sazrio, uz osnovnu temperaturu od 10 °C.

Prvog dana kada je temperatura bila iznad osnovne temperature izmjerene su sljedeće vrijednosti:

| Mjerenje | Temperatura °C |
| :---------- | :-----: |
| Maksimalna     | 16      |
| Minimalna     | 12      |

Uvrštavanjem tih brojeva u naš izračun:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Dobivamo sljedeći izračun:

![GDD = 16 + 12 podijeljeno s 2, umanjeno za 10, što daje rezultat 4](../../../../../translated_images/hr/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Kukuruz je tog dana ostvario 4 GDD-a. Ako pretpostavimo da sorti kukuruza treba 800 GDD-a za sazrijevanje, za sazrijevanje će joj trebati još 796 GDD-a.

✅ Istražite. Za biljke koje imate u vrtu, školi ili obližnjem parku pokušajte pronaći broj GDD-a potreban za sazrijevanje ili davanje usjeva.

## Izračun GDD-a pomoću podataka temperaturnog senzora

Biljke ne rastu prema fiksnom rasporedu – primjerice, ne možete posaditi sjeme i znati da će biljka uroditi točno 100 dana poslije. Umjesto toga, kao poljoprivrednik možete okvirno procijeniti koliko je biljci potrebno da naraste, a zatim svakodnevno provjeravati jesu li usjevi spremni.

To znatno povećava količinu rada na velikoj farmi, a postoji i rizik da poljoprivrednik propusti usjeve koji neočekivano rano sazriju. Mjerenjem temperature poljoprivrednik može izračunati koliko je GDD-a biljka ostvarila pa provjeravati usjeve tek kad se približe očekivanom sazrijevanju.

Prikupljanjem podataka o temperaturi pomoću IoT uređaja poljoprivrednik može automatski dobiti obavijest kada se biljke približe sazrijevanju. Uobičajena arhitektura za to sastoji se od IoT uređaja koji mjere temperaturu, a zatim te telemetrijske podatke objavljuju putem interneta koristeći nešto poput MQTT-a. Poslužiteljski kod zatim prima te podatke i sprema ih, primjerice u bazu podataka. Podaci se potom mogu analizirati, primjerice noćnim zadatkom koji izračunava GDD za taj dan, zbraja ukupni GDD za svaki usjev do tada i šalje upozorenje ako se biljka približava sazrijevanju.

![Telemetrijski podaci šalju se poslužitelju, a zatim spremaju u bazu podataka](../../../../../translated_images/hr/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Poslužiteljski kod može i nadopuniti podatke dodatnim informacijama. Primjerice, IoT uređaj može objaviti identifikator koji označava o kojem je uređaju riječ, a poslužiteljski kod može ga upotrijebiti za pronalaženje lokacije uređaja i usjeva koje nadzire. Može dodati i osnovne podatke, poput trenutačnog vremena, jer neki IoT uređaji nemaju potreban hardver za praćenje točnog vremena ili im je potreban dodatni kod za dohvaćanje trenutačnog vremena putem interneta.

✅ Zašto mislite da različita polja mogu imati različite temperature?

### Zadatak – objavljivanje podataka o temperaturi

Slijedite odgovarajući vodič za objavljivanje podataka o temperaturi putem MQTT-a pomoću svojeg IoT uređaja kako bi se mogli kasnije analizirati:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Jednopločno računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-temp-publish.md)

### Zadatak – prikupljanje i pohrana podataka o temperaturi

Nakon što IoT uređaj počne objavljivati telemetrijske podatke, može se napisati poslužiteljski kod koji će se pretplatiti na te podatke i pohraniti ih. Umjesto da ih sprema u bazu podataka, poslužiteljski će ih kod spremiti u datoteku s vrijednostima odvojenima zarezima (CSV) datoteku. CSV datoteke pohranjuju podatke u retke tekstualnih vrijednosti, pri čemu je svaka vrijednost odvojena zarezom, a svaki zapis nalazi se u novom retku. Praktičan su, čovjeku čitljiv i široko podržan način pohrane podataka u datoteku.

CSV datoteka imat će dva stupca – *datum* i *temperatura*. Stupac *datum* sadrži trenutačni datum i vrijeme kada je poslužitelj primio poruku, a stupac *temperatura* sadrži vrijednost iz telemetrijske poruke.

1. Ponovite korake iz 4. lekcije da biste napisali poslužiteljski kod koji će se pretplatiti na telemetrijske podatke. Ne trebate dodavati kod za objavljivanje naredbi.

    Koraci su sljedeći:

    * Konfigurirajte i aktivirajte virtualno okruženje za Python

    * Instalirajte paket paho-mqtt za pip

    * Napišite kod za primanje MQTT poruka objavljenih na telemetrijskoj temi

      > ⚠️ Ako je potrebno, pogledajte [upute iz 4. lekcije za izradu Python aplikacije koja prima telemetrijske podatke](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Nazovite mapu za ovaj projekt `temperature-sensor-server`.

1. Provjerite je li `client_name` usklađen s ovim projektom:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Dodajte sljedeće uvoze na vrh datoteke, ispod postojećih uvoza:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Ovim se uvozi biblioteka za čitanje datoteka, biblioteka za rad s CSV datotekama te biblioteka za rad s datumima i vremenima.

1. Dodajte sljedeći kod prije `handle_telemetry` funkcije:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Ovaj kod definira konstante za naziv datoteke u koju će se zapisivati i nazive zaglavlja stupaca CSV datoteke. Prvi redak CSV datoteke tradicionalno sadrži nazive stupaca odvojene zarezima.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Dodajte sljedeći kod na kraj `handle_telemetry` funkcije:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Ovaj kod otvara CSV datoteku, a zatim na kraj dodaje novi redak. Redak sadrži trenutačni datum i vrijeme u čitljivom obliku, nakon čega slijedi temperatura primljena s IoT uređaja. Podaci su pohranjeni u formatu [ISO 8601](https://wikipedia.org/wiki/ISO_8601) s vremenskom zonom, ali bez mikrosekundi.

1. Pokrenite ovaj kod na isti način kao i prije, pazeći da vaš IoT uređaj šalje podatke. Datoteka CSV pod nazivom `temperature.csv` stvorit će se u istoj mapi. Ako je otvorite, vidjet ćete datum/vrijeme i mjerenja temperature:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Pokrenite ovaj kod neko vrijeme kako biste prikupili podatke. U idealnom slučaju trebali biste ga pokrenuti cijeli dan kako biste prikupili dovoljno podataka za izračune GDD-a.

    > 💁 Ako upotrebljavate Virtual IoT Device, označite potvrdni okvir za nasumične vrijednosti i postavite raspon kako ne biste svaki put dobili istu temperaturu.
    ![Označite potvrdni okvir za nasumične vrijednosti i postavite raspon](../../../../../translated_images/hr/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Ako to želite pokretati cijeli dan, pobrinite se da računalo na kojem se izvršava kod poslužitelja ne prijeđe u stanje mirovanja; to možete učiniti promjenom postavki napajanja ili pokretanjem nečega poput [ove Python skripte koja održava sustav aktivnim](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Ovaj kod možete pronaći u mapi [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Zadatak – izračunajte GDD pomoću pohranjenih podataka

Nakon što poslužitelj prikupi podatke o temperaturi, moguće je izračunati GDD za biljku.

Ručni postupak je sljedeći:

1. Pronađite baznu temperaturu biljke. Primjerice, bazna temperatura za jagode iznosi 10 °C.

1. Iz `temperature.csv`, pronađite najvišu i najnižu temperaturu za taj dan

1. Upotrijebite ranije navedeni izračun GDD-a za izračun GDD-a

Primjerice, ako je najviša temperatura za taj dan 25 °C, a najniža 12 °C:

![GDD = zbroj 25 i 12 podijeljen s 2, a zatim se od rezultata oduzme 10, što daje 8,5](../../../../../translated_images/hr/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Dakle, jagode su akumulirale **8.5** GDD-a. Jagodama je potrebno oko 250 GDD-a da bi dale plodove, pa će trebati još neko vrijeme.

---

## 🚀 Izazov

Biljkama je za rast potrebno više od topline. Što im je još potrebno?

Istražite postoje li senzori za mjerenje tih čimbenika. A što je s aktuatorima za upravljanje tim vrijednostima? Kako biste sastavili jedan ili više IoT uređaja za optimizaciju rasta biljaka?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Ponavljanje i samostalno učenje

* Pročitajte više o digitalnoj poljoprivredi na stranici [Digitalna poljoprivreda na Wikipediji](https://wikipedia.org/wiki/Digital_agriculture). Pročitajte i više o preciznoj poljoprivredi na stranici [Precizna poljoprivreda na Wikipediji](https://wikipedia.org/wiki/Precision_agriculture).
* Cjeloviti izračun sume efektivnih temperatura složeniji je od pojednostavljenog izračuna prikazanog ovdje. Više o složenijoj jednadžbi i postupanju s temperaturama ispod bazne vrijednosti pročitajte na stranici [Suma efektivnih temperatura na Wikipediji](https://wikipedia.org/wiki/Growing_degree-day).
* U budućnosti bi moglo nedostajati hrane, čak i ako nastavimo primjenjivati iste metode poljoprivrede. Više o visokotehnološkim poljoprivrednim tehnikama saznajte u ovom [YouTube videozapisu o visokotehnološkim farmama budućnosti](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Zadatak

[Vizualizirajte podatke o GDD-u pomoću Jupyter Notebooka](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->