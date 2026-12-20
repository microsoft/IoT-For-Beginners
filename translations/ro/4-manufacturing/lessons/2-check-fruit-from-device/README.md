# Verificați calitatea fructelor de pe un dispozitiv IoT

![O prezentare ilustrată a acestei lecții](../../../../../translated_images/ro/lesson-16.215daf18b00631fb.webp)

> Schiță ilustrată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru a o vedea la dimensiune mai mare.

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introducere

În lecția anterioară ați învățat despre clasificatoarele de imagini și despre cum să le antrenați să detecteze fructele bune și pe cele stricate. Pentru a folosi acest clasificator de imagini într-o aplicație IoT, trebuie să puteți captura o imagine cu un anumit tip de cameră și să o trimiteți în cloud pentru clasificare.

În această lecție veți afla despre senzorii de cameră și despre cum să îi folosiți cu un dispozitiv IoT pentru a captura o imagine. Veți învăța și cum să apelați clasificatorul de imagini de pe dispozitivul IoT.

În această lecție vom aborda:

* [Senzori de cameră](#camera-sensors)
* [Capturarea unei imagini folosind un dispozitiv IoT](#capture-an-image-using-an-iot-device)
* [Publicarea clasificatorului de imagini](#publish-your-image-classifier)
* [Clasificarea imaginilor de pe dispozitivul IoT](#classify-images-from-your-iot-device)
* [Îmbunătățirea modelului](#Improve-the-model)

## Senzori de cameră

Senzorii de cameră, după cum sugerează și numele, sunt camere pe care le puteți conecta la dispozitivul IoT. Aceștia pot realiza fotografii sau pot captura videoclipuri în flux. Unii furnizează date de imagine brute, iar alții comprimă datele imaginii într-un fișier, cum ar fi JPEG sau PNG. De obicei, camerele compatibile cu dispozitivele IoT sunt mult mai mici și au o rezoluție mai mică decât cele cu care sunteți obișnuiți, dar puteți găsi și camere de înaltă rezoluție, comparabile cu cele mai performante telefoane. Puteți găsi tot felul de obiective interschimbabile, configurații cu mai multe camere, camere termice cu infraroșu sau camere UV.

![Lumina dintr-o scenă trece printr-un obiectiv și este focalizată pe un senzor CMOS](../../../../../translated_images/ro/cmos-sensor.75f9cd74decb1371.webp)

Majoritatea senzorilor de cameră folosesc senzori de imagine în care fiecare pixel este o fotodiodă. Un obiectiv focalizează imaginea pe senzorul de imagine, iar mii sau milioane de fotodiode detectează lumina care cade pe fiecare dintre ele și o înregistrează sub formă de date pixel.

> 💁 Obiectivele răstoarnă imaginile, iar senzorul camerei le întoarce apoi în poziția corectă. La fel se întâmplă și cu ochii voștri: ceea ce vedeți este detectat cu susul în jos în partea din spate a ochiului, iar creierul corectează imaginea.

> 🎓 Senzorul de imagine este cunoscut drept senzor cu pixeli activi (APS), iar cel mai popular tip de APS este un senzor cu semiconductor complementar de oxid metalic, sau CMOS. Este posibil să fi auzit termenul de senzor CMOS folosit pentru senzorii camerelor.

Senzorii de cameră sunt senzori digitali, care transmit datele imaginii în format digital, de obicei cu ajutorul unei biblioteci care asigură comunicarea. Camerele se conectează folosind protocoale precum SPI, pentru a putea trimite cantități mari de date — imaginile sunt mult mai mari decât valorile numerice individuale furnizate de un senzor, cum ar fi un senzor de temperatură.

✅ Ce limitări există în privința dimensiunii imaginilor pe dispozitivele IoT? Gândiți-vă în special la constrângerile hardware-ului cu microcontroler.

## Capturarea unei imagini folosind un dispozitiv IoT

Puteți folosi dispozitivul IoT pentru a captura o imagine care să fie clasificată.

### Sarcină – capturarea unei imagini folosind un dispozitiv IoT

Urmați ghidul relevant pentru a captura o imagine folosind dispozitivul IoT:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Computer cu o singură placă - Raspberry Pi](pi-camera.md)
* [Computer cu o singură placă - dispozitiv virtual](virtual-device-camera.md)

## Publicarea clasificatorului de imagini

Ați antrenat clasificatorul de imagini în lecția anterioară. Înainte de a-l putea folosi de pe dispozitivul IoT, trebuie să publicați modelul.

### Iterațiile modelului

În timp ce modelul se antrena în lecția anterioară, este posibil să fi observat că fila **Performanță** afișează iterațiile în lateral. Când ați antrenat modelul prima dată, ați fi văzut *Iterația 1* în timpul antrenării. Când ați îmbunătățit modelul folosind imaginile de predicție, ați fi văzut *Iterația 2* în timpul antrenării.

De fiecare dată când antrenați modelul, obțineți o iterație nouă. Astfel puteți urmări diferitele versiuni ale modelului, antrenate pe seturi de date diferite. Când efectuați un **Test rapid**, puteți selecta iterația din meniul derulant, pentru a compara rezultatele mai multor iterații.

Când sunteți mulțumit de o iterație, o puteți publica pentru a o face disponibilă aplicațiilor externe. Astfel, puteți avea o versiune publicată pe care o folosesc dispozitivele, apoi puteți lucra la o versiune nouă de-a lungul mai multor iterații și o puteți publica atunci când sunteți mulțumit de ea.

### Sarcină – publicarea unei iterații

Iterațiile se publică din portalul Custom Vision.

1. Deschideți portalul Custom Vision la [CustomVision.ai](https://customvision.ai) și conectați-vă dacă nu aveți deja portalul deschis. Apoi deschideți `fruit-quality-detector` proiectul.

1. Selectați fila **Performanță** din opțiunile din partea de sus

1. Selectați cea mai recentă iterație din lista *Iterații* din lateral

1. Selectați butonul **Publicare** pentru iterație

    ![Butonul de publicare](../../../../../translated_images/ro/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. În fereastra de dialog *Publicare model* setați *resursa de predicție* la `fruit-quality-detector-prediction` resursa pe care ați creat-o în lecția anterioară. Lăsați numele așa cum este `Iteration2`, apoi selectați butonul **Publicare** .

1. După publicare, selectați butonul **URL de predicție** . Acesta va afișa detaliile API-ului de predicție, de care veți avea nevoie pentru a apela modelul de pe dispozitivul IoT. Secțiunea de jos este intitulată *Dacă aveți un fișier imagine*, și acestea sunt detaliile de care aveți nevoie. Copiați URL-ul afișat, care va arăta aproximativ astfel:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Unde `<location>` va fi locația pe care ați folosit-o la crearea resursei Custom Vision, iar `<id>` va fi un ID lung, alcătuit din litere și cifre.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/ro/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Când se publică o iterație nouă, aceasta va avea un nume diferit. Cum credeți că ați putea schimba iterația folosită de un dispozitiv IoT?

## Clasificarea imaginilor de pe dispozitivul IoT

Acum puteți folosi aceste detalii de conectare pentru a apela clasificatorul de imagini de pe dispozitivul IoT.

### Sarcină – clasificarea imaginilor de pe dispozitivul IoT

Urmați ghidul relevant pentru a clasifica imagini folosind dispozitivul IoT:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Computer cu o singură placă - Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-classify-image.md)

## Îmbunătățirea modelului

Este posibil ca rezultatele obținute folosind camera conectată la dispozitivul IoT să nu corespundă așteptărilor. Predicțiile nu sunt întotdeauna la fel de precise ca atunci când încărcați imagini de pe computer. Acest lucru se întâmplă deoarece modelul a fost antrenat cu date diferite de cele folosite pentru predicții.

Pentru a obține cele mai bune rezultate cu un clasificator de imagini, trebuie să antrenați modelul cu imagini cât mai asemănătoare cu cele folosite la predicții. De exemplu, dacă ați folosit camera telefonului pentru a captura imagini de antrenare, calitatea, claritatea și culorile imaginii vor fi diferite față de cele ale unei camere conectate la un dispozitiv IoT.

![Două imagini cu banane: una cu rezoluție mică și iluminare slabă, realizată cu un dispozitiv IoT, și una cu rezoluție mare și iluminare bună, realizată cu un telefon](../../../../../translated_images/ro/banana-picture-compare.174df164dc326a42.webp)

În imaginea de mai sus, fotografia cu banana din stânga a fost realizată cu o cameră Raspberry Pi, iar cea din dreapta a fost realizată cu un iPhone, fotografiind aceeași banană în același loc. Diferența de calitate este evidentă: fotografia făcută cu iPhone-ul este mai clară, are culori mai vii și contrast mai mare.

✅ Ce altceva ar putea face ca imaginile capturate de dispozitivul IoT să ducă la predicții incorecte? Gândiți-vă la mediul în care ar putea fi folosit dispozitivul IoT și la factorii care pot afecta imaginea capturată.

Pentru a îmbunătăți modelul, îl puteți reantrena folosind imaginile capturate de dispozitivul IoT.

### Sarcină – îmbunătățirea modelului

1. Clasificați mai multe imagini cu fructe coapte și necoapte folosind dispozitivul IoT.

1. În portalul Custom Vision, reantrenați modelul folosind imaginile din fila *Predicții* .

    > ⚠️ Dacă este nevoie, consultați [instrucțiunile pentru reantrenarea clasificatorului din lecția 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Dacă imaginile voastre arată foarte diferit față de cele originale folosite la antrenare, puteți șterge toate imaginile originale selectându-le în fila *Imagini de antrenare* și selectând butonul **Ștergere** . Pentru a selecta o imagine, treceți cursorul peste ea; va apărea o bifă. Selectați bifa pentru a selecta sau deselecta imaginea.

1. Antrenați o nouă iterație a modelului și publicați-o urmând pașii de mai sus.

1. Actualizați URL-ul punctului final în cod și rulați din nou aplicația.

1. Repetați acești pași până când sunteți mulțumit de rezultatele predicțiilor.

---

## 🚀 Provocare

În ce măsură afectează rezoluția imaginii sau iluminarea predicția?

Încercați să schimbați rezoluția imaginilor în codul dispozitivului și vedeți dacă acest lucru afectează calitatea imaginilor. Încercați și să schimbați iluminarea.

Dacă ați crea un dispozitiv pentru producție, destinat vânzării către ferme sau fabrici, cum v-ați asigura că oferă rezultate consecvente în orice moment?

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Recapitulare și studiu individual

Ați antrenat modelul Custom Vision folosind portalul. Acest lucru presupune să aveți imagini disponibile — iar în lumea reală este posibil să nu puteți obține date de antrenare care să corespundă imaginilor capturate de camera dispozitivului. Puteți ocoli această problemă antrenând direct de pe dispozitiv, folosind API-ul de antrenare, pentru a antrena un model cu imagini capturate de dispozitivul IoT.

* Citiți despre API-ul de antrenare în [ghidul de pornire rapidă pentru utilizarea SDK-ului Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Temă

[Răspundeți la rezultatele clasificării](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->