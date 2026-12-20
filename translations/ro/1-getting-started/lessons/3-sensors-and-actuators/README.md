# Interacționează cu lumea fizică folosind senzori și actuatoare

![O prezentare generală a lecției sub formă de sketchnote](../../../../../translated_images/ro/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote realizat de [Nitya Narasimhan](https://github.com/nitya). Fă clic pe imagine pentru o versiune mai mare.

Această lecție a fost predată în cadrul seriei [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lecția a fost predată în două videoclipuri: o lecție de o oră și o oră de consultații în care au fost aprofundate anumite părți ale lecției și s-a răspuns la întrebări.

[![Lecția 3: Interacționează cu lumea fizică folosind senzori și actuatoare](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lecția 3: Interacționează cu lumea fizică folosind senzori și actuatoare - Consultații](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Fă clic pe imaginile de mai sus pentru a viziona videoclipurile

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introducere

Această lecție prezintă două concepte importante pentru dispozitivul tău IoT: senzorii și actuatoarele. Vei lucra și cu ambele, adăugând un senzor de lumină la proiectul tău IoT, apoi un LED controlat de nivelul luminii, pentru a construi o lampă de veghe.

În această lecție vom aborda:

* [Ce sunt senzorii?](#what-are-sensors)
* [Folosește un senzor](#use-a-sensor)
* [Tipuri de senzori](#sensor-types)
* [Ce sunt actuatoarele?](#what-are-actuators)
* [Folosește un actuator](#use-an-actuator)
* [Tipuri de actuatoare](#actuator-types)

## Ce sunt senzorii?

Senzorii sunt dispozitive hardware care detectează lumea fizică, adică măsoară una sau mai multe proprietăți din jurul lor și trimit informațiile către un dispozitiv IoT. Senzorii acoperă o gamă foarte largă de dispozitive, deoarece se pot măsura atât de multe lucruri, de la proprietăți naturale precum temperatura aerului până la interacțiuni fizice precum mișcarea.

Printre senzorii obișnuiți se numără:

* Senzori de temperatură – detectează temperatura aerului sau temperatura mediului în care sunt scufundați. Pentru pasionați și dezvoltatori, aceștia sunt adesea combinați cu senzori de presiune atmosferică și umiditate într-un singur senzor.
* Butoane – detectează când sunt apăsate.
* Senzori de lumină – detectează nivelurile de lumină și pot fi concepuți pentru anumite culori, lumină UV, lumină IR sau lumină vizibilă în general.
* Camere – detectează o reprezentare vizuală a lumii prin realizarea unei fotografii sau transmiterea unui flux video.
* Accelerometre – detectează mișcarea în mai multe direcții.
* Microfoane – detectează sunetul, fie nivelul general al sunetului, fie sunetul direcțional.

✅ Fă câteva cercetări. Ce senzori are telefonul tău?

Toți senzorii au un lucru în comun: transformă ceea ce detectează într-un semnal electric care poate fi interpretat de un dispozitiv IoT. Modul în care este interpretat acest semnal electric depinde de senzor, precum și de protocolul de comunicație folosit pentru a comunica cu dispozitivul IoT.

## Folosește un senzor

Urmează ghidul corespunzător de mai jos pentru a adăuga un senzor la dispozitivul tău IoT:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Calculator cu o singură placă - Raspberry Pi](pi-sensor.md)
* [Calculator cu o singură placă - dispozitiv virtual](virtual-device-sensor.md)

## Tipuri de senzori

Senzorii sunt fie analogici, fie digitali.

### Senzori analogici

Unii dintre cei mai simpli senzori sunt senzorii analogici. Dispozitivul IoT furnizează o tensiune acestor senzori, componentele senzorului modifică tensiunea, iar tensiunea returnată de senzor este măsurată pentru a determina valoarea senzorului.

> 🎓 Tensiunea măsoară cât de mare este forța care deplasează electricitatea dintr-un loc în altul, de exemplu de la borna pozitivă a unei baterii la borna negativă. De exemplu, o baterie AA standard are 1,5 V (V este simbolul pentru volți) și poate împinge electricitatea cu o forță de 1,5 V de la borna pozitivă la cea negativă. Diferite componente electrice au nevoie de tensiuni diferite pentru a funcționa; de exemplu, un LED poate lumina la o tensiune între 2 și 3 V, însă un bec cu filament de 100 W are nevoie de 240 V. Poți citi mai multe despre tensiune pe pagina [Tensiune de pe Wikipedia](https://wikipedia.org/wiki/Voltage).

Un exemplu este potențiometrul. Acesta este un buton pe care îl poți roti între două poziții, iar senzorul măsoară rotația.

![Un potențiometru reglat la o poziție intermediară: primește 5 volți și returnează 3,8 volți](../../../../../translated_images/ro/potentiometer.35a348b9ce22f6ec.webp)

Dispozitivul IoT va trimite un semnal electric către potențiometru la o anumită tensiune, de exemplu (5 V). Pe măsură ce reglezi potențiometrul, se schimbă tensiunea care iese pe cealaltă parte. Imaginează-ți că potențiometrul este marcat ca un buton cu valori de la 0 la [11](https://wikipedia.org/wiki/Up_to_eleven), cum ar fi butonul de volum al unui amplificator. Când potențiometrul este în poziția complet oprit (0) atunci 0 V (0 volți) vor ieși. Când este în poziția complet pornit (11), 5 V (5 volți) vor ieși.

> 🎓 Aceasta este o simplificare excesivă. Poți afla mai multe despre potențiometre și rezistențe variabile pe pagina Wikipedia despre [potențiometre](https://wikipedia.org/wiki/Potentiometer).

Tensiunea care iese din senzor este apoi citită de dispozitivul IoT, care poate reacționa la aceasta. În funcție de senzor, această tensiune poate fi o valoare arbitrară sau poate corespunde unei unități standard. De exemplu, un senzor analogic de temperatură bazat pe un [termistor](https://wikipedia.org/wiki/Thermistor) își schimbă rezistența în funcție de temperatură. Tensiunea de ieșire poate fi apoi convertită în cod într-o temperatură exprimată în Kelvin și, în consecință, în °C sau °F, prin calcule.

✅ Ce crezi că se întâmplă dacă senzorul returnează o tensiune mai mare decât cea furnizată (de exemplu, dacă provine de la o sursă de alimentare externă)? ⛔️ NU testa acest lucru.

#### Conversia analog-digital

Dispozitivele IoT sunt digitale: nu pot funcționa cu valori analogice, ci doar cu 0 și 1. Asta înseamnă că valorile analogice ale senzorilor trebuie convertite într-un semnal digital înainte de a putea fi procesate. Multe dispozitive IoT au convertoare analog-digitale (ADC-uri) pentru a converti intrările analogice în reprezentări digitale ale valorilor lor. Senzorii pot folosi ADC-uri și prin intermediul unei plăci de conectare. De exemplu, în ecosistemul Seeed Grove cu un Raspberry Pi, senzorii analogici se conectează la anumite porturi de pe un „hat” montat pe Pi și conectat la pinii GPIO ai acestuia; acest hat are un ADC care convertește tensiunea într-un semnal digital ce poate fi transmis prin pinii GPIO ai Pi-ului.

Imaginează-ți că ai un senzor analogic de lumină conectat la un dispozitiv IoT care folosește 3,3 V și returnează o valoare de 1 V. Această valoare de 1 V nu înseamnă nimic în lumea digitală, așa că trebuie convertită. Tensiunea va fi convertită într-o valoare analogică pe baza unei scale care depinde de dispozitiv și de senzor. Un exemplu este senzorul de lumină Seeed Grove, care furnizează valori între 0 și 1.023. Pentru acest senzor care funcționează la 3,3 V, o ieșire de 1 V ar corespunde valorii 300. Un dispozitiv IoT nu poate procesa valoarea 300 ca valoare analogică, așa că aceasta ar fi convertită în `0000000100101100`, reprezentarea binară a lui 300 de către hat-ul Grove. Apoi, dispozitivul IoT ar procesa această valoare.

✅ Dacă nu știi ce este sistemul binar, fă câteva cercetări pentru a afla cum sunt reprezentate numerele prin 0 și 1. Lecția introductivă despre sistemul binar de la [BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) este un punct de plecare excelent.

Din perspectiva programării, toate acestea sunt de obicei gestionate de bibliotecile incluse împreună cu senzorii, așa că nu trebuie să te ocupi singur de această conversie. Pentru senzorul de lumină Grove, ai folosi biblioteca Python și ai apela `light` proprietatea sau ai folosi biblioteca Arduino și ai apela `analogRead` pentru a obține valoarea 300.

### Senzori digitali

La fel ca senzorii analogici, senzorii digitali detectează lumea din jur prin modificări ale tensiunii electrice. Diferența este că aceștia furnizează un semnal digital, fie măsurând doar două stări, fie folosind un ADC încorporat. Senzorii digitali devin din ce în ce mai obișnuiți, pentru a evita necesitatea utilizării unui ADC, fie pe o placă de conectare, fie chiar pe dispozitivul IoT.

Cel mai simplu senzor digital este un buton sau un întrerupător. Acesta este un senzor cu două stări: pornit sau oprit.

![Butonul primește 5 volți. Când nu este apăsat, returnează 0 volți; când este apăsat, returnează 5 volți](../../../../../translated_images/ro/button.eadb560b77ac45e5.webp)

Pinii dispozitivelor IoT, precum pinii GPIO, pot măsura acest semnal direct ca 0 sau 1. Dacă tensiunea furnizată este aceeași cu tensiunea returnată, valoarea citită este 1; în caz contrar, valoarea citită este 0. Nu este nevoie să convertești semnalul: acesta poate fi doar 1 sau 0.

> 💁 Tensiunile nu sunt niciodată exacte, mai ales fiindcă componentele unui senzor au o anumită rezistență, așa că există de obicei o toleranță. De exemplu, pinii GPIO ai unui Raspberry Pi funcționează la 3,3 V și citesc un semnal returnat de peste 1,8 V ca 1, iar unul sub 1,8 V ca 0.

* Butonul primește 3,3 V. Butonul este oprit, așa că ies 0 V, ceea ce dă valoarea 0
* Butonul primește 3,3 V. Butonul este pornit, așa că ies 3,3 V, ceea ce dă valoarea 1

Senzorii digitali mai avansați citesc valori analogice, apoi le convertesc în semnale digitale folosind ADC-uri integrate. De exemplu, un senzor digital de temperatură folosește tot un termocuplu, la fel ca un senzor analogic, și măsoară în continuare schimbarea tensiunii cauzată de rezistența termocuplului la temperatura curentă. În loc să returneze o valoare analogică și să se bazeze pe dispozitiv sau pe placa de conectare pentru conversia într-un semnal digital, un ADC încorporat în senzor convertește valoarea și o trimite dispozitivului IoT sub forma unei serii de 0 și 1. Acești 0 și 1 sunt trimiși la fel ca semnalul digital al unui buton: 1 corespunde tensiunii maxime, iar 0 corespunde la 0 V.

![Un senzor digital de temperatură convertește o citire analogică în date binare, unde 0 corespunde la 0 volți și 1 la 5 volți, înainte de a le trimite unui dispozitiv IoT](../../../../../translated_images/ro/temperature-as-digital.85004491b977bae1.webp)

Transmiterea datelor digitale permite senzorilor să devină mai complecși și să trimită date mai detaliate, chiar și date criptate pentru senzorii securizați. Un exemplu este camera. Acesta este un senzor care captează o imagine și o trimite ca date digitale ce conțin imaginea, de obicei într-un format comprimat precum JPEG, pentru a fi citită de dispozitivul IoT. Poate chiar transmite un flux video, capturând imagini și trimițând fie fiecare cadru complet, fie un flux video comprimat.

## Ce sunt actuatoarele?

Actuatoarele sunt opusul senzorilor: transformă un semnal electric de la dispozitivul IoT într-o interacțiune cu lumea fizică, cum ar fi emiterea de lumină sau sunet ori acționarea unui motor.

Printre actuatoarele obișnuite se numără:

* LED – emite lumină când este aprins
* Difuzor – emite sunetul corespunzător semnalului primit, de la un simplu buzzer la un difuzor audio care poate reda muzică
* Motor pas cu pas – transformă un semnal într-o rotație de o anumită amplitudine, de exemplu rotirea unui buton cu 90°
* Releu – întrerupătoare care pot fi pornite sau oprite printr-un semnal electric. Acestea permit unei tensiuni mici de la un dispozitiv IoT să comute tensiuni mai mari.
* Ecrane – actuatoare mai complexe care afișează informații pe un afișaj cu mai multe segmente. Ecranele variază de la afișaje LED simple la monitoare video de înaltă rezoluție.

✅ Fă câteva cercetări. Ce actuatoare are telefonul tău?

## Folosește un actuator

Urmează ghidul corespunzător de mai jos pentru a adăuga un actuator la dispozitivul tău IoT, controlat de senzor, și pentru a construi o lampă de veghe IoT. Aceasta va colecta nivelurile de lumină de la senzorul de lumină și va folosi un actuator, sub forma unui LED, pentru a emite lumină când nivelul detectat este prea scăzut.

![O diagramă a temei care arată citirea și verificarea nivelurilor de lumină și pornirea LED-ului](../../../../../translated_images/ro/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Calculator cu o singură placă - Raspberry Pi](pi-actuator.md)
* [Calculator cu o singură placă - dispozitiv virtual](virtual-device-actuator.md)

## Tipuri de actuatoare

La fel ca senzorii, actuatoarele sunt fie analogice, fie digitale.

### Actuatoare analogice

Actuatoarele analogice primesc un semnal analogic și îl transformă într-un anumit tip de interacțiune, care se modifică în funcție de tensiunea furnizată.

Un exemplu este o lampă cu intensitate reglabilă, precum cele pe care le-ai putea avea acasă. Tensiunea furnizată lămpii determină cât de puternic luminează.

![O lampă reglată la o tensiune scăzută și mai strălucitoare la o tensiune mai mare](../../../../../translated_images/ro/dimmable-light.9ceffeb195dec1a8.webp)

Ca și în cazul senzorilor, dispozitivul IoT propriu-zis funcționează cu semnale digitale, nu analogice. Aceasta înseamnă că, pentru a trimite un semnal analogic, dispozitivul IoT are nevoie de un convertor digital-analogic (DAC), fie direct în dispozitivul IoT, fie pe o placă de conectare. Acesta va converti valorile 0 și 1 din dispozitivul IoT într-o tensiune analogică pe care o poate folosi actuatorul.

✅ Ce crezi că se întâmplă dacă dispozitivul IoT trimite o tensiune mai mare decât poate suporta actuatorul?
⛔️ NU testa acest lucru.

#### Modulația lățimii impulsului

O altă opțiune pentru conversia semnalelor digitale de la un dispozitiv IoT într-un semnal analogic este modulația lățimii impulsului. Aceasta presupune trimiterea multor impulsuri digitale scurte, care acționează ca și cum ar fi un semnal analogic.

De exemplu, poți folosi PWM pentru a controla viteza unui motor.

Imaginează-ți că controlezi un motor alimentat la 5 V. Trimiți motorului un impuls scurt, comutând tensiunea la nivel înalt (5V) timp de două sutimi de secundă (0.02s). În acest timp, motorul se poate roti cu o zecime de rotație, adică 36°. Apoi, semnalul se întrerupe timp de două sutimi de secundă (0.02s), trimițând un semnal de nivel scăzut (0V). Fiecare ciclu de pornire și oprire durează 0,04 s. Apoi ciclul se repetă.

![Rotația unui motor la 150 RPM prin modulația lățimii impulsului](../../../../../translated_images/ro/pwm-motor-150rpm.83347ac04ca38482.webp)

Asta înseamnă că, într-o secundă, ai 25 de impulsuri de 5 V, cu durata de 0,02 s, care rotesc motorul, fiecare urmat de o pauză de 0,02 s la 0 V, în care motorul nu se rotește. Fiecare impuls rotește motorul cu o zecime de rotație, ceea ce înseamnă că motorul efectuează 2,5 rotații pe secundă. Ai folosit un semnal digital pentru a roti motorul cu 2,5 rotații pe secundă, adică 150 [de rotații pe minut](https://wikipedia.org/wiki/Revolutions_per_minute) (o unitate de măsură nestandardizată pentru viteza de rotație).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Când un semnal PWM este activ jumătate din timp și inactiv cealaltă jumătate, acesta este numit un ciclu de funcționare de [50%](https://wikipedia.org/wiki/Duty_cycle). Ciclurile de funcționare se măsoară ca procent din timp în care semnalul este în starea activă, raportat la starea inactivă.

![Rotația unui motor la 75 RPM prin modulația lățimii impulsului](../../../../../translated_images/ro/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Poți modifica viteza motorului schimbând durata impulsurilor. De exemplu, pentru același motor, poți păstra aceeași durată a ciclului, de 0,04 s, înjumătățind impulsul activ la 0,01 s și mărind impulsul inactiv la 0,03 s. Vei avea același număr de impulsuri pe secundă (25), dar fiecare impuls activ va avea jumătate din durată. Un impuls cu jumătate din durată rotește motorul cu doar o douăzecime de rotație, iar la 25 de impulsuri pe secundă motorul va efectua 1,25 rotații pe secundă, adică 75 rpm. Modificând frecvența impulsurilor unui semnal digital, ai înjumătățit viteza unui motor analogic.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Cum ai menține rotația motorului uniformă, mai ales la viteze mici? Ai folosi un număr mic de impulsuri lungi, cu pauze lungi, sau multe impulsuri foarte scurte, cu pauze foarte scurte?

> 💁 Unele senzori folosesc, de asemenea, PWM pentru a converti semnale analogice în semnale digitale.

> 🎓 Poți citi mai multe despre modulația lățimii impulsului pe pagina despre [modulația lățimii impulsului de pe Wikipedia](https://wikipedia.org/wiki/Pulse-width_modulation).

### Actuatoare digitale

Actuatoarele digitale, la fel ca senzorii digitali, au fie două stări, controlate de o tensiune înaltă sau joasă, fie un DAC încorporat, care le permite să transforme un semnal digital într-unul analogic.

Un actuator digital simplu este un LED. Când un dispozitiv trimite un semnal digital de 1, se aplică o tensiune înaltă, care aprinde LED-ul. Când se trimite un semnal digital de 0, tensiunea scade la 0V, iar LED-ul se stinge.

![Un LED este stins la 0 volți și aprins la 5V](../../../../../translated_images/ro/led.ec6d94f66676a174.webp)

✅ La ce alte actuatoare simple, cu două stări, te poți gândi? Un exemplu este un solenoid, adică un electromagnet care poate fi activat pentru a realiza lucruri precum deplasarea zăvorului unei uși în vederea încuiării/sau descuierii acesteia.

Actuatoarele digitale mai complexe, precum ecranele, necesită ca datele digitale să fie trimise într-un anumit format. De obicei, acestea sunt însoțite de biblioteci care facilitează trimiterea datelor corecte pentru a le controla.

---

## 🚀 Provocare

Provocarea din ultimele două lecții a fost să enumeri cât mai multe dispozitive IoT din locuința, școala sau locul tău de muncă și să decizi dacă sunt construite în jurul unor microcontrolere, al unor computere cu o singură placă sau chiar al unei combinații a acestora.

Pentru fiecare dispozitiv enumerat, la ce senzori și actuatoare este conectat? Care este scopul fiecărui senzor și actuator conectat la aceste dispozitive?

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Recapitulare și studiu individual

* Citește despre electricitate și circuite pe [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Citește despre diferitele tipuri de senzori de temperatură în [ghidul Seeed Studios despre senzorii de temperatură](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Citește despre LED-uri pe [pagina LED de pe Wikipedia](https://wikipedia.org/wiki/Light-emitting_diode)

## Temă

[Documentează-te despre senzori și actuatoare](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->