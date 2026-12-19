# Sledenje lokaciji

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnot je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Uvod

Glavni postopek, s katerim hrana pride od kmeta do potrošnika, vključuje nalaganje zabojev pridelkov na tovornjake, ladje, letala ali druga komercialna prevozna sredstva ter dostavo hrane na določeno mesto – bodisi neposredno stranki bodisi v osrednje zbirno mesto ali skladišče za nadaljnjo obdelavo. Celoten proces od kmetije do potrošnika je del postopka, imenovanega *dobavna veriga*. Spodnji videoposnetek poslovne šole W. P. Carey na Univerzi Arizona State podrobneje predstavi pojem dobavne verige in njeno upravljanje.

[![Kaj je upravljanje dobavne verige? Videoposnetek poslovne šole W. P. Carey na Univerzi Arizona State](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

Dodajanje naprav IoT lahko bistveno izboljša vašo dobavno verigo, saj vam omogoča upravljanje lokacij izdelkov, boljše načrtovanje prevoza in ravnanja z blagom ter hitrejše odzivanje na težave.

Pri upravljanju voznega parka, na primer tovornjakov, je koristno vedeti, kje je posamezno vozilo v danem trenutku. Vozila je mogoče opremiti s senzorji GPS, ki pošiljajo njihovo lokacijo sistemom IoT. Tako lahko lastniki natančno določijo njihovo lokacijo, vidijo prevoženo pot in vedo, kdaj bodo prispela na cilj. Večina vozil deluje zunaj območja pokritosti z Wi-Fi, zato za pošiljanje tovrstnih podatkov uporablja mobilna omrežja. Včasih je senzor GPS vgrajen v kompleksnejše naprave IoT, kot so elektronske potne knjige. Te naprave beležijo, koliko časa je tovornjak na poti, in zagotavljajo, da vozniki upoštevajo lokalne zakone o delovnem času.

V tej lekciji se boste naučili slediti lokaciji vozila s sistemom za določanje položaja (GPS) senzorjem.

V tej lekciji bomo obravnavali:

* [Povezana vozila](#connected-vehicles)
* [Geoprostorske koordinate](#geospatial-coordinates)
* [Globalni sistemi za določanje položaja (GPS)](#global-positioning-systems-gps)
* [Branje podatkov senzorja GPS](#read-gps-sensor-data)
* [Podatki GPS NMEA](#nmea-gps-data)
* [Dekodiranje podatkov senzorja GPS](#decode-gps-sensor-data)

## Povezana vozila

IoT spreminja način prevoza blaga z ustvarjanjem voznih parkov *povezanih vozil*. Ta vozila so povezana z osrednjimi sistemi IT, ki sporočajo informacije o njihovi lokaciji in druge podatke senzorjev. Vozni park povezanih vozil prinaša številne prednosti:

* Sledenje lokaciji – kadar koli lahko natančno določite, kje je vozilo, kar vam omogoča:

  * Prejemanje opozoril, ko se vozilo približuje cilju, da lahko pripravite ekipo za razkladanje
  * Iskanje ukradenih vozil
  * Združevanje podatkov o lokaciji in poti s podatki o prometnih težavah, da lahko vozila preusmerite med vožnjo
  * Upoštevanje davčnih predpisov. V nekaterih državah se vozila obdavčijo glede na število kilometrov, prevoženih po javnih cestah, (na primer [novozelandski RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), zato je zaradi poznavanja tega, kdaj je vozilo na javnih cestah in kdaj na zasebnih, lažje izračunati dolgovani davek.
  * Vedeti, kam poslati vzdrževalno ekipo v primeru okvare

* Telemetrija voznika – možnost zagotavljanja, da vozniki upoštevajo omejitve hitrosti, vozijo skozi ovinke z ustrezno hitrostjo, pravočasno in učinkovito zavirajo ter vozijo varno. Povezana vozila imajo lahko tudi kamere za snemanje dogodkov. Te podatke je mogoče povezati z zavarovanjem, kar dobrim voznikom omogoča nižje premije.

* Upoštevanje delovnega časa voznikov – zagotavljanje, da vozniki vozijo le toliko ur, kolikor jim zakon dovoljuje, na podlagi časa vklopa in izklopa motorja.

Te prednosti je mogoče združiti – na primer, skladnost z omejitvami delovnega časa voznikov in sledenje lokaciji, da lahko voznike preusmerimo, če cilja ne morejo doseči v okviru dovoljenega časa vožnje. To je mogoče združiti tudi z drugimi telemetričnimi podatki, značilnimi za vozilo, na primer s podatki o temperaturi v tovornjakih z nadzorovano temperaturo, da je mogoče vozila preusmeriti, če njihova trenutna pot ne bi omogočala ohranjanja ustrezne temperature blaga.

> 🎓 Logistika je postopek prevoza blaga z enega kraja na drugega, na primer s kmetije do supermarketa prek enega ali več skladišč. Kmet zapakira zaboje paradižnikov, ki jih naložijo na tovornjak in dostavijo v osrednje skladišče. Tam jih naložijo na drugi tovornjak, ki lahko prevaža različne vrste pridelkov, nato pa jih dostavijo v supermarket.

Osrednja sestavina sledenja vozilom je GPS – senzorji, ki lahko določijo njihovo lokacijo kjer koli na Zemlji. V tej lekciji se boste naučili uporabljati senzor GPS, najprej pa boste spoznali, kako določiti lokacijo na Zemlji.

## Geoprostorske koordinate

Geoprostorske koordinate se uporabljajo za določanje točk na površju Zemlje, podobno kot koordinate lahko uporabimo za risanje na določeno slikovno točko na računalniškem zaslonu ali za določanje položaja šivov pri križnem vbodu. Posamezno točko določimo s parom koordinat. Microsoftov kampus v kraju Redmond v zvezni državi Washington v ZDA je na primer na koordinatah 47.6423109, -122.1390293.

### Zemljepisna širina in dolžina

Zemlja je krogla – tridimenzionalni krog. Zato točke določamo tako, da jo razdelimo na 360 stopinj, enako kot pri geometriji krogov. Zemljepisna širina meri število stopinj od severa proti jugu, zemljepisna dolžina pa število stopinj od vzhoda proti zahodu.

> 💁 Nihče pravzaprav ne ve, zakaj kroge delimo na 360 stopinj. Stran o [kotih (v stopinjah) na Wikipediji](https://wikipedia.org/wiki/Degree_(angle)) obravnava nekatere možne razlage.

![Črte zemljepisne širine: 90° na severnem tečaju, 45° na polovici poti med severnim tečajem in ekvatorjem, 0° na ekvatorju, −45° na polovici poti med ekvatorjem in južnim tečajem ter −90° na južnem tečaju](../../../../../translated_images/sl/latitude-lines.11d8d91dfb2014a5.webp)

Zemljepisno širino merimo s črtami, ki obkrožajo Zemljo in potekajo vzporedno z ekvatorjem ter delijo severno in južno poloblo na po 90°. Ekvator je na 0°, severni tečaj na 90°, imenovanih tudi 90° severno, južni tečaj pa na −90° oziroma 90° južno.

Zemljepisno dolžino merimo kot število stopinj proti vzhodu in zahodu. Začetni poldnevnik z dolžino 0° se imenuje *ničelni poldnevnik*, in je bil leta 1884 določen kot črta od severnega do južnega tečaja, ki poteka skozi [Kraljevi observatorij v Greenwichu v Angliji](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Črte zemljepisne dolžine, ki segajo od −180° zahodno od ničelnega poldnevnika prek 0° na ničelnem poldnevniku do 180° vzhodno od ničelnega poldnevnika](../../../../../translated_images/sl/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Poldnevnik je namišljena ravna črta, ki poteka od severnega do južnega tečaja in tvori polkrog.

Za merjenje zemljepisne dolžine točke izmerimo število stopinj okrog ekvatorja od ničelnega poldnevnika do poldnevnika, ki poteka skozi to točko. Zemljepisna dolžina sega od −180° oziroma 180° zahodno prek 0° na ničelnem poldnevniku do 180° oziroma 180° vzhodno. 180° in −180° označujeta isto točko, protimeridian oziroma 180. poldnevnik. Ta poldnevnik je na nasprotni strani Zemlje od ničelnega poldnevnika.

> 💁 Protimeridiana ne smemo zamenjati z mednarodno datumsko mejo, ki je približno na istem mestu, vendar ni ravna črta in se prilagaja geopolitičnim mejam.

✅ Malo raziščite: poskusite najti zemljepisno širino in dolžino svoje trenutne lokacije.

### Stopinje, minute in sekunde ter decimalne stopinje

Zemljepisno širino in dolžino so tradicionalno merili s šestdesetiškim številskim sistemom oziroma sistemom z osnovo 60, ki so ga uporabljali starodavni Babilonci pri prvih meritvah in zapisovanju časa ter razdalj. Šestdesetiški sistem verjetno uporabljate vsak dan, ne da bi se tega zavedali – ure delite na 60 minut, minute pa na 60 sekund.

Zemljepisno dolžino in širino merimo v stopinjah, minutah in sekundah, pri čemer je ena minuta enaka 1/60 stopinje, ena sekunda pa je enaka 1/60 minute.

Na primer, na ekvatorju velja:

* 1° zemljepisne širine je enak **111,3 kilometra**
* 1 minuta zemljepisne širine je enaka 111,3/60 = **1,855 kilometra**
* 1 sekunda zemljepisne širine je enaka 1,855/60 = **0,031 kilometra**

Znak za minuto je enojni narekovaj, za sekundo pa dvojni narekovaj. Na primer, 2 stopinji, 17 minut in 43 sekund zapišemo kot 2°17'43". Delčke sekunde zapišemo z decimalnim številom, na primer polovico sekunde kot 0°0'0,5".

Računalniki ne uporabljajo sistema z osnovo 60, zato se te koordinate pri uporabi podatkov GPS v večini računalniških sistemov zapisujejo kot decimalne stopinje. Na primer, 2°17'43" je 2,295277. Znak za stopinjo je običajno izpuščen.

Koordinate točke so vedno podane kot `latitude, longitude`, zato ima prej navedeni primer Microsoftovega kampusa na koordinatah 47.6423109,-122.117198 naslednje vrednosti:

* Zemljepisna širina je 47.6423109 (47.6423109 stopinje severno od ekvatorja)
* Zemljepisna dolžina je -122.1390293 (122.1390293 stopinje zahodno od ničelnega poldnevnika).

![Microsoftov kampus na koordinatah 47.6423109,-122.117198](../../../../../translated_images/sl/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Globalni sistemi za določanje položaja (GPS)

Sistemi GPS za določanje vašega položaja uporabljajo več satelitov, ki krožijo okoli Zemlje. Verjetno ste že uporabljali sisteme GPS, ne da bi se tega zavedali – za iskanje svoje lokacije v aplikaciji za zemljevide, kot sta Apple Maps ali Google Maps, za ogled lokacije prevoza v aplikaciji za naročanje prevozov, kot sta Uber ali Lyft, ali pri uporabi satelitske navigacije (satelitske navigacije) v avtomobilu.

> 🎓 Sateliti v sistemu satelitske navigacije so sateliti GPS!

Sistemi GPS delujejo tako, da več satelitov oddaja signal s svojo trenutno lokacijo in natančnim časovnim žigom. Ti signali se pošiljajo po radijskih valovih, zazna pa jih antena v senzorju GPS. Senzor GPS zazna te signale in na podlagi trenutnega časa izmeri, koliko časa je signal potreboval, da je od satelita dosegel senzor. Ker je hitrost radijskih valov konstantna, lahko senzor GPS s pomočjo poslanega časovnega žiga izračuna, kako daleč je od satelita. S kombiniranjem podatkov o položaju, poslanih z vsaj treh satelitov, lahko senzor GPS natančno določi svojo lokacijo na Zemlji.

> 💁 Senzorji GPS za zaznavanje radijskih valov potrebujejo antene. Antene, vgrajene v tovornjake in avtomobile z vgrajenim GPS-om, so nameščene tako, da zagotavljajo dober signal, običajno na vetrobranskem steklu ali strehi. Če uporabljate ločen sistem GPS, na primer pametni telefon ali napravo IoT, zagotovite, da ima antena, vgrajena v sistem GPS ali telefon, neoviran pogled na nebo, na primer tako, da napravo namestite na vetrobransko steklo.

![Če poznamo razdaljo od senzorja do več satelitov, lahko izračunamo lokacijo](../../../../../translated_images/sl/gps-satellites.04acf1148fe25fbf.webp)

Sateliti GPS krožijo okoli Zemlje in niso na stalnem mestu nad senzorjem, zato podatki o lokaciji poleg zemljepisne širine in dolžine vključujejo tudi nadmorsko višino.

Natančnost GPS-a je nekoč omejevala ameriška vojska, in sicer na približno 5 metrov. Ta omejitev je bila odpravljena leta 2000, kar je omogočilo natančnost do 30 centimetrov. Takšne natančnosti zaradi motenj signala ni vedno mogoče doseči.

✅ Če imate pametni telefon, zaženite aplikacijo za zemljevide in preverite, kako natančna je vaša lokacija. Telefon bo morda potreboval nekaj časa, da zazna več satelitov in določi natančnejšo lokacijo.

> 💁 Sateliti vsebujejo izjemno natančne atomske ure, vendar njihov čas zaostaja za 38 mikrosekundami (0,0000038 sekunde) na dan v primerjavi z atomskimi urami na Zemlji, saj se čas upočasnjuje z večanjem hitrosti, kot napovedujejo Einsteinovi teoriji posebne in splošne relativnosti – sateliti potujejo hitreje od vrtenja Zemlje. To odstopanje je bilo uporabljeno za dokazovanje napovedi posebne in splošne relativnosti, pri načrtovanju sistemov GPS pa ga je treba upoštevati. Čas na satelitu GPS dobesedno teče počasneje.

Sisteme GPS so razvile in uvedle številne države in politične povezave, med njimi ZDA, Rusija, Japonska, Indija, EU in Kitajska. Sodobni senzor GPS se lahko poveže z večino teh sistemov ter tako hitreje in natančneje določi položaj.

> 🎓 Skupine satelitov v posameznem sistemu se imenujejo konstelacije.

## Branje podatkov senzorja GPS

Večina senzorjev GPS pošilja podatke GPS prek vmesnika UART.

> ⚠️ O vmesniku UART ste se učili v [projektu 2, lekciji 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Po potrebi si oglejte to lekcijo.

S senzorjem GPS v napravi IoT lahko pridobite podatke GPS.

### Naloga – priključite senzor GPS in preberite podatke GPS

Sledite ustreznim navodilom za branje podatkov GPS z napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Enoploščni računalnik – Raspberry Pi](pi-gps-sensor.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-gps-sensor.md)

## Podatki GPS NMEA

Ko ste zagnali kodo, ste v izhodu verjetno videli nekaj, kar je bilo videti kot nesmiselna vsebina. V resnici gre za standardne podatke GPS in vse ima svoj pomen.

Tipala GPS oddajajo podatke v sporočilih NMEA po standardu NMEA 0183. NMEA je kratica za [Nacionalno združenje za pomorsko elektroniko](https://www.nmea.org), ameriško trgovinsko združenje, ki določa standard za komunikacijo med elektronskimi napravami v pomorstvu.

> 💁 Ta standard je lastniški in stane vsaj US$2,000, vendar je v javni domeni na voljo dovolj informacij o njem, da je bila večina standarda rekonstruirana in se lahko uporablja v odprtokodni in drugi nekomercialni kodi.

Ta sporočila temeljijo na besedilu. Vsako sporočilo je sestavljeno iz *stavka* ki se začne z `$` znakom, ki mu sledita 2 znaka za označevanje izvora sporočila (npr. GP za ameriški sistem GPS, GN za GLONASS, ruski sistem GPS), in 3 znaki za označevanje vrste sporočila. Preostanek sporočila sestavljajo polja, ločena z vejicami, konča pa se z znakom za novo vrstico.

Nekatere vrste sporočil, ki jih je mogoče sprejeti, so:

| Vrsta | Opis |
| ---- | ----------- |
| GGA | Podatki o določitvi položaja GPS, vključno z zemljepisno širino, dolžino in nadmorsko višino tipala GPS ter številom satelitov v vidnem polju, uporabljenih za določitev tega položaja. |
| ZDA | Trenutni datum in čas, vključno z lokalnim časovnim pasom |
| GSV | Podrobnosti o vidnih satelitih – opredeljenih kot sateliti, od katerih lahko tipalo GPS zazna signale |

> 💁 Podatki GPS vključujejo časovne žige, zato lahko naprava IoT po potrebi pridobi čas od tipala GPS, namesto da bi se zanašala na strežnik NTP ali notranjo uro realnega časa.

Sporočilo GGA vključuje trenutno lokacijo v obliki `(dd)dmm.mmmm` skupaj z enim znakom za označevanje smeri. Vrednost `d` v obliki je izražena v stopinjah, vrednost `m` pa v minutah, pri čemer so sekunde zapisane kot decimalni del minute. Na primer, 2°17'43" bi bilo zapisano kot 217.716666667 – 2 stopinji in 17.716666667 minute.

Znak za smer je lahko `N` ali `S` za zemljepisno širino, ki označuje sever ali jug, ter `E` ali `W` za zemljepisno dolžino, ki označuje vzhod ali zahod. Na primer, zemljepisna širina 2°17'43" bi imela znak za smer `N`; zemljepisna širina −2°17'43" pa bi imela znak za smer `S`.

Na primer, stavek NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Del z zemljepisno širino je `4738.538654,N`, kar se pretvori v 47.6423109 v decimalnih stopinjah. `4738.538654` je 47.6423109, smer pa je `N` (sever), zato je zemljepisna širina pozitivna.

* Del z zemljepisno dolžino je `12208.341758,W`, kar se pretvori v −122.1390293 v decimalnih stopinjah. `12208.341758` je 122.1390293°, smer pa je `W` (zahod), zato je zemljepisna dolžina negativna.

## Dekodiranje podatkov tipala GPS

Namesto uporabe neobdelanih podatkov NMEA jih je bolje dekodirati v uporabnejšo obliko. Na voljo je več odprtokodnih knjižnic, ki vam lahko pomagajo iz neobdelanih sporočil NMEA pridobiti uporabne podatke.

### Naloga – dekodiranje podatkov tipala GPS

Sledite ustreznim navodilom za dekodiranje podatkov tipala GPS z napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-gps-decode.md)

---

## 🚀 Izziv

Napišite svoj dekoder NMEA! Namesto da se pri dekodiranju stavkov NMEA zanašate na knjižnice drugih ponudnikov, ali lahko napišete svoj dekoder, ki iz stavkov NMEA pridobi zemljepisno širino in dolžino?

## Preizkus znanja po predavanju

[Preizkus znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Pregled in samostojno učenje

* Več o geodetskih koordinatah preberite na strani [Geografski koordinatni sistem na Wikipediji](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Več o začetnih poldnevnikih na drugih nebesnih telesih poleg Zemlje preberite na strani [Začetni poldnevnik na Wikipediji](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Raziščite različne sisteme GPS vlad in političnih združenj po svetu, kot so EU, Japonska, Rusija, Indija in ZDA.

## Naloga

[Raziščite druge podatke GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->