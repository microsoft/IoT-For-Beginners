# O privire mai aprofundată asupra IoT

![O prezentare a lecției sub formă de schiță](../../../../../translated_images/ro/lesson-2.324b0580d620c25e.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

Această lecție a fost predată ca parte a seriei [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lecția a fost predată în 2 videoclipuri: o lecție de o oră și o sesiune de întrebări și răspunsuri de o oră, în care s-au aprofundat anumite părți ale lecției și s-a răspuns la întrebări.

[![Lecția 2: O privire mai aprofundată asupra IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lecția 2: O privire mai aprofundată asupra IoT – sesiune de întrebări și răspunsuri](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Faceți clic pe imaginile de mai sus pentru a viziona videoclipurile

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introducere

În această lecție vom aprofunda unele dintre conceptele abordate în lecția precedentă.

În această lecție vom aborda:

* [Componentele unei aplicații IoT](#components-of-an-iot-application)
* [O privire mai aprofundată asupra microcontrolerelor](#deeper-dive-into-microcontrollers)
* [O privire mai aprofundată asupra calculatoarelor cu o singură placă](#deeper-dive-into-single-board-computers)

## Componentele unei aplicații IoT

Cele două componente ale unei aplicații IoT sunt *Internetul* și *lucrul*. Să analizăm mai în detaliu aceste două componente.

### Lucrul

![Un Raspberry Pi 4](../../../../../translated_images/ro/raspberry-pi-4.fd4590d308c3d456.webp)

Partea de **lucru** din IoT se referă la un dispozitiv care poate interacționa cu lumea fizică. De obicei, aceste dispozitive sunt calculatoare mici și ieftine, care funcționează la viteze reduse și consumă puțină energie – de exemplu, microcontrolere simple cu câțiva kiloocteți de RAM (față de gigaocteții unui PC) care funcționează la doar câteva sute de megaherți (față de gigaherții unui PC), dar care uneori consumă atât de puțină energie, încât pot funcționa cu baterii timp de săptămâni, luni sau chiar ani.

Aceste dispozitive interacționează cu lumea fizică fie folosind senzori pentru a colecta date din mediul înconjurător, fie controlând ieșiri sau actuatoare pentru a produce schimbări fizice. Un exemplu tipic este un termostat inteligent: un dispozitiv dotat cu un senzor de temperatură, cu un mijloc de a seta temperatura dorită, cum ar fi un cadran sau un ecran tactil, și cu o conexiune la un sistem de încălzire sau răcire care poate fi pornit atunci când temperatura detectată se află în afara intervalului dorit. Senzorul de temperatură detectează că încăperea este prea rece, iar un actuator pornește încălzirea.

![O diagramă care arată temperatura și un cadran ca intrări într-un dispozitiv IoT și comanda unui radiator ca ieșire](../../../../../translated_images/ro/basic-thermostat.a923217fd1f37e5a.webp)

Există o gamă foarte largă de lucruri diferite care pot funcționa ca dispozitive IoT, de la componente hardware dedicate, care detectează un singur lucru, până la dispozitive de uz general și chiar smartphone-ul tău! Un smartphone poate folosi senzori pentru a detecta lumea din jur și actuatoare pentru a interacționa cu aceasta – de exemplu, folosind un senzor GPS pentru a-ți detecta poziția și un difuzor pentru a-ți oferi indicații de navigare către o destinație.

✅ Gândește-te la alte sisteme din jurul tău care citesc datele unui senzor și le folosesc pentru a lua decizii. Un exemplu ar fi termostatul unui cuptor. Mai poți găsi și altele?

### Internetul

Partea de **Internet** a unei aplicații IoT constă în aplicații la care dispozitivul IoT se poate conecta pentru a trimite și a primi date, precum și în alte aplicații care pot procesa datele de la dispozitivul IoT și pot ajuta la luarea deciziilor privind comenzile trimise către actuatoarele dispozitivelor IoT.

O configurație tipică ar include un serviciu cloud la care se conectează dispozitivul IoT. Acest serviciu cloud se ocupă de aspecte precum securitatea, primirea mesajelor de la dispozitivul IoT și trimiterea mesajelor înapoi către acesta. Apoi, serviciul cloud s-ar conecta la alte aplicații care pot procesa sau stoca datele senzorilor ori pot folosi datele acestora împreună cu date din alte sisteme pentru a lua decizii.

De asemenea, dispozitivele nu se conectează întotdeauna direct la Internet prin Wi-Fi sau prin conexiuni prin cablu. Unele dispozitive folosesc rețele mesh pentru a comunica între ele prin tehnologii precum Bluetooth și se conectează printr-un dispozitiv hub care are conexiune la Internet.

În exemplul cu un termostat inteligent, acesta s-ar conecta prin Wi-Fi-ul locuinței la un serviciu cloud. Ar trimite datele de temperatură către acest serviciu, iar apoi acestea ar fi scrise într-un fel de bază de date, permițând proprietarului să verifice temperaturile actuale și anterioare folosind o aplicație pe telefon. Un alt serviciu din cloud ar ști ce temperatură dorește proprietarul și ar trimite mesaje înapoi dispozitivului IoT, prin serviciul cloud, pentru a-i indica sistemului de încălzire să pornească sau să se oprească.

![O diagramă care arată temperatura și un cadran ca intrări într-un dispozitiv IoT, comunicarea bidirecțională dintre dispozitivul IoT și cloud, comunicarea bidirecțională dintre cloud și un telefon și comanda unui radiator ca ieșire a dispozitivului IoT](../../../../../translated_images/ro/mobile-controlled-thermostat.4a994010473d8d6a.webp)

O versiune și mai inteligentă ar putea folosi AI în cloud împreună cu date de la alți senzori conectați la alte dispozitive IoT, cum ar fi senzorii de prezență care detectează ce încăperi sunt folosite, precum și date despre vreme și chiar din calendarul tău, pentru a decide cum să regleze temperatura în mod inteligent. De exemplu, ar putea opri încălzirea dacă află din calendar că ești în vacanță sau ar putea opri încălzirea în anumite încăperi, în funcție de cele pe care le folosești, învățând din date pentru a deveni tot mai precis în timp.

![O diagramă care arată mai mulți senzori de temperatură și un cadran ca intrări într-un dispozitiv IoT, comunicarea bidirecțională dintre dispozitivul IoT și cloud, comunicarea bidirecțională dintre cloud și un telefon, un calendar și un serviciu meteo și comanda unui radiator ca ieșire a dispozitivului IoT](../../../../../translated_images/ro/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Ce alte date ar putea face mai inteligent un termostat conectat la Internet?

### IoT la marginea rețelei

Deși litera I din IoT înseamnă Internet, aceste dispozitive nu trebuie neapărat să se conecteze la Internet. În unele cazuri, dispozitivele se pot conecta la dispozitive „edge” – dispozitive gateway care funcționează în rețeaua locală, ceea ce permite procesarea datelor fără a trimite o solicitare prin Internet. Această soluție poate fi mai rapidă atunci când ai multe date sau o conexiune lentă la Internet, permite funcționarea offline atunci când nu este posibilă conectarea la Internet, de exemplu pe o navă sau într-o zonă afectată de un dezastru, în timpul unei intervenții umanitare, și permite păstrarea confidențialității datelor. Unele dispozitive conțin cod de procesare creat cu ajutorul instrumentelor cloud și îl rulează local, pentru a colecta date și a reacționa la ele fără a folosi o conexiune la Internet pentru a lua o decizie.

Un exemplu în acest sens este un dispozitiv inteligent pentru locuință, precum Apple HomePod, Amazon Alexa sau Google Home, care îți ascultă vocea folosind modele AI antrenate în cloud, dar care rulează local pe dispozitiv. Aceste dispozitive se „activează” când este rostit un anumit cuvânt sau o anumită expresie și abia atunci trimit vocea ta prin Internet pentru a fi procesată. Dispozitivul nu mai trimite vocea într-un moment potrivit, de exemplu atunci când detectează o pauză în vorbire. Tot ce spui înainte de a activa dispozitivul cu cuvântul de activare și tot ce spui după ce acesta nu te mai ascultă nu va fi trimis prin Internet furnizorului dispozitivului și, prin urmare, va rămâne privat.

✅ Gândește-te la alte situații în care confidențialitatea este importantă și procesarea datelor ar fi mai potrivită la marginea rețelei decât în cloud. Un indiciu: gândește-te la dispozitive IoT dotate cu camere sau cu alte dispozitive de captare a imaginilor.

### Securitatea IoT

În cazul oricărei conexiuni la Internet, securitatea este un aspect important. Există o glumă veche conform căreia „S din IoT înseamnă securitate” – IoT nu conține litera „S”, ceea ce sugerează că nu este sigur.

Dispozitivele IoT se conectează la un serviciu cloud și, prin urmare, sunt la fel de sigure ca acel serviciu cloud: dacă serviciul cloud permite conectarea oricărui dispozitiv, pot fi trimise date rău intenționate sau pot avea loc atacuri cu viruși. Acest lucru poate avea consecințe foarte concrete, deoarece dispozitivele IoT interacționează cu alte dispozitive și le controlează. De exemplu, [viermele Stuxnet](https://wikipedia.org/wiki/Stuxnet) a manipulat supapele centrifugelor pentru a le deteriora. Hackerii au profitat și de [securitatea slabă pentru a accesa monitoarele pentru bebeluși](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) și alte dispozitive de supraveghere a locuinței.

> 💁 Uneori, dispozitivele IoT și dispozitivele edge funcționează într-o rețea complet izolată de Internet, pentru a păstra datele private și în siguranță. Această practică este cunoscută sub numele de [izolare fizică a rețelei](https://wikipedia.org/wiki/Air_gap_(networking)).

## O privire mai aprofundată asupra microcontrolerelor

În lecția precedentă am făcut cunoștință cu microcontrolerele. Acum să le analizăm mai în detaliu.

### CPU

CPU-ul este „creierul” microcontrolerului. Este procesorul care rulează codul tău și poate trimite date către orice dispozitiv conectat și poate primi date de la acesta. CPU-urile pot conține unul sau mai multe nuclee – în esență, unul sau mai multe CPU-uri care pot lucra împreună pentru a rula codul tău.

CPU-urile folosesc un ceas care ticăie de milioane sau miliarde de ori pe secundă. Fiecare tic, sau ciclu, sincronizează acțiunile pe care le poate efectua CPU-ul. La fiecare tic, CPU-ul poate executa o instrucțiune dintr-un program, cum ar fi preluarea datelor de la un dispozitiv extern sau efectuarea unui calcul matematic. Acest ciclu regulat permite finalizarea tuturor acțiunilor înainte de procesarea următoarei instrucțiuni.

Cu cât ciclul de ceas este mai rapid, cu atât pot fi procesate mai multe instrucțiuni în fiecare secundă și, prin urmare, CPU-ul este mai rapid. Vitezele CPU-urilor se măsoară în [hertzi (Hz)](https://wikipedia.org/wiki/Hertz), o unitate standard în care 1 Hz înseamnă un ciclu sau un tic de ceas pe secundă.

> 🎓 Vitezele CPU-urilor sunt adesea indicate în MHz sau GHz. 1 MHz înseamnă 1 milion de Hz, iar 1 GHz înseamnă 1 miliard de Hz.

> 💁 CPU-urile execută programele folosind [ciclul de preluare-decodare-executare](https://wikipedia.org/wiki/Instruction_cycle). La fiecare tic de ceas, CPU-ul preia următoarea instrucțiune din memorie, o decodifică, apoi o execută, de exemplu folosind o unitate aritmetică și logică (ALU) pentru a aduna 2 numere. Unele operații necesită mai multe ticuri, așadar următorul ciclu va începe la următorul tic după finalizarea instrucțiunii.

![Ciclurile de preluare, decodificare și executare: instrucțiunea este preluată din programul stocat în RAM, apoi decodificată și executată de CPU](../../../../../translated_images/ro/fetch-decode-execute.2fd6f150f6280392.webp)

Microcontrolerele au viteze de ceas mult mai mici decât calculatoarele desktop sau laptop și chiar decât majoritatea smartphone-urilor. De exemplu, CPU-ul dispozitivului Wio Terminal funcționează la 120 MHz sau 120.000.000 de cicluri pe secundă.

✅ Un PC sau Mac obișnuit are un CPU cu mai multe nuclee care funcționează la mai mulți gigaherți, ceea ce înseamnă că ceasul ticăie de miliarde de ori pe secundă. Caută viteza de ceas a calculatorului tău și compară de câte ori este mai rapid decât Wio Terminal.

Fiecare ciclu de ceas consumă energie și generează căldură. Cu cât ticurile sunt mai rapide, cu atât se consumă mai multă energie și se generează mai multă căldură. PC-urile au radiatoare și ventilatoare pentru a elimina căldura; fără acestea, s-ar supraîncălzi și s-ar opri în câteva secunde. Microcontrolerele nu au adesea nici unele, nici altele, deoarece funcționează mult mai rece și, prin urmare, mult mai lent. PC-urile funcționează conectate la rețeaua electrică sau cu baterii mari timp de câteva ore, în timp ce microcontrolerele pot funcționa zile, luni sau chiar ani cu baterii mici. Microcontrolerele pot avea și nuclee care funcționează la viteze diferite, trecând la nuclee mai lente și cu consum redus atunci când solicitarea CPU-ului este mică, pentru a reduce consumul de energie.

> 💁 Unele PC-uri și Mac-uri adoptă aceeași combinație de nuclee rapide, de mare putere, și nuclee mai lente, cu consum redus, comutând între ele pentru a economisi bateria. De exemplu, cipul M1 din cele mai recente laptopuri Apple poate comuta între 4 nuclee de performanță și 4 nuclee de eficiență, pentru a optimiza durata de viață a bateriei sau viteza, în funcție de sarcina executată.

✅ Fă puțină cercetare: citește despre CPU-uri în [articolul CPU de pe Wikipedia](https://wikipedia.org/wiki/Central_processing_unit)

#### Sarcină

Investigați dispozitivul Wio Terminal.

Dacă folosiți un dispozitiv Wio Terminal pentru aceste lecții, încercați să găsiți CPU-ul. Găsiți secțiunea *Prezentarea hardware-ului* de pe [pagina produsului Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) pentru a vedea o imagine a componentelor interne, apoi încercați să identificați CPU-ul prin fereastra transparentă din spate.

### Memorie

Microcontrolerele au de obicei două tipuri de memorie: memoria de program și memoria cu acces aleatoriu (RAM).

Memoria de program este nevolatilă, ceea ce înseamnă că informațiile scrise în ea rămân stocate chiar și atunci când dispozitivul nu este alimentat cu energie. Această memorie stochează codul programului tău.

RAM este memoria folosită de program în timpul execuției și conține variabilele alocate de programul tău și datele colectate de la periferice. RAM este volatilă: când se întrerupe alimentarea cu energie, conținutul se pierde, iar programul este, practic, resetat.

> 🎓 Memoria de program stochează codul tău și îl păstrează chiar și atunci când dispozitivul nu este alimentat cu energie.

> 🎓 RAM este folosită pentru a rula programul tău și se resetează atunci când se întrerupe alimentarea cu energie.

La fel ca procesorul, memoria unui microcontroler este cu ordine de mărime mai mică decât cea a unui PC sau Mac. Un PC obișnuit ar putea avea 8 gigabytes (GB) de RAM, adică 8.000.000.000 de octeți, fiecare octet având suficient spațiu pentru a stoca o singură literă sau un număr de la 0 la 255. Un microcontroler ar avea doar kilobytes (KB) de RAM, un kilobyte având 1.000 de octeți. Terminalul Wio menționat mai sus are 192 KB de RAM, adică 192.000 de octeți — de peste 40.000 de ori mai puțin decât un PC obișnuit!

Diagrama de mai jos arată diferența relativă de dimensiune dintre 192 KB și 8 GB — punctul mic din centru reprezintă 192 KB.

![O comparație între 192 KB și 8 GB — de peste 40.000 de ori mai mare](../../../../../translated_images/ro/ram-comparison.6beb73541b42ac6f.webp)

Spațiul de stocare pentru programe este și el mai mic decât la un PC. Un PC obișnuit ar putea avea un hard disk de 500 GB pentru stocarea programelor, în timp ce un microcontroler ar putea avea doar câțiva kilobytes sau poate câțiva megabytes (MB) de spațiu de stocare (1 MB înseamnă 1.000 KB sau 1.000.000 de octeți). Terminalul Wio are 4 MB de spațiu de stocare pentru programe.

✅ Documentează-te puțin: Câtă memorie RAM și cât spațiu de stocare are computerul pe care îl folosești pentru a citi acest material? Cum se compară acestea cu cele ale unui microcontroler?

### Intrare/Ieșire

Microcontrolerele au nevoie de conexiuni de intrare și ieșire (I/O) pentru a citi date de la senzori și a trimite semnale de control către actuatoare. De obicei, au mai mulți pini de intrare/și ieșire (GPIO) . Acești pini pot fi configurați prin software ca pini de intrare (adică primesc un semnal)sau ca pini de ieșire (adică trimit un semnal).

🧠⬅️ Pinii de intrare sunt folosiți pentru a citi valorile senzorilor

🧠➡️ Pinii de ieșire trimit instrucțiuni către actuatoare

✅ Vei afla mai multe despre acest subiect într-o lecție următoare.

#### Sarcină

Documentează-te despre Wio Terminal.

Dacă folosești un Wio Terminal pentru aceste lecții, găsește pinii GPIO. Găsește secțiunea *Diagrama pinilor* de pe [pagina produsului Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) pentru a afla care sunt pinii. Wio Terminal este livrat cu un autocolant pe care îl poți lipi pe spate și care indică numerele pinilor, așa că lipește-l acum dacă nu ai făcut-o deja.

### Dimensiunea fizică

Microcontrolerele sunt, de regulă, mici; cel mai mic, un [microcontroler Freescale Kinetis KL03, este suficient de mic pentru a încăpea în adâncitura unei mingi de golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Numai procesorul unui PC poate măsura 40 mm x 40 mm, fără a include radiatoarele și ventilatoarele necesare pentru a-l împiedica să se supraîncălzească după câteva secunde, fiind astfel considerabil mai mare decât un microcontroler întreg. Kitul de dezvoltare Wio Terminal, cu microcontroler, carcasă, ecran și o serie de conexiuni și componente, nu este cu mult mai mare decât un procesor Intel i9 neechipat și este considerabil mai mic decât procesorul cu radiator și ventilator!

| Dispozitiv                          | Dimensiune                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| Procesor Intel i9, radiator și ventilator | 136 mm x 145 mm x 103 mm |

### Cadre de lucru și sisteme de operare

Din cauza vitezei reduse și a memoriei limitate, microcontrolerele nu rulează un sistem de operare (OS) în sensul în care este folosit acest termen pe un computer desktop. Sistemul de operare care face computerul să funcționeze (Windows, Linux sau macOS) necesită multă memorie și putere de procesare pentru a rula sarcini de care un microcontroler nu are deloc nevoie. Nu uita că microcontrolerele sunt de obicei programate să îndeplinească una sau mai multe sarcini foarte specifice, spre deosebire de un computer de uz general, precum un PC sau un Mac, care trebuie să poată afișa o interfață cu utilizatorul, reda muzică sau filme, oferi instrumente pentru scrierea documentelor sau a codului, rula jocuri ori naviga pe internet.

Pentru a programa un microcontroler fără un sistem de operare, ai nevoie de anumite instrumente care să-ți permită să construiești codul astfel încât microcontrolerul să-l poată rula, folosind API-uri care pot comunica cu perifericele. Fiecare microcontroler este diferit, așa că producătorii oferă, de obicei, cadre de lucru standardizate, care îți permit să urmezi o „rețetă” standard pentru a construi codul și a-l rula pe orice microcontroler compatibil cu acel cadru de lucru.

Poți programa microcontrolere folosind un sistem de operare — adesea numit sistem de operare în timp real (RTOS)— deoarece acestea sunt concepute pentru a gestiona în timp real trimiterea și primirea datelor către și de la periferice. Aceste sisteme de operare sunt foarte compacte și oferă funcții precum:

* Execuție multithread, care permite codului să ruleze mai multe blocuri de cod în același timp, fie pe mai multe nuclee, fie prin alternarea execuției pe un singur nucleu
* Conectivitate în rețea pentru a permite comunicarea securizată prin internet
* Interfață grafică cu utilizatorul (GUI) componente pentru construirea interfețelor cu utilizatorul (UI) pe dispozitive cu ecran.

✅ Citește despre câteva sisteme RTOS diferite: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Sigla Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) este probabil cel mai popular cadru de lucru pentru microcontrolere, în special în rândul elevilor, pasionaților și creatorilor. Arduino este o platformă electronică open source care combină software și hardware. Poți cumpăra plăci compatibile cu Arduino de la Arduino sau de la alți producători, apoi le poți programa folosind cadrul de lucru Arduino.

Plăcile Arduino sunt programate în C sau C++. Folosirea limbajului C/C++ permite compilarea codului într-un program foarte mic și rularea lui rapidă, lucru necesar pe un dispozitiv cu resurse limitate, precum un microcontroler. Nucleul unei aplicații Arduino se numește sketch și este cod C/C++ cu 2 funcții - `setup` și `loop`. La pornirea plăcii, codul cadrului de lucru Arduino va rula `setup` funcția o singură dată, apoi va rula `loop` funcția iar și iar, continuu, până când alimentarea este oprită.

Codul de inițializare se scrie în `setup` funcție, de exemplu pentru a te conecta la Wi-Fi și la servicii cloud sau pentru a inițializa pinii de intrare și ieșire. Codul din buclă va conține apoi instrucțiuni de procesare, cum ar fi citirea unui senzor și trimiterea valorii către cloud. De obicei, vei include o pauză în fiecare ciclu al buclei. De exemplu, dacă vrei ca datele senzorului să fie trimise doar o dată la 10 secunde, adaugi o pauză de 10 secunde la sfârșitul buclei, astfel încât microcontrolerul să poată intra în repaus pentru a economisi energie, apoi să reia bucla după 10 secunde, când este necesar.

![Un sketch Arduino care rulează mai întâi setup, apoi execută repetat loop](../../../../../translated_images/ro/arduino-sketch.79590cb837ff7a7c.webp)

✅ Această arhitectură de program se numește *buclă de evenimente* sau *buclă de mesaje*. Multe aplicații folosesc acest model în fundal, iar el este standardul pentru majoritatea aplicațiilor desktop care rulează pe sisteme de operare precum Windows, macOS sau Linux. Bucla `loop` ascultă mesajele de la componentele interfeței cu utilizatorul, cum ar fi butoanele, sau de la dispozitive precum tastatura și răspunde la ele. Poți citi mai multe în acest [articol despre bucla de evenimente](https://wikipedia.org/wiki/Event_loop).

Arduino oferă biblioteci standard pentru interacțiunea cu microcontrolerele și cu pinii de intrare/și de ieșire, cu implementări diferite în fundal pentru a funcționa pe diferite microcontrolere. De exemplu, funcția [`delay` funcție](https://www.arduino.cc/reference/en/language/functions/time/delay/) va întrerupe programul pentru o perioadă de timp stabilită, iar funcția [`digitalRead` funcție](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) va citi valoarea `HIGH` sau `LOW` de la pinul indicat, indiferent de placa pe care rulează codul. Datorită acestor biblioteci standard, codul Arduino scris pentru o placă poate fi recompilat pentru orice altă placă Arduino și va rula, cu condiția ca pinii să fie aceiași și plăcile să accepte aceleași funcții.

Există un ecosistem extins de biblioteci Arduino terțe, care îți permit să adaugi funcții suplimentare proiectelor Arduino, cum ar fi folosirea senzorilor și actuatoarelor sau conectarea la servicii IoT din cloud.

##### Sarcină

Documentează-te despre Wio Terminal.

Dacă folosești un Wio Terminal pentru aceste lecții, recitește codul scris în lecția precedentă. Găsește funcțiile `setup` și `loop` . Monitorizează ieșirea serială pentru a vedea cum este apelată repetat funcția loop. Încearcă să adaugi cod în funcția `setup` pentru a scrie pe portul serial și observă că acest cod este apelat o singură dată la fiecare repornire. Încearcă să repornești dispozitivul folosind comutatorul de alimentare de pe lateral pentru a vedea că această funcție este apelată de fiecare dată când dispozitivul repornește.

## O privire mai aprofundată asupra computerelor cu o singură placă

În lecția precedentă, am prezentat computerele cu o singură placă. Acum să le analizăm mai în detaliu.

### Raspberry Pi

![Sigla Raspberry Pi](../../../../../translated_images/ro/raspberry-pi-logo.4efaa16605cee054.webp)

Fundația [Raspberry Pi](https://www.raspberrypi.org) este o organizație caritabilă din Regatul Unit, înființată în 2009 pentru a promova studiul informaticii, în special în școli. Ca parte a acestei misiuni, fundația a dezvoltat un computer cu o singură placă, numit Raspberry Pi. În prezent, există 3 variante de Raspberry Pi: versiunea standard, modelul mai mic Pi Zero și un modul de calcul care poate fi încorporat în dispozitivul tău IoT final.

![Un Raspberry Pi 4](../../../../../translated_images/ro/raspberry-pi-4.fd4590d308c3d456.webp)

Cea mai recentă versiune standard de Raspberry Pi este Raspberry Pi 4B. Acesta are un procesor cu patru nuclee (4 nuclee) care funcționează la 1,5 GHz, 2, 4 sau 8 GB de RAM, Ethernet gigabit, Wi-Fi, 2 porturi HDMI compatibile cu ecrane 4K, un port de ieșire audio și video compozit, porturi USB (2 USB 2.0, 2 USB 3.0), 40 de pini GPIO, un conector pentru camera Raspberry Pi și un slot pentru card SD. Toate acestea sunt pe o placă de 88 mm x 58 mm x 19,5 mm, alimentată de o sursă USB-C de 3 A. Prețurile încep de la$35

> 💁 Există și un Pi400, un computer all-in-one cu un Pi4 încorporat într-o tastatură.

![Un Raspberry Pi Zero](../../../../../translated_images/ro/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero este mult mai mic și consumă mai puțină energie. Are un procesor cu un singur nucleu, de 1 GHz, 512 MB de RAM și Wi-Fi (la modelul Zero W), un singur port HDMI, un port micro-USB, 40 de pini GPIO, un conector pentru camera Raspberry Pi și un slot pentru card SD. Măsoară 65 mm x 30 mm x 5 mm și consumă foarte puțină energie. Prețul modelului Zero este de$5$10.

> 🎓 Procesoarele ambelor modele folosesc arhitectura ARM, spre deosebire de procesoarele Intel/și AMD x86 sau x64 pe care le găsești în majoritatea PC-urilor și Mac-urilor. Acestea sunt asemănătoare procesoarelor din unele microcontrolere, precum și celor din aproape toate telefoanele mobile, Microsoft Surface X și noile computere Apple Mac bazate pe Apple Silicon.

Toate variantele Raspberry Pi rulează o versiune de Debian Linux numită Raspberry Pi OS. Aceasta este disponibilă într-o versiune lite, fără desktop, ideală pentru proiecte „headless”, în care nu ai nevoie de ecran, sau într-o versiune completă, cu mediu desktop, browser web, aplicații de birou, instrumente de programare și jocuri. Deoarece sistemul de operare este o versiune de Debian Linux, poți instala orice aplicație sau instrument care rulează pe Debian și este compatibil cu procesorul ARM din Pi.

#### Sarcină

Documentează-te despre Raspberry Pi.

Dacă folosești un Raspberry Pi pentru aceste lecții, citește despre diferitele componente hardware de pe placă.

* Poți găsi detalii despre procesoarele folosite pe [pagina cu documentația hardware Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Citește despre procesorul folosit în Pi-ul tău.
* Identifică pinii GPIO. Citește mai multe despre aceștia în [documentația GPIO pentru Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Folosește [ghidul de utilizare a pinilor GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) pentru a identifica diferiții pini de pe Pi-ul tău.

### Programarea computerelor cu o singură placă

Computerele cu o singură placă sunt computere complete, care rulează un sistem de operare complet. Asta înseamnă că poți folosi o gamă largă de limbaje de programare, cadre de lucru și instrumente pentru a le programa, spre deosebire de microcontrolere, care depind de suportul oferit de cadre de lucru precum Arduino. Majoritatea limbajelor de programare au biblioteci care pot accesa pinii GPIO pentru a trimite și a primi date de la senzori și actuatoare.

✅ Cu ce limbaje de programare ești familiarizat? Sunt compatibile cu Linux?

Cel mai des folosit limbaj de programare pentru dezvoltarea aplicațiilor IoT pe un Raspberry Pi este Python. Există un ecosistem vast de componente hardware concepute pentru Pi, iar aproape toate includ codul necesar pentru a le folosi prin biblioteci Python. Unele dintre aceste ecosisteme se bazează pe așa-numitele „hats” — numite astfel pentru că se așază deasupra Pi-ului ca o pălărie și se conectează la pinii GPIO cu 40 de pini printr-un conector mare. Aceste extensii oferă funcții suplimentare, precum ecrane, senzori, mașinuțe controlate de la distanță sau adaptoare care permit conectarea senzorilor prin cabluri standardizate

### Utilizarea computerelor cu o singură placă în implementările IoT profesionale

Computerele cu o singură placă sunt folosite în implementări IoT profesionale, nu doar ca kituri pentru dezvoltatori. Ele pot oferi o modalitate puternică de a controla hardware-ul și de a executa sarcini complexe, cum ar fi rularea modelelor de învățare automată. De exemplu, există un [modul de calcul Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) care oferă toată puterea unui Raspberry Pi 4, dar într-un format compact și mai ieftin, fără majoritatea porturilor și conceput pentru a fi instalat în hardware personalizat.

---

## 🚀 Provocare

Provocarea din ultima lecție a fost să enumeri cât mai multe dispozitive IoT pe care le ai acasă, la școală sau la locul de muncă. Pentru fiecare dispozitiv din această listă, crezi că este construit în jurul unui microcontroler, al unui computer cu o singură placă sau chiar al unei combinații între cele două?

## Test de după lecție

[Test de după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Recapitulare și studiu individual

* Citește [ghidul de inițiere Arduino](https://www.arduino.cc/en/Guide/Introduction) pentru a înțelege mai bine platforma Arduino.
* Citește [introducerea în Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) pentru a afla mai multe despre Raspberry Pi.
* Află mai multe despre unele dintre conceptele și acronimele din [articolul „Ce naiba sunt CPU-urile, MPU-urile, MCU-urile și GPU-urile?” din Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Folosește aceste ghiduri, împreună cu costurile afișate accesând linkurile din [ghidul hardware](../../../hardware.md) pentru a decide ce platformă hardware vrei să folosești sau dacă ai prefera să utilizezi un dispozitiv virtual.

## Temă

[Compară și evidențiază diferențele dintre microcontrolere și computerele cu o singură placă](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->