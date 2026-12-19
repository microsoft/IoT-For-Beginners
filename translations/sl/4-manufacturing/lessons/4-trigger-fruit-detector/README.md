# Zaznavanje kakovosti sadja s senzorjem

![Sketchnote s pregledom te lekcije](../../../../../translated_images/sl/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Uvod

Aplikacija IoT ni le ena naprava, ki zajema podatke in jih pošilja v oblak; pogosteje gre za več naprav, ki skupaj zajemajo podatke iz fizičnega sveta s senzorji, se na podlagi teh podatkov odločajo ter z aktuatorji ali vizualizacijami vplivajo na fizični svet.

V tej lekciji boste izvedeli več o zasnovi kompleksnih aplikacij IoT, ki vključujejo več senzorjev in več storitev v oblaku za analizo in shranjevanje podatkov ter prikaz odziva prek aktuatorja. Naučili se boste zasnovati prototip sistema za nadzor kakovosti sadja, vključno z uporabo senzorjev bližine za sprožitev aplikacije IoT in z zasnovo arhitekture tega prototipa.

V tej lekciji bomo obravnavali:

* [Zasnovo kompleksnih aplikacij IoT](#architect-complex-iot-applications)
* [Zasnovo sistema za nadzor kakovosti sadja](#design-a-fruit-quality-control-system)
* [Sprožitev preverjanja kakovosti sadja s senzorjem](#trigger-fruit-quality-checking-from-a-sensor)
* [Podatke, ki jih uporablja detektor kakovosti sadja](#data-used-for-a-fruit-quality-detector)
* [Uporabo razvijalskih naprav za simulacijo več naprav IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Prehod v produkcijo](#moving-to-production)

> 🗑 To je zadnja lekcija v tem projektu, zato po zaključku te lekcije in naloge ne pozabite počistiti svojih storitev v oblaku. Te storitve boste potrebovali za dokončanje naloge, zato jo najprej dokončajte.
>
> Po potrebi si oglejte [vodnik za čiščenje projekta](../../../clean-up.md) z navodili za to.

## Zasnova kompleksnih aplikacij IoT

Aplikacije IoT so sestavljene iz številnih komponent. Mednje spadajo različne naprave in različne internetne storitve.

Aplikacije IoT je mogoče opisati kot *stvari* (naprave) ki pošiljajo podatke in ustvarjajo *vpoglede*. Ti *vpogledi* ustvarjajo *dejanja* za izboljšanje poslovanja ali procesov. Primer je motor (stvar) ki pošilja temperaturne podatke. Ti podatki se uporabljajo za oceno, ali motor deluje po pričakovanjih (vpogled). Ta vpogled se uporablja za proaktivno določanje prednosti vzdrževalnih opravil za motor (dejanje).

* Različne stvari zbirajo različne podatke.
* Storitve IoT iz teh podatkov pridobivajo vpoglede, včasih pa jih dopolnjujejo s podatki iz dodatnih virov.
* Ti vpogledi usmerjajo dejanja, med drugim upravljanje aktuatorjev v napravah ali vizualizacijo podatkov.

### Referenčna arhitektura IoT

![Referenčna arhitektura IoT](../../../../../translated_images/sl/iot-reference-architecture.2278b98b55c6d4e8.webp)

Zgornji diagram prikazuje referenčno arhitekturo IoT.

> 🎓 *Referenčna arhitektura* je vzorčna arhitektura, ki vam lahko služi kot referenca pri zasnovi novih sistemov. V tem primeru lahko pri gradnji novega sistema IoT sledite referenčni arhitekturi in po potrebi zamenjate naprave in storitve s svojimi.

* **Naprave** so naprave, ki zbirajo podatke s senzorjev, morda pa za njihovo interpretacijo uporabljajo tudi robne storitve, kot so klasifikatorji slik za interpretacijo slikovnih podatkov. Podatki iz naprav se pošljejo v storitev IoT.
* **Vpogledi** izvirajo iz aplikacij brez strežnika ali iz analitike shranjenih podatkov.
* **Dejanja** so lahko ukazi, poslani napravam, ali vizualizacija podatkov, ki ljudem omogoča sprejemanje odločitev.

![Referenčna arhitektura IoT](../../../../../translated_images/sl/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Zgornji diagram prikazuje nekatere komponente in storitve, ki smo jih obravnavali v teh lekcijah, ter njihovo povezavo v referenčni arhitekturi IoT.

* **Naprave** – napisali ste kodo za napravo, ki zajema podatke s senzorjev, in analizirali slike s storitvijo Custom Vision, ki deluje tako v oblaku kot na robni napravi. Ti podatki so bili poslani v IoT Hub.
* **Vpogledi** – uporabili ste Azure Functions za odziv na sporočila, poslana v IoT Hub, in shranili podatke za poznejšo analizo v Azure Storage.
* **Dejanja** – upravljali ste aktuatorje na podlagi odločitev, sprejetih v oblaku, in ukazov, poslanih napravam, ter vizualizirali podatke z uporabo Azure Maps.


✅ Razmislite o drugih napravah IoT, ki ste jih uporabljali, na primer o pametnih gospodinjskih aparatih. Katere stvari, vpogledi in dejanja so povezani s to napravo in njeno programsko opremo?

Ta vzorec je mogoče po potrebi razširiti ali zmanjšati z dodajanjem naprav in storitev.

### Podatki in varnost

Ko določate arhitekturo svojega sistema, morate ves čas upoštevati podatke in varnost.

* Katere podatke vaša naprava pošilja in prejema?
* Kako je treba te podatke zavarovati in zaščititi?
* Kako je treba nadzorovati dostop do naprave in storitve v oblaku?

✅ Razmislite o varnosti podatkov vseh naprav IoT, ki jih imate. Koliko teh podatkov je osebnih in bi jih bilo treba ohraniti zasebne, tako med prenosom kot med shranjevanjem? Katerih podatkov ne bi smeli shranjevati?

## Zasnova sistema za nadzor kakovosti sadja

Zdaj uporabimo zamisel o stvareh, vpogledih in dejanjih pri našem detektorju kakovosti sadja ter zasnujmo obsežnejšo aplikacijo od začetka do konca.

Predstavljajte si, da morate izdelati detektor kakovosti sadja za uporabo v predelovalnem obratu. Sadje potuje po tekočem traku, kjer zaposleni trenutno porabljajo čas za ročno pregledovanje sadja in odstranjevanje nezrelih sadežev, ko prispejo. Lastnik obrata želi zaradi znižanja stroškov vzpostaviti avtomatiziran sistem.

✅ Eden od trendov ob razmahu IoT (in tehnologije na splošno) je, da stroje nadomeščajo ročna delovna mesta. Raziščite: Koliko delovnih mest naj bi po ocenah izginilo zaradi IoT? Koliko novih delovnih mest bo nastalo pri izdelavi naprav IoT?

Zgraditi morate sistem, ki zazna sadje, ko prispe na tekočem traku, ga fotografira in preveri z modelom umetne inteligence, ki deluje na robni napravi. Rezultati se nato pošljejo v oblak, kjer se shranijo, če pa je sadje nezrelo, se pošlje obvestilo, da ga je mogoče odstraniti.

|   |   |
| - | - |
| **Naprave** | Detektor za zaznavanje sadja na tekočem traku<br>Kamera za fotografiranje in razvrščanje sadja<br>Robna naprava, na kateri deluje klasifikator<br>Naprava za obveščanje o nezrelem sadju |
| **Vpogledi** | Odločitev o preverjanju zrelosti sadja<br>Shranjevanje rezultatov razvrščanja glede na zrelost<br>Ugotavljanje, ali je treba opozoriti na nezrelo sadje |
| **Dejanja** | Pošiljanje ukaza napravi, naj fotografira sadje in ga preveri s klasifikatorjem slik<br>Pošiljanje ukaza napravi, naj opozori, da je sadje nezrelo |

### Izdelava prototipa aplikacije

![Referenčna arhitektura IoT za preverjanje kakovosti sadja](../../../../../translated_images/sl/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Zgornji diagram prikazuje referenčno arhitekturo te prototipne aplikacije.

* Naprava IoT s senzorjem bližine zazna prihod sadja. V oblak pošlje sporočilo, da je bilo zaznano sadje.
* Aplikacija brez strežnika v oblaku pošlje ukaz drugi napravi, naj fotografira in razvrsti sliko.
* Naprava IoT s kamero posname fotografijo in jo pošlje klasifikatorju slik, ki deluje na robni napravi. Rezultati se nato pošljejo v oblak.
* Aplikacija brez strežnika v oblaku shrani te podatke za poznejšo analizo, s katero ugotovimo, kolikšen delež sadja je nezrel. Če je sadje nezrelo, pošlje ukaz drugi napravi IoT, naj z diodo LED opozori delavce v tovarni, da je sadje nezrelo.

> 💁 Celotno aplikacijo IoT bi bilo mogoče izvesti na eni sami napravi, v katero bi bila vgrajena vsa logika za začetek razvrščanja slik in upravljanje diode LED. IoT Hub bi lahko uporabljali samo za spremljanje števila zaznanih nezrelih sadežev in konfiguriranje naprave. V tej lekciji je aplikacija razširjena, da prikaže koncepte za obsežne aplikacije IoT.

V prototipu boste vse to izvedli na eni sami napravi. Če uporabljate mikrokrmilnik, boste za izvajanje klasifikatorja slik uporabili ločeno robno napravo. Večino potrebnih stvari za izdelavo tega sistema ste se že naučili.

## Sprožitev preverjanja kakovosti sadja s senzorjem

Naprava IoT potrebuje nekakšen sprožilec, ki označuje, kdaj je sadje pripravljeno za razvrščanje. Eden od načinov je merjenje razdalje do senzorja, da ugotovimo, kdaj je sadje na ustreznem mestu na tekočem traku.

![Senzorji bližine pošiljajo laserske žarke proti predmetom, kot so banane, in merijo, koliko časa traja, da se žarek odbije nazaj](../../../../../translated_images/sl/proximity-sensor.f5cd752c77fb62fe.webp)

S senzorji bližine lahko merimo razdaljo od senzorja do predmeta. Običajno oddajajo žarek elektromagnetnega sevanja, na primer laserski žarek ali infrardečo svetlobo, nato pa zaznajo sevanje, ki se odbije od predmeta. Čas med oddajo laserskega žarka in njegovim odbojem je mogoče uporabiti za izračun razdalje do senzorja.

> 💁 Verjetno ste že uporabljali senzorje bližine, ne da bi se tega zavedali. Večina pametnih telefonov izklopi zaslon, ko jih prislonite k ušesu, da ne bi po nesreči končali klica z ušesno mečico. To deluje s senzorjem bližine, ki med klicem zazna predmet blizu zaslona in onemogoči upravljanje na dotik, dokler telefon ni dovolj oddaljen.

### Naloga – sprožitev zaznavanja kakovosti sadja s senzorjem razdalje

Sledite ustreznim navodilom za uporabo senzorja bližine za zaznavanje predmeta z napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Enoploščni računalnik – Raspberry Pi](pi-proximity.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-proximity.md)

## Podatki, ki jih uporablja detektor kakovosti sadja

Prototipni detektor sadja vsebuje več komponent, ki med seboj komunicirajo.

![Komponente, ki med seboj komunicirajo](../../../../../translated_images/sl/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Senzor bližine meri razdaljo do kosa sadja in jo pošlje v IoT Hub
* Ukaz za upravljanje kamere, ki ga IoT Hub pošlje napravi s kamero
* Rezultati razvrščanja slike, poslani v IoT Hub
* Ukaz za upravljanje diode LED, ki opozori na nezrelo sadje; IoT Hub ga pošlje napravi z diodo LED

Dobro je, da strukturo teh sporočil določite vnaprej, preden začnete graditi aplikacijo.

> 💁 Skoraj vsak izkušen razvijalec je v svoji karieri kdaj porabil ure, dneve ali celo tedne za iskanje napak, ki so nastale zaradi razlik med poslanimi in pričakovanimi podatki.

Če na primer pošiljate podatke o temperaturi, kako bi določili JSON? Lahko bi imeli polje z imenom `temperature`ali pa uporabite splošno uveljavljeno kratico `temp`.

```json
{
    "temperature": 20.7
}
```

v primerjavi z:

```json
{
    "temp": 20.7
}
```

Upoštevati morate tudi merske enote – je temperatura podana v °C ali °F? Če temperaturo merite z napravo za široko potrošnjo in uporabnik spremeni prikazane enote, morate poskrbeti, da bodo enote, poslane v oblak, ostale dosledne.

✅ Raziščite: Kako so težave z merskimi enotami povzročile, da je $125-milijonska sonda Mars Climate Orbiter strmoglavila?

Razmislite o podatkih, poslanih detektorju kakovosti sadja. Kako bi določili vsako sporočilo? Kje bi analizirali podatke in sprejemali odločitve o tem, katere podatke poslati?

Na primer, kako sprožiti razvrščanje slike s senzorjem bližine? Naprava IoT meri razdaljo, toda kje se sprejme odločitev? Ali naprava ugotovi, da je sadje dovolj blizu, in pošlje sporočilo, naj IoT Hub sproži razvrščanje? Ali pa pošlje meritve bližine in prepusti odločitev IoT Hubu?

Odgovor na takšna vprašanja je: odvisno. Vsak primer uporabe je drugačen, zato morate kot razvijalec IoT razumeti sistem, ki ga gradite, njegovo uporabo in podatke, ki se zaznavajo.

* Če odločitev sprejme IoT Hub, morate poslati več meritev razdalje.
* Če pošljete preveč sporočil, se povečajo stroški uporabe IoT Hub in količina pasovne širine, ki jo potrebujejo naprave IoT (zlasti v tovarni z milijoni naprav). To lahko tudi upočasni vašo napravo.
* Če odločitev sprejmete v napravi, morate zagotoviti način za konfiguriranje naprave, da lahko natančno prilagodite stroj.

## Uporaba razvijalskih naprav za simulacijo več naprav IoT

Za izdelavo prototipa boste potrebovali svoj razvojni komplet IoT, ki bo deloval kot več naprav ter pošiljal telemetrijo in se odzival na ukaze.

### Simulacija več naprav IoT na Raspberry Pi ali navidezni strojni opremi IoT

Pri uporabi enoploščnega računalnika, kot je Raspberry Pi, lahko hkrati izvajate več aplikacij. To pomeni, da lahko simulirate več naprav IoT tako, da ustvarite več aplikacij, po eno za vsako »napravo IoT«. Vsako napravo lahko na primer izvedete kot ločeno datoteko Python in jo zaženete v drugem terminalskem oknu.

> 💁 Upoštevajte, da nekatere strojne opreme ni mogoče uporabljati hkrati iz več aplikacij.

### Simulacija več naprav na mikrokrmilniku

Simuliranje več naprav z mikrokrmilniki je zahtevnejše. Za razliko od enoploščnih računalnikov ne morete hkrati izvajati več aplikacij, temveč morate v eno aplikacijo vključiti vso logiko za vse ločene naprave IoT.

Nekaj predlogov za poenostavitev tega postopka:

* Ustvarite enega ali več razredov za vsako napravo IoT – na primer razrede z imeni `DistanceSensor`, `ClassifierCamera`, `LEDController`. Vsak od njih ima lahko svoje `setup` in `loop` metode, ki jih kliče glavna `setup` in `loop` funkcije.
* Ukaze obravnavajte na enem mestu in jih po potrebi usmerite v ustrezen razred naprave.
* V glavni `loop` funkciji morate upoštevati časovne intervale za posamezne naprave. Če imate na primer en razred naprave, ki mora obdelavo izvesti vsakih 10 sekund, in drug razred, ki jo mora izvesti vsako sekundo, v glavni `loop` funkciji uporabite enosekundni premor. Vsak klic `loop` sproži ustrezno kodo za napravo, ki mora obdelavo izvesti vsako sekundo; s števcem štejte vsak cikel in obdelajte drugo napravo, ko števec doseže 10 (ter nato ponastavite števec).

## Prehod v produkcijo

Prototip bo osnova za končni produkcijski sistem. Pri prehodu v produkcijo bo nekaj razlik, na primer:

* Robustnejše komponente – uporaba strojne opreme, zasnovane tako, da prenese motnje, vročino, vibracije in obremenitve v tovarni.
* Uporaba interne komunikacije – nekatere komponente bi komunicirale neposredno, brez vmesnega prenosa v oblak, v oblak pa bi pošiljale le podatke za shranjevanje. Način izvedbe je odvisen od ureditve tovarne: komunikacija je lahko neposredna ali pa se del storitve IoT izvaja na robu omrežja z uporabo prehodne naprave.
* Možnosti konfiguracije – vsaka tovarna in vsak primer uporabe sta drugačna, zato bi morala biti strojna oprema nastavljiva. Senzor bližine bi moral na primer zaznavati različne vrste sadja na različnih razdaljah. Namesto da bi razdaljo za sprožitev razvrščanja določili neposredno v kodi, bi želeli, da jo je mogoče nastaviti prek oblaka, na primer z dvojnikom naprave.
* Samodejno odstranjevanje sadja – namesto opozorilne LED-diode, ki sporoča, da sadje še ni zrelo, bi ga odstranile samodejne naprave.

✅ Raziščite: V čem se produkcijske naprave še razlikujejo od razvojnih kompletov?

---

## 🚀 Izziv

V tej lekciji ste spoznali nekaj konceptov, ki jih morate poznati za načrtovanje arhitekture sistema IoT. Pomislite na prejšnje projekte. Kako bi jih umestili v zgoraj prikazano referenčno arhitekturo?

Izberite enega od dosedanjih projektov in razmislite o zasnovi kompleksnejše rešitve, ki združuje več zmogljivosti, kot ste jih obravnavali v projektih. Narišite arhitekturo in razmislite o vseh napravah in storitvah, ki bi jih potrebovali.

Primer: naprava za sledenje vozilu, ki združuje GPS in senzorje za spremljanje temperature v hladilnem tovornjaku, časa delovanja in nedelovanja motorja ter identitete voznika. Katere naprave in storitve so vključene, kateri podatki se prenašajo ter katera vprašanja glede varnosti in zasebnosti je treba upoštevati?

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Ponovitev in samostojno učenje

* Več o arhitekturi IoT preberite v dokumentaciji [referenčne arhitekture Azure IoT na spletnem mestu Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Več o dvojnikih naprav preberite v dokumentaciji [»Razumevanje in uporaba dvojnikov naprav v storitvi IoT Hub« na spletnem mestu Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Preberite o protokolu OPC-UA, komunikacijskem protokolu med stroji, ki se uporablja v industrijski avtomatizaciji, na strani [OPC-UA v Wikipediji](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Naloga

[Izdelajte detektor kakovosti sadja](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->