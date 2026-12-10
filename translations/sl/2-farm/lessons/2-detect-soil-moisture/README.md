# Zaznavanje vlage v tleh

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-6.3e493b60eee85adc.webp)

> Sketchnote je pripravila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta lekcija je bila izvedena v okviru serije [Projekt IoT za začetnike 2 – Digitalno kmetijstvo](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) organizacije [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Senzorji vlage v tleh in digitalno kmetijstvo](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Kviz pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Uvod

V prejšnji lekciji smo si ogledali merjenje lastnosti okolice in njeno uporabo za napovedovanje rasti rastlin. Temperaturo je mogoče nadzorovati, vendar je to drago, saj zahteva nadzorovana okolja. Najlažje je pri rastlinah nadzorovati vodo – nekaj, za kar skrbimo vsak dan, bodisi z obsežnimi namakalnimi sistemi bodisi tako, da majhni otroci z zalivalkami zalivajo svoje vrtove.

![Otrok zaliva vrt](../../../../../translated_images/sl/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

V tej lekciji se boste naučili meriti vlago v tleh, v naslednji lekciji pa boste izvedeli, kako nadzorovati avtomatiziran namakalni sistem. Ta lekcija predstavlja tretji senzor; že ste uporabili svetlobni senzor in temperaturni senzor, v tej lekciji pa boste izvedeli tudi več o tem, kako senzorji in aktuatorji komunicirajo z napravami IoT, da boste bolje razumeli, kako lahko senzor vlage v tleh pošilja podatke napravi IoT.

V tej lekciji bomo obravnavali:

* [Vlaga v tleh](#soil-moisture)
* [Kako senzorji komunicirajo z napravami IoT](#how-sensors-communicate-with-iot-devices)
* [Merjenje ravni vlage v tleh](#measure-the-moisture-levels-in-soil)
* [Umerjanje senzorja](#sensor-calibration)

## Vlaga v tleh

Rastline za rast potrebujejo vodo. Vodo absorbirajo po vsej rastlini, večino pa je vsrka koreninski sistem. Rastlina vodo uporablja za tri stvari:

* [Fotosinteza](https://wikipedia.org/wiki/Photosynthesis) - rastline s pomočjo vode, ogljikovega dioksida in svetlobe sprožijo kemično reakcijo, pri kateri nastaneta ogljikovi hidrati in kisik.
* [Transpiracija](https://wikipedia.org/wiki/Transpiration) - rastline vodo uporabljajo za difuzijo ogljikovega dioksida iz zraka v rastlino skozi pore v listih. Ta proces po rastlini prenaša tudi hranila in jo hladi, podobno kot se ljudje potimo.
* Zgradba - rastline potrebujejo vodo tudi za ohranjanje svoje zgradbe – sestavljene so iz 90 % vode (v nasprotju z ljudmi, ki imajo le 60 % vode), ta voda pa ohranja celice čvrste. Če rastlina nima dovolj vode, oveni in nazadnje odmre.

![Voda se vsrkava skozi korenine rastline in nato prenaša po rastlini, kjer se uporablja za fotosintezo in zgradbo rastline](../../../../../translated_images/sl/transpiration.b735aa34e4372e65.webp)

✅ Raziščite: koliko vode se izgubi s transpiracijo?

Koreninski sistem pridobiva vodo iz vlage v tleh, kjer rastlina raste. Če je v tleh premalo vode, rastlina ne more vsrkati dovolj vode za rast; če je je preveč, korenine ne morejo vsrkati dovolj kisika, ki ga potrebujejo za delovanje. Zaradi tega korenine odmrejo, rastlina pa ne more pridobiti dovolj hranil za preživetje.

Za čim boljšo rast rastlin morajo biti tla ne presuha in ne premokra. Naprave IoT lahko pri tem pomagajo z merjenjem vlage v tleh, kar kmetom omogoča zalivanje le po potrebi.

### Načini merjenja vlage v tleh

Za merjenje vlage v tleh lahko uporabite različne vrste senzorjev:

* Uporovni - uporovni senzor ima 2 sondi, ki ju vstavimo v tla. Električni tok pošljemo v eno sondo, druga pa ga sprejme. Senzor nato izmeri upornost tal – meri, za koliko se tok zmanjša na drugi sondi. Voda je dober prevodnik elektrike, zato je upornost manjša, čim več vode je v tleh.

    ![Uporovni senzor vlage v tleh](../../../../../translated_images/sl/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Uporovni senzor vlage v tleh lahko izdelate iz dveh kosov kovine, na primer žebljev, ki sta med seboj oddaljena nekaj centimetrov, upornost med njima pa izmerite z multimetrom.

* Kapacitivni - kapacitivni senzor vlage meri količino električnega naboja, ki se lahko shrani med pozitivno in negativno električno ploščico, oziroma [kapacitivnost](https://wikipedia.org/wiki/Capacitance). Kapacitivnost tal se spreminja z ravnjo vlage, to pa je mogoče pretvoriti v napetost, ki jo lahko izmeri naprava IoT. Bolj ko so tla mokra, nižja je izhodna napetost.

    ![Kapacitivni senzor vlage v tleh](../../../../../translated_images/sl/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Oba sta analogna senzorja, ki vračata napetost za prikaz vlage v tleh. Kako torej ta napetost pride do vaše kode? Preden nadaljujemo s temi senzorji, si oglejmo, kako senzorji in aktuatorji komunicirajo z napravami IoT.

## Kako senzorji komunicirajo z napravami IoT

V teh lekcijah ste se do zdaj naučili o številnih senzorjih in aktuatorjih, ki so komunicirali z vašim razvojnim kompletom IoT, če ste izvajali laboratorijske vaje s fizično strojno opremo. Kako pa ta komunikacija deluje? Kako meritev upornosti senzorja vlage v tleh postane število, ki ga lahko uporabite v kodi?

Za komunikacijo z večino senzorjev in aktuatorjev potrebujete nekaj strojne opreme in komunikacijski protokol – to je natančno določen način pošiljanja in prejemanja podatkov. Za primer vzemimo kapacitivni senzor vlage v tleh:

* Kako je ta senzor povezan z napravo IoT?
* Če meri napetost, ki je analogni signal, bo potreboval ADC za ustvarjanje digitalne predstavitve vrednosti, ta vrednost pa se pošlje kot izmenična napetost, ki prenaša 0 in 1 – kako dolgo pa se pošilja vsak bit?
* Če senzor vrne digitalno vrednost, je to tok ničel in enic; kako dolgo se znova pošilja vsak bit?
* Če je napetost visoka 0,1 s, ali to pomeni en bit z vrednostjo 1, dva zaporedna bita z vrednostjo 1 ali deset?
* Kje se začne število? Ali je `00001101` 25 ali pa je prvih 5 bitov konec prejšnje vrednosti?

Strojna oprema zagotavlja fizično povezavo, po kateri se pošiljajo podatki, različni komunikacijski protokoli pa skrbijo, da so podatki poslani ali prejeti na pravilen način, tako da jih je mogoče interpretirati.

### Vhodno-izhodni priključki za splošno rabo (GPIO)

GPIO je nabor priključkov, s katerimi lahko strojno opremo povežete z napravo IoT; pogosto so na voljo v razvojnih kompletih IoT, kot sta Raspberry Pi ali Wio Terminal. Prek priključkov GPIO lahko uporabljate različne komunikacijske protokole, ki jih obravnavamo v tem razdelku. Nekateri priključki GPIO zagotavljajo napetost, običajno 3.3V ali 5V, nekateri so ozemljeni, druge pa je mogoče programsko nastaviti tako, da pošiljajo napetost (izhod) ali jo sprejemajo (vhod).

> 💁 Električni tokokrog mora biti prek uporabljene vezave povezan z ozemljitvijo. Napetost si lahko predstavljate kot pozitivni priključek (+ve) baterije, ozemljitev pa kot negativni priključek (-ve).

Priključke GPIO lahko neposredno uporabljate z nekaterimi digitalnimi senzorji in aktuatorji, kadar vas zanimajo samo vrednosti vklopa ali izklopa – vklop imenujemo visoko stanje, izklop pa nizko stanje. Nekaj primerov:

* Gumb. Gumb lahko povežete med priključek 5V in priključek, nastavljen kot vhod. Ko pritisnete gumb, sklene tokokrog med priključkom 5V, gumbom in vhodnim priključkom. V kodi lahko preberete napetost na vhodnem priključku; če je visoka (5V), je gumb pritisnjen, če je nizka (0v), pa ni pritisnjen. Ne pozabite, da se dejanska napetost ne odčita; namesto tega dobite digitalni signal 1 ali 0, odvisno od tega, ali je napetost nad pragom ali ne.

    ![Gumb prejema 5 voltov. Ko ni pritisnjen, vrne 0 voltov oziroma 0; ko je pritisnjen, vrne 5 voltov oziroma 1](../../../../../translated_images/sl/button-with-digital.3749edea8eb885af.webp)

* LED. LED lahko povežete med izhodni in ozemljitveni priključek (uporabite upor, sicer bo LED pregorela). V kodi lahko izhodni priključek nastavite na visoko stanje; pošiljal bo 3.3V in sklenil tokokrog od priključka 3.3V prek LED do ozemljitvenega priključka. LED bo zasvetila.

    ![LED prejme signal 0 (3.3V), zaradi česar zasveti. Če prejme signal 0 (0v), LED ne sveti.](../../../../../translated_images/sl/led-digital-control.13b9be14077ea49f.webp)

Pri naprednejših senzorjih lahko prek priključkov GPIO neposredno pošiljate in prejemate digitalne podatke z digitalnimi senzorji in aktuatorji ali pa za komunikacijo z analognimi senzorji in aktuatorji uporabite krmilne plošče z ADC-ji in DAC-ji.

> 💁 Če za te laboratorijske vaje uporabljate Raspberry Pi, ima Grove Base Hat strojno opremo za pretvorbo signalov analognih senzorjev v digitalne signale, ki se pošiljajo prek GPIO.

✅ Če ima vaša naprava IoT priključke GPIO, jih poiščite in poiščite diagram, ki prikazuje, kateri priključki so za napetost, kateri za ozemljitev in kateri so programirljivi.

### Analogni priključki

Nekatere naprave, na primer naprave Arduino, imajo analogne priključke. Ti so podobni priključkom GPIO, vendar namesto podpore samo za digitalni signal vsebujejo ADC, ki pretvarja razpone napetosti v številske vrednosti. Običajno ima ADC 10-bitno ločljivost, kar pomeni, da napetosti pretvori v vrednosti od 0 do 1,023.

Če senzor na primer na plošči z napetostjo 3.3V vrne 3.3V, bo vrnjena vrednost 1,023. Če je vrnjena napetost 1.65v, bo vrnjena vrednost 511.

![Senzor vlage v tleh pošlje 3.3V in vrne 1.65v oziroma odčitek 511](../../../../../translated_images/sl/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 V 3. lekciji o nočni lučki je svetlobni senzor vrnil vrednost od 0 do 1,023. Če uporabljate Wio Terminal, je bil senzor povezan z analognim priključkom. Če uporabljate Raspberry Pi, je bil senzor povezan z analognim priključkom na osnovni plošči, ki ima vgrajen ADC za komunikacijo prek priključkov GPIO. Navidezna naprava je bila nastavljena tako, da pošilja vrednost od 0 do 1,023 in tako posnema analogni priključek.

Senzorji vlage v tleh temeljijo na napetosti, zato uporabljajo analogne priključke in podajajo vrednosti od 0 do 1,023.

### Interintegrirano vezje  (I<sup>2</sup>C)

I<sup>2</sup>C, izgovorjeno *I-squared-C*, je protokol z več krmilniki in več perifernimi napravami; vsaka povezana naprava lahko deluje kot krmilnik ali periferna naprava in komunicira prek vodila I<sup>2</sup>C (ime za komunikacijski sistem za prenos podatkov). Podatki se pošiljajo v naslovljenih paketih, vsak paket pa vsebuje naslov povezane naprave, ki ji je namenjen.

> 💁 Ta model so včasih imenovali master/slave, vendar se ta izraz opušča zaradi povezave s suženjstvom. [Združenje za odprto strojno opremo je sprejelo izraza controller/peripheral](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), vendar boste morda še vedno naleteli na omembe stare terminologije.

Naprave imajo naslov, ki se uporablja, ko se povežejo z vodilom I<sup>2</sup>C, in je običajno v napravi trdo kodiran. Vsaka vrsta senzorja Grove proizvajalca Seeed ima na primer enak naslov, zato imajo vsi svetlobni senzorji enak naslov, vsi gumbi pa imajo enak naslov, ki se razlikuje od naslova svetlobnega senzorja. Nekatere naprave omogočajo spreminjanje naslova s spremembo nastavitve mostičkov ali spajkanjem priključkov.

Vodilo I<sup>2</sup>C sestavljata 2 glavni žici in 2 napajalni žici:

| Žica | Ime | Opis |
| ---- | --------- | ----------- |
| SDA | Zaporedni podatki | Ta žica se uporablja za pošiljanje podatkov med napravami. |
| SCL | Zaporedna ura | Ta žica pošilja urni signal s hitrostjo, ki jo nastavi krmilnik. |
| VCC | Skupni napajalni priključek | Napajanje naprav. Povezan je z žicama SDA in SCL ter zagotavlja njuno napajanje prek dvižnega upora, ki izklopi signal, kadar nobena naprava ne deluje kot krmilnik. |
| GND | Ozemljitev | Zagotavlja skupno ozemljitev električnega tokokroga. |

![Vodilo I2C s 3 napravami, povezanimi z žicama SDA in SCL, ki si delijo skupno ozemljitveno žico](../../../../../translated_images/sl/i2c.83da845dde02256b.webp)

Za pošiljanje podatkov ena naprava odda začetni pogoj, s katerim pokaže, da je pripravljena na pošiljanje podatkov. Nato postane krmilnik. Krmilnik pošlje naslov naprave, s katero želi komunicirati, in določi, ali želi podatke brati ali pisati. Ko so podatki poslani, krmilnik odda končni pogoj, ki sporoča, da je končal. Nato lahko krmilnik postane druga naprava ter pošlje ali prejme podatke.

Hitrost vodila I<sup>2</sup>C je omejena; na voljo so 3 načini, ki delujejo pri določenih hitrostih. Najhitrejši je način visoke hitrosti z največjo hitrostjo 3.4Mbps (megabitov na sekundo), vendar to hitrost podpira zelo malo naprav. Raspberry Pi je na primer omejen na hitri način s hitrostjo 400Kbps (kilobitov na sekundo). Standardni način deluje pri 100Kbps.

> 💁 Če kot strojno opremo IoT uporabljate Raspberry Pi z razširitveno ploščo Grove Base hat, boste na plošči videli več vtičnic I<sup>2</sup>C, ki jih lahko uporabite za komunikacijo s senzorji I<sup>2</sup>C. Analogni senzorji Grove prav tako uporabljajo I<sup>2</sup>C z ADC-jem za pošiljanje analognih vrednosti kot digitalnih podatkov, zato je svetlobni senzor, ki ste ga uporabili, simuliral analogni pin, vrednost pa je bila poslana prek I<sup>2</sup>C, saj Raspberry Pi podpira samo digitalne pine.

### Univerzalni asinhroni sprejemnik-oddajnik (UART)

UART vključuje fizično vezje, ki dvema napravama omogoča komunikacijo. Vsaka naprava ima 2 komunikacijska pina – oddajni (Tx) in sprejemni (Rx), pri čemer je pin Tx prve naprave povezan s pinom Rx druge naprave, pin Tx druge naprave pa s pinom Rx prve naprave. To omogoča pošiljanje podatkov v obe smeri.

* Naprava 1 oddaja podatke prek svojega pina Tx, naprava 2 pa jih sprejema prek svojega pina Rx
* Naprava 1 sprejema podatke prek svojega pina Rx, ki jih naprava 2 oddaja prek svojega pina Tx

![UART s pinom Tx na enem čipu, povezanim s pinom Rx na drugem, in obratno](../../../../../translated_images/sl/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Podatki se pošiljajo po en bit naenkrat, kar imenujemo *zaporedna* komunikacija. Večina operacijskih sistemov in mikrokontrolerjev ima *zaporedna vrata*, torej priključke, ki lahko pošiljajo in sprejemajo zaporedne podatke ter so na voljo vaši kodi.

Naprave UART imajo [hitrost prenosa v baudih](https://wikipedia.org/wiki/Symbol_rate) (znano tudi kot hitrost simbolov), ki predstavlja hitrost pošiljanja in prejemanja podatkov v bitih na sekundo. Običajna hitrost prenosa je 9.600, kar pomeni, da se vsako sekundo pošlje 9.600 bitov (0 in 1) podatkov.

UART uporablja začetne in končne bite – pošlje začetni bit, ki označuje, da bo poslan bajt (8 bitov) podatkov, nato pa po pošiljanju 8 bitov še končni bit.

Hitrost UART je odvisna od strojne opreme, vendar tudi najhitrejše izvedbe ne presegajo 6,5 Mbps (megabitov na sekundo oziroma milijonov bitov, 0 ali 1, poslanih na sekundo).

UART lahko uporabljate prek pinov GPIO – en pin lahko nastavite kot Tx, drugega pa kot Rx, nato pa ju povežete z drugo napravo.

> 💁 Če kot strojno opremo IoT uporabljate Raspberry Pi z razširitveno ploščo Grove Base hat, boste na plošči videli vtičnico UART, ki jo lahko uporabite za komunikacijo s senzorji, ki uporabljajo protokol UART.

### Zaporedni periferni vmesnik (SPI)

SPI je zasnovan za komunikacijo na kratkih razdaljah, na primer za komunikacijo mikrokontrolerja s pomnilniško napravo, kot je bliskovni pomnilnik. Temelji na modelu krmilnik/periferna naprava, pri katerem en krmilnik (običajno procesor naprave IoT) komunicira z več perifernimi napravami. Krmilnik nadzoruje vse tako, da izbere periferno napravo ter pošlje ali zahteva podatke.

> 💁 Tako kot pri I<sup>2</sup>C so izrazi krmilnik in periferna naprava novejše spremembe, zato lahko še vedno naletite na starejše izraze.

Krmilniki SPI uporabljajo 3 žice in dodatno žico za vsako periferno napravo. Periferne naprave uporabljajo 4 žice. Te žice so:

| Žica | Ime | Opis |
| ---- | --------- | ----------- |
| COPI | Izhod krmilnika, vhod periferne naprave | Ta žica pošilja podatke od krmilnika do periferne naprave. |
| CIPO | Vhod krmilnika, izhod periferne naprave | Ta žica pošilja podatke od periferne naprave do krmilnika. |
| SCLK | Zaporedna ura | Ta žica pošilja urni signal s hitrostjo, ki jo določi krmilnik. |
| CS   | Izbira čipa | Krmilnik ima več žic, po eno za vsako periferno napravo, vsaka žica pa je povezana z žico CS ustrezne periferne naprave. |

![SPI z enim krmilnikom in dvema perifernima napravama](../../../../../translated_images/sl/spi.297431d6f98b386b.webp)

Žica CS se uporablja za aktiviranje ene periferne naprave naenkrat, komunikacija pa poteka prek žic COPI in CIPO. Ko mora krmilnik zamenjati periferno napravo, deaktivira žico CS, povezano s trenutno aktivno periferno napravo, nato pa aktivira žico, povezano s periferno napravo, s katero želi komunicirati naslednjo.

SPI je *polno dupleksni*, kar pomeni, da lahko krmilnik prek žic COPI in CIPO istočasno pošilja podatke isti periferni napravi in jih od nje prejema. SPI uporablja urni signal na žici SCLK za sinhronizacijo naprav, zato v nasprotju z neposrednim pošiljanjem prek UART ne potrebuje začetnih in končnih bitov.

Za SPI ni določenih omejitev hitrosti, zato lahko izvedbe pogosto prenašajo več megabajtov podatkov na sekundo.

Razvojni kompleti IoT pogosto podpirajo SPI prek nekaterih pinov GPIO. Na primer, pri Raspberry Pi lahko za SPI uporabite pine GPIO 19, 21, 23, 24 in 26.

### Brezžična komunikacija

Nekateri senzorji lahko komunicirajo prek standardnih brezžičnih protokolov, kot so Bluetooth (predvsem Bluetooth Low Energy oziroma BLE), LoRaWAN (omrežni protokol z nizko porabo energije za **Lo**ng **Ra**nge oziroma velike razdalje) ali WiFi. Ti omogočajo uporabo oddaljenih senzorjev, ki niso fizično povezani z napravo IoT.

Tak primer so komercialni senzorji vlažnosti tal. Ti merijo vlažnost tal na polju, nato pa podatke pošljejo prek LoRaWan do zvezdiščne naprave, ki jih obdela ali pošlje prek interneta. Tako je lahko senzor oddaljen od naprave IoT, ki upravlja podatke, s čimer se zmanjšata poraba energije in potreba po velikih omrežjih WiFi ali dolgih kablih.

BLE je priljubljen pri naprednih senzorjih, kot so fitnes sledilniki, ki se nosijo na zapestju. Ti združujejo več senzorjev in podatke pošiljajo napravi IoT v obliki vašega telefona prek BLE.

✅ Ali imate pri sebi, doma ali v šoli kakšne senzorje Bluetooth? Mednje lahko spadajo temperaturni senzorji, senzorji prisotnosti, sledilniki naprav in fitnes naprave.

Eden od priljubljenih načinov povezovanja komercialnih naprav je Zigbee. Zigbee uporablja WiFi za vzpostavljanje prepletenih omrežij med napravami, pri čemer se vsaka naprava poveže s čim več bližnjimi napravami in tako ustvari veliko povezav, podobnih pajkovi mreži. Ko želi naprava poslati sporočilo v internet, ga lahko pošlje najbližjim napravam, ki ga nato posredujejo drugim bližnjim napravam in tako naprej, dokler ne doseže koordinatorja, ki ga lahko pošlje v internet.

> 🐝 Ime Zigbee se nanaša na zibajoči ples medonosnih čebel po njihovi vrnitvi v panj.

## Merjenje vlažnosti tal

Vlažnost tal lahko merite s senzorjem vlažnosti tal, napravo IoT in sobno rastlino ali bližnjim kosom zemlje.

### Naloga - izmerite vlažnost tal

Sledite ustreznim navodilom za merjenje vlažnosti tal z napravo IoT:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Enoploščni računalnik - Raspberry Pi](pi-soil-moisture.md)
* [Enoploščni računalnik - navidezna naprava](virtual-device-soil-moisture.md)

## Umerjanje senzorjev

Senzorji temeljijo na merjenju električnih lastnosti, kot sta upornost ali kapacitivnost.

> 🎓 Upornost, merjena v ohmih (Ω), pove, kolikšno nasprotovanje povzroča tok, ki teče skozi nekaj. Ko na material priključimo napetost, je količina toka, ki teče skozenj, odvisna od upornosti materiala. Več lahko preberete na [strani Wikipedije o električni upornosti](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapacitivnost, merjena v faradih (F), je zmožnost komponente ali vezja, da zbira in shranjuje električno energijo. Več o kapacitivnosti lahko preberete na [strani Wikipedije o kapacitivnosti](https://wikipedia.org/wiki/Capacitance).

Te meritve niso vedno uporabne – predstavljajte si temperaturni senzor, ki bi vam podal meritev 22,5 kΩ! Izmerjeno vrednost je treba namesto tega pretvoriti v uporabno enoto z umerjanjem, torej s povezovanjem izmerjenih vrednosti z merjeno količino, da lahko nove meritve pretvorimo v ustrezno enoto.

Nekateri senzorji so že tovarniško umerjeni. Temperaturni senzor, ki ste ga na primer uporabili v prejšnji lekciji, je bil že umerjen tako, da lahko poda temperaturo v °C. V tovarni bi prvi izdelani senzor izpostavili različnim znanim temperaturam in izmerili upornost. To bi nato uporabili za pripravo izračuna, s katerim bi lahko iz izmerjene vrednosti v Ω (enoti za upornost) pretvorili vrednost v °C.

> 💁 Formula za izračun upornosti iz temperature se imenuje [Steinhart-Hartova enačba](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Umerjanje senzorja vlažnosti tal

Vlažnost tal merimo z gravimetrično ali volumetrično vsebnostjo vode.

* Gravimetrična vsebnost je masa vode v enoti mase izmerjenih tal, izražena kot število kilogramov vode na kilogram suhih tal
* Volumetrična vsebnost je prostornina vode v enoti prostornine izmerjenih tal, izražena kot število kubičnih metrov vode na kubični meter suhih tal

> 🇺🇸 Američani lahko zaradi doslednosti enot te vrednosti merijo v funtih namesto kilogramih ali v kubičnih čevljih namesto kubičnih metrih.

Senzorji vlažnosti tal merijo električno upornost ali kapacitivnost – ti lastnosti se ne spreminjata samo glede na vlažnost tal, temveč tudi glede na vrsto tal, saj lahko njihove sestavine spremenijo njihove električne značilnosti. V idealnem primeru bi bilo treba senzorje umeriti, kar pomeni, da odčitke senzorja primerjamo z meritvami, pridobljenimi z bolj znanstvenim pristopom. Laboratorij lahko na primer izračuna gravimetrično vlažnost tal z uporabo vzorcev določene njive, odvzetih nekajkrat na leto, te vrednosti pa uporabi za umerjanje senzorja in povezovanje odčitka senzorja z gravimetrično vlažnostjo tal.

![Graf napetosti glede na vsebnost vlage v tleh](../../../../../translated_images/sl/soil-moisture-to-voltage.df86d80cda158700.webp)

Zgornji graf prikazuje, kako umeriti senzor. Napetost se izmeri za vzorec tal, ki se nato izmeri v laboratoriju s primerjavo mokre in suhe mase (z merjenjem mokre mase, sušenjem v pečici in nato merjenjem suhe mase). Ko zberemo nekaj odčitkov, jih lahko prikažemo na grafu in skozi točke vrišemo premico. To premico lahko nato uporabimo za pretvorbo odčitkov senzorja vlažnosti tal, ki jih pridobi naprava IoT, v dejanske meritve vlažnosti tal.

💁 Pri uporovnih senzorjih vlažnosti tal se napetost povečuje z večanjem vlažnosti tal. Pri kapacitivnih senzorjih vlažnosti tal se napetost z večanjem vlažnosti tal zmanjšuje, zato bi se grafa teh senzorjev spuščala navzdol, ne navzgor.

![Vrednost vlažnosti tal, interpolirana iz grafa](../../../../../translated_images/sl/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Zgornji graf prikazuje odčitek napetosti senzorja vlažnosti tal. Če sledimo tej vrednosti do premice na grafu, lahko izračunamo dejansko vlažnost tal.

Ta pristop pomeni, da mora kmet za njivo pridobiti le nekaj laboratorijskih meritev, nato pa lahko za merjenje vlažnosti tal uporablja naprave IoT, kar močno skrajša čas, potreben za meritve.

---

## 🚀 Izziv

Uporovni in kapacitivni senzorji vlažnosti tal se v marsičem razlikujejo. Katere so te razlike in kateri tip (če sploh kateri) je za kmeta najbolj primeren? Ali se odgovor razlikuje med državami v razvoju in razvitimi državami?

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Ponovitev in samostojno učenje

Preberite več o strojni opremi in protokolih, ki jih uporabljajo senzorji in aktuatorji:

* [Stran GPIO na Wikipediji](https://wikipedia.org/wiki/General-purpose_input/output)
* [Stran UART na Wikipediji](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Stran SPI na Wikipediji](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Stran I<sup>2</sup>C na Wikipediji](https://wikipedia.org/wiki/I²C)
* [Stran Zigbee na Wikipediji](https://wikipedia.org/wiki/Zigbee)

## Naloga

[Umerite svoj senzor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->