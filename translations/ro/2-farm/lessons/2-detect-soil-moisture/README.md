# Detectarea umidității solului

![O prezentare generală a acestei lecții sub formă de notiță ilustrată](../../../../../translated_images/ro/lesson-6.3e493b60eee85adc.webp)

> Notiță ilustrată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

Această lecție a fost predată ca parte a [seriei Proiectul 2 IoT pentru începători - Agricultură digitală](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx), de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Senzori de umiditate a solului și agricultură digitală](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introducere

În ultima lecție am analizat măsurarea unei proprietăți ambientale și folosirea acesteia pentru a prezice creșterea plantelor. Temperatura poate fi controlată, însă acest lucru este costisitor, deoarece necesită medii controlate. Cea mai ușor de controlat proprietate ambientală pentru plante este apa — ceva ce este controlat zilnic, de la sistemele de irigare la scară largă până la copiii mici care își udă grădinile cu stropitori.

![Un copil udând o grădină](../../../../../translated_images/ro/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

În această lecție veți învăța despre măsurarea umidității solului, iar în lecția următoare veți învăța cum să controlați un sistem automat de udare. Această lecție prezintă un al treilea senzor; ați folosit deja un senzor de lumină și un senzor de temperatură, așa că în această lecție veți afla și mai multe despre modul în care senzorii și actuatoarele comunică cu dispozitivele IoT, pentru a înțelege mai bine cum poate un senzor de umiditate a solului să trimită date către un dispozitiv IoT.

În această lecție vom aborda:

* [Umiditatea solului](#soil-moisture)
* [Modul în care senzorii comunică cu dispozitivele IoT](#how-sensors-communicate-with-iot-devices)
* [Măsurarea nivelului de umiditate din sol](#measure-the-moisture-levels-in-soil)
* [Calibrarea senzorilor](#sensor-calibration)

## Umiditatea solului

Plantele au nevoie de apă pentru a crește. Ele absorb apa prin întreaga plantă, cea mai mare parte fiind absorbită de sistemul radicular. Apa este folosită de plantă în trei scopuri:

* [Fotosinteză](https://wikipedia.org/wiki/Photosynthesis) - plantele creează o reacție chimică folosind apă, dioxid de carbon și lumină pentru a produce carbohidrați și oxigen.
* [Transpirație](https://wikipedia.org/wiki/Transpiration) - plantele folosesc apa pentru difuzarea dioxidului de carbon din aer în plantă, prin porii frunzelor. Acest proces transportă și substanțele nutritive în întreaga plantă și o răcește, în mod asemănător transpirației la oameni.
* Structură - plantele au nevoie și de apă pentru a-și menține structura — sunt alcătuite în proporție de 90% din apă (spre deosebire de oameni, la care proporția este de doar 60%), iar această apă menține celulele rigide. Dacă o plantă nu are suficientă apă, se va ofili și, în cele din urmă, va muri.

![Apa este absorbită prin rădăcinile plantei, apoi transportată în întreaga plantă, unde este folosită pentru fotosinteză și pentru structura plantei](../../../../../translated_images/ro/transpiration.b735aa34e4372e65.webp)

✅ Documentați-vă: câtă apă se pierde prin transpirație?

Sistemul radicular asigură apa din umiditatea solului în care crește planta. Dacă solul conține prea puțină apă, planta nu poate absorbi suficientă apă pentru a crește; dacă este prea multă apă, rădăcinile nu pot absorbi suficient oxigen pentru a funcționa. Astfel, rădăcinile mor, iar planta nu mai poate obține suficiente substanțe nutritive pentru a supraviețui.

Pentru ca un fermier să obțină cea mai bună creștere a plantelor, solul nu trebuie să fie nici prea umed, nici prea uscat. Dispozitivele IoT pot fi de ajutor prin măsurarea umidității solului, permițând fermierului să ude plantele doar atunci când este necesar.

### Metode de măsurare a umidității solului

Există mai multe tipuri de senzori pe care îi puteți folosi pentru a măsura umiditatea solului:

* Rezistiv - un senzor rezistiv are 2 sonde care se introduc în sol. Un curent electric este trimis către o sondă și recepționat de cealaltă. Senzorul măsoară apoi rezistența solului — măsurând cât de mult scade curentul la a doua sondă. Apa este un bun conductor de electricitate, prin urmare, cu cât solul conține mai multă apă, cu atât rezistența este mai mică.

    ![Un senzor rezistiv de umiditate a solului](../../../../../translated_images/ro/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Puteți construi un senzor rezistiv de umiditate a solului folosind două bucăți de metal, cum ar fi cuie, așezate la câțiva centimetri distanță, și măsurând rezistența dintre ele cu un multimetru.

* Capacitiv - un senzor capacitiv de umiditate măsoară cantitatea de sarcină electrică ce poate fi stocată între o placă electrică pozitivă și una negativă, adică [capacitatea electrică](https://wikipedia.org/wiki/Capacitance). Capacitatea electrică a solului se modifică odată cu nivelul de umiditate, iar aceasta poate fi transformată într-o tensiune care poate fi măsurată de un dispozitiv IoT. Cu cât solul este mai umed, cu atât tensiunea rezultată este mai mică.

    ![Un senzor capacitiv de umiditate a solului](../../../../../translated_images/ro/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Aceștia sunt ambii senzori analogici, care returnează o tensiune pentru a indica umiditatea solului. Așadar, cum ajunge această tensiune în codul vostru? Înainte de a continua cu acești senzori, să vedem cum comunică senzorii și actuatoarele cu dispozitivele IoT.

## Modul în care senzorii comunică cu dispozitivele IoT

Până acum, în aceste lecții ați învățat despre o serie de senzori și actuatoare, care au comunicat cu kitul vostru de dezvoltare IoT dacă ați efectuat laboratoarele practice cu componente fizice. Dar cum funcționează această comunicare? Cum devine o măsurătoare a rezistenței de la un senzor de umiditate a solului un număr pe care îl puteți folosi în cod?

Pentru a comunica cu majoritatea senzorilor și actuatoarelor, aveți nevoie de niște componente hardware și de un protocol de comunicare — adică de o modalitate bine definită de trimitere și recepționare a datelor. Să luăm, de exemplu, un senzor capacitiv de umiditate a solului:

* Cum se conectează acest senzor la dispozitivul IoT?
* Dacă măsoară o tensiune, care este un semnal analogic, va avea nevoie de un ADC pentru a crea o reprezentare digitală a valorii, iar această valoare este trimisă sub forma unei tensiuni alternative pentru a transmite 0 și 1 — dar cât timp este transmis fiecare bit?
* Dacă senzorul returnează o valoare digitală, aceasta va fi un flux de 0 și 1; din nou, cât timp este transmis fiecare bit?
* Dacă tensiunea este ridicată timp de 0,1 s, este vorba despre un singur bit 1, despre 2 biți 1 consecutivi sau despre 10?
* În ce moment începe numărul? Este `00001101` 25 sau primii 5 biți reprezintă sfârșitul valorii precedente?

Componentele hardware asigură conectivitatea fizică prin care sunt trimise datele, iar diferitele protocoale de comunicare asigură trimiterea sau recepționarea corectă a datelor, astfel încât acestea să poată fi interpretate.

### Pini de intrare/ieșire de uz general (GPIO)

GPIO este un set de pini pe care îi puteți folosi pentru a conecta componente hardware la dispozitivul IoT; aceștia sunt adesea disponibili pe kituri de dezvoltare IoT, precum Raspberry Pi sau Wio Terminal. Puteți folosi diferitele protocoale de comunicare prezentate în această secțiune prin intermediul pinilor GPIO. Unii pini GPIO furnizează o tensiune, de obicei de 3,3 V sau 5 V, unii pini sunt de masă, iar alții pot fi configurați prin programare fie pentru a trimite o tensiune (ieșire), fie pentru a recepționa o tensiune (intrare).

> 💁 Un circuit electric trebuie să conecteze o tensiune la masă prin intermediul circuitelor pe care le folosiți. Vă puteți gândi la tensiune ca la borna pozitivă (+ve) a unei baterii și la masă ca la borna negativă (-ve).

Puteți folosi pinii GPIO direct cu anumiți senzori și actuatoare digitale, atunci când vă interesează doar valorile pornit sau oprit — pornit se numește nivel înalt, iar oprit nivel scăzut. Câteva exemple:

* Buton. Puteți conecta un buton între un pin de 5 V și un pin configurat ca intrare. Când apăsați butonul, acesta închide un circuit între pinul de 5 V și pinul de intrare, prin buton. Din cod puteți citi tensiunea de la pinul de intrare; dacă este ridicată (5 V), butonul este apăsat, iar dacă este scăzută (0 V), butonul nu este apăsat. Rețineți că nu se citește tensiunea în sine; în schimb, primiți un semnal digital de 1 sau 0, în funcție de faptul că tensiunea depășește sau nu un prag.

    ![Un buton primește 5 volți. Când nu este apăsat, returnează 0 volți, adică 0; când este apăsat, returnează 5 volți, adică 1](../../../../../translated_images/ro/button-with-digital.3749edea8eb885af.webp)

* LED. Puteți conecta un LED între un pin de ieșire și un pin de masă (folosind o rezistență, altfel LED-ul se va arde). Din cod puteți seta pinul de ieșire la nivel înalt, iar acesta va trimite 3,3 V, închizând un circuit de la pinul de 3,3 V, prin LED, până la pinul de masă. Astfel, LED-ul se va aprinde.

    ![Un LED primește un semnal de 0 (3,3 V), ceea ce aprinde LED-ul. Dacă primește 0 (0 V), LED-ul nu se aprinde.](../../../../../translated_images/ro/led-digital-control.13b9be14077ea49f.webp)

Pentru senzorii mai avansați, puteți folosi pinii GPIO pentru a trimite și recepționa date digitale direct cu senzori și actuatoare digitale sau prin intermediul plăcilor de control cu ADC-uri și DAC-uri, pentru a comunica cu senzori și actuatoare analogice.

> 💁 Dacă folosiți un Raspberry Pi pentru aceste laboratoare, Grove Base Hat are componente hardware pentru a converti semnalele senzorilor analogici în semnale digitale care pot fi trimise prin GPIO.

✅ Dacă aveți un dispozitiv IoT cu pini GPIO, identificați acești pini și găsiți o diagramă care indică ce pini sunt de tensiune, de masă sau programabili.

### Pini analogici

Unele dispozitive, precum cele Arduino, au pini analogici. Aceștia sunt la fel ca pinii GPIO, dar în loc să accepte doar un semnal digital, au un ADC care convertește intervalele de tensiune în valori numerice. De obicei, ADC-ul are o rezoluție de 10 biți, ceea ce înseamnă că transformă tensiunile în valori între 0 și 1.023.

De exemplu, pe o placă de 3,3 V, dacă senzorul returnează 3,3 V, valoarea returnată va fi 1.023. Dacă tensiunea returnată este de 1,65 V, valoarea returnată va fi 511.

![Un senzor de umiditate a solului primește 3,3 V și returnează 1,65 V, adică o citire de 511](../../../../../translated_images/ro/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 În lecția 3 despre lumina de veghe, senzorul de lumină a returnat o valoare între 0 și 1.023. Dacă folosiți un Wio Terminal, senzorul a fost conectat la un pin analogic. Dacă folosiți un Raspberry Pi, senzorul a fost conectat la un pin analogic de pe base hat, care are un ADC integrat pentru comunicarea prin pinii GPIO. Dispozitivul virtual a fost configurat să trimită o valoare între 0 și 1.023 pentru a simula un pin analogic.

Senzorii de umiditate a solului se bazează pe tensiuni, așa că vor folosi pini analogici și vor furniza valori între 0 și 1.023.

### Circuitul Inter Integrated Circuit (I<sup>2</sup>C)

I<sup>2</sup>C, pronunțat *I-la-pătrat-C*, este un protocol cu mai multe controlere și mai multe periferice, în care orice dispozitiv conectat poate funcționa ca un controler sau ca un periferic, comunicând prin magistrala I<sup>2</sup>C (denumirea unui sistem de comunicare care transferă date). Datele sunt trimise sub formă de pachete adresate, fiecare pachet conținând adresa dispozitivului conectat căruia îi este destinat.

> 💁 Acest model era denumit anterior master/slave, dar această terminologie este abandonată din cauza asocierii sale cu sclavia. [Asociația Open Source Hardware a adoptat termenii controler/periferic](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), dar este posibil să întâlniți în continuare referiri la terminologia veche.

Dispozitivele au o adresă care este folosită atunci când se conectează la magistrala I<sup>2</sup>C și care este de obicei fixată în cod în dispozitiv. De exemplu, fiecare tip de senzor Grove de la Seeed are aceeași adresă, așa că toți senzorii de lumină au aceeași adresă, iar toate butoanele au aceeași adresă, diferită de cea a senzorilor de lumină. Unele dispozitive permit schimbarea adresei prin modificarea setărilor jumperelor sau prin lipirea pinilor între ei.

Magistrala I<sup>2</sup>C este alcătuită din 2 fire principale și 2 fire de alimentare:

| Fir | Nume | Descriere |
| ---- | --------- | ----------- |
| SDA | Date seriale | Acest fir este folosit pentru trimiterea datelor între dispozitive. |
| SCL | Ceas serial | Acest fir trimite un semnal de ceas la o frecvență stabilită de controler. |
| VCC | Tensiune colector comun | Sursa de alimentare pentru dispozitive. Aceasta este conectată la firele SDA și SCL pentru a le furniza energie printr-un rezistor de pull-up, care oprește semnalul atunci când niciun dispozitiv nu este controlerul. |
| GND | Masă | Aceasta asigură o masă comună pentru circuitul electric. |

![Magistrală I2C cu 3 dispozitive conectate la firele SDA și SCL, care partajează un fir de masă comun](../../../../../translated_images/ro/i2c.83da845dde02256b.webp)

Pentru a trimite date, un dispozitiv va emite o condiție de start pentru a indica faptul că este gata să trimită date. Apoi va deveni controlerul. Controlerul trimite apoi adresa dispozitivului cu care dorește să comunice și precizează dacă dorește să citească sau să scrie date. După transmiterea datelor, controlerul trimite o condiție de stop pentru a indica faptul că a terminat. După aceasta, un alt dispozitiv poate deveni controler și poate trimite sau recepționa date.

I<sup>2</sup>C are limite de viteză, cu 3 moduri diferite care funcționează la viteze fixe. Cel mai rapid este modul de mare viteză, cu o viteză maximă de 3,4 Mbps (megabiți pe secundă), deși foarte puține dispozitive acceptă această viteză. De exemplu, Raspberry Pi este limitat la modul rapid, la 400 Kbps (kilobiți pe secundă). Modul standard funcționează la 100 Kbps.

> 💁 Dacă folosiți un Raspberry Pi cu un Grove Base hat ca hardware IoT, veți putea vedea pe placă mai multe socluri I<sup>2</sup>C pe care le puteți folosi pentru a comunica cu senzori I<sup>2</sup>C. Senzorii Grove analogici folosesc și ei I<sup>2</sup>C cu un ADC pentru a trimite valori analogice ca date digitale, așadar senzorul de lumină pe care l-ați folosit a simulat un pin analogic, valoarea fiind trimisă prin I<sup>2</sup>C, deoarece Raspberry Pi acceptă doar pini digitali.

### Receptor-transmițător asincron universal (UART)

UART implică circuite fizice care permit comunicarea între două dispozitive. Fiecare dispozitiv are 2 pini de comunicație - transmitere (Tx) și recepție (Rx), pinul Tx al primului dispozitiv fiind conectat la pinul Rx al celui de-al doilea, iar pinul Tx al celui de-al doilea fiind conectat la pinul Rx al primului. Astfel, datele pot fi trimise în ambele direcții.

* Dispozitivul 1 transmite date de la pinul său Tx, care sunt recepționate de dispozitivul 2 la pinul său Rx
* Dispozitivul 1 primește date la pinul său Rx, transmise de dispozitivul 2 de la pinul său Tx

![UART cu pinul Tx de pe un cip conectat la pinul Rx de pe altul și invers](../../../../../translated_images/ro/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Datele sunt trimise bit cu bit, iar acest lucru este cunoscut drept comunicare *serială*. Majoritatea sistemelor de operare și microcontrolerelor au *porturi seriale*, adică conexiuni care pot trimite și primi date seriale disponibile pentru codul vostru.

Dispozitivele UART au o [rată baud](https://wikipedia.org/wiki/Symbol_rate) (cunoscută și drept rată de simbol), care reprezintă viteza cu care datele sunt trimise și primite în biți pe secundă. O rată baud obișnuită este 9.600, ceea ce înseamnă că în fiecare secundă sunt trimiși 9.600 de biți (0 și 1) de date.

UART folosește biți de start și de stop - adică trimite un bit de start pentru a indica faptul că urmează să trimită un octet (8 biți) de date, apoi un bit de stop după ce trimite cei 8 biți.

Viteza UART depinde de hardware, dar chiar și cele mai rapide implementări nu depășesc 6,5 Mbps (megabiți pe secundă sau milioane de biți, 0 sau 1, trimiși pe secundă).

Puteți folosi UART prin pinii GPIO - puteți seta un pin ca Tx și altul ca Rx, apoi îi puteți conecta la un alt dispozitiv.

> 💁 Dacă folosiți un Raspberry Pi cu un Grove Base hat ca hardware IoT, veți putea vedea pe placă un soclu UART pe care îl puteți folosi pentru a comunica cu senzorii care folosesc protocolul UART.

### Interfață serială pentru periferice (SPI)

SPI este conceput pentru comunicarea pe distanțe scurte, de exemplu, pentru ca un microcontroler să comunice cu un dispozitiv de stocare, cum ar fi memoria flash. Se bazează pe un model controler/periferic, în care un singur controler (de obicei procesorul dispozitivului IoT) interacționează cu mai multe periferice. Controlerul controlează totul selectând un periferic și trimițând sau solicitând date.

> 💁 La fel ca în cazul I<sup>2</sup>C, termenii controler și periferic sunt modificări recente, așa că s-ar putea să vedeți folosiți în continuare termenii mai vechi.

Controlerele SPI folosesc 3 fire, plus câte 1 fir suplimentar pentru fiecare periferic. Perifericele folosesc 4 fire. Aceste fire sunt:

| Fir | Nume | Descriere |
| ---- | --------- | ----------- |
| COPI | Ieșire controler, intrare periferic | Acest fir este folosit pentru a trimite date de la controler la periferic. |
| CIPO | Intrare controler, ieșire periferic | Acest fir este folosit pentru a trimite date de la periferic la controler. |
| SCLK | Ceas serial | Acest fir trimite un semnal de ceas la o rată stabilită de controler. |
| CS   | Selectare cip | Controlerul are mai multe fire, câte unul pentru fiecare periferic, iar fiecare fir se conectează la firul CS al perifericului corespunzător. |

![SPI cu un controler și două periferice](../../../../../translated_images/ro/spi.297431d6f98b386b.webp)

Firul CS este folosit pentru a activa câte un periferic pe rând, comunicând prin firele COPI și CIPO. Când controlerul trebuie să schimbe perifericul, dezactivează firul CS conectat la perifericul activ în acel moment, apoi activează firul conectat la perifericul cu care dorește să comunice în continuare.

SPI este *full-duplex*, ceea ce înseamnă că controlerul poate trimite și primi date în același timp de la același periferic, folosind firele COPI și CIPO. SPI folosește un semnal de ceas pe firul SCLK pentru a menține dispozitivele sincronizate, așa că, spre deosebire de transmiterea directă prin UART, nu are nevoie de biți de start și de stop.

Nu există limite de viteză definite pentru SPI, iar implementările pot transmite adesea mai mulți megabaiți de date pe secundă.

Kit-urile de dezvoltare IoT acceptă adesea SPI prin unii dintre pinii GPIO. De exemplu, pe un Raspberry Pi puteți folosi pinii GPIO 19, 21, 23, 24 și 26 pentru SPI.

### Wireless

Unii senzori pot comunica prin protocoale wireless standard, cum ar fi Bluetooth (în principal Bluetooth Low Energy sau BLE), LoRaWAN (un protocol de rețea cu consum redus de energie și **ra**ză **lo**ngă) sau WiFi. Acestea permit folosirea unor senzori la distanță, care nu sunt conectați fizic la un dispozitiv IoT.

Un astfel de exemplu îl reprezintă senzorii comerciali de umiditate a solului. Aceștia măsoară umiditatea solului de pe un câmp, apoi trimit datele prin LoRaWan către un dispozitiv hub, care le procesează sau le trimite prin Internet. Astfel, senzorul poate fi departe de dispozitivul IoT care gestionează datele, reducând consumul de energie și nevoia de rețele WiFi mari sau cabluri lungi.

BLE este popular pentru senzorii avansați, cum ar fi brățările de fitness purtate la încheietura mâinii. Acestea combină mai mulți senzori și trimit datele senzorilor către un dispozitiv IoT, sub forma telefonului vostru, prin BLE.

✅ Aveți senzori Bluetooth asupra voastră, acasă sau la școală? Printre aceștia s-ar putea număra senzori de temperatură, senzori de prezență, dispozitive de urmărire și dispozitive de fitness.

O metodă populară prin care dispozitivele comerciale se conectează este Zigbee. Zigbee folosește WiFi pentru a forma rețele mesh între dispozitive, în care fiecare dispozitiv se conectează la cât mai multe dispozitive din apropiere, formând numeroase conexiuni ca într-o pânză de păianjen. Când un dispozitiv dorește să trimită un mesaj pe Internet, îl poate trimite către cele mai apropiate dispozitive, care îl retransmit către alte dispozitive din apropiere și așa mai departe, până când ajunge la un coordonator și poate fi trimis pe Internet.

> 🐝 Numele Zigbee face referire la dansul albinelor melifere după întoarcerea lor la stup.

## Măsurarea nivelului de umiditate din sol

Puteți măsura nivelul de umiditate din sol folosind un senzor de umiditate a solului, un dispozitiv IoT și o plantă de apartament sau o porțiune de sol din apropiere.

### Sarcină - măsurarea umidității solului

Parcurgeți ghidul corespunzător pentru a măsura umiditatea solului folosind dispozitivul vostru IoT:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Computer cu o singură placă - Raspberry Pi](pi-soil-moisture.md)
* [Computer cu o singură placă - dispozitiv virtual](virtual-device-soil-moisture.md)

## Calibrarea senzorilor

Senzorii se bazează pe măsurarea proprietăților electrice, cum ar fi rezistența sau capacitatea.

> 🎓 Rezistența, măsurată în ohmi (Ω), reprezintă opoziția întâmpinată de curentul electric care circulă printr-un material. Puteți citi mai multe pe [pagina despre rezistența electrică de pe Wikipedia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Capacitatea, măsurată în farazi (F), este abilitatea unei componente sau a unui circuit de a colecta și stoca energie electrică. Puteți citi mai multe despre capacitate pe [pagina despre capacitate de pe Wikipedia](https://wikipedia.org/wiki/Capacitance).

Aceste măsurători nu sunt întotdeauna utile - imaginați-vă un senzor de temperatură care vă oferă o măsurătoare de 22.5KΩ! În schimb, valoarea măsurată trebuie convertită într-o unitate utilă prin calibrare - adică prin corelarea valorilor măsurate cu mărimea măsurată, astfel încât măsurătorile noi să poată fi convertite în unitatea corectă.

Unii senzori sunt calibrați dinainte. De exemplu, senzorul de temperatură folosit în lecția anterioară era deja calibrat, astfel încât să poată furniza o măsurătoare a temperaturii în °C. În fabrică, primul senzor creat ar fi expus la un interval de temperaturi cunoscute, iar rezistența ar fi măsurată. Aceste date ar fi apoi folosite pentru a construi un calcul care poate converti valoarea măsurată în Ω (unitatea rezistenței) în °C.

> 💁 Formula de calculare a rezistenței în funcție de temperatură se numește [ecuația Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Calibrarea senzorului de umiditate a solului

Umiditatea solului se măsoară folosind conținutul gravimetric sau volumetric de apă.

* Conținutul gravimetric reprezintă greutatea apei dintr-o unitate de greutate de sol măsurată, exprimată ca numărul de kilograme de apă per kilogram de sol uscat
* Conținutul volumetric reprezintă volumul apei dintr-o unitate de volum de sol măsurată, exprimat ca numărul de metri cubi de apă per metru cub de sol uscat

> 🇺🇸 Pentru americani, datorită consecvenței unităților, acestea pot fi măsurate în livre în loc de kilograme sau în picioare cubice în loc de metri cubi.

Senzorii de umiditate a solului măsoară rezistența electrică sau capacitatea - acestea variază nu numai în funcție de umiditatea solului, ci și de tipul de sol, deoarece componentele din sol îi pot schimba caracteristicile electrice. În mod ideal, senzorii ar trebui calibrați - adică se fac măsurători cu senzorul și se compară cu măsurători obținute printr-o abordare mai științifică. De exemplu, un laborator poate calcula umiditatea gravimetrică a solului folosind probe dintr-un anumit câmp, prelevate de câteva ori pe an, iar aceste valori pot fi folosite pentru a calibra senzorul, corelând citirea senzorului cu umiditatea gravimetrică a solului.

![Un grafic al tensiunii în funcție de conținutul de umiditate al solului](../../../../../translated_images/ro/soil-moisture-to-voltage.df86d80cda158700.webp)

Graficul de mai sus arată cum se calibrează un senzor . Tensiunea este înregistrată pentru o probă de sol, care este apoi măsurată în laborator prin compararea greutății umede cu cea uscată (se măsoară greutatea umedă, apoi proba este uscată într-un cuptor și se măsoară greutatea uscată). După ce au fost efectuate câteva măsurători, acestea pot fi reprezentate pe un grafic și se poate ajusta o linie la puncte. Această linie poate fi apoi folosită pentru a converti citirile senzorului de umiditate a solului obținute de un dispozitiv IoT în măsurători reale ale umidității solului.

💁 În cazul senzorilor rezistivi de umiditate a solului, tensiunea crește odată cu creșterea umidității solului. În cazul senzorilor capacitivi de umiditate a solului, tensiunea scade odată cu creșterea umidității solului, așadar graficele pentru aceștia ar avea o pantă descendentă, nu ascendentă.

![O valoare a umidității solului interpolată pe baza graficului](../../../../../translated_images/ro/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Graficul de mai sus prezintă o citire a tensiunii de la un senzor de umiditate a solului și, urmărind-o până la linia de pe grafic, se poate calcula umiditatea reală a solului.

Această abordare înseamnă că fermierul trebuie să obțină doar câteva măsurători de laborator pentru un câmp, după care poate folosi dispozitive IoT pentru a măsura umiditatea solului - reducând drastic timpul necesar pentru efectuarea măsurătorilor.

---

## 🚀 Provocare

Senzorii rezistivi și capacitivi de umiditate a solului prezintă o serie de diferențe. Care sunt aceste diferențe și care tip (dacă există unul) este cel mai potrivit pentru un fermier? Se schimbă răspunsul în funcție de faptul că este vorba despre țări în curs de dezvoltare sau dezvoltate?

## Test de după curs

[Test de după curs](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Recapitulare și studiu individual

Citiți despre hardware-ul și protocoalele folosite de senzori și actuatoare:

* [Pagina GPIO de pe Wikipedia](https://wikipedia.org/wiki/General-purpose_input/output)
* [Pagina UART de pe Wikipedia](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Pagina SPI de pe Wikipedia](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Pagina I<sup>2</sup>C de pe Wikipedia](https://wikipedia.org/wiki/I²C)
* [Pagina Zigbee de pe Wikipedia](https://wikipedia.org/wiki/Zigbee)

## Temă

[Calibrați-vă senzorul](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->