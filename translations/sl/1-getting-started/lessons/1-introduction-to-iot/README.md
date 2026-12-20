# Uvod v IoT

![Pregled lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-1.2606670fa61ee904.webp)

> Sketchnot je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta lekcija je bila izvedena v okviru serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) pri [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je bila izvedena v obliki dveh videoposnetkov – enourne lekcije in enourne ure za vprašanja, ki se je podrobneje posvetila nekaterim delom lekcije in odgovorila na vprašanja.

[![Lekcija 1: Uvod v IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lekcija 1: Uvod v IoT – ura za vprašanja](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Kliknite zgornji sliki za ogled videoposnetkov

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Uvod

Ta lekcija obravnava nekaj uvodnih tem o internetu stvari in vam pomaga začeti s pripravo strojne opreme.

V tej lekciji bomo obravnavali:

* [Kaj je »internet stvari«?](#what-is-the-internet-of-things)
* [Naprave IoT](#iot-devices)
* [Priprava naprave](#set-up-your-device)
* [Uporaba IoT](#applications-of-iot)
* [Primeri naprav IoT, ki jih morda imate v svoji okolici](#examples-of-iot-devices-you-may-have-around-you)

## Kaj je »internet stvari«?

Izraz »internet stvari« je skoval [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) leta 1999, da bi opisal povezovanje interneta s fizičnim svetom prek senzorjev. Od takrat se izraz uporablja za opis katere koli naprave, ki vpliva na fizični svet okoli sebe, bodisi z zbiranjem podatkov s senzorji bodisi z omogočanjem interakcij z resničnim svetom prek aktuatorjev (naprav, ki na primer vklopijo stikalo ali prižgejo lučko LED), običajno povezanih z drugimi napravami ali internetom.

> **Senzorji** zbirajo informacije iz sveta, na primer merijo hitrost, temperaturo ali lokacijo.
>
> **Aktuatorji** pretvarjajo električne signale v interakcije z resničnim svetom, na primer sprožijo stikalo, prižgejo luči, ustvarijo zvoke ali pošljejo krmilne signale drugi strojni opremi, denimo za vklop električne vtičnice.

IoT kot tehnološko področje obsega več kot le naprave – vključuje tudi storitve v oblaku, ki lahko obdelujejo podatke senzorjev ali pošiljajo zahteve aktuatorjem, povezanim z napravami IoT. Vključuje tudi naprave, ki nimajo internetne povezave ali je ne potrebujejo; pogosto jih imenujemo robne naprave. Te naprave lahko same obdelujejo podatke senzorjev in se nanje odzivajo, običajno z uporabo modelov umetne inteligence, naučenih v oblaku.

IoT je hitro rastoče tehnološko področje. Ocenjuje se, da je bilo do konca leta 2020 uvedenih in z internetom povezanih 30 milijard naprav IoT. Za leto 2025 se napoveduje, da bodo naprave IoT zbrale skoraj 80 zetabajtov podatkov oziroma 80 bilijonov gigabajtov. To je ogromno podatkov!

![Graf prikazuje število aktivnih naprav IoT skozi čas, z naraščajočim trendom z manj kot 5 milijard leta 2015 na več kot 30 milijard leta 2025](../../../../../images/connected-iot-devices.svg)

✅ Malo raziščite: Kolikšen del podatkov, ki jih ustvarijo naprave IoT, se dejansko uporabi in koliko se jih zavrže? Zakaj se toliko podatkov prezre?

Ti podatki so ključni za uspeh IoT. Če želite uspešno razvijati IoT, morate razumeti, katere podatke morate zbrati, kako jih zbrati, kako se na njihovi podlagi odločati in kako te odločitve po potrebi uporabiti za interakcijo s fizičnim svetom.

## Naprave IoT

Črka **T** v kratici IoT pomeni **stvari** – naprave, ki vplivajo na fizični svet okoli sebe bodisi z zbiranjem podatkov s senzorji bodisi z omogočanjem interakcij z resničnim svetom prek aktuatorjev.

Naprave za proizvodno ali komercialno uporabo, kot so potrošniški merilniki telesne pripravljenosti ali krmilniki industrijskih strojev, so običajno izdelane po meri. Uporabljajo vezja po meri, morda celo procesorje po meri, zasnovane za potrebe določene naloge – naj bodo dovolj majhne, da jih lahko nosimo na zapestju, ali dovolj robustne za delovanje v tovarniškem okolju z visoko temperaturo, velikimi obremenitvami ali močnimi vibracijami.

Če se kot razvijalec šele učite o IoT ali izdelujete prototip naprave, boste morali začeti z razvojnim kompletom. To so večnamenske naprave IoT, namenjene razvijalcem. Pogosto imajo funkcije, ki jih naprava za proizvodno uporabo ne bi imela, na primer sklop zunanjih priključkov za povezavo senzorjev ali aktuatorjev, strojno opremo za podporo odpravljanju napak ali dodatne vire, ki bi pri velikoserijski proizvodnji pomenili nepotreben strošek.

Ti razvojni kompleti običajno spadajo v dve kategoriji – mikrokontrolerje in enoploščne računalnike. Predstavili jih bomo tukaj, podrobneje pa jih bomo obravnavali v naslednji lekciji.

> 💁 Tudi vaš telefon lahko štejemo za večnamensko napravo IoT, saj ima vgrajene senzorje in aktuatorje, različne aplikacije pa te senzorje in aktuatorje uporabljajo na različne načine ter z različnimi storitvami v oblaku. Najdete lahko celo vadnice za IoT, ki kot napravo IoT uporabljajo telefonsko aplikacijo.

### Mikrokontrolerji

Mikrokontroler (imenovan tudi MCU, kar je okrajšava za microcontroller unit (mikrokontrolerska enota),) je majhen računalnik, sestavljen iz:

🧠 ene ali več centralnih procesnih enot (CPE-jev) – »možganov« mikrokontrolerja, ki izvajajo vaš program

💾 pomnilnika (RAM-a in programskega pomnilnika) – kamor se shranjujejo vaš program, podatki in spremenljivke

🔌 programabilnih vhodno/izhodnih (I/O) priključkov – za komunikacijo z zunanjimi perifernimi napravami (povezanimi napravami,) kot so senzorji in aktuatorji

Mikrokontrolerji so običajno poceni računalniške naprave; povprečna cena tistih, ki se uporabljajo v strojni opremi po meri, je padla na približno US$0.50, nekatere naprave pa stanejo samo US$4. Razvojni kompleti so lahko na voljo že za US$4, cena pa narašča z dodajanjem funkcij. Komplet za razvoj z mikrokontrolerjem [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), ki ga izdeluje [Seeed studios](https://www.seeedstudio.com) in vključuje senzorje, aktuatorje, WiFi ter zaslon, stane približno US$30.

![Naprava Wio Terminal](../../../../../translated_images/sl/wio-terminal.b8299ee16587db9a.webp)

> 💁 Ko na internetu iščete mikrokontrolerje, bodite previdni pri iskanju izraza **MCU** , saj boste tako dobili veliko zadetkov o Marvelovem filmskem vesolju, ne pa o mikrokontrolerjih.

Mikrokontrolerji so zasnovani za programiranje omejenega števila zelo določenih nalog, ne pa za splošno uporabo kot računalniki PC ali Mac. Razen v zelo posebnih primerih nanje ne morete priključiti monitorja, tipkovnice in miške ter jih uporabljati za splošna opravila.

Razvojni kompleti z mikrokontrolerji običajno vključujejo dodatne senzorje in aktuatorje. Večina plošč ima eno ali več programirljivih lučk LED ter druge naprave, kot so standardni priključki za dodajanje senzorjev ali aktuatorjev iz različnih ekosistemov proizvajalcev, ali vgrajene senzorje (običajno najbolj priljubljene, denimo temperaturne senzorje). Nekateri mikrokontrolerji imajo vgrajeno brezžično povezljivost, na primer Bluetooth ali WiFi, ali pa imajo na plošči dodatne mikrokontrolerje, ki omogočajo to povezljivost.

> 💁 Mikrokontrolerji se običajno programirajo v jezikih C/C++.

### Enoploščni računalniki

Enoploščni računalnik je majhna računalniška naprava, ki ima vse sestavne dele celotnega računalnika na eni majhni plošči. Njegove specifikacije so podobne specifikacijam namiznega ali prenosnega računalnika PC ali Mac, poganja celoten operacijski sistem, vendar je manjši, porabi manj energije in je precej cenejši.

![Naprava Raspberry Pi 4](../../../../../translated_images/sl/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi je eden najbolj priljubljenih enoploščnih računalnikov.

Tako kot mikrokontrolerji imajo tudi enoploščni računalniki CPE, pomnilnik ter vhodne/in izhodne priključke, vendar imajo dodatne funkcije, kot so grafični čip za priklop monitorjev, zvočni izhodi in vrata USB za priklop tipkovnic, mišk ter drugih običajnih naprav USB, kot so spletne kamere ali zunanje shrambe. Programi so skupaj z operacijskim sistemom shranjeni na karticah SD ali trdih diskih, ne pa na pomnilniškem čipu, vgrajenem v ploščo.

> 🎓 Enoploščni računalnik si lahko predstavljate kot manjšo in cenejšo različico računalnika PC ali Mac, na katerem berete to besedilo, ki ima poleg tega še priključke GPIO (za splošni vhod/in izhod,) s katerimi lahko komunicira s senzorji in aktuatorji.

Enoploščni računalniki so polno zmogljivi računalniki, zato jih je mogoče programirati v katerem koli jeziku. Naprave IoT se običajno programirajo v Pythonu.

### Izbira strojne opreme za preostale lekcije

Vse naslednje lekcije vključujejo naloge, pri katerih z napravo IoT vplivate na fizični svet in komunicirate z oblakom. Vsaka lekcija podpira tri možnosti naprav – Arduino (z napravo Wio Terminal podjetja Seeed Studios), enoploščni računalnik, bodisi fizično napravo (Raspberry Pi 4) bodisi navidezni enoploščni računalnik, ki deluje v vašem računalniku PC ali Mac.

O strojni opremi, ki jo potrebujete za izvedbo vseh nalog, si lahko preberete v [priročniku za strojno opremo](../../../hardware.md).

> 💁 Za izvedbo nalog vam ni treba kupiti nobene strojne opreme IoT; vse lahko opravite z navideznim enoploščnim računalnikom.

Izbira strojne opreme je vaša – odvisna je od tega, kaj imate na voljo doma ali v šoli ter kateri programski jezik poznate oziroma se ga nameravate naučiti. Obe različici strojne opreme uporabljata isti ekosistem senzorjev, zato lahko začnete z eno možnostjo in nato preidete na drugo, ne da bi morali zamenjati večino kompleta. Navidezni enoploščni računalnik je enakovreden učenju na napravi Raspberry Pi; večino kode boste lahko prenesli na Pi, če boste pozneje dobili napravo in senzorje.

### Razvojni komplet Arduino

Če se želite naučiti razvijati za mikrokontrolerje, lahko naloge opravite z napravo Arduino. Potrebovali boste osnovno znanje programiranja v jezikih C/in C++, saj bodo lekcije obravnavale le kodo, ki je pomembna za ogrodje Arduino, uporabljene senzorje in aktuatorje ter knjižnice za komunikacijo z oblakom.

Pri nalogah boste uporabljali [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) z razširitvijo [PlatformIO za razvoj za mikrokontrolerje](https://platformio.org). Če to orodje že poznate, lahko uporabite tudi Arduino IDE, vendar navodila zanj ne bodo na voljo.

### Razvojni komplet za enoploščni računalnik

Če se želite učiti razvoja IoT z enoploščnimi računalniki, lahko naloge opravite z napravo Raspberry Pi ali z navidezno napravo, ki deluje v vašem računalniku PC ali Mac.

Potrebovali boste osnovno znanje programiranja v Pythonu, saj bodo lekcije obravnavale le kodo, ki je pomembna za uporabljene senzorje in aktuatorje ter knjižnice za komunikacijo z oblakom.

> 💁 Če se želite naučiti programirati v Pythonu, si oglejte naslednji dve seriji videoposnetkov:
>
> * [Python za začetnike](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Še več Pythona za začetnike](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Pri nalogah boste uporabljali [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Če uporabljate napravo Raspberry Pi, lahko na njej poganjate polno namizno različico sistema Raspberry Pi OS in vso kodo pišete neposredno na Pi z uporabo [različice VS Code za Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), lahko pa Pi uporabljate brez zaslona, tipkovnice in miške ter pišete kodo v računalniku PC ali Mac z VS Code in razširitvijo [Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , ki vam omogoča povezavo s Pi ter urejanje, odpravljanje napak in izvajanje kode, kot da bi jo pisali neposredno na njem.

Če izberete navidezno napravo, boste kodo pisali neposredno v svojem računalniku. Namesto dostopa do senzorjev in aktuatorjev boste uporabili orodje, ki simulira to strojno opremo, prikazuje vrednosti senzorjev, ki jih lahko določite, in rezultate delovanja aktuatorjev na zaslonu.

## Priprava naprave

Preden začnete programirati napravo IoT, jo boste morali nekoliko pripraviti. Glede na napravo, ki jo boste uporabljali, upoštevajte ustrezna spodnja navodila.

> 💁 Če naprave še nimate, si oglejte [priročnik za strojno opremo](../../../hardware.md) za pomoč pri izbiri naprave in dodatne strojne opreme, ki jo morate kupiti. Strojne opreme vam ni treba kupiti, saj lahko vse projekte izvedete z navidezno strojno opremo.

Ta navodila vsebujejo povezave do spletnih mest tretjih oseb, ki so jih ustvarili proizvajalci strojne opreme ali orodij, ki jih boste uporabljali. Tako boste vedno uporabljali najnovejša navodila za različna orodja in strojno opremo.

Upoštevajte ustrezna navodila za pripravo naprave in izdelavo projekta »Hello World«. To bo prvi korak pri izdelavi nočne lučke IoT v štirih lekcijah tega uvodnega sklopa.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Enoploščni računalnik – Raspberry Pi](pi.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device.md)

✅ Za Arduino in enoploščne računalnike boste uporabljali VS Code. Če ga še niste uporabljali, več o njem preberite na [spletnem mestu VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Uporaba IoT

IoT zajema veliko različnih primerov uporabe, ki spadajo v nekaj širših skupin:

* IoT za potrošnike
* Komercialni IoT
* Industrijski IoT
* Infrastrukturni IoT

✅ Malo razišči: Za vsako od spodaj opisanih področij poišči konkreten primer, ki ni naveden v besedilu.

### Potrošniški IoT

Potrošniški IoT se nanaša na naprave IoT, ki jih potrošniki kupujejo in uporabljajo doma. Nekatere od teh naprav so izjemno uporabne, na primer pametni zvočniki, pametni sistemi za ogrevanje in robotski sesalniki. Uporabnost drugih je vprašljiva, na primer pip, ki jih upravljamo z glasom, vendar jih potem ne moremo zapreti, ker glasovni nadzor zaradi tekoče vode ne sliši naših ukazov.

Naprave potrošniškega IoT ljudem omogočajo, da v svojem okolju naredijo več, zlasti milijardi ljudi z invalidnostjo. Robotski sesalniki lahko ljudem z omejeno mobilnostjo, ki sami ne morejo sesati, zagotovijo čista tla; pečice z glasovnim upravljanjem ljudem z omejenim vidom ali gibalnimi sposobnostmi omogočajo, da pečico segrejejo samo z glasom; zdravstveni merilniki pa pacientom omogočajo, da sami spremljajo kronične bolezni ter dobivajo pogostejše in podrobnejše posodobitve o svojem stanju. Te naprave postajajo tako razširjene, da jih v vsakdanjem življenju uporabljajo celo majhni otroci. Med pandemijo COVID so na primer učenci pri pouku na daljavo na pametnih napravah za dom nastavljali časovnike za spremljanje šolskih obveznosti ali alarme, ki so jih opominjali na prihajajoče šolske sestanke.

✅ Katere naprave potrošniškega IoT imaš pri sebi ali doma?

### Poslovni IoT

Poslovni IoT zajema uporabo IoT na delovnem mestu. V pisarnah so lahko nameščeni senzorji zasedenosti in zaznavanja gibanja, ki upravljajo osvetlitev in ogrevanje, tako da luči in ogrevanje delujejo le, ko je to potrebno, s čimer se zmanjšajo stroški in emisije ogljika. V tovarnah lahko naprave IoT zaznavajo nevarnosti, kot so delavci brez zaščitnih čelad ali hrup, ki je dosegel nevarno raven. V trgovinah lahko naprave IoT merijo temperaturo hladilnic in lastnika opozorijo, če temperatura v hladilniku ali zamrzovalniku preseže dovoljeno območje, ali pa spremljajo izdelke na policah in zaposlenim sporočijo, katere izdelke je treba znova založiti. Prometna industrija se vse bolj zanaša na IoT za spremljanje lokacij vozil, beleženje prevoženih kilometrov za cestninjenje, spremljanje delovnega časa voznikov in upoštevanja odmorov ali obveščanje osebja, ko se vozilo približuje skladišču, da se lahko pripravi na natovarjanje ali raztovarjanje.

✅ Katere naprave poslovnega IoT imate v šoli ali na delovnem mestu?

### Industrijski IoT (IIoT)

Industrijski IoT oziroma IIoT pomeni uporabo naprav IoT za nadzor in upravljanje strojev v velikem obsegu. Zajema najrazličnejše primere uporabe, od tovarn do digitalnega kmetijstva.

Tovarne naprave IoT uporabljajo na veliko različnih načinov. Stroje je mogoče nadzorovati z več senzorji, ki spremljajo na primer temperaturo, vibracije in hitrost vrtenja. Te podatke je mogoče spremljati, da se stroj ustavi, če vrednosti presežejo določene meje – na primer, če se preveč segreje. Podatke je mogoče tudi zbirati in analizirati skozi čas za izvajanje prediktivnega vzdrževanja. Pri tem modeli umetne inteligence analizirajo podatke pred okvaro in jih uporabijo za napovedovanje drugih okvar, še preden do njih pride.

Digitalno kmetijstvo je pomembno za prehrano rastočega prebivalstva planeta, zlasti za 2 milijardi ljudi v 500 milijonih gospodinjstev, ki preživijo [s samooskrbnim kmetijstvom](https://wikipedia.org/wiki/Subsistence_agriculture). Digitalno kmetijstvo lahko vključuje vse od nekaj senzorjev, ki stanejo le nekaj dolarjev, do obsežnih komercialnih sistemov. Kmet lahko začne s spremljanjem temperatur in uporabo [vsote efektivnih temperatur](https://wikipedia.org/wiki/Growing_degree-day) za napovedovanje časa, ko bo pridelek pripravljen za žetev. Merjenje vlažnosti tal lahko povežejo z avtomatiziranimi namakalnimi sistemi, da rastline dobijo toliko vode, kot jo potrebujejo, vendar ne več, s čimer preprečijo njihovo izsušitev in ne trošijo vode po nepotrebnem. Kmetje gredo še dlje in uporabljajo drone, satelitske podatke ter umetno inteligenco za spremljanje rasti pridelkov, bolezni in kakovosti tal na obsežnih kmetijskih površinah.

✅ Katere druge naprave IoT bi lahko pomagale kmetom?

### IoT v infrastrukturi

IoT v infrastrukturi pomeni spremljanje in upravljanje lokalne in globalne infrastrukture, ki jo ljudje uporabljajo vsak dan.

[Pametna mesta](https://wikipedia.org/wiki/Smart_city) so mestna območja, ki uporabljajo naprave IoT za zbiranje podatkov o mestu in njihovo uporabo za izboljšanje njegovega delovanja. Ta mesta običajno vodijo v sodelovanju lokalnih oblasti, akademskih ustanov in lokalnih podjetij; spremljajo in upravljajo pa najrazličnejše stvari, od prometa do parkiranja in onesnaženosti. V Københavnu na Danskem je na primer onesnaženost zraka pomembna za lokalne prebivalce, zato jo merijo, podatke pa uporabljajo za prikaz najčistejših kolesarskih in tekaških poti.

[Pametna električna omrežja](https://wikipedia.org/wiki/Smart_grid) omogočajo boljšo analizo povpraševanja po električni energiji z zbiranjem podatkov o porabi v posameznih gospodinjstvih. Ti podatki lahko usmerjajo odločitve na ravni države, denimo o tem, kje zgraditi nove elektrarne, in na osebni ravni uporabnikom pokažejo, koliko električne energije porabijo in kdaj jo porabijo. Ponudijo lahko tudi predloge za zmanjšanje stroškov, na primer polnjenje električnih avtomobilov ponoči.

✅ Če bi lahko tam, kjer živiš, dodal naprave IoT za merjenje česar koli, kaj bi izbral?

## Primeri naprav IoT v tvoji bližini

Presenetilo bi te, koliko naprav IoT je v tvoji bližini. To pišem od doma, kjer imam v internet povezanih več naprav s pametnimi funkcijami, kot so upravljanje prek aplikacije ali glasu in možnost pošiljanja podatkov v moj telefon:

* Več pametnih zvočnikov
* Hladilnik, pomivalni stroj, pečica in mikrovalovna pečica
* Merilnik električne energije za sončne panele
* Pametni vtiči
* Video zvonec in varnostne kamere
* Pametni termostat z več pametnimi sobnimi senzorji
* Odpiralnik garažnih vrat
* Sistemi za domačo zabavo in televizorji z glasovnim upravljanjem
* Luči
* Merilniki telesne pripravljenosti in zdravja

Vse te vrste naprav imajo senzorje in/ali aktuatorje ter komunicirajo z internetom. V telefonu lahko preverim, ali so garažna vrata odprta, in pametnemu zvočniku naročim, naj jih zapre. Nastavim lahko celo časovnik, da se vrata samodejno zaprejo, če so ponoči še vedno odprta. Ko pozvoni zvonec, lahko v telefonu vidim, kdo je pred vrati, ne glede na to, kje na svetu sem, in se z njim pogovarjam prek zvočnika in mikrofona, vgrajenih v zvonec. Spremljam lahko raven glukoze v krvi, srčni utrip in vzorce spanja ter iščem vzorce v podatkih, ki bi mi pomagali izboljšati zdravje. Luči lahko upravljam prek oblaka in ob izpadu internetne povezave sedim v temi.

---

## 🚀 Izziv

Naštej čim več naprav IoT, ki so v tvojem domu, šoli ali na delovnem mestu – morda jih je več, kot si misliš!

## Preizkus znanja po predavanju

[Preizkus znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Pregled in samostojno učenje

Pozanimaj se o prednostih in neuspehih projektov potrošniškega IoT. Na novičarskih straneh poišči članke o primerih, ko je šlo kaj narobe, na primer zaradi težav z zasebnostjo, težav s strojno opremo ali pomanjkanja povezljivosti.

Nekaj primerov:

* Oglej si račun na Twitterju **[Internet of Sh*t](https://twitter.com/internetofshit)** *(opozorilo glede kletvic)* za nekaj dobrih primerov neuspehov potrošniškega IoT.
* [c|net – Ura Apple Watch mi je rešila življenje: 5 ljudi deli svoje zgodbe](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net – Tehnik podjetja ADT prizna krivdo za večletno vohunjenje prek kamer strank](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(opozorilo – voajerizem brez privolitve)*

## Naloga

[Razišči projekt IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->