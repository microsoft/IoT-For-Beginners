# Preziceți creșterea plantelor cu IoT

![O prezentare generală a lecției sub formă de schiță](../../../../../translated_images/ro/lesson-5.42b234299279d263.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introducere

Plantele au nevoie de anumite lucruri pentru a crește: apă, dioxid de carbon, nutrienți, lumină și căldură. În această lecție, veți învăța cum să calculați ratele de creștere și de maturizare ale plantelor prin măsurarea temperaturii aerului.

În această lecție vom aborda:

* [Agricultura digitală](#digital-agriculture)
* [De ce este importantă temperatura în agricultură?](#why-is-temperature-important-when-farming)
* [Măsurarea temperaturii ambientale](#measure-ambient-temperature)
* [Grade-zile de creștere (GDD)](#growing-degree-days)
* [Calcularea GDD folosind datele senzorilor de temperatură](#calculate-gdd-using-temperature-sensor-data)

## Agricultura digitală

Agricultura digitală transformă modul în care practicăm agricultura, folosind instrumente pentru a colecta, stoca și analiza datele agricole. Ne aflăm în prezent într-o perioadă descrisă de Forumul Economic Mondial drept „A patra revoluție industrială”, iar dezvoltarea agriculturii digitale a fost numită „A patra revoluție agricolă” sau „Agricultura 4.0”.

> 🎓 Termenul „agricultură digitală” include și întregul „lanț valoric agricol”, adică întregul parcurs de la fermă la masă. Acesta include urmărirea calității produselor în timpul transportului și procesării alimentelor, sistemele de depozitare și comerț electronic, ba chiar și aplicațiile de închiriere a tractoarelor!

Aceste schimbări le permit fermierilor să mărească producția, să folosească mai puține îngrășăminte și pesticide și să utilizeze apa mai eficient. Deși sunt folosiți în principal în țările mai bogate, senzorii și alte dispozitive devin treptat mai ieftine, ceea ce le face mai accesibile în țările în curs de dezvoltare.

Printre tehnicile facilitate de agricultura digitală se numără:

* Măsurarea temperaturii – măsurarea temperaturii le permite fermierilor să prevadă creșterea și maturizarea plantelor.
* Udarea automatizată – măsurarea umidității solului și pornirea sistemelor de irigare atunci când solul este prea uscat, în locul udării la intervale prestabilite. Udarea programată poate duce la udarea insuficientă a culturilor în perioadele calde și secetoase sau la udarea excesivă pe timp de ploaie. Udând numai atunci când solul are nevoie, fermierii își pot optimiza consumul de apă.
* Combaterea dăunătorilor – fermierii pot folosi camere montate pe roboți sau drone automatizate pentru a depista dăunătorii, apoi pot aplica pesticide doar acolo unde este nevoie, reducând cantitatea de pesticide folosită și scurgerile acestora în sursele locale de apă.

✅ Faceți câteva cercetări. Ce alte tehnici sunt folosite pentru a spori producția agricolă?

> 🎓 Termenul „agricultură de precizie” este folosit pentru a defini observarea, măsurarea și gestionarea culturilor pentru fiecare parcelă în parte sau chiar pentru anumite porțiuni ale unei parcele. Aceasta include măsurarea nivelurilor de apă, nutrienți și dăunători, precum și intervenții precise, cum ar fi udarea unei mici porțiuni de teren.

## De ce este importantă temperatura în agricultură?

Când învață despre plante, majoritatea elevilor află că apa, lumina, dioxidul de carbon (CO<sub>2</sub>) și nutrienții sunt esențiali. Plantele au nevoie și de căldură pentru a crește – de aceea înfloresc primăvara, când crește temperatura, de aceea ghioceii sau narcisele pot răsări devreme după o scurtă perioadă caldă și de aceea serele încălzite și solariile sunt atât de potrivite pentru creșterea plantelor.

> 🎓 Serele încălzite și solariile au roluri asemănătoare, dar există o diferență importantă. Serele încălzite sunt încălzite artificial și le permit fermierilor să controleze temperatura mai precis; solariile se bazează pe soare pentru căldură, iar de obicei singurele mijloace de control sunt ferestrele sau alte deschideri prin care se elimină căldura.

Plantele au o temperatură de bază sau minimă, o temperatură optimă și o temperatură maximă, toate bazate pe temperaturile medii zilnice.

* Temperatura de bază – aceasta este temperatura medie zilnică minimă necesară pentru creșterea unei plante.
* Temperatura optimă – aceasta este temperatura medie zilnică ideală pentru a obține cea mai mare creștere.
* Temperatura maximă – aceasta este temperatura maximă pe care o poate tolera o plantă. Peste această valoare, planta își va opri creșterea pentru a încerca să conserve apa și să supraviețuiască.

> 💁 Acestea sunt temperaturi medii, calculate pe baza temperaturilor din timpul zilei și al nopții. De asemenea, plantele au nevoie de temperaturi diferite ziua și noaptea pentru a fotosintetiza mai eficient și a economisi energie noaptea.

Fiecare specie de plantă are valori diferite pentru temperaturile de bază, optimă și maximă. De aceea, unele plante prosperă în țările calde, iar altele în țările mai reci.

✅ Faceți câteva cercetări. Pentru orice plante pe care le aveți în grădină, la școală sau în parcul local, încercați să aflați temperatura de bază.

![Un grafic care arată creșterea ratei de creștere odată cu creșterea temperaturii, urmată de scăderea acesteia când temperatura devine prea ridicată](../../../../../translated_images/ro/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Graficul de mai sus arată un exemplu de grafic al ratei de creștere în funcție de temperatură. Sub temperatura de bază nu are loc nicio creștere. Rata de creștere sporește până la temperatura optimă, apoi scade după atingerea acestui vârf. La temperatura maximă, creșterea se oprește.

Forma acestui grafic variază de la o specie de plantă la alta. Unele au scăderi mai abrupte peste temperatura optimă, iar la altele creșterea de la temperatura de bază la cea optimă este mai lentă.

> 💁 Pentru ca un fermier să obțină cea mai bună creștere, trebuie să cunoască cele trei valori de temperatură și să înțeleagă forma graficelor pentru plantele pe care le cultivă.

Dacă un fermier poate controla temperatura, de exemplu într-o seră încălzită comercială, atunci o poate optimiza pentru plantele sale. De exemplu, într-o seră comercială în care se cultivă roșii, temperatura va fi setată la aproximativ 25°C ziua și 20°C noaptea, pentru a obține cea mai rapidă creștere.

> 🍅 Combinând aceste temperaturi cu iluminarea artificială, îngrășămintele și nivelurile de CO<sub>2</sub> 2, cultivatorii comerciali pot cultiva și recolta pe tot parcursul anului.

## Măsurarea temperaturii ambientale

Senzorii de temperatură pot fi folosiți împreună cu dispozitive IoT pentru a măsura temperatura ambientală.

### Activitate – măsurați temperatura

Urmați ghidul corespunzător pentru a monitoriza temperaturile folosind dispozitivul IoT:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Computer cu o singură placă – Raspberry Pi](pi-temp.md)
* [Computer cu o singură placă – dispozitiv virtual](virtual-device-temp.md)

## Grade-zile de creștere

Grade-zile de creștere (cunoscute și sub denumirea de unități de creștere) reprezintă o modalitate de a măsura creșterea plantelor în funcție de temperatură. Presupunând că o plantă are suficientă apă, nutrienți și CO<sub>2</sub>, temperatura determină rata de creștere.

Gradele-zile de creștere, sau GDD, se calculează pentru fiecare zi ca temperatura medie în grade Celsius a unei zile, peste temperatura de bază a plantei. Fiecare plantă are nevoie de un anumit număr de GDD pentru a crește, a înflori sau a produce și a ajunge la maturitate. Cu cât numărul de GDD este mai mare într-o zi, cu atât planta crește mai repede.

> 🇺🇸 Pentru americani, gradele-zile de creștere pot fi calculate și folosind Fahrenheit. 5 GDD<sup>C</sup> (grade-zile de creștere în Celsius) echivalează cu 9 GDD<sup>F</sup> (grade-zile de creștere în Fahrenheit).

Formula completă pentru GDD este puțin complicată, dar există o ecuație simplificată, folosită adesea ca aproximație bună:

![GDD = T max + T min împărțit la 2, minus T base](../../../../../translated_images/ro/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – acesta este numărul de grade-zile de creștere
* **T<sub>max</sub>** – aceasta este temperatura zilnică maximă în grade Celsius
* **T<sub>min</sub>** – aceasta este temperatura zilnică minimă în grade Celsius
* **T<sub>base</sub>** – aceasta este temperatura de bază a plantei în grade Celsius

> 💁 Există variante care țin cont de valorile T<sub>max</sub> peste 30°C sau T<sub>min</sub> sub T<sub>base</sub>, dar deocamdată le vom ignora.

### Exemplu – porumb/Porumb 🌽

În funcție de soi, porumbul (sau mălaiul) are nevoie de 800–2.700 GDD pentru a ajunge la maturitate, iar temperatura de bază este de 10°C.

În prima zi în care temperatura a depășit temperatura de bază, s-au înregistrat următoarele temperaturi:

| Măsurătoare | Temp. °C |
| :---------- | :-----: |
| Maximă     | 16      |
| Minimă     | 12      |

Introducând aceste numere în calculul nostru:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Rezultatul calculului este:

![GDD = 16 + 12 împărțit la 2, minus 10, rezultatul fiind 4](../../../../../translated_images/ro/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Porumbul a acumulat 4 GDD în acea zi. Presupunând că soiul de porumb are nevoie de 800 de zile GDD pentru a ajunge la maturitate, îi vor mai trebui 796 GDD.

✅ Faceți câteva cercetări. Pentru orice plante pe care le aveți în grădină, la școală sau în parcul local, încercați să aflați numărul de GDD necesar pentru a ajunge la maturitate sau pentru a produce recolte.

## Calcularea GDD folosind datele senzorilor de temperatură

Plantele nu cresc după un calendar fix – de exemplu, nu puteți planta o sămânță și ști cu exactitate că planta va da fructe peste 100 de zile. În schimb, ca fermier, vă puteți face o idee aproximativă despre timpul de creștere al unei plante, apoi puteți verifica zilnic când sunt gata culturile.

Acest lucru are un impact uriaș asupra volumului de muncă într-o fermă mare și există riscul ca fermierul să nu recolteze culturile care ajung în mod neașteptat la maturitate mai devreme. Măsurând temperaturile, fermierul poate calcula GDD acumulate de o plantă, astfel încât să fie nevoie să verifice culturile doar când se apropie perioada estimată de maturizare.

Colectând date despre temperatură cu ajutorul unui dispozitiv IoT, un fermier poate primi automat o notificare când plantele se apropie de maturitate. O arhitectură tipică pentru acest sistem presupune ca dispozitivele IoT să măsoare temperatura, apoi să publice aceste date de telemetrie pe internet folosind un protocol precum MQTT. Codul de pe server ascultă aceste date și le salvează undeva, de exemplu într-o bază de date. Astfel, datele pot fi analizate ulterior, de pildă printr-o sarcină nocturnă care calculează GDD pentru ziua respectivă, însumează GDD acumulate până atunci pentru fiecare cultură și trimite o alertă dacă o plantă se apropie de maturitate.

![Datele de telemetrie sunt trimise către un server, apoi salvate într-o bază de date](../../../../../translated_images/ro/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Codul de pe server poate, de asemenea, să îmbogățească datele adăugând informații suplimentare. De exemplu, dispozitivul IoT poate publica un identificator care indică ce dispozitiv este, iar codul de pe server îl poate folosi pentru a identifica locația dispozitivului și culturile pe care le monitorizează. Codul poate adăuga și date de bază, precum ora curentă, deoarece unele dispozitive IoT nu au hardware-ul necesar pentru a ține evidența exactă a timpului sau au nevoie de cod suplimentar pentru a obține ora curentă de pe internet.

✅ De ce credeți că temperaturile pot fi diferite de la un câmp la altul?

### Activitate – publicați informații despre temperatură

Urmați ghidul corespunzător pentru a publica date despre temperatură prin MQTT folosind dispozitivul IoT, astfel încât acestea să poată fi analizate ulterior:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Computer cu o singură placă – Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-temp-publish.md)

### Activitate – capturați și stocați informațiile despre temperatură

După ce dispozitivul IoT publică date de telemetrie, se poate scrie codul de pe server pentru a se abona la aceste date și a le stoca. În loc să le salveze într-o bază de date, codul de pe server le va salva într-un fișier cu valori separate prin virgulă (CSV) . Fișierele CSV stochează datele ca rânduri de valori text, fiecare valoare fiind separată prin virgulă, iar fiecare înregistrare fiind pe un rând nou. Reprezintă o modalitate convenabilă, ușor de citit și larg acceptată de a salva datele într-un fișier.

Fișierul CSV va avea două coloane – *data* și *temperatura*. Coloana *data* este completată cu data și ora curentă la care mesajul a fost primit de server, iar coloana *temperatura* preia valoarea din mesajul de telemetrie.

1. Repetați pașii din lecția 4 pentru a crea codul de pe server care să se aboneze la datele de telemetrie. Nu trebuie să adăugați cod pentru publicarea comenzilor.

    Pașii sunt următorii:

    * Configurați și activați un mediu virtual Python

    * Instalați pachetul pip paho-mqtt

    * Scrieți codul care ascultă mesajele MQTT publicate pe subiectul de telemetrie

      > ⚠️ Dacă este nevoie, puteți consulta [instrucțiunile din lecția 4 pentru crearea unei aplicații Python care să primească date de telemetrie](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Denumiți folderul acestui proiect `temperature-sensor-server`.

1. Asigurați-vă că `client_name` reflectă acest proiect:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Adăugați următoarele instrucțiuni de import în partea de sus a fișierului, sub importurile existente:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Acestea importă o bibliotecă pentru citirea fișierelor, o bibliotecă pentru lucrul cu fișiere CSV și o bibliotecă pentru gestionarea datelor și orelor.

1. Adăugați următorul cod înaintea `handle_telemetry` funcției:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Acest cod declară câteva constante pentru numele fișierului în care se scrie și numele antetelor coloanelor din fișierul CSV. În mod tradițional, primul rând al unui fișier CSV conține antetele coloanelor separate prin virgule.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Adăugați următorul cod la sfârșitul `handle_telemetry` funcției:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Acest cod deschide fișierul CSV, apoi adaugă un rând nou la sfârșit. Rândul conține data și ora curente într-un format ușor de citit, urmate de temperatura primită de la dispozitivul IoT. Datele sunt stocate în [formatul ISO 8601](https://wikipedia.org/wiki/ISO_8601) cu fusul orar, dar fără microsecunde.

1. Rulați acest cod la fel ca înainte, asigurându-vă că dispozitivul IoT trimite date. Un fișier CSV numit `temperature.csv` va fi creat în același folder. Dacă îl deschideți, veți vedea datele și/orele, precum și măsurătorile temperaturii:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Rulați acest cod o vreme pentru a colecta date. În mod ideal, ar trebui să-l rulați o zi întreagă pentru a colecta suficiente date pentru calculele GDD.

    > 💁 Dacă utilizați dispozitivul IoT virtual, bifați caseta de selectare aleatorie și setați un interval, pentru a evita obținerea aceleiași temperaturi de fiecare dată când este returnată valoarea temperaturii.
    ![Bifați caseta de selectare aleatorie și setați un interval](../../../../../translated_images/ro/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Dacă doriți să rulați acest program o zi întreagă, trebuie să vă asigurați că computerul pe care rulează codul serverului nu va intra în repaus, fie modificând setările de alimentare, fie rulând ceva precum [acest script Python care menține sistemul activ](https://github.com/jaqsparow/keep-system-active).
    
> Puteți găsi acest cod în folderul [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Sarcină - calculați GDD folosind datele stocate

După ce serverul a colectat date despre temperatură, se poate calcula GDD-ul unei plante.

Pașii pentru a face acest lucru manual sunt:

1. Aflați temperatura de bază pentru plantă. De exemplu, pentru căpșuni, temperatura de bază este de 10°C.

1. Din `temperature.csv`, găsiți temperaturile maxime și minime ale zilei

1. Utilizați calculul GDD prezentat anterior pentru a calcula GDD-ul

De exemplu, dacă temperatura maximă a zilei este de 25°C, iar cea minimă este de 12°C:

![GDD = 25 plus 12, împărțit la 2, apoi scădeți 10 din rezultat, obținând 8,5](../../../../../translated_images/ro/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Prin urmare, căpșunile au acumulat **8.5** GDD. Căpșunile au nevoie de aproximativ 250 GDD pentru a da fructe, așa că mai este ceva timp până atunci.

---

## 🚀 Provocare

Plantele au nevoie de mai mult decât căldură pentru a crește. De ce alte lucruri au nevoie?

Aflați dacă există senzori care le pot măsura. Dar actuatoare pentru a controla aceste niveluri? Cum ați combina unul sau mai multe dispozitive IoT pentru a optimiza creșterea plantelor?

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Recapitulare și studiu individual

* Citiți mai multe despre agricultura digitală pe pagina [Wikipedia despre agricultura digitală](https://wikipedia.org/wiki/Digital_agriculture). Citiți și mai multe despre agricultura de precizie pe pagina [Wikipedia despre agricultura de precizie](https://wikipedia.org/wiki/Precision_agriculture).
* Calculul complet al zilelor cu grade de creștere este mai complicat decât cel simplificat prezentat aici. Citiți mai multe despre ecuația mai complicată și despre cum să tratați temperaturile sub valoarea de bază pe pagina [Wikipedia despre zilele cu grade de creștere](https://wikipedia.org/wiki/Growing_degree-day).
* Alimentele ar putea deveni rare în viitor, chiar dacă încă folosim aceleași metode agricole. Aflați mai multe despre tehnicile agricole de înaltă tehnologie în acest [videoclip YouTube despre fermele hi-tech ale viitorului](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Temă

[Vizualizați datele GDD folosind un Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->