# Suport pentru mai multe limbi

![O prezentare generală a lecției sub forma unei sketchnote](../../../../../translated_images/ro/lesson-24.4246968ed058510a.webp)

> Sketchnote realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

Acest videoclip oferă o prezentare generală a serviciilor de vorbire Azure, acoperind conversia vorbirii în text și a textului în vorbire din lecțiile anterioare, precum și traducerea vorbirii, un subiect abordat în această lecție:

[![Recunoașterea vorbirii cu câteva linii de Python de la Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Faceți clic pe imaginea de mai sus pentru a viziona videoclipul

## Test înaintea lecției

[Test înaintea lecției](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introducere

În ultimele 3 lecții ați învățat despre conversia vorbirii în text, înțelegerea limbajului și conversia textului în vorbire, toate bazate pe inteligență artificială. Un alt domeniu al comunicării umane în care IA poate ajuta este traducerea limbilor — conversia dintr-o limbă în alta, de exemplu din engleză în franceză.

În această lecție veți învăța cum să folosiți IA pentru a traduce text, permițând temporizatorului inteligent să interacționeze cu utilizatorii în mai multe limbi.

În această lecție vom aborda:

* [Traducerea textului](#translate-text)
* [Servicii de traducere](#translation-services)
* [Crearea unei resurse Translator](#create-a-translator-resource)
* [Suport pentru mai multe limbi în aplicații cu ajutorul traducerilor](#support-multiple-languages-in-applications-with-translations)
* [Traducerea textului cu ajutorul unui serviciu de IA](#translate-text-using-an-ai-service)

> 🗑 Aceasta este ultima lecție din acest proiect, așa că, după ce terminați lecția și tema, nu uitați să ștergeți serviciile cloud. Veți avea nevoie de servicii pentru a finaliza tema, așa că asigurați-vă că o terminați mai întâi.
>
> Consultați [ghidul de curățare a proiectului](../../../clean-up.md) dacă aveți nevoie de instrucțiuni despre cum să faceți acest lucru.

## Traducerea textului

Traducerea textului este o problemă informatică cercetată de peste 70 de ani, iar abia acum, datorită progreselor în IA și în puterea de calcul, se apropie de rezolvare, ajungând aproape la nivelul traducătorilor umani.

> 💁 Originile pot fi urmărite chiar mai departe în timp, până la [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), un criptograf arab din secolul al IX-lea care a dezvoltat tehnici de traducere a limbilor

### Traducerea automată

Traducerea textului a început ca o tehnologie cunoscută sub numele de traducere automată (TA), care poate traduce între diferite perechi de limbi. TA funcționează prin înlocuirea cuvintelor dintr-o limbă cu cele din alta și prin adăugarea unor tehnici de selectare a variantelor corecte pentru traducerea expresiilor sau a unor părți de propoziție, atunci când o traducere simplă, cuvânt cu cuvânt, nu are sens.

> 🎓 Atunci când traducătorii acceptă traducerea dintr-o limbă în alta, acestea sunt cunoscute drept *perechi de limbi*. Instrumente diferite acceptă perechi de limbi diferite, iar acestea pot să nu fie complete. De exemplu, un traducător poate accepta perechea engleză-spaniolă și perechea spaniolă-italiană, dar nu și perechea engleză-italiană.

De exemplu, traducerea expresiei „Hello world” din engleză în franceză se poate face prin substituire — „Bonjour” pentru „Hello” și „le monde” pentru „world” — obținând traducerea corectă „Bonjour le monde”.

Substituțiile nu funcționează atunci când limbile folosesc moduri diferite de a spune același lucru. De exemplu, propoziția engleză „My name is Jim” se traduce în franceză prin „Je m'appelle Jim” — literal, „Mă numesc Jim”. „Je” înseamnă „eu” în franceză, „moi” înseamnă „pe mine”, dar se contopește cu verbul deoarece acesta începe cu o vocală, devenind „m'”; „appelle” înseamnă „a numi”, iar „Jim” nu se traduce, fiind un nume, nu un cuvânt care poate fi tradus. Și ordinea cuvintelor devine o problemă — o substituire simplă a expresiei „Je m'appelle Jim” ar deveni „Eu pe mine numesc Jim”, cu o ordine diferită a cuvintelor față de engleză.

> 💁 Unele cuvinte nu se traduc niciodată — numele meu este Jim, indiferent de limba folosită pentru a mă prezenta. Când traducem în limbi care folosesc alfabete diferite sau litere diferite pentru sunete diferite, cuvintele pot fi *transliterate*, adică se aleg litere sau caractere care redau sunetul potrivit, astfel încât să sune la fel ca termenul original.

Și expresiile idiomatice pun probleme traducerii. Acestea sunt expresii cu un sens cunoscut, diferit de interpretarea literală a cuvintelor. De exemplu, expresia idiomatică engleză „I've got ants in my pants” nu se referă literalmente la furnici în haine, ci la faptul că cineva este neliniștit. Dacă ați traduce-o în germană, ați ajunge să-l derutați pe ascultător, deoarece versiunea germană înseamnă „Am bondari în fund”.

> 💁 Diferitele variante regionale adaugă alte complexități. În expresia „ants in your pants”, în engleza americană „pants” înseamnă pantaloni, iar în engleza britanică înseamnă lenjerie intimă.

✅ Dacă vorbiți mai multe limbi, gândiți-vă la câteva expresii care nu se traduc direct

Sistemele de traducere automată se bazează pe baze de date mari cu reguli care descriu cum se traduc anumite expresii și expresii idiomatice, precum și pe metode statistice care aleg traducerile potrivite dintre variantele posibile. Aceste metode statistice folosesc baze de date uriașe cu lucrări traduse de oameni în mai multe limbi pentru a alege traducerea cea mai probabilă; tehnica se numește *traducere automată statistică*. Unele dintre acestea folosesc reprezentări intermediare ale limbii, permițând traducerea dintr-o limbă în reprezentarea intermediară, apoi din aceasta într-o altă limbă. Astfel, adăugarea altor limbi implică traducerea către și din limba intermediară, nu către și din toate celelalte limbi.

### Traduceri neuronale

Traducerile neuronale folosesc puterea IA pentru a traduce, de obicei propoziții întregi cu ajutorul unui singur model. Aceste modele sunt antrenate cu seturi mari de date traduse de oameni, precum pagini web, cărți și documente ale Organizației Națiunilor Unite.

Modelele de traducere neuronală sunt de obicei mai mici decât modelele de traducere automată, deoarece nu au nevoie de baze de date uriașe cu expresii și expresii idiomatice. Serviciile moderne de IA care oferă traduceri combină adesea mai multe tehnici, îmbinând traducerea automată statistică și traducerea neuronală

Nu există o traducere 1:1 pentru nicio pereche de limbi. Modelele de traducere diferite vor produce rezultate ușor diferite, în funcție de datele folosite pentru antrenarea modelului. Traducerile nu sunt întotdeauna simetrice — dacă traduceți o propoziție dintr-o limbă în alta, apoi înapoi în prima limbă, este posibil să obțineți o propoziție ușor diferită.

✅ Încercați diferite instrumente de traducere online, precum [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), sau aplicația Apple Translate. Comparați versiunile traduse ale câtorva propoziții. Încercați și să traduceți într-o limbă, apoi să traduceți înapoi într-o altă limbă.

## Servicii de traducere

Există mai multe servicii de IA pe care le puteți folosi în aplicațiile dumneavoastră pentru a traduce vorbirea și textul.

### Serviciul Speech din Cognitive Services

![Sigla serviciului Speech](../../../../../translated_images/ro/azure-speech-logo.a1f08c4befb0159f.webp)

Serviciul Speech pe care l-ați folosit în ultimele lecții are funcții de traducere pentru recunoașterea vorbirii. Când recunoașteți vorbirea, puteți solicita nu numai textul vorbirii în aceeași limbă, ci și în alte limbi.

> 💁 Această funcție este disponibilă numai prin SDK-ul Speech; API-ul REST nu include traduceri.

### Serviciul Translator din Cognitive Services

![Sigla serviciului Translator](../../../../../translated_images/ro/azure-translator-logo.c6ed3a4a433edfd2.webp)

Serviciul Translator este un serviciu de traducere dedicat, care poate traduce textul dintr-o limbă într-una sau mai multe limbi-țintă. Pe lângă traducere, acesta acceptă o gamă largă de funcții suplimentare, inclusiv mascarea limbajului vulgar. De asemenea, vă permite să specificați o traducere pentru un anumit cuvânt sau o anumită propoziție, pentru a gestiona termenii pe care nu doriți să-i traduceți sau pentru care există o traducere specifică, consacrată.

De exemplu, la traducerea propoziției „I have a Raspberry Pi”, care se referă la un computer cu o singură placă, într-o altă limbă, cum ar fi franceza, numele „Raspberry Pi” ar trebui păstrat neschimbat, nu tradus. Astfel, se obține „J’ai un Raspberry Pi”, în loc de „J’ai une pi aux framboises”.

## Crearea unei resurse Translator

Pentru această lecție veți avea nevoie de o resursă Translator. Veți folosi API-ul REST pentru a traduce text.

### Sarcină — creați o resursă Translator

1. Din terminal sau din linia de comandă, executați următoarea comandă pentru a crea o resursă Translator în `smart-timer` grupul dumneavoastră de resurse.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Înlocuiți `<location>` cu locația pe care ați folosit-o la crearea grupului de resurse.

1. Obțineți cheia pentru serviciul Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Copiați una dintre chei.

## Suport pentru mai multe limbi în aplicații cu ajutorul traducerilor

Într-o lume ideală, întreaga aplicație ar trebui să înțeleagă cât mai multe limbi diferite, de la recunoașterea vorbirii, la înțelegerea limbajului și până la răspunsul vocal. Acest lucru necesită multă muncă, așa că serviciile de traducere pot accelera lansarea aplicației.

![Arhitectura unui temporizator inteligent care traduce din japoneză în engleză, procesează în engleză, apoi traduce înapoi în japoneză](../../../../../translated_images/ro/translated-smart-timer.08ac20057fdc5c37.webp)

Imaginați-vă că creați un temporizator inteligent care funcționează în întregime în engleză: înțelege engleza vorbită și o transformă în text, efectuează înțelegerea limbajului în engleză, formulează răspunsuri în engleză și răspunde cu vorbire în engleză. Dacă ați dori să adăugați suport pentru japoneză, ați putea începe prin a traduce vorbirea în japoneză în text englezesc, apoi ați putea păstra neschimbată partea centrală a aplicației și, în final, ați putea traduce textul răspunsului în japoneză înainte de a reda răspunsul vocal. Astfel, ați putea adăuga rapid suport pentru japoneză, iar mai târziu l-ați putea extinde pentru a oferi suport complet în japoneză, de la un capăt la altul.

> 💁 Dezavantajul utilizării traducerii automate este că limbile și culturile diferite exprimă aceleași lucruri în moduri diferite, așa că traducerea s-ar putea să nu corespundă formulării la care vă așteptați.

Traducerea automată deschide și posibilități pentru aplicații și dispozitive care traduc conținutul creat de utilizatori pe măsură ce acesta este creat. În science-fiction apar adesea „traducători universali”, dispozitive care pot traduce din limbi extraterestre în (de obicei) engleza americană. Aceste dispozitive țin mai puțin de science-fiction și mai mult de realitatea științifică, dacă ignorăm partea cu extratereștrii. Există deja aplicații și dispozitive care oferă traducerea în timp real a vorbirii și a textului scris, folosind combinații de servicii de recunoaștere vocală și de traducere.

Un exemplu este aplicația [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) pentru telefoane mobile, demonstrată în acest videoclip:

[![Funcția Microsoft Translator live în acțiune](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Faceți clic pe imaginea de mai sus pentru a viziona videoclipul

Imaginați-vă că ați avea un astfel de dispozitiv la îndemână, mai ales când călătoriți sau interacționați cu persoane a căror limbă nu o cunoașteți. Dispozitivele de traducere automată din aeroporturi sau spitale ar îmbunătăți considerabil accesibilitatea.

✅ Faceți câteva cercetări: există pe piață dispozitive IoT de traducere? Dar funcții de traducere integrate în dispozitive inteligente?

> 👽 Deși nu există traducători universali adevărați care să ne permită să vorbim cu extratereștrii, [Microsoft Translator acceptă și klingoniana](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Traducerea textului cu ajutorul unui serviciu de IA

Puteți folosi un serviciu de IA pentru a adăuga această funcție de traducere temporizatorului inteligent.

### Sarcină — traduceți textul cu ajutorul unui serviciu de IA

Parcurgeți ghidul relevant pentru a traduce textul pe dispozitivul IoT:

* [Arduino — Wio Terminal](wio-terminal-translate-speech.md)
* [Computer cu o singură placă — Raspberry Pi](pi-translate-speech.md)
* [Computer cu o singură placă — dispozitiv virtual](virtual-device-translate-speech.md)

---

## 🚀 Provocare

Cum pot fi utile traducerile automate pentru alte aplicații IoT, în afara dispozitivelor inteligente? Gândiți-vă la diferite moduri în care traducerile pot ajuta, nu doar în cazul cuvintelor rostite, ci și al textului.

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Recapitulare și studiu individual

* Citiți mai multe despre traducerea automată pe [pagina Wikipedia despre traducerea automată](https://wikipedia.org/wiki/Machine_translation)
* Citiți mai multe despre traducerea automată neuronală pe [pagina Wikipedia despre traducerea automată neuronală](https://wikipedia.org/wiki/Neural_machine_translation)
* Consultați lista limbilor acceptate de serviciile Microsoft Speech în documentația [privind suportul lingvistic și vocal al serviciului Speech de pe Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Temă

[Creați un traducător universal](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->