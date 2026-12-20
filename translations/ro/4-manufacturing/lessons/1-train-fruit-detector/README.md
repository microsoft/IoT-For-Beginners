# Antrenează un detector al calității fructelor

![O prezentare generală a lecției sub formă de sketchnote](../../../../../translated_images/ro/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote realizat de [Nitya Narasimhan](https://github.com/nitya). Apasă pe imagine pentru o versiune mai mare.

Acest videoclip prezintă serviciul Azure Custom Vision, un serviciu despre care vom vorbi în această lecție.

[![Custom Vision – învățarea automată devine simplă | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Apasă pe imaginea de mai sus pentru a viziona videoclipul

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introducere

Creșterea recentă a inteligenței artificiale (IA) și a învățării automate (ML) le oferă dezvoltatorilor de astăzi o gamă largă de capabilități. Modelele ML pot fi antrenate să recunoască diferite lucruri în imagini, inclusiv fructe necoapte, iar acest lucru poate fi folosit în dispozitive IoT pentru a ajuta la sortarea produselor, fie în timpul recoltării, fie în timpul procesării în fabrici sau depozite.

În această lecție vei afla despre clasificarea imaginilor — utilizarea modelelor ML pentru a distinge între imagini cu lucruri diferite. Vei învăța să antrenezi un clasificator de imagini care să deosebească fructele bune de cele stricate, fie că sunt prea coapte sau necoapte, lovite ori putrede.

În această lecție vom aborda:

* [Utilizarea IA și a ML pentru sortarea alimentelor](#using-ai-and-ml-to-sort-food)
* [Clasificarea imaginilor prin învățare automată](#image-classification-via-machine-learning)
* [Antrenarea unui clasificator de imagini](#train-an-image-classifier)
* [Testarea clasificatorului de imagini](#test-your-image-classifier)
* [Reantrenarea clasificatorului de imagini](#retrain-your-image-classifier)

## Utilizarea IA și a ML pentru sortarea alimentelor

Hrănirea populației globale este dificilă, mai ales la un preț care să facă alimentele accesibile tuturor. Unul dintre cele mai mari costuri este manopera, așa că fermierii se orientează tot mai mult spre automatizare și instrumente precum IoT pentru a-și reduce costurile cu forța de muncă. Recoltarea manuală necesită multă muncă (și este adesea epuizantă), fiind înlocuită de utilaje, mai ales în țările mai bogate. În ciuda economiilor realizate prin folosirea utilajelor la recoltare, există și un dezavantaj: imposibilitatea de a sorta produsele în timp ce sunt recoltate.

Nu toate culturile se coc uniform. De exemplu, pe vrejii de roșii pot rămâne fructe verzi chiar și atunci când majoritatea este gata de recoltat. Deși recoltarea lor prematură este o risipă, pentru fermier este mai ieftin și mai ușor să recolteze totul cu utilaje și să arunce ulterior produsele necoapte.

✅ Privește diferite fructe sau legume, fie că sunt cultivate în fermele din apropiere sau în grădina ta, fie că sunt în magazine. Sunt toate la fel de coapte sau observi diferențe?

Odată cu apariția recoltării automatizate, sortarea produselor s-a mutat de la locul recoltării în fabrică. Alimentele erau transportate pe benzi transportoare lungi, iar echipe de oameni le verificau și îndepărtau orice nu corespundea standardului de calitate necesar. Utilajele au redus costul recoltării, însă sortarea manuală a alimentelor implica în continuare costuri.

![Dacă este detectată o roșie roșie, aceasta își continuă drumul fără întrerupere. Dacă este detectată o roșie verde, o pârghie o aruncă într-un coș de gunoi](../../../../../translated_images/ro/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Următoarea etapă a fost utilizarea unor mașini pentru sortare, fie integrate în combine, fie amplasate în fabricile de procesare. Primele generații ale acestor mașini foloseau senzori optici pentru a detecta culorile și controlau actuatoare care împingeau roșiile verzi într-un coș de gunoi cu ajutorul unor pârghii sau jeturi de aer, lăsând roșiile roșii să-și continue drumul pe o rețea de benzi transportoare.

În acest videoclip, pe măsură ce roșiile cad de pe o bandă transportoare pe alta, cele verzi sunt detectate și aruncate într-un coș cu ajutorul unor pârghii.

✅ De ce condiții ar fi nevoie într-o fabrică sau pe un câmp pentru ca acești senzori optici să funcționeze corect?

Cele mai recente generații ale acestor mașini de sortare profită de IA și ML, folosind modele antrenate să distingă produsele bune de cele stricate nu doar pe baza unor diferențe evidente de culoare, precum roșiile verzi față de cele roșii, ci și pe baza unor diferențe de aspect mai subtile, care pot indica boli sau lovituri.

## Clasificarea imaginilor prin învățare automată

Programarea tradițională presupune să preiei date, să aplici un algoritm asupra lor și să obții un rezultat. De exemplu, în proiectul anterior ai folosit coordonate GPS și o geozonă, ai aplicat un algoritm furnizat de Azure Maps și ai obținut rezultatul care indica dacă punctul se afla în interiorul sau în afara geozonei. Introduci mai multe date și obții mai multe rezultate.

![Dezvoltarea tradițională primește date de intrare și un algoritm și produce un rezultat. Învățarea automată folosește date de intrare și date de ieșire pentru a antrena un model, iar acest model poate primi date noi de intrare pentru a genera rezultate noi](../../../../../translated_images/ro/traditional-vs-ml.5c20c169621fa539.webp)

Învățarea automată schimbă această abordare: începi cu date și rezultate cunoscute, iar algoritmul de învățare automată învață din date. Apoi poți folosi algoritmul antrenat, numit *model de învățare automată* sau *model*, și îi poți furniza date noi pentru a obține rezultate noi.

> 🎓 Procesul prin care un algoritm de învățare automată învață din date se numește *antrenare*. Datele de intrare și rezultatele cunoscute se numesc *date de antrenare*.

De exemplu, ai putea furniza unui model milioane de imagini cu banane necoapte ca date de intrare pentru antrenare, setând rezultatul de antrenare la `unripe`, și milioane de imagini cu banane coapte ca date de antrenare, setând rezultatul la `ripe`. Algoritmul ML va crea apoi un model pe baza acestor date. Apoi îi furnizezi modelului o imagine nouă cu o banană, iar acesta va prezice dacă banana din imagine este coaptă sau necoaptă.

> 🎓 Rezultatele modelelor ML se numesc *predicții*

![Două banane: una coaptă, cu o predicție de 99,7% că este coaptă și 0,3% că este necoaptă, și una necoaptă, cu o predicție de 1,4% că este coaptă și 98,6% că este necoaptă](../../../../../translated_images/ro/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Modelele ML nu oferă un răspuns binar, ci probabilități. De exemplu, unui model i se poate furniza o imagine cu o banană, iar acesta poate prezice că este `ripe` cu o probabilitate de 99,7% și `unripe` cu o probabilitate de 0,3%. Codul tău ar alege apoi predicția cu probabilitatea cea mai mare și ar decide că banana este coaptă.

Modelul ML folosit pentru a detecta imagini de acest fel se numește *clasificator de imagini* — primește imagini etichetate, apoi clasifică imagini noi pe baza acestor etichete.

> 💁 Aceasta este o simplificare excesivă, iar pentru antrenarea modelelor există multe alte metode care nu necesită întotdeauna rezultate etichetate, cum ar fi învățarea nesupravegheată. Dacă vrei să afli mai multe despre ML, consultă [ML pentru începători, un program de învățare automată cu 24 de lecții](https://aka.ms/ML-beginners).

## Antrenarea unui clasificator de imagini

Pentru a antrena cu succes un clasificator de imagini, ai nevoie de milioane de imagini. Se pare că, odată ce ai un clasificator de imagini antrenat cu milioane sau miliarde de imagini diverse, îl poți reutiliza și reantrena cu un set mic de imagini, obținând rezultate foarte bune printr-un proces numit *învățare prin transfer*.

> 🎓 Învățarea prin transfer presupune transferarea cunoștințelor unui model ML existent către un model nou, bazat pe date noi.

După ce un clasificator de imagini a fost antrenat cu o mare varietate de imagini, componentele sale interne sunt foarte bune la recunoașterea formelor, culorilor și tiparelor. Învățarea prin transfer îi permite modelului să folosească ceea ce a învățat deja despre recunoașterea părților imaginilor pentru a recunoaște imagini noi.

![După ce poți recunoaște forme, le poți aranja în diferite configurații pentru a crea o barcă sau o pisică](../../../../../translated_images/ro/shapes-to-images.1a309f0ea88dd66f.webp)

Poți privi acest lucru ca pe cărțile pentru copii cu forme: după ce înveți să recunoști un semicerc, un dreptunghi și un triunghi, poți recunoaște o barcă cu pânze sau o pisică, în funcție de configurația acestor forme. Clasificatorul de imagini poate recunoaște formele, iar învățarea prin transfer îl învață ce combinație formează o barcă sau o pisică — ori o banană coaptă.

Există o gamă largă de instrumente care te pot ajuta să faci acest lucru, inclusiv servicii bazate pe cloud care te ajută să-ți antrenezi modelul și apoi să-l folosești prin API-uri web.

> 💁 Antrenarea acestor modele necesită multă putere de calcul, de obicei prin intermediul unităților de procesare grafică, sau GPU-urilor. Același hardware specializat care face ca jocurile de pe Xbox să arate extraordinar poate fi folosit și pentru antrenarea modelelor de învățare automată. Folosind cloud-ul, poți închiria timp pe computere puternice cu GPU-uri pentru a antrena aceste modele și a avea acces la puterea de calcul necesară doar atât timp cât ai nevoie.

## Custom Vision

Custom Vision este un instrument bazat pe cloud pentru antrenarea clasificatoarelor de imagini. Îți permite să antrenezi un clasificator folosind doar un număr mic de imagini. Poți încărca imagini printr-un portal web, un API web sau un SDK și poți atribui fiecărei imagini o *etichetă* care indică încadrarea acelei imagini. Apoi antrenezi modelul și îl testezi pentru a vedea cât de bine funcționează. După ce ești mulțumit de model, poți publica versiuni ale acestuia, care pot fi accesate printr-un API web sau un SDK.

![Sigla Azure Custom Vision](../../../../../translated_images/ro/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Poți antrena un model Custom Vision cu doar 5 imagini pentru fiecare clasificare, însă mai multe imagini înseamnă rezultate mai bune. Poți obține rezultate mai bune cu cel puțin 30 de imagini.

Custom Vision face parte dintr-o suită de instrumente IA de la Microsoft numită Cognitive Services. Acestea sunt instrumente IA care pot fi folosite fără antrenare sau cu o cantitate mică de antrenare. Printre ele se numără recunoașterea și traducerea vorbirii, înțelegerea limbajului și analiza imaginilor. Acestea sunt disponibile ca servicii în Azure, cu un nivel gratuit.

> 💁 Nivelul gratuit este mai mult decât suficient pentru a crea un model, a-l antrena și apoi a-l folosi în activitățile de dezvoltare. Poți afla despre limitele nivelului gratuit pe pagina [Limite și cote pentru Custom Vision din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Sarcină — crearea unei resurse Cognitive Services

Pentru a folosi Custom Vision, trebuie mai întâi să creezi în Azure două resurse Cognitive Services folosind Azure CLI: una pentru antrenarea Custom Vision și una pentru predicțiile Custom Vision.

1. Creează pentru acest proiect un grup de resurse numit `fruit-quality-detector`

1. Folosește următoarea comandă pentru a crea o resursă gratuită de antrenare Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Înlocuiește `<location>` cu locația folosită la crearea grupului de resurse.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Folosește `S0` sku dacă ai deja un cont gratuit pentru oricare dintre serviciile Cognitive Services.

1. Folosește următoarea comandă pentru a crea o resursă gratuită de predicții Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Înlocuiește `<location>` cu locația folosită la crearea grupului de resurse.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Sarcină — crearea unui proiect de clasificare a imaginilor

1. Deschide portalul Custom Vision la adresa [CustomVision.ai](https://customvision.ai)și conectează-te cu contul Microsoft folosit pentru contul Azure.

1. Urmează secțiunea [Crearea unui proiect nou din ghidul rapid pentru crearea unui clasificator din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) pentru a crea un proiect Custom Vision nou. Interfața se poate schimba, iar această documentație este întotdeauna cea mai actualizată sursă de referință.

    Numește proiectul `fruit-quality-detector`.

    Când creezi proiectul, asigură-te că folosești `fruit-quality-detector-training` resursa creată anterior. Alege un tip de proiect *Clasificare* un tip de clasificare *Multiclasă* și domeniul *Alimente* .

    ![Setările proiectului Custom Vision: numele este fruit-quality-detector, nu există o descriere, resursa este fruit-quality-detector-training, tipul de proiect este clasificare, tipurile de clasificare sunt multiclasă, iar domeniul este alimente](../../../../../translated_images/ro/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Explorează puțin interfața Custom Vision pentru clasificatorul tău de imagini.

### Sarcină — antrenarea proiectului de clasificare a imaginilor

Pentru a antrena un clasificator de imagini, vei avea nevoie de mai multe imagini cu fructe de calitate bună și slabă, pe care să le etichetezi drept bune sau stricate, cum ar fi o banană coaptă și una prea coaptă.

> 💁 Acești clasificatori pot clasifica imagini cu orice, așa că, dacă nu ai la îndemână fructe de calități diferite, poți folosi două tipuri diferite de fructe sau pisici și câini!

În mod ideal, fiecare imagine ar trebui să conțină doar fructul, pe un fundal uniform sau pe fundaluri foarte variate. Asigură-te că în fundal nu există nimic specific fructelor coapte sau necoapte.

> 💁 Este important să nu existe fundaluri specifice sau obiecte specifice care nu au legătură cu elementul clasificat în fiecare etichetă; în caz contrar, clasificatorul ar putea clasifica imaginile doar pe baza fundalului. Un clasificator pentru cancerul de piele a fost antrenat cu alunițe normale și canceroase, iar toate cele canceroase aveau lângă ele rigle pentru a le măsura dimensiunea. S-a dovedit că clasificatorul avea o acuratețe de aproape 100% la identificarea riglelor din imagini, nu a alunițelor canceroase.

Clasificatoarele de imagini funcționează la rezoluții foarte mici. De exemplu, Custom Vision poate primi imagini de antrenare și de predicție de până la 10240x10240, dar antrenează și rulează modelul pe imagini de 227x227. Imaginile mai mari sunt micșorate la această dimensiune, așa că asigură-te că obiectul pe care îl clasifici ocupă o mare parte din imagine; altfel, s-ar putea să fie prea mic în imaginea redusă folosită de clasificator.

1. Adună imagini pentru clasificatorul tău. Vei avea nevoie de cel puțin 5 imagini pentru fiecare etichetă ca să antrenezi clasificatorul, dar cu cât mai multe, cu atât mai bine. De asemenea, vei avea nevoie de câteva imagini suplimentare pentru a testa clasificatorul. Toate aceste imagini ar trebui să fie imagini diferite ale aceluiași lucru. De exemplu:

    * Folosind 2 banane coapte, fă câteva fotografii cu fiecare din mai multe unghiuri, realizând cel puțin 7 fotografii (5 pentru antrenare, 2 pentru testare), dar ideal ar fi să faci mai multe.

        ![Fotografii cu 2 banane diferite](../../../../../translated_images/ro/banana-training-images.530eb203346d73bc.webp)

    * Repetă același proces folosind 2 banane necoapte

    Ar trebui să ai cel puțin 10 imagini de antrenare, dintre care cel puțin 5 cu banane coapte și 5 cu banane necoapte, și 4 imagini de testare: 2 cu banane coapte și 2 cu banane necoapte. Imaginile trebuie să fie în format PNG sau JPEG și să aibă mai puțin de 6 MB. Dacă le creezi, de exemplu, cu un iPhone, este posibil să fie imagini HEIC de înaltă rezoluție, așa că va trebui să le convertești și, eventual, să le micșorezi. Cu cât ai mai multe imagini, cu atât mai bine, iar numărul de banane coapte și necoapte ar trebui să fie similar.

    Dacă nu ai fructe coapte și necoapte, poți folosi fructe diferite sau oricare două obiecte pe care le ai la îndemână. Poți găsi și câteva imagini de exemplu în folderul [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) cu banane coapte și necoapte, pe care le poți folosi.

1. Urmează [secțiunea „Încărcarea și etichetarea imaginilor” din ghidul de pornire rapidă pentru crearea unui clasificator din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) pentru a încărca imaginile de antrenare. Etichetează fructele coapte ca `ripe`și fructele necoapte ca `unripe`.

    ![Casetele de dialog pentru încărcare, care arată încărcarea fotografiilor cu banane coapte și necoapte](../../../../../translated_images/ro/image-upload-bananas.0751639f3815e0ec.webp)

1. Urmează [secțiunea „Antrenarea clasificatorului” din ghidul de pornire rapidă pentru crearea unui clasificator din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) pentru a antrena clasificatorul de imagini folosind imaginile încărcate.

    Ți se va oferi posibilitatea de a alege tipul de antrenare. Selectează **Antrenare rapidă**.

Clasificatorul va fi apoi antrenat. Finalizarea antrenării va dura câteva minute.

> 🍌 Dacă hotărăști să-ți mănânci fructele în timp ce clasificatorul se antrenează, asigură-te mai întâi că ai suficiente imagini pentru testare!

## Testează-ți clasificatorul de imagini

După ce clasificatorul este antrenat, îl poți testa oferindu-i o imagine nouă pe care să o clasifice.

### Sarcină - testează-ți clasificatorul de imagini

1. Urmează [documentația „Testarea modelului” din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) pentru a-ți testa clasificatorul de imagini. Folosește imaginile de testare pe care le-ai creat mai devreme, nu imaginile folosite la antrenare.

    ![O banană necoaptă, prezisă ca necoaptă cu o probabilitate de 98,9% și ca fiind coaptă cu o probabilitate de 1,1%](../../../../../translated_images/ro/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Încearcă toate imaginile de testare pe care le ai la dispoziție și observă probabilitățile.

## Reantrenează-ți clasificatorul de imagini

Când testezi clasificatorul, este posibil să nu obții rezultatele așteptate. Clasificatoarele de imagini folosesc învățarea automată pentru a face predicții despre ceea ce se află într-o imagine, pe baza probabilităților ca anumite caracteristici ale imaginii să indice că aceasta corespunde unei anumite etichete. Clasificatorul nu înțelege ce se află în imagine: nu știe ce este o banană și nici ce face ca o banană să fie o banană și nu o barcă. Îți poți îmbunătăți clasificatorul reantrenându-l cu imagini pe care le clasifică greșit.

De fiecare dată când faci o predicție folosind opțiunea de testare rapidă, imaginea și rezultatele sunt salvate. Poți folosi aceste imagini pentru a-ți reantrena modelul.

### Sarcină - reantrenează-ți clasificatorul de imagini

1. Urmează [documentația „Utilizarea imaginii prezise pentru antrenare” din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) pentru a-ți reantrena modelul, folosind eticheta corectă pentru fiecare imagine.

1. După ce modelul a fost reantrenat, testează-l cu imagini noi.

---

## 🚀 Provocare

Ce crezi că s-ar întâmpla dacă ai folosi o imagine cu o căpșună pentru un model antrenat cu banane, o imagine cu o banană gonflabilă, o persoană într-un costum de banană sau chiar un personaj de desene animate galben, precum unul din Familia Simpson?

Încearcă și vezi care sunt predicțiile. Poți găsi imagini pe care să le încerci folosind [Căutarea de imagini Bing](https://www.bing.com/images/trending).

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Recapitulare și studiu individual

* Când ți-ai antrenat clasificatorul, ai fi văzut valorile pentru *Precizie*, *Recall*, și *AP* care evaluează modelul creat. Citește despre aceste valori în [secțiunea „Evaluarea clasificatorului” din ghidul de pornire rapidă pentru crearea unui clasificator din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Citește despre cum să-ți îmbunătățești clasificatorul în [documentația „Cum să-ți îmbunătățești modelul Custom Vision” din documentația Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Temă

[Antrenează-ți clasificatorul pentru mai multe fructe și legume](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->