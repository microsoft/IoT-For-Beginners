# Verificați stocul de pe un dispozitiv IoT

![O prezentare generală a lecției sub formă de schiță](../../../../../translated_images/ro/lesson-20.0211df9551a8abb3.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introducere

În lecția precedentă ați învățat despre diferitele utilizări ale detectării obiectelor în comerțul cu amănuntul. De asemenea, ați învățat cum să antrenați un detector de obiecte pentru a identifica stocul. În această lecție veți învăța cum să folosiți detectorul de obiecte de pe dispozitivul IoT pentru a număra stocul.

În această lecție vom aborda:

* [Numărarea stocului](#stock-counting)
* [Apelați detectorul de obiecte de pe dispozitivul IoT](#call-your-object-detector-from-your-iot-device)
* [Casete de delimitare](#bounding-boxes)
* [Reantrenați modelul](#retrain-the-model)
* [Numărați stocul](#count-stock)

> 🗑 Aceasta este ultima lecție din acest proiect, așa că după ce terminați lecția și tema, nu uitați să eliminați serviciile cloud. Veți avea nevoie de servicii pentru a finaliza tema, așa că asigurați-vă că o terminați mai întâi.
>
> Consultați [ghidul pentru curățarea proiectului](../../../clean-up.md) dacă este necesar, pentru instrucțiuni despre cum să faceți acest lucru.

## Numărarea stocului

Detectoarele de obiecte pot fi folosite pentru verificarea stocului, fie pentru a-l număra, fie pentru a vă asigura că produsele se află unde ar trebui. Dispozitivele IoT cu camere pot fi amplasate în tot magazinul pentru a monitoriza stocul, începând cu zonele de interes în care este importantă reaprovizionarea produselor, cum ar fi locurile în care sunt păstrate cantități mici de articole valoroase.

De exemplu, dacă o cameră este îndreptată spre un set de rafturi care pot ține 8 cutii de pastă de tomate, iar un detector de obiecte detectează doar 7 cutii, înseamnă că lipsește una și trebuie reaprovizionată.

![7 cutii de pastă de tomate pe un raft, 4 pe rândul de sus, 3 deasupra](../../../../../translated_images/ro/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

În imaginea de mai sus, un detector de obiecte a detectat 7 cutii de pastă de tomate pe un raft care poate ține 8 cutii. Dispozitivul IoT nu numai că poate trimite o notificare privind necesitatea reaprovizionării, ci poate indica și locul în care lipsește produsul — informație importantă dacă folosiți roboți pentru reaprovizionarea rafturilor.

> 💁 În funcție de magazin și de popularitatea produsului, probabil că reaprovizionarea nu s-ar face dacă ar lipsi doar 1 cutie. Ar trebui să construiți un algoritm care să determine când să reaprovizioneze, în funcție de produsele dvs., de clienți și de alte criterii.

✅ În ce alte scenarii ați putea combina detectarea obiectelor și roboții?

Uneori, pe rafturi se pot afla produse greșite. Acest lucru se poate întâmpla din cauza unei erori umane la reaprovizionare sau pentru că un client se răzgândește în privința unei achiziții și pune produsul înapoi în primul loc disponibil. Dacă este vorba despre un produs neperisabil, cum ar fi conservele, acest lucru este neplăcut. Dacă este un produs perisabil, cum ar fi unul congelat sau refrigerat, produsul poate să nu mai poată fi vândut, deoarece ar putea fi imposibil de aflat cât timp a stat în afara congelatorului.

Detectarea obiectelor poate fi folosită pentru a identifica produsele neașteptate, alertând din nou o persoană sau un robot să le pună la loc de îndată ce sunt detectate.

![O conservă rătăcită de porumb pentru copii pe raftul cu pastă de tomate](../../../../../translated_images/ro/stock-rogue-corn.be1f3ada8c457854.webp)

În imaginea de mai sus, o conservă de porumb pentru copii a fost pusă pe raft, lângă pasta de tomate. Detectorul de obiecte a detectat-o, permițând dispozitivului IoT să anunțe o persoană sau un robot să pună conserva la locul potrivit.

## Apelați detectorul de obiecte de pe dispozitivul IoT

Detectorul de obiecte pe care l-ați antrenat în lecția precedentă poate fi apelat de pe dispozitivul IoT.

### Sarcină - publicați o iterație a detectorului de obiecte

Iterațiile sunt publicate din portalul Custom Vision.

1. Lansați portalul Custom Vision la [CustomVision.ai](https://customvision.ai) și conectați-vă dacă nu este deja deschis. Apoi deschideți `stock-detector` proiectul.

1. Selectați fila **Performanță** din opțiunile din partea de sus

1. Selectați cea mai recentă iterație din lista *Iterații* din lateral

1. Selectați butonul **Publicare** pentru iterație

    ![Butonul Publicare](../../../../../translated_images/ro/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. În caseta de dialog *Publicare model* , setați *resursa de predicție* la `stock-detector-prediction` resursa pe care ați creat-o în lecția precedentă. Lăsați numele neschimbat, `Iteration2`și selectați butonul **Publicare** .

1. După publicare, selectați **URL de predicție** butonul. Acesta va afișa detaliile API-ului de predicție, de care veți avea nevoie pentru a apela modelul de pe dispozitivul IoT. Secțiunea de jos este intitulată *Dacă aveți un fișier imagine*, și acestea sunt detaliile de care aveți nevoie. Copiați URL-ul afișat, care va arăta aproximativ astfel:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Unde `<location>` va fi locația pe care ați folosit-o la crearea resursei Custom Vision, iar `<id>` va fi un ID lung alcătuit din litere și cifre.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/ro/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Când se publică o iterație nouă, aceasta va avea un nume diferit. Cum credeți că ați putea schimba iterația folosită de un dispozitiv IoT?

### Sarcină - apelați detectorul de obiecte de pe dispozitivul IoT

Urmați ghidul corespunzător de mai jos pentru a folosi detectorul de obiecte de pe dispozitivul IoT:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Computer cu o singură placă - Raspberry Pi/Dispozitiv virtual](single-board-computer-object-detector.md)

## Casete de delimitare

Când folosiți detectorul de obiecte, primiți nu doar obiectele detectate, împreună cu etichetele și probabilitățile lor, ci și casetele de delimitare ale obiectelor. Acestea indică locul în care detectorul de obiecte a detectat obiectul cu probabilitatea respectivă.

> 💁 O casetă de delimitare este o casetă care definește zona în care se află obiectul detectat, delimitându-l.

Rezultatele unei predicții din fila **Predicții** din Custom Vision afișează casetele de delimitare desenate pe imaginea trimisă pentru predicție.

![4 cutii de pastă de tomate pe un raft, cu casete de delimitare pentru cele 4 detecții, cu probabilități de 35,8%, 33,5%, 25,7% și 16,6%](../../../../../translated_images/ro/custom-vision-stock-prediction.942266ab1bcca341.webp)

În imaginea de mai sus au fost detectate 4 cutii de pastă de tomate. În rezultate, peste fiecare obiect detectat în imagine este suprapus un pătrat roșu, care indică caseta de delimitare a obiectului.

✅ Deschideți predicțiile în Custom Vision și examinați casetele de delimitare.

Casetele de delimitare sunt definite prin 4 valori - partea de sus, partea stângă, înălțimea și lățimea. Aceste valori sunt pe o scară de la 0 la 1 și reprezintă pozițiile ca procent din dimensiunea imaginii. Originea ((poziția 0,0)) este colțul din stânga sus al imaginii, așadar valoarea pentru partea de sus reprezintă distanța față de marginea de sus, iar marginea de jos a casetei de delimitare este poziția de sus plus înălțimea.

![O casetă de delimitare în jurul unei cutii de pastă de tomate](../../../../../translated_images/ro/bounding-box.1420a7ea0d3d15f7.webp)

Imaginea de mai sus are 600 de pixeli lățime și 800 de pixeli înălțime. Caseta de delimitare începe la 320 de pixeli de sus, ceea ce dă o coordonată superioară de 0,4 (800 x 0.4 = 320). Din stânga, caseta de delimitare începe la 240 de pixeli, ceea ce dă o coordonată stângă de 0,4 (600 x 0.4 = 240). Înălțimea casetei de delimitare este de 240 de pixeli, ceea ce dă o valoare a înălțimii de 0,3 (800 x 0.3 = 240). Lățimea casetei de delimitare este de 120 de pixeli, ceea ce dă o valoare a lățimii de 0,2 (600 x 0.2 = 120).

| Coordonată | Valoare |
| ---------- | ----: |
| Sus        | 0.4   |
| Stânga       | 0.4   |
| Înălțime     | 0.3   |
| Lățime      | 0.2   |

Folosirea valorilor procentuale de la 0 la 1 înseamnă că, indiferent de dimensiunea la care este redimensionată imaginea, caseta de delimitare începe la 0,4 din lățime și înălțime și are 0,3 din înălțimea și 0,2 din lățimea imaginii.

Puteți folosi casetele de delimitare împreună cu probabilitățile pentru a evalua acuratețea unei detecții. De exemplu, un detector de obiecte poate detecta mai multe obiecte care se suprapun, cum ar fi o conservă aflată în interiorul alteia. Codul dvs. poate examina casetele de delimitare, poate înțelege că acest lucru este imposibil și poate ignora obiectele care se suprapun semnificativ cu alte obiecte.

![Două casete de delimitare care se suprapun peste o conservă de pastă de tomate](../../../../../translated_images/ro/overlap-object-detection.d431e03cae75072a.webp)

În exemplul de mai sus, o casetă de delimitare indică o conservă de pastă de tomate prezisă cu o probabilitate de 78,3%. O a doua casetă de delimitare este puțin mai mică și se află în interiorul primei, cu o probabilitate de 64,3%. Codul dvs. poate verifica dacă casetele de delimitare se suprapun complet și poate ignora probabilitatea mai mică, deoarece o conservă nu se poate afla în interiorul alteia.

✅ Vă puteți gândi la o situație în care este validă detectarea unui obiect în interiorul altuia?

## Reantrenați modelul

La fel ca în cazul clasificatorului de imagini, vă puteți reantrena modelul folosind datele capturate de dispozitivul IoT. Folosirea acestor date din lumea reală va asigura funcționarea corespunzătoare a modelului atunci când este utilizat de pe dispozitivul IoT.

Spre deosebire de clasificatorul de imagini, nu puteți doar să etichetați o imagine. În schimb, trebuie să verificați fiecare casetă de delimitare detectată de model. Dacă o casetă încadrează un obiect greșit, aceasta trebuie ștearsă; dacă se află într-un loc greșit, trebuie ajustată.

### Sarcină - reantrenați modelul

1. Asigurați-vă că ați capturat o serie de imagini folosind dispozitivul IoT.

1. Din fila **Predicții** , selectați o imagine. Veți vedea casete roșii care indică limitele obiectelor detectate.

1. Verificați fiecare casetă de delimitare. Selectați-o mai întâi și va apărea o fereastră pop-up cu eticheta. Dacă este necesar, folosiți mânerele din colțurile casetei de delimitare pentru a-i ajusta dimensiunea. Dacă eticheta este greșită, eliminați-o folosind butonul **X** și adăugați eticheta corectă. Dacă o casetă de delimitare nu conține un obiect, ștergeți-o folosind butonul coșului de gunoi.

1. După ce ați terminat, închideți editorul, iar imaginea va fi mutată din fila **Predicții** în fila **Imagini de antrenament** . Repetați procesul pentru toate predicțiile.

1. Folosiți butonul **Antrenare** pentru a vă reantrena modelul. După antrenare, publicați iterația și actualizați dispozitivul IoT pentru a folosi URL-ul noii iterații.

1. Implementați din nou codul și testați dispozitivul IoT.

## Numărați stocul

Combinând numărul de obiecte detectate cu casetele de delimitare, puteți număra stocul de pe un raft.

### Sarcină - numărați stocul

Urmați ghidul corespunzător de mai jos pentru a număra stocul folosind rezultatele detectorului de obiecte de pe dispozitivul IoT:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Computer cu o singură placă - Raspberry Pi/Dispozitiv virtual](single-board-computer-count-stock.md)

---

## 🚀 Provocare

Puteți detecta produsele greșite? Antrenați modelul cu mai multe obiecte, apoi actualizați aplicația astfel încât să vă alerteze dacă detectează produse greșite.

Puteți chiar să duceți ideea mai departe și să detectați produsele așezate unele lângă altele pe același raft, pentru a vedea dacă ceva a fost pus în locul greșit, definind limite pentru casetele de delimitare.

## Chestionar după lecție

[Chestionar după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Recapitulare și studiu individual

* Aflați mai multe despre proiectarea unui sistem complet de detectare a stocului, folosind ghidul de tipar [Out of stock detection at the edge de pe Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Aflați și alte modalități de a construi soluții complete pentru comerțul cu amănuntul, combinând o serie de servicii IoT și cloud, urmărind acest [Behind the scenes of a retail solution - Hands On! video de pe YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Temă

[Folosiți detectorul de obiecte pe dispozitivul edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->