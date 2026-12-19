# Napovedovanje rasti rastlin z IoT

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-5.42b234299279d263.webp)

> Sketchnote je ustvarila oseba [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Uvod

Rastline za rast potrebujejo določene stvari – vodo, ogljikov dioksid, hranila, svetlobo in toploto. V tej lekciji se boste naučili izračunati hitrost rasti in dozorevanja rastlin z merjenjem temperature zraka.

V tej lekciji bomo obravnavali:

* [Digitalno kmetijstvo](#digital-agriculture)
* [Zakaj je temperatura pomembna pri kmetovanju?](#why-is-temperature-important-when-farming)
* [Merjenje temperature okolice](#measure-ambient-temperature)
* [Rastne stopinjske dni (GDD)](#growing-degree-days)
* [Izračun GDD na podlagi podatkov temperaturnega senzorja](#calculate-gdd-using-temperature-sensor-data)

## Digitalno kmetijstvo

Digitalno kmetijstvo spreminja način kmetovanja z uporabo orodij za zbiranje, shranjevanje in analiziranje podatkov s kmetij. Trenutno smo v obdobju, ki ga Svetovni gospodarski forum opisuje kot »četrto industrijsko revolucijo«, vzpon digitalnega kmetijstva pa je poimenovan »četrta kmetijska revolucija« oziroma »Kmetijstvo 4.0«.

> 🎓 Izraz digitalno kmetijstvo zajema tudi celotno »vrednostno verigo kmetijstva«, torej celotno pot od kmetije do mize. Vključuje spremljanje kakovosti pridelkov med prevozom in predelavo hrane, skladiščne in e-trgovinske sisteme ter celo aplikacije za najem traktorjev!

Te spremembe kmetom omogočajo povečanje pridelka, manjšo uporabo gnojil in pesticidov ter učinkovitejšo porabo vode. Čeprav se te tehnologije uporabljajo predvsem v bogatejših državah, se senzorji in druge naprave počasi cenijo, zato so dostopnejši tudi v državah v razvoju.

Nekatere tehnike, ki jih omogoča digitalno kmetijstvo, so:

* Merjenje temperature – merjenje temperature kmetom omogoča napovedovanje rasti in dozorevanja rastlin.
* Samodejno zalivanje – merjenje vlažnosti tal in vklop namakalnih sistemov, ko so tla presuha, namesto zalivanja po urniku. Zalivanje po urniku lahko povzroči premalo vode za pridelke v vročem in suhem obdobju ali preveč vode med dežjem. Če kmetje zalivajo le takrat, ko tla potrebujejo vodo, lahko optimizirajo njeno porabo.
* Zatiranje škodljivcev – kmetje lahko s kamerami na samodejnih robotih ali brezpilotnih letalnikih preverjajo prisotnost škodljivcev, nato pa pesticide uporabijo le tam, kjer so potrebni. Tako zmanjšajo količino uporabljenih pesticidov in njihovo odtekanje v lokalne vodne vire.

✅ Raziščite. Katere druge tehnike se uporabljajo za povečanje kmetijskih pridelkov?

> 🎓 Izraz »precizno kmetijstvo« označuje opazovanje, merjenje in odzivanje na stanje pridelkov na ravni posameznega polja ali celo posameznih delov polja. To vključuje merjenje količine vode, hranil in škodljivcev ter ustrezno ukrepanje, na primer zalivanje le majhnega dela polja.

## Zakaj je temperatura pomembna pri kmetovanju?

Pri učenju o rastlinah se večina učencev nauči, da potrebujejo vodo, svetlobo, ogljikov dioksid (CO<sub>2</sub>) in hranila. Rastline za rast potrebujejo tudi toploto – zato cvetijo spomladi, ko se temperatura dvigne, zato lahko zvončki ali narcise vzklijejo že po kratkem toplem obdobju in zato rastlinjaki ter tople grede tako dobro spodbujajo rast rastlin.

> 🎓 Tople grede in rastlinjaki imajo podobno nalogo, vendar se pomembno razlikujejo. Tople grede se umetno ogrevajo, zato lahko kmetje natančneje uravnavajo temperaturo; rastlinjaki se za toploto zanašajo na sonce, nadzor pa običajno omogočajo le okna ali druge odprtine za odvajanje toplote.

Rastline imajo osnovno oziroma najnižjo temperaturo, optimalno temperaturo in najvišjo temperaturo, vse določene na podlagi povprečnih dnevnih temperatur.

* Osnovna temperatura – najnižja povprečna dnevna temperatura, potrebna za rast rastline.
* Optimalna temperatura – najboljša povprečna dnevna temperatura za čim večjo rast.
* Najvišja temperatura – najvišja temperatura, ki jo rastlina lahko prenese. Nad njo rastlina ustavi rast, da bi prihranila vodo in preživela.

> 💁 To so povprečne temperature, izračunane iz dnevnih in nočnih temperatur. Rastline za učinkovitejšo fotosintezo in varčevanje z energijo ponoči potrebujejo tudi različne temperature podnevi in ponoči.

Vsaka rastlinska vrsta ima različne osnovne, optimalne in najvišje temperature. Zato nekatere rastline uspevajo v vročih državah, druge pa v hladnejših.

✅ Raziščite. Za rastline na svojem vrtu, v šoli ali bližnjem parku poskusite poiskati njihovo osnovno temperaturo.

![Graf, ki prikazuje naraščanje hitrosti rasti ob višanju temperature, nato pa njen upad, ko temperatura postane previsoka](../../../../../translated_images/sl/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Zgornji graf prikazuje primer grafa hitrosti rasti glede na temperaturo. Do osnovne temperature rast ni prisotna. Hitrost rasti se povečuje do optimalne temperature, nato pa po doseženem vrhu upada. Pri najvišji temperaturi se rast ustavi.

Oblika tega grafa se razlikuje med rastlinskimi vrstami. Pri nekaterih je upad nad optimalno temperaturo izrazitejši, pri drugih pa je naraščanje od osnovne do optimalne temperature počasnejše.

> 💁 Da bi kmet dosegel čim boljšo rast, mora poznati vse tri temperaturne vrednosti in razumeti obliko grafov za rastline, ki jih goji.

Če lahko kmet uravnava temperaturo, na primer v komercialni topli gredi, jo lahko prilagodi rastlinam. V komercialni topli gredi, kjer gojijo paradižnik, bo na primer temperatura podnevi nastavljena na približno 25 °C, ponoči pa na 20 °C, da bo rast čim hitrejša.

> 🍅 Če te temperature združimo z umetno osvetlitvijo, gnojili in nadzorovanimi ravnmi CO<sub>2</sub> lahko komercialni pridelovalci rastline gojijo in pobirajo pridelke vse leto.

## Merjenje temperature okolice

Temperaturne senzorje lahko uporabljamo z napravami IoT za merjenje temperature okolice.

### Naloga – merjenje temperature

Upoštevajte ustrezna navodila za spremljanje temperature z napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Enoploščni računalnik – Raspberry Pi](pi-temp.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-temp.md)

## Rastne stopinjske dni

Rastni stopinjski dnevi (znani tudi kot rastne temperaturne enote) so način merjenja rasti rastlin na podlagi temperature. Če predpostavimo, da ima rastlina dovolj vode, hranil in CO<sub>2</sub>, temperatura določa hitrost rasti.

Rastne stopinjske dni oziroma GDD izračunamo za vsak dan kot povprečno temperaturo v Celziju, ki je višja od osnovne temperature rastline. Vsaka rastlina potrebuje določeno število GDD, da zraste, zacveti ali obrodi ter dozori. Več GDD na dan pomeni hitrejšo rast rastline.

> 🇺🇸 V ZDA lahko rastne stopinjske dni izračunamo tudi v Fahrenheitih. 5 GDD<sup>C</sup> (rastnih stopinjskih dni v Celziju) ustreza 9 GDD<sup>F</sup> (rastnim stopinjskim dnevom v Fahrenheitih).

Celotna formula za GDD je nekoliko zapletena, vendar se pogosto uporablja poenostavljena enačba, ki je dober približek:

![GDD = T max + T min deljeno z 2, nato pa odštejemo T base](../../../../../translated_images/sl/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – to je število rastnih stopinjskih dni
* **T<sub>max</sub>** – to je najvišja dnevna temperatura v stopinjah Celzija
* **T<sub>min</sub>** – to je najnižja dnevna temperatura v stopinjah Celzija
* **T<sub>base</sub>** – to je osnovna temperatura rastline v stopinjah Celzija

> 💁 Obstajajo različice, ki upoštevajo T<sub>max</sub> nad 30 °C ali T<sub>min</sub> pod T<sub>base</sub>, vendar jih za zdaj ne bomo upoštevali.

### Primer – koruza/Koruza 🌽

Odvisno od sorte koruza (oziroma maize) za dozorevanje potrebuje od 800 do 2700 GDD, njena osnovna temperatura pa je 10 °C.

Prvi dan, ko je bila temperatura višja od osnovne temperature, so bile izmerjene naslednje temperature:

| Meritev | Temp. °C |
| :---------- | :-----: |
| Najvišja     | 16      |
| Najnižja     | 12      |

Te vrednosti vstavimo v izračun:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Tako dobimo izračun:

![GDD = 16 + 12 deljeno z 2, nato odštejemo 10; rezultat je 4](../../../../../translated_images/sl/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Koruza je ta dan prejela 4 GDD. Če predpostavimo sorto koruze, ki potrebuje 800 GDD za dozorevanje, bo za dozorelost potrebovala še 796 GDD.

✅ Raziščite. Za rastline na svojem vrtu, v šoli ali bližnjem parku poskusite poiskati število GDD, potrebnih za dozorevanje ali pridelek.

## Izračun GDD na podlagi podatkov temperaturnega senzorja

Rastline ne rastejo po vnaprej določenih datumih – na primer, semena ne morete posaditi in vedeti, da bo rastlina obrodila natanko čez 100 dni. Kmet lahko le približno oceni, koliko časa rastlina potrebuje za rast, nato pa vsak dan preverja, kdaj so pridelki pripravljeni.

Na veliki kmetiji to močno vpliva na količino potrebnega dela, poleg tega pa obstaja nevarnost, da kmet spregleda pridelke, ki dozorijo nepričakovano zgodaj. Z merjenjem temperatur lahko kmet izračuna GDD, ki jih je rastlina prejela, in preverja pridelke šele, ko se približajo pričakovani zrelosti.

Z zbiranjem temperaturnih podatkov z napravo IoT je mogoče kmeta samodejno obvestiti, ko se rastline približajo zrelosti. Običajna arhitektura za to vključuje naprave IoT, ki merijo temperaturo in nato te telemetrične podatke objavijo prek interneta, na primer z uporabo MQTT. Strežniška koda nato posluša te podatke in jih shrani nekam, na primer v zbirko podatkov. Podatke je tako mogoče pozneje analizirati, denimo z nočnim opravilom za izračun GDD za ta dan, seštevanje GDD za vsak pridelek do zdaj in opozarjanje, ko se rastlina približa zrelosti.

![Telemetrični podatki se pošljejo strežniku in nato shranijo v zbirko podatkov](../../../../../translated_images/sl/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Strežniška koda lahko podatke tudi dopolni z dodatnimi informacijami. Naprava IoT lahko na primer objavi identifikator, ki označuje, za katero napravo gre, strežniška koda pa ga lahko uporabi za iskanje lokacije naprave in podatka o tem, katere pridelke spremlja. Doda lahko tudi osnovne podatke, kot je trenutni čas, saj nekatere naprave IoT nimajo potrebne strojne opreme za natančno beleženje časa ali pa za odčitavanje trenutnega časa prek interneta potrebujejo dodatno kodo.

✅ Zakaj menite, da se lahko temperature na različnih poljih razlikujejo?

### Naloga – objavljanje temperaturnih podatkov

Upoštevajte ustrezna navodila za objavljanje temperaturnih podatkov prek MQTT z napravo IoT, da jih bo mogoče pozneje analizirati:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-temp-publish.md)

### Naloga – zajemanje in shranjevanje temperaturnih podatkov

Ko naprava IoT objavlja telemetrijo, lahko napišemo strežniško kodo, ki se naroči na te podatke in jih shrani. Namesto da bi jih shranila v zbirko podatkov, jih bo strežniška koda shranila v datoteko z vrednostmi, ločenimi z vejicami (CSV) Datoteke CSV shranjujejo podatke kot vrstice besedilnih vrednosti, pri čemer je vsaka vrednost ločena z vejico, vsak zapis pa je v novi vrstici. So priročen, človeku berljiv in dobro podprt način shranjevanja podatkov v datoteko.

Datoteka CSV bo imela dva stolpca – *datum* in *temperatura*. Stolpec *datum* bo vseboval trenutni datum in čas, ko je strežnik prejel sporočilo; vrednost v stolpcu *temperatura* pa bo pridobljena iz telemetričnega sporočila.

1. Ponovite korake iz lekcije 4 in ustvarite strežniško kodo za naročanje na telemetrijo. Ni vam treba dodati kode za objavljanje ukazov.

    Koraki so naslednji:

    * Nastavite in aktivirajte navidezno okolje Python

    * Namestite paket pip paho-mqtt

    * Napišite kodo za poslušanje sporočil MQTT, objavljenih v temi telemetrije

      > ⚠️ Po potrebi si lahko ogledate [navodila iz lekcije 4 za ustvarjanje aplikacije Python, ki prejema telemetrijo](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Mapo za ta projekt poimenujte `temperature-sensor-server`.

1. Poskrbite, da `client_name` odraža ta projekt:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Na vrh datoteke, pod obstoječe uvoze, dodajte naslednje uvoze:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    S tem uvozimo knjižnico za branje datotek, knjižnico za delo z datotekami CSV ter knjižnico za delo z datumi in časi.

1. Pred funkcijo `handle_telemetry` dodajte naslednjo kodo:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Ta koda deklarira nekaj konstant za ime datoteke, v katero bomo zapisovali, in imena glav stolpcev v datoteki CSV. Prva vrstica datoteke CSV tradicionalno vsebuje imena stolpcev, ločena z vejicami.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Dodajte naslednjo kodo na konec `handle_telemetry` funkcije:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Ta koda odpre datoteko CSV in na konec doda novo vrstico. Vrstica vsebuje trenutni datum in čas, oblikovan v človeku berljivo obliko, nato pa temperaturo, prejeto iz naprave IoT. Podatki so shranjeni v [obliki ISO 8601](https://wikipedia.org/wiki/ISO_8601) s časovnim pasom, vendar brez mikrosekund.

1. To kodo zaženite enako kot prej in poskrbite, da vaša naprava IoT pošilja podatke. V isti mapi bo ustvarjena datoteka CSV z imenom `temperature.csv` V isti mapi bo ustvarjena datoteka CSV z imenom/datume, čase in meritve temperature:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. To kodo nekaj časa izvajajte, da zberete podatke. Najbolje bi bilo, da jo izvajate cel dan in zberete dovolj podatkov za izračune GDD.

    > 💁 Če uporabljate navidezno napravo IoT, izberite potrditveno polje »random« in nastavite razpon, da ne boste vsakič prejeli enake temperature, ko se vrne vrednost temperature.
    ![Izberite potrditveno polje »random« in nastavite razpon](../../../../../translated_images/sl/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Če želite to izvajati cel dan, poskrbite, da računalnik, na katerem se izvaja strežniška koda, ne bo prešel v stanje pripravljenosti. To lahko dosežete tako, da spremenite nastavitve napajanja ali zaženete nekaj takega, kot je [ta skript Python, ki preprečuje prehod sistema v stanje pripravljenosti](https://github.com/jaqsparow/keep-system-active).
    
> 💁 To kodo najdete v mapi [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Naloga – izračun GDD z uporabo shranjenih podatkov

Ko strežnik zbere podatke o temperaturi, lahko izračunate GDD za rastlino.

Ročno to storite tako:

1. Poiščite osnovno temperaturo za rastlino. Osnovna temperatura za jagode je na primer 10 °C.

1. Iz `temperature.csv`, poiščite najvišjo in najnižjo temperaturo za ta dan

1. Z uporabo prej predstavljene enačbe izračunajte GDD

Če je na primer najvišja temperatura tistega dne 25 °C, najnižja pa 12 °C:

![GDD = (25 + 12) / 2, nato od rezultata odštejemo 10, kar da 8,5](../../../../../translated_images/sl/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jagode so torej prejele **8.5** GDD. Jagode za obroditev plodov potrebujejo približno 250 GDD, zato bo do tega minilo še nekaj časa.

---

## 🚀 Izziv

Rastline za rast potrebujejo več kot le toploto. Kaj še potrebujejo?

Ugotovite, ali obstajajo senzorji, ki lahko merijo te dejavnike. Kaj pa aktuatorji za uravnavanje teh vrednosti? Kako bi sestavili eno ali več naprav IoT za optimizacijo rasti rastlin?

## Preizkus znanja po predavanju

[Preizkus znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Ponovitev in samostojno učenje

* Več o digitalnem kmetijstvu preberite na strani [Wikipedija o digitalnem kmetijstvu](https://wikipedia.org/wiki/Digital_agriculture). Več o preciznem kmetijstvu preberite tudi na strani [Wikipedija o preciznem kmetijstvu](https://wikipedia.org/wiki/Precision_agriculture).
* Celoten izračun vsote efektivnih temperatur je bolj zapleten od tukaj predstavljenega poenostavljenega izračuna. Več o zahtevnejši enačbi in obravnavi temperatur pod osnovno vrednostjo preberite na strani [Wikipedija o vsoti efektivnih temperatur](https://wikipedia.org/wiki/Growing_degree-day).
* V prihodnosti bo morda primanjkovalo hrane, čeprav še vedno uporabljamo enake načine kmetovanja. Več o visokotehnoloških načinih kmetovanja preberite v tem [videoposnetku »Hi-Tech Farms of Future« na YouTubu](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Naloga

[Vizualizacija podatkov GDD z uporabo Jupyter Notebooka](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->