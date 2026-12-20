# Antrenează un detector de obiecte

![O prezentare generală a lecției sub forma unei schițe vizuale](../../../../../translated_images/ro/lesson-19.cf6973cecadf080c.webp)

> Schiță vizuală de [Nitya Narasimhan](https://github.com/nitya). Fă clic pe imagine pentru o versiune mai mare.

Acest videoclip oferă o prezentare generală a serviciului Azure Custom Vision pentru detectarea obiectelor, un serviciu despre care vei învăța în această lecție.

[![Custom Vision 2 - Detectarea obiectelor simplificată | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Fă clic pe imaginea de mai sus pentru a viziona videoclipul

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introducere

În proiectul anterior, ai folosit inteligența artificială pentru a antrena un clasificator de imagini — un model care poate determina dacă o imagine conține ceva, cum ar fi fructe coapte sau necoapte. Un alt tip de model AI care poate fi folosit cu imagini este detectorul de obiecte. Aceste modele nu clasifică o imagine după etichete, ci sunt antrenate să recunoască obiecte și să le găsească în imagini; nu doar detectează prezența obiectului în imagine, ci și locul în care se află. Astfel, poți număra obiectele din imagini.

În această lecție vei afla despre detectarea obiectelor, inclusiv cum poate fi folosită în comerțul cu amănuntul. Vei învăța și cum să antrenezi un detector de obiecte în cloud.

În această lecție vom aborda:

* [Detectarea obiectelor](#object-detection)
* [Folosirea detectării obiectelor în comerțul cu amănuntul](#use-object-detection-in-retail)
* [Antrenarea unui detector de obiecte](#train-an-object-detector)
* [Testarea detectorului de obiecte](#test-your-object-detector)
* [Reantrenarea detectorului de obiecte](#retrain-your-object-detector)

## Detectarea obiectelor

Detectarea obiectelor presupune detectarea obiectelor din imagini cu ajutorul inteligenței artificiale. Spre deosebire de clasificatorul de imagini pe care l-ai antrenat în proiectul anterior, detectarea obiectelor nu urmărește să prezică cea mai potrivită etichetă pentru imaginea în ansamblu, ci să găsească unul sau mai multe obiecte dintr-o imagine.

### Detectarea obiectelor vs. clasificarea imaginilor

Clasificarea imaginilor presupune clasificarea unei imagini în ansamblu — care este probabilitatea ca imaginea întreagă să corespundă fiecărei etichete. Vei primi probabilități pentru fiecare etichetă folosită la antrenarea modelului.

![Clasificarea imaginilor cu nuci caju și pastă de tomate](../../../../../translated_images/ro/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

În exemplul de mai sus, două imagini sunt clasificate folosind un model antrenat să clasifice recipiente cu nuci caju sau conserve de pastă de tomate. Prima imagine prezintă un recipient cu nuci caju, iar clasificatorul de imagini oferă două rezultate:

| Etichetă            | Probabilitate |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

A doua imagine prezintă o conservă de pastă de tomate, iar rezultatele sunt:

| Etichetă            | Probabilitate |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Ai putea folosi aceste valori împreună cu un prag procentual pentru a prezice ce se află în imagine. Dar dacă o imagine ar conține mai multe conserve de pastă de tomate sau atât nuci caju, cât și pastă de tomate? Probabil că rezultatele nu ți-ar oferi ceea ce dorești. Aici intervine detectarea obiectelor.

Detectarea obiectelor presupune antrenarea unui model să recunoască obiecte. În loc să-i dai imagini care conțin obiectul și să-i spui că fiecare imagine corespunde unei etichete sau alteia, evidențiezi și etichetezi secțiunea dintr-o imagine care conține obiectul respectiv. Poți eticheta un singur obiect sau mai multe obiecte dintr-o imagine. În acest fel, modelul învață cum arată obiectul în sine, nu doar cum arată imaginile care îl conțin.

Când îl folosești apoi pentru a prezice ce apare în imagini, în loc să primești o listă de etichete și procente, primești o listă cu obiectele detectate, caseta de delimitare a fiecăruia și probabilitatea ca obiectul să corespundă etichetei atribuite.

> 🎓 *Casetele de delimitare* sunt casetele care încadrează un obiect.

![Detectarea obiectelor: nuci caju și pastă de tomate](../../../../../translated_images/ro/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Imaginea de mai sus conține atât un recipient cu nuci caju, cât și trei conserve de pastă de tomate. Detectorul de obiecte a detectat nucile caju și a returnat caseta de delimitare care le încadrează, împreună cu probabilitatea ca aceasta să conțină obiectul — în acest caz, 97,6%. Detectorul a detectat și trei conserve de pastă de tomate și a furnizat trei casete de delimitare separate, câte una pentru fiecare conservă detectată; fiecare include probabilitatea procentuală ca aceasta să conțină o conservă de pastă de tomate.

✅ Gândește-te la câteva scenarii diferite în care ai putea folosi modele AI bazate pe imagini. În care ar fi nevoie de clasificare și în care de detectarea obiectelor?

### Cum funcționează detectarea obiectelor

Detectarea obiectelor folosește modele complexe de învățare automată. Aceste modele împart imaginea în mai multe celule, apoi verifică dacă centrul casetei de delimitare coincide cu centrul unei imagini care corespunde uneia dintre imaginile folosite la antrenarea modelului. Te poți gândi la asta ca la rularea unui clasificator de imagini peste diferite părți ale imaginii, pentru a căuta potriviri.

> 💁 Aceasta este o simplificare foarte mare. Există multe tehnici de detectare a obiectelor și poți citi mai multe despre ele pe pagina [Detectarea obiectelor de pe Wikipedia](https://wikipedia.org/wiki/Object_detection).

Există mai multe modele diferite care pot detecta obiecte. Un model deosebit de cunoscut este [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), care este extrem de rapid și poate detecta 20 de clase diferite de obiecte, cum ar fi oameni, câini, sticle și mașini.

✅ Citește despre modelul YOLO pe [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Modelele de detectare a obiectelor pot fi reantrenate folosind învățarea prin transfer, pentru a detecta obiecte personalizate.

## Folosirea detectării obiectelor în comerțul cu amănuntul

Detectarea obiectelor are numeroase întrebuințări în comerțul cu amănuntul. Câteva exemple:

* **Verificarea și numărarea stocurilor** — recunoașterea situațiilor în care stocul de pe rafturi este redus. Dacă stocul este prea mic, personalul sau roboții pot primi notificări pentru a reaproviziona rafturile.
* **detectarea măștilor** — în magazinele cu reguli privind purtarea măștii în timpul evenimentelor de sănătate publică, detectarea obiectelor poate recunoaște persoanele care poartă mască și pe cele care nu poartă.
* **Facturare automată** — detectarea produselor luate de pe rafturi în magazinele automatizate și facturarea corespunzătoare a clienților.
* **Detectarea pericolelor** — recunoașterea obiectelor sparte de pe podea sau a lichidelor vărsate și alertarea echipelor de curățenie.

✅ Informează-te: Ce alte cazuri de utilizare a detectării obiectelor există în comerțul cu amănuntul?

## Antrenarea unui detector de obiecte

Poți antrena un detector de obiecte folosind Custom Vision, în mod similar cu felul în care ai antrenat un clasificator de imagini.

### Sarcină — creează un detector de obiecte

1. Creează pentru acest proiect un grup de resurse numit `stock-detector`

1. Creează o resursă gratuită de antrenare Custom Vision și o resursă gratuită de predicție Custom Vision în grupul de resurse `stock-detector` Numește-le `stock-detector-training` și `stock-detector-prediction`.

    > 💁 Poți avea o singură resursă gratuită de antrenare și una de predicție, așa că asigură-te că ai curățat proiectul din lecțiile anterioare.

    > ⚠️ Dacă este necesar, poți consulta [instrucțiunile pentru crearea resurselor de antrenare și de predicție din proiectul 4, lecția 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Deschide portalul Custom Vision la adresa [CustomVision.ai](https://customvision.ai)și conectează-te cu contul Microsoft pe care l-ai folosit pentru contul Azure.

1. Urmează secțiunea [Create a new Project din ghidul Build an object detector quickstart din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) pentru a crea un proiect Custom Vision nou. Interfața se poate schimba, iar această documentație este întotdeauna cea mai actualizată referință.

    Numește-ți proiectul `stock-detector`.

    Când creezi proiectul, asigură-te că folosești resursa `stock-detector-training` pe care ai creat-o mai devreme. Alege *Object Detection* ca tip de proiect și *Products on Shelves* ca domeniu.

    ![Setările proiectului Custom Vision: numele este fruit-quality-detector, nu există descriere, resursa este fruit-quality-detector-training, tipul de proiect este clasificare, tipul de clasificare este multiclasă, iar domeniul este alimente](../../../../../translated_images/ro/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domeniul Products on Shelves este destinat în mod special detectării produselor de pe rafturile magazinelor. Citește mai multe despre diferitele domenii în documentația [Select a domain din Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Acordă-ți puțin timp pentru a explora interfața Custom Vision a detectorului de obiecte.

### Sarcină — antrenează-ți detectorul de obiecte

Pentru a-ți antrena modelul, vei avea nevoie de un set de imagini care conțin obiectele pe care vrei să le detectezi.

1. Adună imagini care conțin obiectul pe care vrei să-l detectezi. Vei avea nevoie de cel puțin 15 imagini cu fiecare obiect, surprins din unghiuri diferite și în condiții de iluminare variate, dar cu cât mai multe, cu atât mai bine. Acest detector de obiecte folosește domeniul *Products on shelves* așa că încearcă să aranjezi obiectele ca și cum s-ar afla pe raftul unui magazin. Vei avea nevoie și de câteva imagini pentru a testa modelul. Dacă detectezi mai multe obiecte, vei dori să ai imagini de testare care le conțin pe toate.

    > 💁 Imaginile cu mai multe obiecte diferite contribuie la numărul minim de 15 imagini pentru fiecare dintre obiectele din imagine.

    Imaginile trebuie să fie în format PNG sau JPEG și să aibă sub 6 MB. De exemplu, dacă le creezi cu un iPhone, s-ar putea să fie imagini HEIC de înaltă rezoluție, care vor trebui convertite și, eventual, micșorate. Cu cât ai mai multe imagini, cu atât mai bine; ar trebui să ai un număr similar de imagini cu fructe coapte și necoapte.

    Modelul este conceput pentru produse de pe rafturi, așa că încearcă să fotografiezi obiectele pe rafturi.

    Poți găsi câteva imagini de exemplu pe care le poți folosi în folderul [images](../../../../../5-retail/lessons/1-train-stock-detector/images) cu nuci caju și pastă de tomate.

1. Urmează secțiunea [Upload and tag images din ghidul Build an object detector quickstart din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) pentru a încărca imaginile de antrenare. Creează etichete potrivite pentru tipurile de obiecte pe care vrei să le detectezi.

    ![Ferestrele de încărcare pentru imaginile cu banane coapte și necoapte](../../../../../translated_images/ro/image-upload-object-detector.77c7892c3093cb59.webp)

    Când desenezi casete de delimitare în jurul obiectelor, trasează-le cât mai strâns în jurul acestora. Poate dura ceva timp să conturezi toate imaginile, dar instrumentul va detecta casetele de delimitare pe care le consideră potrivite, ceea ce va grăbi procesul.

    ![Etichetarea unei conserve de pastă de tomate](../../../../../translated_images/ro/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Dacă ai mai mult de 15 imagini pentru fiecare obiect, poți antrena modelul după primele 15 și apoi să folosești funcția **Suggested tags** Aceasta va folosi modelul antrenat pentru a detecta obiectele din imaginile fără etichete. Poți apoi să confirmi obiectele detectate sau să le respingi și să redesenezi casetele de delimitare. Astfel poți economisi *mult* timp.

1. Urmează secțiunea [Train the detector din ghidul Build an object detector quickstart din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) pentru a antrena detectorul de obiecte folosind imaginile etichetate.

    Ți se va oferi posibilitatea de a alege tipul de antrenare. Selectează **Quick Training**.

Detectorul de obiecte va fi apoi antrenat. Finalizarea antrenării va dura câteva minute.

## Testarea detectorului de obiecte

După ce detectorul de obiecte este antrenat, îl poți testa furnizând imagini noi în care să detecteze obiecte.

### Sarcină — testează-ți detectorul de obiecte

1. Folosește butonul **Quick Test** pentru a încărca imagini de testare și a verifica dacă obiectele sunt detectate. Folosește imaginile de testare pe care le-ai creat mai devreme, nu imaginile folosite la antrenare.

    ![Au fost detectate 3 conserve de pastă de tomate, cu probabilități de 38%, 35,5% și 34,6%](../../../../../translated_images/ro/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Încearcă toate imaginile de testare la care ai acces și observă probabilitățile.

## Reantrenarea detectorului de obiecte

Când îți testezi detectorul de obiecte, este posibil să nu obții rezultatele așteptate, la fel ca în cazul clasificatoarelor de imagini din proiectul anterior. Îți poți îmbunătăți detectorul de obiecte reantrenându-l cu imaginile pentru care greșește.

De fiecare dată când faci o predicție folosind opțiunea de testare rapidă, imaginea și rezultatele sunt salvate. Poți folosi aceste imagini pentru a-ți reantrena modelul.

1. Folosește fila **Predictions** pentru a găsi imaginile folosite la testare

1. Confirmă detectările corecte, șterge-le pe cele incorecte și adaugă obiectele care lipsesc.

1. Reantrenează și testează din nou modelul.

---

## 🚀 Provocare

Ce s-ar întâmpla dacă ai folosi detectorul de obiecte cu articole asemănătoare, cum ar fi conserve de pastă de tomate și de roșii tocate de aceeași marcă?

Dacă ai articole asemănătoare, testează detectorul de obiecte adăugând imagini cu acestea.

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Recapitulare și studiu individual

* Când ți-ai antrenat detectorul de obiecte, ai văzut valori pentru *Precision*, *Recall*, și *mAP* care evaluează modelul creat. Citește despre semnificația acestor valori în secțiunea [Evaluate the detector din ghidul Build an object detector quickstart din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Citește mai multe despre detectarea obiectelor pe [pagina Detectarea obiectelor de pe Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Temă

[Compară domeniile](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->