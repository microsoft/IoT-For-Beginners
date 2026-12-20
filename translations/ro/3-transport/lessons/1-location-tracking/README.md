# Urmărirea locației

![O prezentare generală a lecției sub formă de schiță](../../../../../translated_images/ro/lesson-11.9fddbac4b664c6d5.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introducere

Procesul principal prin care alimentele ajung de la fermier la consumator presupune încărcarea lăzilor cu produse agricole în camioane, nave, avioane sau alte vehicule comerciale de transport și livrarea alimentelor undeva — fie direct unui client, fie într-un depozit central pentru procesare. Întregul proces, de la fermă până la consumator, face parte dintr-un proces numit *lanț de aprovizionare*. Videoclipul de mai jos, realizat de W. P. Carey School of Business de la Arizona State University, prezintă mai detaliat conceptul de lanț de aprovizionare și modul în care acesta este gestionat.

[![Ce este gestionarea lanțului de aprovizionare? Un videoclip de la W. P. Carey School of Business de la Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Faceți clic pe imaginea de mai sus pentru a viziona un videoclip

Adăugarea dispozitivelor IoT poate îmbunătăți considerabil lanțul de aprovizionare, permițându-vă să gestionați locația articolelor, să planificați mai bine transportul și manipularea mărfurilor și să reacționați mai rapid la probleme.

Atunci când gestionați o flotă de vehicule, precum camioanele, este util să știți unde se află fiecare vehicul la un moment dat. Vehiculele pot fi echipate cu senzori GPS care transmit locația către sistemele IoT, permițând proprietarilor să le localizeze cu precizie, să vadă traseul parcurs și să știe când vor ajunge la destinație. Majoritatea vehiculelor circulă în afara ariei de acoperire Wi-Fi, așa că folosesc rețele celulare pentru a trimite acest tip de date. Uneori, senzorul GPS este încorporat în dispozitive IoT mai complexe, cum ar fi registrele electronice de bord. Aceste dispozitive urmăresc timpul de deplasare al unui camion pentru a se asigura că șoferii respectă legislația locală privind programul de lucru.

În această lecție veți învăța cum să urmăriți locația unui vehicul folosind un senzor de poziționare globală (GPS) .

În această lecție vom aborda:

* [Vehicule conectate](#connected-vehicles)
* [Coordonate geospațiale](#geospatial-coordinates)
* [Sisteme de poziționare globală (GPS)](#global-positioning-systems-gps)
* [Citirea datelor senzorului GPS](#read-gps-sensor-data)
* [Date GPS NMEA](#nmea-gps-data)
* [Decodificarea datelor senzorului GPS](#decode-gps-sensor-data)

## Vehicule conectate

IoT transformă modul în care sunt transportate mărfurile prin crearea unor flote de *vehicule conectate*. Aceste vehicule sunt conectate la sisteme IT centrale, cărora le transmit informații despre locația lor și alte date provenite de la senzori. O flotă de vehicule conectate oferă numeroase beneficii:

* Urmărirea locației — puteți localiza cu precizie un vehicul în orice moment, ceea ce vă permite să:

  * Primiți alerte când un vehicul este pe cale să ajungă la destinație, astfel încât să pregătiți o echipă pentru descărcare
  * Localizați vehiculele furate
  * Combinați datele despre locație și traseu cu informațiile despre trafic pentru a redirecționa vehiculele în timpul călătoriei
  * Respectați obligațiile fiscale. Unele țări taxează vehiculele în funcție de numărul de kilometri parcurși pe drumurile publice (cum ar fi [sistemul RUC din Noua Zeelandă](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), așa că, dacă știți când se află vehiculul pe drumuri publice și când pe drumuri private, puteți calcula mai ușor taxele datorate.
  * Știți unde să trimiteți echipele de întreținere în cazul unei defecțiuni

* Telemetria șoferului — posibilitatea de a vă asigura că șoferii respectă limitele de viteză, iau virajele la viteze adecvate, frânează din timp și eficient și conduc în siguranță. Vehiculele conectate pot avea și camere pentru înregistrarea incidentelor. Acest lucru poate fi asociat cu asigurarea, oferind tarife reduse șoferilor buni.

* Respectarea programului de lucru al șoferilor — asigurarea faptului că șoferii conduc numai în intervalul permis de lege, pe baza orelor la care pornesc și opresc motorul.

Aceste beneficii pot fi combinate — de exemplu, respectarea programului de lucru al șoferilor poate fi combinată cu urmărirea locației pentru a-i redirecționa dacă nu pot ajunge la destinație în intervalul de conducere permis. Acestea pot fi combinate și cu alte date de telemetrie specifice vehiculului, precum temperatura măsurată în camioanele cu temperatură controlată, pentru a redirecționa vehiculele dacă traseul actual ar împiedica păstrarea mărfurilor la temperatura necesară.

> 🎓 Logistica este procesul de transportare a mărfurilor dintr-un loc în altul, de exemplu de la o fermă la un supermarket, trecând prin unul sau mai multe depozite. Un fermier ambalează lăzi cu roșii, care sunt încărcate într-un camion și livrate la un depozit central, apoi sunt puse într-un al doilea camion, care poate conține un amestec de diferite tipuri de produse, iar acestea sunt livrate apoi unui supermarket.

Componenta esențială a urmăririi vehiculelor este GPS-ul — senzori care le pot determina locația oriunde pe Pământ. În această lecție veți învăța cum să folosiți un senzor GPS, începând cu modul de definire a unei locații pe Pământ.

## Coordonate geospațiale

Coordonatele geospațiale sunt folosite pentru a defini puncte de pe suprafața Pământului, la fel cum coordonatele pot fi folosite pentru a desena un pixel pe ecranul unui computer sau pentru a poziționa cusături în broderia în cruciuliță. Pentru un singur punct, există o pereche de coordonate. De exemplu, campusul Microsoft din Redmond, Washington, SUA, se află la coordonatele 47.6423109, -122.1390293.

### Latitudine și longitudine

Pământul este o sferă — un cerc tridimensional. Din acest motiv, punctele sunt definite prin împărțirea sa în 360 de grade, la fel ca în geometria cercurilor. Latitudinea măsoară numărul de grade de la nord la sud, iar longitudinea măsoară numărul de grade de la est la vest.

> 💁 Nimeni nu știe cu adevărat motivul inițial pentru care cercurile sunt împărțite în 360 de grade. Pagina de pe Wikipedia despre [unghiul (în grade) acoperă](https://wikipedia.org/wiki/Degree_(angle)) câteva dintre posibilele explicații.

![Linii de latitudine de la 90° la Polul Nord, 45° la jumătatea distanței dintre Polul Nord și Ecuator, 0° la Ecuator, -45° la jumătatea distanței dintre Ecuator și Polul Sud și -90° la Polul Sud](../../../../../translated_images/ro/latitude-lines.11d8d91dfb2014a5.webp)

Latitudinea se măsoară folosind linii care înconjoară Pământul și sunt paralele cu Ecuatorul, împărțind emisferele nordică și sudică în câte 90°. Ecuatorul se află la 0°, Polul Nord la 90°, cunoscut și ca 90° Nord, iar Polul Sud la -90°, sau 90° Sud.

Longitudinea se măsoară ca numărul de grade spre est și spre vest. Originea de 0° a longitudinii se numește *Meridianul Greenwich*, și a fost definită în 1884 ca o linie de la Polul Nord la Polul Sud, care trece prin [Observatorul Regal din Greenwich, Anglia](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Linii de longitudine de la -180° la vest de meridianul Greenwich, la 0° pe meridianul Greenwich și până la 180° la est de meridianul Greenwich](../../../../../translated_images/ro/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Un meridian este o linie dreaptă imaginară care se întinde de la Polul Nord la Polul Sud, formând un semicerc.

Pentru a măsura longitudinea unui punct, se măsoară numărul de grade de-a lungul Ecuatorului, de la meridianul Greenwich până la meridianul care trece prin acel punct. Longitudinea variază de la -180°, sau 180° Vest, trece prin 0° la meridianul Greenwich și ajunge la 180°, sau 180° Est. 180° și -180° se referă la același punct, antimeridianul sau meridianul de 180°. Acesta este un meridian aflat pe partea opusă a Pământului față de meridianul Greenwich.

> 💁 Antimeridianul nu trebuie confundat cu Linia internațională a datei, care se află aproximativ în aceeași poziție, dar nu este o linie dreaptă și își modifică traseul pentru a urma granițele geopolitice.

✅ Documentați-vă: încercați să găsiți latitudinea și longitudinea locației dumneavoastră actuale.

### Grade, minute și secunde versus grade zecimale

În mod tradițional, măsurătorile latitudinii și longitudinii se făceau folosind sistemul sexagesimal, sau baza 60, un sistem de numerație folosit de vechii babilonieni, care au efectuat primele măsurători și înregistrări ale timpului și distanței. Probabil folosiți sistemul sexagesimal în fiecare zi fără să vă dați seama — împărțind orele în 60 de minute și minutele în 60 de secunde.

Longitudinea și latitudinea se măsoară în grade, minute și secunde, o minută fiind 1/60 dintr-un grad, iar o secundă fiind 1/60 dintr-o minută.

De exemplu, la Ecuator:

* 1° de latitudine este egal cu **111,3 kilometri**
* 1 minut de latitudine este egal cu 111,3/60 = **1,855 kilometri**
* 1 secundă de latitudine este egală cu 1,855/60 = **0,031 kilometri**

Simbolul pentru minut este apostroful, iar cel pentru secundă este ghilimeaua. De exemplu, 2 grade, 17 minute și 43 de secunde se scriu 2°17'43". Fracțiunile de secundă se exprimă ca zecimale; de exemplu, o jumătate de secundă este 0°0'0.5".

Calculatoarele nu lucrează în baza 60, așa că, atunci când se folosesc date GPS în majoritatea sistemelor informatice, coordonatele sunt exprimate în grade zecimale. De exemplu, 2°17'43" înseamnă 2,295277. Simbolul gradului este de obicei omis.

Coordonatele unui punct sunt întotdeauna exprimate ca `latitude, longitude`, așadar, exemplul anterior al campusului Microsoft, la 47.6423109,-122.117198, are:

* O latitudine de 47.6423109 (47.6423109 grade la nord de Ecuator)
* O longitudine de -122.1390293 (122.1390293 grade la vest de meridianul Greenwich).

![Campusul Microsoft la 47.6423109,-122.117198](../../../../../translated_images/ro/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Sisteme de poziționare globală (GPS)

Sistemele GPS folosesc mai mulți sateliți care orbitează în jurul Pământului pentru a vă localiza poziția. Probabil ați folosit sisteme GPS fără să vă dați seama — pentru a vă găsi locația într-o aplicație de hărți de pe telefon, precum Apple Maps sau Google Maps, pentru a vedea unde se află mașina comandată printr-o aplicație precum Uber sau Lyft ori când folosiți navigația prin satelit (GPS) din mașina dumneavoastră.

> 🎓 Sateliții din sistemele de navigație prin satelit sunt sateliți GPS!

Sistemele GPS funcționează cu ajutorul unui număr de sateliți care transmit un semnal cu poziția curentă a fiecăruia și o marcă temporală precisă. Aceste semnale sunt transmise prin unde radio și sunt recepționate de o antenă din senzorul GPS. Senzorul GPS detectează aceste semnale și, folosind ora curentă, măsoară cât timp a durat până când semnalul a ajuns de la satelit la senzor. Deoarece viteza undelor radio este constantă, senzorul GPS poate folosi marca temporală transmisă pentru a calcula cât de departe se află de satelit. Combinând pozițiile transmise de cel puțin 3 sateliți cu datele primite, senzorul GPS își poate determina cu precizie locația pe Pământ.

> 💁 Senzorii GPS au nevoie de antene pentru a detecta undele radio. Antenele încorporate în camioanele și mașinile cu GPS de bord sunt poziționate astfel încât să recepționeze un semnal bun, de obicei pe parbriz sau pe acoperiș. Dacă folosiți un sistem GPS separat, precum un smartphone sau un dispozitiv IoT, asigurați-vă că antena încorporată în sistemul GPS sau în telefon are o vedere neobstrucționată spre cer, de exemplu dacă este montată pe parbriz.

![Cunoscând distanța dintre senzor și mai mulți sateliți, locația poate fi calculată](../../../../../translated_images/ro/gps-satellites.04acf1148fe25fbf.webp)

Sateliții GPS orbitează în jurul Pământului și nu se află într-un punct fix deasupra senzorului, așa că datele de localizare includ altitudinea deasupra nivelului mării, precum și latitudinea și longitudinea.

GPS-ul avea odinioară limitări ale preciziei impuse de armata SUA, care restrângeau precizia la aproximativ 5 metri. Această limitare a fost eliminată în 2000, permițând o precizie de 30 de centimetri. Nu este întotdeauna posibil să se obțină această precizie din cauza interferențelor cu semnalele.

✅ Dacă aveți un smartphone, deschideți aplicația de hărți și verificați cât de precisă este locația dumneavoastră. Este posibil să dureze puțin până când telefonul detectează mai mulți sateliți și obține o locație mai precisă.

> 💁 Sateliții conțin ceasuri atomice incredibil de precise, dar acestea deviază cu 38 de microsecunde ((0,0000038 secunde)) pe zi față de ceasurile atomice de pe Pământ, deoarece timpul încetinește pe măsură ce viteza crește, conform predicțiilor teoriilor relativității speciale și generale ale lui Einstein — sateliții se deplasează mai repede decât rotația Pământului. Această deviere a fost folosită pentru a demonstra predicțiile relativității speciale și generale și trebuie compensată la proiectarea sistemelor GPS. Literalmente, timpul trece mai lent pe un satelit GPS.

Sisteme GPS au fost dezvoltate și lansate de mai multe țări și uniuni politice, printre care SUA, Rusia, Japonia, India, UE și China. Senzorii GPS moderni se pot conecta la majoritatea acestor sisteme pentru a obține localizări mai rapide și mai precise.

> 🎓 Grupurile de sateliți din fiecare sistem sunt numite constelații.

## Citirea datelor senzorului GPS

Majoritatea senzorilor GPS transmit datele GPS prin UART.

> ⚠️ UART a fost prezentat în [proiectul 2, lecția 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Recapitulați lecția respectivă dacă este necesar.

Puteți folosi un senzor GPS pe dispozitivul IoT pentru a obține date GPS.

### Sarcină — conectați un senzor GPS și citiți datele GPS

Urmați ghidul relevant pentru a citi date GPS folosind dispozitivul IoT:

* [Arduino — Wio Terminal](wio-terminal-gps-sensor.md)
* [Computer cu o singură placă — Raspberry Pi](pi-gps-sensor.md)
* [Computer cu o singură placă — dispozitiv virtual](virtual-device-gps-sensor.md)

## Date GPS NMEA

Când ați rulat codul, este posibil să fi văzut în rezultat ceea ce părea a fi o înșiruire fără sens. De fapt, acestea sunt date GPS standard și fiecare element are o semnificație.

Senzorii GPS transmit date folosind mesaje NMEA, conform standardului NMEA 0183. NMEA este un acronim pentru [Asociația Națională pentru Electronică Marină](https://www.nmea.org), o organizație comercială cu sediul în SUA, care stabilește standarde de comunicare între echipamentele electronice marine.

> 💁 Acest standard este proprietar și se vinde cu cel puțin 2.000 de dolari SUA, însă există suficiente informații despre el în domeniul public încât cea mai mare parte a standardului a fost reconstituită prin inginerie inversă și poate fi folosită în cod open source și în alte tipuri de cod necomercial.$2.000, însă există suficiente informații despre el în domeniul public încât cea mai mare parte a standardului a fost reconstituită prin inginerie inversă și poate fi folosită în cod open source și în alte tipuri de cod necomercial.

Aceste mesaje sunt bazate pe text. Fiecare mesaj constă dintr-o *propoziție* care începe cu un `$` caracter, urmat de 2 caractere care indică sursa mesajului (de exemplu, GP pentru sistemul GPS al SUA, GN pentru GLONASS, sistemul GPS rusesc), și 3 caractere care indică tipul mesajului. Restul mesajului este alcătuit din câmpuri separate prin virgule și se încheie cu un caracter de linie nouă.

Unele dintre tipurile de mesaje care pot fi recepționate sunt:

| Tip | Descriere |
| ---- | ----------- |
| GGA | Date despre poziția GPS, inclusiv latitudinea, longitudinea și altitudinea senzorului GPS, precum și numărul de sateliți vizibili folosiți la calcularea acestei poziții. |
| ZDA | Data și ora curente, inclusiv fusul orar local |
| GSV | Detalii despre sateliții vizibili — definiți ca sateliții de la care senzorul GPS poate detecta semnale |

> 💁 Datele GPS includ marcaje temporale, astfel încât dispozitivul IoT poate obține ora de la un senzor GPS, dacă este necesar, în loc să se bazeze pe un server NTP sau pe un ceas intern în timp real.

Mesajul GGA include locația curentă folosind formatul `(dd)dmm.mmmm` formatul, împreună cu un singur caracter care indică direcția. În `d` format, reprezintă grade, iar `m` reprezintă minute, secundele fiind exprimate ca zecimale ale minutelor. De exemplu, 2°17'43" ar fi 217.716666667 — 2 grade și 17.716666667 minute.

Caracterul care indică direcția poate fi `N` sau `S` pentru latitudine, indicând nord sau sud, și `E` sau `W` pentru longitudine, indicând est sau vest. De exemplu, o latitudine de 2°17'43" ar avea caracterul de direcție `N`, iar -2°17'43" ar avea caracterul de direcție `S`.

De exemplu, propoziția NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Partea care reprezintă latitudinea este `4738.538654,N`, care se convertește în 47.6423109 în grade zecimale. `4738.538654` este 47.6423109, iar direcția este `N` (nord), deci este o latitudine pozitivă.

* Partea care reprezintă longitudinea este `12208.341758,W`, care se convertește în -122.1390293 în grade zecimale. `12208.341758` este 122.1390293°, iar direcția este `W` (vest), deci este o longitudine negativă.

## Decodarea datelor de la senzorul GPS

În loc să folosiți datele NMEA brute, este mai bine să le decodați într-un format mai util. Puteți folosi mai multe biblioteci open source pentru a extrage date utile din mesajele NMEA brute.

### Sarcină — decodarea datelor de la senzorul GPS

Parcurgeți ghidul relevant pentru a decoda datele senzorului GPS folosind dispozitivul IoT:

* [Arduino — Wio Terminal](wio-terminal-gps-decode.md)
* [Computer cu o singură placă — Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-gps-decode.md)

---

## 🚀 Provocare

Scrieți propriul decodor NMEA! În loc să vă bazați pe biblioteci de la terți pentru a decoda propozițiile NMEA, puteți scrie propriul decodor pentru a extrage latitudinea și longitudinea din propozițiile NMEA?

## Test după curs

[Test după curs](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Recapitulare și studiu individual

* Citiți mai multe despre coordonatele geospațiale pe [pagina despre sistemul de coordonate geografice de pe Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Citiți despre meridianele de origine de pe alte corpuri cerești în afară de Pământ pe [pagina despre meridianul de origine de pe Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Documentați-vă despre diversele sisteme GPS ale guvernelor și uniunilor politice din lume, cum ar fi UE, Japonia, Rusia, India și SUA.

## Temă

[Investigați alte date GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->