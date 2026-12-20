# Introducere în IoT

![O prezentare generală a lecției sub formă de sketchnote](../../../../../translated_images/ro/lesson-1.2606670fa61ee904.webp)

> Sketchnote realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

Această lecție a fost predată în cadrul seriei [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lecția a fost predată în 2 videoclipuri: o lecție de 1 oră și o sesiune de întrebări și răspunsuri de 1 oră, în care au fost aprofundate anumite părți ale lecției și s-a răspuns la întrebări.

[![Lecția 1: Introducere în IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lecția 1: Introducere în IoT - sesiune de întrebări și răspunsuri](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Faceți clic pe imaginile de mai sus pentru a viziona videoclipurile

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introducere

Această lecție acoperă câteva noțiuni introductive despre Internetul lucrurilor și vă ajută să începeți configurarea hardware-ului.

În această lecție vom aborda:

* [Ce este „Internetul lucrurilor”?](#what-is-the-internet-of-things)
* [Dispozitive IoT](#iot-devices)
* [Configurarea dispozitivului](#set-up-your-device)
* [Aplicații IoT](#applications-of-iot)
* [Exemple de dispozitive IoT pe care le-ați putea avea în jurul vostru](#examples-of-iot-devices-you-may-have-around-you)

## Ce este „Internetul lucrurilor”?

Termenul „Internetul lucrurilor” a fost inventat de [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) în 1999, pentru a descrie conectarea Internetului la lumea fizică prin intermediul senzorilor. De atunci, termenul a fost folosit pentru a descrie orice dispozitiv care interacționează cu lumea fizică din jurul său, fie prin colectarea datelor de la senzori, fie prin interacțiuni cu lumea reală prin intermediul actuatoarelor (dispozitive care fac ceva, precum pornirea unui întrerupător sau aprinderea unui LED), de obicei conectate la alte dispozitive sau la Internet.

> **Senzorii** colectează informații din lumea înconjurătoare, precum viteza, temperatura sau poziția.
>
> **Actuatoarele** transformă semnalele electrice în interacțiuni cu lumea reală, cum ar fi declanșarea unui întrerupător, aprinderea luminilor, producerea de sunete sau trimiterea de semnale de control către alte componente hardware, de exemplu, pentru a porni o priză.

IoT, ca domeniu tehnologic, înseamnă mai mult decât dispozitive — include servicii bazate pe cloud care pot procesa datele senzorilor sau pot trimite solicitări către actuatoarele conectate la dispozitivele IoT. Include și dispozitive care nu au sau nu au nevoie de conectivitate la Internet, numite adesea dispozitive edge. Acestea pot procesa datele senzorilor și le pot răspunde singure, de obicei folosind modele de IA antrenate în cloud.

IoT este un domeniu tehnologic aflat în rapidă dezvoltare. Se estimează că până la sfârșitul anului 2020 au fost instalate și conectate la Internet 30 de miliarde de dispozitive IoT. Privind spre viitor, se estimează că până în 2025 dispozitivele IoT vor colecta aproape 80 de zettabytes de date, adică 80 de trilioane de gigabytes. Este o cantitate enormă de date!

![Un grafic care arată numărul de dispozitive IoT active în timp, cu o creștere de la sub 5 miliarde în 2015 la peste 30 de miliarde în 2025](../../../../../images/connected-iot-devices.svg)

✅ Faceți puțină cercetare: Cât din datele generate de dispozitivele IoT este folosit efectiv și cât se irosește? De ce sunt ignorate atât de multe date?

Aceste date sunt esențiale pentru succesul IoT. Pentru a avea succes ca dezvoltator IoT, trebuie să înțelegeți ce date trebuie colectate, cum să le colectați, cum să luați decizii pe baza lor și cum să folosiți aceste decizii pentru a interacționa cu lumea fizică, dacă este necesar.

## Dispozitive IoT

Litera **T** din IoT înseamnă **Lucruri** — dispozitive care interacționează cu lumea fizică din jurul lor, fie prin colectarea datelor de la senzori, fie prin interacțiuni cu lumea reală prin intermediul actuatoarelor.

Dispozitivele destinate producției sau uzului comercial, cum ar fi trackerele de fitness pentru consumatori sau controlerele industriale pentru utilaje, sunt de obicei realizate la comandă. Acestea folosesc plăci cu circuite personalizate și poate chiar procesoare special concepute pentru a răspunde cerințelor unei anumite sarcini, fie că trebuie să fie suficient de mici pentru a încăpea la încheietura mâinii, fie suficient de rezistente pentru a funcționa într-un mediu industrial cu temperaturi ridicate, solicitări intense sau vibrații puternice.

Dacă sunteți dezvoltator și învățați despre IoT sau creați un prototip de dispozitiv, va trebui să începeți cu un kit de dezvoltare. Acestea sunt dispozitive IoT de uz general, concepute pentru dezvoltatori și dotate adesea cu funcții care nu se găsesc pe un dispozitiv destinat producției, precum un set de pini externi pentru conectarea senzorilor sau actuatoarelor, hardware pentru depanare ori resurse suplimentare care ar adăuga costuri inutile în cazul unei producții la scară largă.

Aceste kituri de dezvoltare se împart de obicei în două categorii: microcontrolere și computere cu o singură placă. Le vom prezenta aici, iar în lecția următoare le vom analiza mai în detaliu.

> 💁 Telefonul vostru poate fi considerat și el un dispozitiv IoT de uz general, cu senzori și actuatoare încorporate. Diferite aplicații folosesc senzorii și actuatoarele în moduri diferite și cu servicii cloud diferite. Puteți găsi chiar și tutoriale IoT care folosesc o aplicație de telefon drept dispozitiv IoT.

### Microcontrolere

Un microcontroler (numit și MCU, prescurtare de la microcontroller unit) este un calculator de mici dimensiuni alcătuit din:

🧠 Una sau mai multe unități centrale de procesare (CPU-uri) — „creierul” microcontrolerului, care rulează programul vostru

💾 Memorie (RAM și memorie pentru programe) — locul în care sunt stocate programul, datele și variabilele

🔌 Conexiuni de intrare/ieșire (I/O) programabile — pentru conectarea la periferice externe (dispozitive conectate) precum senzorii și actuatoarele

Microcontrolerele sunt, de obicei, dispozitive de calcul cu cost redus; prețul mediu al celor folosite în hardware-ul personalizat a scăzut la aproximativ US$0.50, iar unele dispozitive costă doar US$0.03. Kiturile de dezvoltare pot costa doar US$4, iar prețul crește pe măsură ce adăugați funcții. Kitul [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), un kit de dezvoltare cu microcontroler de la [Seeed studios](https://www.seeedstudio.com) care are senzori, actuatoare, WiFi și un ecran, costă aproximativ US$30.

![Un Wio Terminal](../../../../../translated_images/ro/wio-terminal.b8299ee16587db9a.webp)

> 💁 Când căutați microcontrolere pe Internet, aveți grijă dacă folosiți termenul **MCU** deoarece veți găsi multe rezultate despre Marvel Cinematic Universe, nu despre microcontrolere.

Microcontrolerele sunt concepute pentru a fi programate să îndeplinească un număr limitat de sarcini foarte specifice, nu pentru a funcționa ca niște calculatoare de uz general, precum PC-urile sau Mac-urile. Cu excepția unor situații foarte specifice, nu puteți conecta un monitor, o tastatură și un mouse și să le folosiți pentru sarcini de uz general.

Kiturile de dezvoltare cu microcontroler sunt livrate de obicei cu senzori și actuatoare suplimentare încorporate. Majoritatea plăcilor au unul sau mai multe LED-uri pe care le puteți programa, precum și alte dispozitive, cum ar fi conectori standard pentru adăugarea de senzori sau actuatoare din ecosistemele diverșilor producători, ori senzori încorporați (de obicei, cei mai populari, precum senzorii de temperatură). Unele microcontrolere au conectivitate wireless încorporată, precum Bluetooth sau WiFi, sau au pe placă microcontrolere suplimentare pentru a adăuga această conectivitate.

> 💁 Microcontrolerele sunt programate de obicei în C/C++.

### Calculatoare cu o singură placă

Un calculator cu o singură placă este un dispozitiv de calcul de mici dimensiuni, care reunește toate elementele unui calculator complet pe o singură placă mică. Aceste dispozitive au specificații apropiate de cele ale unui PC sau Mac desktop ori laptop, rulează un sistem de operare complet, dar sunt mici, consumă mai puțină energie și sunt mult mai ieftine.

![Un Raspberry Pi 4](../../../../../translated_images/ro/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi este unul dintre cele mai populare calculatoare cu o singură placă.

La fel ca un microcontroler, un calculator cu o singură placă are un CPU, memorie și pini de intrare/ieșire, dar are funcții suplimentare, precum un cip grafic care permite conectarea monitoarelor, ieșiri audio și porturi USB pentru conectarea tastaturilor, mouse-urilor și altor dispozitive USB standard, cum ar fi camerele web sau unitățile de stocare externe. Programele sunt stocate pe carduri SD sau pe hard diskuri, împreună cu un sistem de operare, în loc să fie stocate pe un cip de memorie încorporat în placă.

> 🎓 Vă puteți gândi la un calculator cu o singură placă drept o versiune mai mică și mai ieftină a PC-ului sau Mac-ului pe care citiți acum acest text, cu adăugarea pinilor GPIO (intrare de uz general/ieșire) pentru interacțiunea cu senzorii și actuatoarele.

Calculatoarele cu o singură placă sunt calculatoare cu toate funcțiile, așa că pot fi programate în orice limbaj. Dispozitivele IoT sunt programate de obicei în Python.

### Alegerea hardware-ului pentru restul lecțiilor

Toate lecțiile următoare includ teme în care veți folosi un dispozitiv IoT pentru a interacționa cu lumea fizică și a comunica cu cloud-ul. Fiecare lecție acceptă 3 opțiuni de dispozitive — Arduino (folosind un Wio Terminal de la Seeed Studios), sau un calculator cu o singură placă, fie un dispozitiv fizic (un Raspberry Pi 4) fie un calculator virtual cu o singură placă, care rulează pe PC-ul sau Mac-ul vostru.

Puteți citi despre hardware-ul necesar pentru a finaliza toate temele în [ghidul hardware](../../../hardware.md).

> 💁 Nu trebuie să cumpărați hardware IoT pentru a finaliza temele; puteți face totul folosind un calculator virtual cu o singură placă.

Alegerea hardware-ului vă aparține — depinde de ce aveți la dispoziție acasă sau la școală și de limbajul de programare pe care îl cunoașteți sau doriți să îl învățați. Ambele variante hardware folosesc același ecosistem de senzori, așa că, dacă începeți cu una, puteți trece la cealaltă fără să înlocuiți cea mai mare parte a kitului. Calculatorul virtual cu o singură placă oferă o experiență de învățare echivalentă cu cea de pe un Raspberry Pi, iar cea mai mare parte a codului poate fi transferată pe Pi dacă vă procurați în cele din urmă un dispozitiv și senzori.

### Kit de dezvoltare Arduino

Dacă vă interesează să învățați dezvoltarea pentru microcontrolere, puteți realiza temele folosind un dispozitiv Arduino. Veți avea nevoie de cunoștințe de bază de programare în C/C++; lecțiile vor acoperi doar codul relevant pentru cadrul Arduino, senzorii și actuatoarele folosite și bibliotecile care interacționează cu cloud-ul.

Pentru teme se va folosi [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) cu [extensia PlatformIO pentru dezvoltarea cu microcontrolere](https://platformio.org). Dacă aveți experiență cu acest instrument, puteți folosi și Arduino IDE, însă nu vor fi furnizate instrucțiuni.

### Kit de dezvoltare pentru calculator cu o singură placă

Dacă vă interesează să învățați dezvoltarea IoT folosind calculatoare cu o singură placă, puteți realiza temele folosind un Raspberry Pi sau un dispozitiv virtual care rulează pe PC-ul ori Mac-ul vostru.

Veți avea nevoie de cunoștințe de bază de programare în Python, deoarece lecțiile vor acoperi doar codul relevant pentru senzorii și actuatoarele folosite și bibliotecile care interacționează cu cloud-ul.

> 💁 Dacă vreți să învățați să programați în Python, consultați următoarele două serii video:
>
> * [Python pentru începători](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Mai mult Python pentru începători](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Pentru teme se va folosi [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Dacă folosiți un Raspberry Pi, îl puteți rula cu versiunea completă pentru desktop a Raspberry Pi OS și puteți scrie tot codul direct pe Pi folosind [versiunea de VS Code pentru Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), sau îl puteți rula ca dispozitiv fără interfață grafică și puteți scrie codul de pe PC-ul sau Mac-ul vostru folosind VS Code și extensia [Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) care vă permite să vă conectați la Pi și să editați, să depanați și să rulați codul ca și cum ați programa direct pe el.

Dacă alegeți dispozitivul virtual, veți scrie codul direct pe computer. În loc să accesați senzori și actuatoare, veți folosi un instrument pentru a simula acest hardware: acesta va furniza valori ale senzorilor pe care le puteți defini și va afișa pe ecran rezultatele actuatoarelor.

## Configurarea dispozitivului

Înainte de a începe să programați dispozitivul IoT, va trebui să faceți câteva configurări. Urmați instrucțiunile corespunzătoare de mai jos, în funcție de dispozitivul pe care îl veți folosi.

> 💁 Dacă încă nu aveți un dispozitiv, consultați [ghidul hardware](../../../hardware.md) pentru a vă ajuta să decideți ce dispozitiv veți folosi și ce hardware suplimentar trebuie să cumpărați. Nu este nevoie să cumpărați hardware, deoarece toate proiectele pot rula pe hardware virtual.

Aceste instrucțiuni includ linkuri către site-uri terțe ale creatorilor hardware-ului sau instrumentelor pe care le veți folosi. Astfel, vă asigurați că urmați întotdeauna cele mai actualizate instrucțiuni pentru diversele instrumente și componente hardware.

Urmați ghidul corespunzător pentru a vă configura dispozitivul și a realiza un proiect „Hello World”. Acesta va fi primul pas în crearea unei lămpi de veghe IoT pe parcursul celor 4 lecții din această secțiune introductivă.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Calculator cu o singură placă - Raspberry Pi](pi.md)
* [Calculator cu o singură placă - dispozitiv virtual](virtual-device.md)

✅ Veți folosi VS Code atât pentru Arduino, cât și pentru calculatoarele cu o singură placă. Dacă nu l-ați mai folosit, aflați mai multe pe [site-ul VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Aplicații IoT

IoT acoperă o gamă foarte largă de cazuri de utilizare, grupate în câteva categorii generale:

* IoT pentru consumatori
* IoT comercial
* IoT industrial
* IoT pentru infrastructură

✅ Documentează-te puțin: pentru fiecare dintre domeniile descrise mai jos, găsește un exemplu concret care nu este menționat în text.

### IoT pentru consumatori

IoT pentru consumatori se referă la dispozitivele IoT pe care consumatorii le cumpără și le folosesc acasă. Unele dintre aceste dispozitive sunt extrem de utile, cum ar fi boxele inteligente, sistemele inteligente de încălzire și aspiratoarele robot. Altele sunt discutabile din punctul de vedere al utilității, cum ar fi robinetele cu comandă vocală, pe care apoi nu le poți opri deoarece comanda vocală nu te poate auzi din cauza zgomotului apei care curge.

Dispozitivele IoT pentru consumatori le permit oamenilor să realizeze mai multe în mediul lor, în special celor 1 miliard de persoane cu dizabilități. Aspiratoarele robot pot menține podelele curate pentru persoanele cu probleme de mobilitate, care nu pot aspira singure; cuptoarele cu comandă vocală le permit persoanelor cu vedere sau control motor limitat să-și încălzească cuptoarele folosindu-și doar vocea; iar monitoarele de sănătate le permit pacienților să-și urmărească singuri afecțiunile cronice, cu actualizări mai frecvente și mai detaliate despre starea lor. Aceste dispozitive devin atât de răspândite, încât chiar și copiii mici le folosesc în viața de zi cu zi. De exemplu, în timpul pandemiei de COVID, elevii care făceau școală online setau temporizatoare pe dispozitivele inteligente din locuință pentru a-și urmări temele sau alarme care să le amintească de orele care urmau.

✅ Ce dispozitive IoT pentru consumatori ai asupra ta sau în locuință?

### IoT comercial

IoT comercial se referă la utilizarea IoT la locul de muncă. Într-un birou pot exista senzori de ocupare și detectoare de mișcare care gestionează iluminatul și încălzirea, astfel încât luminile și căldura să fie oprite când nu sunt necesare, reducând costurile și emisiile de carbon. Într-o fabrică, dispozitivele IoT pot monitoriza pericolele pentru siguranță, cum ar fi muncitorii care nu poartă căști de protecție sau nivelurile de zgomot care au devenit periculoase. În comerțul cu amănuntul, dispozitivele IoT pot măsura temperatura spațiilor frigorifice și îl pot alerta pe proprietarul magazinului dacă un frigider sau congelator depășește intervalul de temperatură necesar; de asemenea, pot monitoriza produsele de pe rafturi pentru a le indica angajaților ce produse trebuie reaprovizionate. Industria transporturilor se bazează tot mai mult pe IoT pentru a monitoriza locația vehiculelor, a urmări kilometrajul parcurs pe șosea în vederea taxării utilizatorilor, a verifica orele de conducere și respectarea pauzelor sau a anunța personalul când un vehicul se apropie de un depou, astfel încât să se pregătească pentru încărcare sau descărcare.

✅ Ce dispozitive IoT comerciale ai la școală sau la locul de muncă?

### IoT industrial (IIoT)

IoT industrial, sau IIoT, înseamnă utilizarea dispozitivelor IoT pentru a controla și gestiona utilaje la scară largă. Acesta acoperă o gamă largă de utilizări, de la fabrici la agricultura digitală.

Fabricile folosesc dispozitive IoT în multe moduri diferite. Utilajele pot fi monitorizate cu ajutorul mai multor senzori, care urmăresc lucruri precum temperatura, vibrațiile și viteza de rotație. Aceste date pot fi monitorizate pentru a opri utilajul dacă valorile depășesc anumite limite — de exemplu, dacă se încinge prea tare. Datele pot fi, de asemenea, colectate și analizate în timp pentru a face întreținere predictivă: modelele de IA analizează datele dinaintea unei defecțiuni și le folosesc pentru a anticipa alte defecțiuni înainte ca acestea să se producă.

Agricultura digitală este importantă dacă planeta trebuie să hrănească populația în creștere, mai ales cele 2 miliarde de persoane din 500 de milioane de gospodării care supraviețuiesc bazându-se pe [agricultură de subzistență](https://wikipedia.org/wiki/Subsistence_agriculture). Agricultura digitală poate însemna de la câțiva senzori care costă câțiva dolari fiecare până la instalații comerciale uriașe. Un fermier poate începe prin a monitoriza temperaturile și a folosi [suma gradelor de creștere](https://wikipedia.org/wiki/Growing_degree-day) pentru a prezice când va fi gata recolta. Poate conecta monitorizarea umidității solului la sisteme automate de irigare, pentru a le da plantelor toată apa de care au nevoie, dar nu mai mult, astfel încât culturile să nu se usuce și apa să nu fie irosită. Fermierii merg chiar mai departe și folosesc drone, date satelitare și IA pentru a monitoriza creșterea culturilor, bolile și calitatea solului pe suprafețe agricole întinse.

✅ Ce alte dispozitive IoT i-ar putea ajuta pe fermieri?

### IoT pentru infrastructură

IoT pentru infrastructură înseamnă monitorizarea și controlul infrastructurii locale și globale pe care oamenii o folosesc în fiecare zi.

[Orașele inteligente](https://wikipedia.org/wiki/Smart_city) sunt zone urbane care folosesc dispozitive IoT pentru a colecta date despre oraș și a le utiliza pentru a îmbunătăți modul în care acesta funcționează. Aceste orașe sunt de obicei administrate prin colaborări între autoritățile locale, mediul academic și afacerile locale, urmărind și gestionând lucruri precum transportul, parcările și poluarea. De exemplu, în Copenhaga, Danemarca, poluarea aerului este o preocupare importantă pentru locuitori, așa că este măsurată, iar datele sunt folosite pentru a indica cele mai curate trasee pentru bicicliști și alergători.

[Rețelele electrice inteligente](https://wikipedia.org/wiki/Smart_grid) permit o analiză mai bună a cererii de energie, colectând date despre consum la nivelul fiecărei locuințe. Aceste date pot orienta deciziile la nivel național, inclusiv unde să fie construite noi centrale electrice, dar și la nivel individual, oferindu-le utilizatorilor informații despre câtă energie consumă, când o consumă și chiar sugestii despre cum să reducă costurile, de exemplu încărcând mașinile electrice noaptea.

✅ Dacă ai putea adăuga dispozitive IoT pentru a măsura orice în locul în care locuiești, ce ai măsura?

## Exemple de dispozitive IoT pe care le-ai putea avea în jur

Ai fi uimit să afli câte dispozitive IoT ai în jur. Scriu aceste rânduri de acasă și am următoarele dispozitive conectate la internet, cu funcții inteligente precum controlul prin aplicație sau prin voce ori posibilitatea de a-mi trimite date pe telefon:

* Mai multe boxe inteligente
* Frigider, mașină de spălat vase, cuptor și cuptor cu microunde
* Monitor de electricitate pentru panouri solare
* Prize inteligente
* Sonerie video și camere de supraveghere
* Termostat inteligent cu mai mulți senzori inteligenți pentru camere
* Dispozitiv de deschidere a ușii garajului
* Sisteme de divertisment la domiciliu și televizoare cu comandă vocală
* Lumini
* Dispozitive de monitorizare a activității fizice și a sănătății

Toate aceste tipuri de dispozitive au senzori și/sau actuatoare și comunică cu internetul. Pot vedea pe telefon dacă ușa garajului este deschisă și îi pot cere boxei inteligente să o închidă. Pot chiar seta un temporizator, astfel încât ușa să se închidă automat dacă este încă deschisă noaptea. Când sună soneria, pot vedea pe telefon cine este la ușă, oriunde m-aș afla în lume, și pot vorbi cu acea persoană prin difuzorul și microfonul încorporate în sonerie. Îmi pot monitoriza glicemia, ritmul cardiac și tiparele de somn, căutând tipare în date pentru a-mi îmbunătăți sănătatea. Îmi pot controla luminile prin cloud și pot sta pe întuneric când îmi cade conexiunea la internet.

---

## 🚀 Provocare

Fă o listă cu cât mai multe dispozitive IoT pe care le găsești acasă, la școală sau la locul de muncă — s-ar putea să fie mai multe decât crezi!!

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Recapitulare și studiu individual

Citește despre beneficiile și eșecurile proiectelor IoT pentru consumatori. Caută pe site-urile de știri articole despre situațiile în care lucrurile au mers prost, de exemplu probleme legate de confidențialitate, probleme hardware sau probleme cauzate de lipsa conectivității.

Câteva exemple:

* Aruncă o privire pe contul de Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(avertisment privind limbajul vulgar)* pentru câteva exemple bune de eșecuri ale IoT pentru consumatori.
* [c|net — Apple Watch mi-a salvat viața: 5 persoane își împărtășesc poveștile](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net — Tehnicianul ADT pledează vinovat pentru că a spionat ani la rând transmisiunile camerelor clienților](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(avertisment: voyeurism fără consimțământ)*

## Temă

[Analizează un proiect IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->