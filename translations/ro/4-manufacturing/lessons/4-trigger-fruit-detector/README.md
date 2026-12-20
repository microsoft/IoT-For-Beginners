# Declanșați detectarea calității fructelor cu ajutorul unui senzor

![O schiță care prezintă pe scurt această lecție](../../../../../translated_images/ro/lesson-18.92c32ed1d354caa5.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru a o vedea la dimensiune mai mare.

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introducere

O aplicație IoT nu constă doar dintr-un singur dispozitiv care captează date și le trimite în cloud; de cele mai multe ori, mai multe dispozitive lucrează împreună pentru a capta date din lumea fizică folosind senzori, pentru a lua decizii pe baza acestor date și pentru a interacționa cu lumea fizică prin actuatoare sau vizualizări.

În această lecție veți afla mai multe despre arhitecturarea aplicațiilor IoT complexe, care integrează mai mulți senzori și mai multe servicii cloud pentru a analiza și stoca date, precum și despre afișarea unui răspuns prin intermediul unui actuator. Veți învăța cum să arhitecturați un prototip de sistem de control al calității fructelor, inclusiv cum să folosiți senzori de proximitate pentru a declanșa aplicația IoT și cum ar arăta arhitectura acestui prototip.

În această lecție vom aborda:

* [Arhitecturarea aplicațiilor IoT complexe](#architect-complex-iot-applications)
* [Proiectarea unui sistem de control al calității fructelor](#design-a-fruit-quality-control-system)
* [Declanșarea verificării calității fructelor cu ajutorul unui senzor](#trigger-fruit-quality-checking-from-a-sensor)
* [Datele folosite de un detector al calității fructelor](#data-used-for-a-fruit-quality-detector)
* [Utilizarea dispozitivelor pentru dezvoltatori pentru a simula mai multe dispozitive IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Trecerea la producție](#moving-to-production)

> 🗑 Aceasta este ultima lecție din acest proiect, așa că, după ce terminați această lecție și tema, nu uitați să ștergeți serviciile cloud. Veți avea nevoie de servicii pentru a termina tema, așa că asigurați-vă că o terminați mai întâi.
>
> Consultați [ghidul pentru curățarea proiectului](../../../clean-up.md) dacă aveți nevoie de instrucțiuni despre cum să faceți acest lucru.

## Arhitecturarea aplicațiilor IoT complexe

Aplicațiile IoT sunt alcătuite din multe componente. Printre acestea se numără o varietate de lucruri și o varietate de servicii internet.

Aplicațiile IoT pot fi descrise ca *lucruri* (dispozitive) care trimit date și generează *informații utile*. Aceste *informații utile* generează *acțiuni* pentru a îmbunătăți o afacere sau un proces. Un exemplu este un motor (lucrul) care trimite date despre temperatură. Aceste date sunt folosite pentru a evalua dacă motorul funcționează conform așteptărilor (informația utilă). Informația utilă este folosită pentru a stabili din timp prioritățile programului de întreținere a motorului (acțiunea).

* Lucruri diferite colectează tipuri diferite de date.
* Serviciile IoT oferă informații utile pe baza acestor date, uneori îmbogățindu-le cu date din surse suplimentare.
* Aceste informații utile determină acțiuni, inclusiv controlul actuatoarelor din dispozitive sau vizualizarea datelor.

### Arhitectură IoT de referință

![O arhitectură IoT de referință](../../../../../translated_images/ro/iot-reference-architecture.2278b98b55c6d4e8.webp)

Diagrama de mai sus prezintă o arhitectură IoT de referință.

> 🎓 O *arhitectură de referință* este un exemplu de arhitectură pe care îl puteți folosi ca reper atunci când proiectați sisteme noi. În acest caz, dacă ați construi un sistem IoT nou, ați putea urma arhitectura de referință, înlocuind dispozitivele și serviciile cu cele proprii, după caz.

* **Lucrurile** sunt dispozitive care colectează date de la senzori și pot interacționa cu servicii edge pentru a interpreta aceste date, cum ar fi clasificatoarele de imagini care interpretează datele de imagine. Datele de la dispozitive sunt trimise către un serviciu IoT.
* **Informațiile utile** provin din aplicații fără server sau din analize efectuate asupra datelor stocate.
* **Acțiunile** pot fi comenzi trimise dispozitivelor sau vizualizări ale datelor care permit oamenilor să ia decizii.

![O arhitectură IoT de referință](../../../../../translated_images/ro/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Diagrama de mai sus prezintă unele dintre componentele și serviciile abordate până acum în aceste lecții și modul în care acestea se conectează într-o arhitectură IoT de referință.

* **Lucrurile** - ați scris cod pentru dispozitive care captează date de la senzori și analizează imagini folosind Custom Vision, atât în cloud, cât și pe un dispozitiv edge. Aceste date au fost trimise către IoT Hub.
* **Informațiile utile** - ați folosit Azure Functions pentru a răspunde la mesajele trimise către un IoT Hub și ați stocat date pentru analize ulterioare în Azure Storage.
* **Acțiunile** - ați controlat actuatoare pe baza deciziilor luate în cloud și a comenzilor trimise dispozitivelor și ați vizualizat date folosind Azure Maps.


✅ Gândiți-vă la alte dispozitive IoT pe care le-ați folosit, cum ar fi electrocasnicele inteligente. Care sunt lucrurile, informațiile utile și acțiunile implicate în funcționarea dispozitivului și a software-ului acestuia?

Acest tipar poate fi extins la scară mare sau mică, după cum este nevoie, adăugând mai multe dispozitive și mai multe servicii.

### Date și securitate

Pe măsură ce definiți arhitectura sistemului, trebuie să luați în considerare în permanență datele și securitatea.

* Ce date trimite și primește dispozitivul?
* Cum ar trebui securizate și protejate aceste date?
* Cum ar trebui controlat accesul la dispozitiv și la serviciul cloud?

✅ Gândiți-vă la securitatea datelor pentru oricare dintre dispozitivele IoT pe care le dețineți. Cât de multe dintre aceste date sunt personale și ar trebui păstrate private, atât în tranzit, cât și atunci când sunt stocate? Ce date nu ar trebui stocate?

## Proiectarea unui sistem de control al calității fructelor

Să aplicăm acum ideea de lucruri, informații utile și acțiuni detectorului nostru de calitate a fructelor, pentru a proiecta o aplicație mai amplă, de la un capăt la altul.

Imaginați-vă că vi s-a cerut să construiți un detector al calității fructelor pentru o fabrică de procesare. Fructele se deplasează pe o bandă transportoare, iar în prezent angajații petrec timp verificându-le manual și îndepărtând fructele necoapte pe măsură ce sosesc. Pentru a reduce costurile, proprietarul fabricii dorește un sistem automatizat.

✅ Una dintre tendințele asociate creșterii utilizării IoT (și a tehnologiei în general) este înlocuirea locurilor de muncă manuale cu mașini. Faceți câteva cercetări: Câte locuri de muncă se estimează că vor fi pierdute din cauza IoT? Câte locuri de muncă noi vor fi create prin construirea dispozitivelor IoT?

Trebuie să construiți un sistem în care fructele sunt detectate pe măsură ce sosesc pe banda transportoare, apoi sunt fotografiate și verificate folosind un model AI care rulează la edge. Rezultatele sunt apoi trimise în cloud pentru a fi stocate, iar dacă fructul este necopt, se trimite o notificare pentru ca acesta să poată fi îndepărtat.

|   |   |
| - | - |
| **Lucruri** | Detector pentru fructele care sosesc pe banda transportoare<br>Cameră pentru fotografierea și clasificarea fructelor<br>Dispozitiv edge pe care rulează clasificatorul<br>Dispozitiv care notifică atunci când fructele sunt necoapte |
| **Informații utile** | Decizia de a verifica gradul de coacere al fructului<br>Stocarea rezultatelor clasificării gradului de coacere<br>Stabilirea necesității de a alerta cu privire la fructele necoapte |
| **Acțiuni** | Trimiterea unei comenzi către un dispozitiv pentru a fotografia fructul și a-l verifica folosind un clasificator de imagini<br>Trimiterea unei comenzi către un dispozitiv pentru a alerta că fructul este necopt |

### Prototiparea aplicației

![O arhitectură IoT de referință pentru verificarea calității fructelor](../../../../../translated_images/ro/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Diagrama de mai sus prezintă o arhitectură de referință pentru această aplicație prototip.

* Un dispozitiv IoT cu un senzor de proximitate detectează sosirea fructelor. Acesta trimite un mesaj în cloud pentru a anunța că a fost detectat un fruct.
* O aplicație fără server din cloud trimite o comandă către un alt dispozitiv pentru a face o fotografie și a clasifica imaginea.
* Un dispozitiv IoT cu o cameră face o fotografie și o trimite către un clasificator de imagini care rulează la edge. Rezultatele sunt apoi trimise în cloud.
* O aplicație fără server din cloud stochează aceste informații pentru a fi analizate ulterior și pentru a afla ce procent din fructe sunt necoapte. Dacă fructul este necopt, aplicația trimite o comandă către un alt dispozitiv IoT pentru a alerta angajații fabricii prin intermediul unui LED.

> 💁 Întreaga aplicație IoT ar putea fi implementată pe un singur dispozitiv, cu toată logica necesară pentru a porni clasificarea imaginilor și a controla LED-ul integrată în acesta. Ar putea folosi IoT Hub doar pentru a urmări numărul fructelor necoapte detectate și pentru a configura dispozitivul. În această lecție, aplicația este extinsă pentru a demonstra conceptele aplicațiilor IoT la scară largă.

Pentru prototip, veți implementa toate aceste funcționalități pe un singur dispozitiv. Dacă folosiți un microcontroler, veți utiliza un dispozitiv edge separat pentru a rula clasificatorul de imagini. Ați învățat deja majoritatea lucrurilor de care veți avea nevoie pentru a construi acest sistem.

## Declanșarea verificării calității fructelor cu ajutorul unui senzor

Dispozitivul IoT are nevoie de un fel de declanșator care să indice când fructul este gata pentru clasificare. Un mod de a declanșa această acțiune ar fi măsurarea momentului în care fructul ajunge în locul potrivit pe banda transportoare, măsurând distanța până la un senzor.

![Senzorii de proximitate emit fascicule laser către obiecte, precum bananele, și măsoară cât timp durează până când fasciculul se reflectă înapoi](../../../../../translated_images/ro/proximity-sensor.f5cd752c77fb62fe.webp)

Senzorii de proximitate pot fi folosiți pentru a măsura distanța dintre senzor și un obiect. De obicei, aceștia emit un fascicul de radiație electromagnetică, precum un fascicul laser sau lumină infraroșie, apoi detectează radiația reflectată de un obiect. Timpul dintre emiterea fasciculului laser și reflectarea semnalului poate fi folosit pentru a calcula distanța până la senzor.

> 💁 Probabil ați folosit senzori de proximitate fără să vă dați seama. Majoritatea smartphone-urilor sting ecranul atunci când le țineți la ureche, pentru a preveni închiderea accidentală a unui apel cu lobul urechii. Acest lucru se realizează cu ajutorul unui senzor de proximitate, care detectează un obiect în apropierea ecranului în timpul unui apel și dezactivează funcția tactilă până când telefonul se află la o anumită distanță.

### Sarcină - declanșarea detectării calității fructelor cu ajutorul unui senzor de distanță

Urmați ghidul relevant pentru a folosi un senzor de proximitate cu dispozitivul IoT și a detecta un obiect:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Computer cu o singură placă - Raspberry Pi](pi-proximity.md)
* [Computer cu o singură placă - dispozitiv virtual](virtual-device-proximity.md)

## Datele folosite de un detector al calității fructelor

Detectorul prototip pentru fructe are mai multe componente care comunică între ele.

![Componentele care comunică între ele](../../../../../translated_images/ro/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Un senzor de proximitate care măsoară distanța până la un fruct și trimite această informație către IoT Hub
* Comanda pentru controlul camerei, trimisă de la IoT Hub către dispozitivul cu camera
* Rezultatele clasificării imaginii, trimise către IoT Hub
* Comanda pentru controlul unui LED care avertizează când fructul este necopt, trimisă de la IoT Hub către dispozitivul cu LED-ul

Este bine să definiți structura acestor mesaje din timp, înainte de a dezvolta aplicația.

> 💁 Aproape fiecare dezvoltator cu experiență a petrecut, la un moment dat în carieră, ore, zile sau chiar săptămâni căutând erori cauzate de diferențele dintre datele trimise și cele așteptate.

De exemplu, dacă trimiteți informații despre temperatură, cum ați defini JSON-ul? Ați putea avea un câmp numit `temperature`, sau ați putea folosi abrevierea uzuală `temp`.

```json
{
    "temperature": 20.7
}
```

comparativ cu:

```json
{
    "temp": 20.7
}
```

Trebuie să luați în considerare și unitățile de măsură - temperatura este exprimată în °C sau °F? Dacă măsurați temperatura folosind un dispozitiv destinat consumatorilor, iar aceștia schimbă unitățile afișate, trebuie să vă asigurați că unitățile trimise în cloud rămân consecvente.

✅ Cercetați: Cum au dus problemele legate de unitățile de măsură la prăbușirea $sondei Mars Climate Orbiter, în valoare de 125 de milioane de dolari?

Gândiți-vă la datele trimise de detectorul calității fructelor. Cum ați defini fiecare mesaj? Unde ați analiza datele și ați decide ce date să trimiteți?

De exemplu, declanșarea clasificării imaginilor folosind senzorul de proximitate. Dispozitivul IoT măsoară distanța, dar unde se ia decizia? Dispozitivul decide că fructul este suficient de aproape și trimite un mesaj prin care îi cere IoT Hub să declanșeze clasificarea? Sau trimite măsurătorile de proximitate și lasă IoT Hub să decidă?

Răspunsul la întrebări de acest fel este: depinde. Fiecare caz de utilizare este diferit, motiv pentru care, în calitate de dezvoltator IoT, trebuie să înțelegeți sistemul pe care îl construiți, modul în care este folosit și datele detectate.

* Dacă decizia este luată de IoT Hub, trebuie să trimiteți mai multe măsurători ale distanței.
* Dacă trimiteți prea multe mesaje, costul IoT Hub și lățimea de bandă necesară dispozitivelor IoT cresc (mai ales într-o fabrică cu milioane de dispozitive). Acest lucru poate încetini și dispozitivul.
* Dacă luați decizia pe dispozitiv, va trebui să oferiți o modalitate de a-l configura pentru a regla fin mașina.

## Utilizarea dispozitivelor pentru dezvoltatori pentru a simula mai multe dispozitive IoT

Pentru a construi prototipul, va trebui ca kitul de dezvoltare IoT să se comporte ca mai multe dispozitive, trimițând date de telemetrie și răspunzând la comenzi.

### Simularea mai multor dispozitive IoT pe un Raspberry Pi sau pe hardware IoT virtual

Atunci când folosiți un computer cu o singură placă, precum Raspberry Pi, puteți rula mai multe aplicații simultan. Aceasta înseamnă că puteți simula mai multe dispozitive IoT creând mai multe aplicații, câte una pentru fiecare dispozitiv IoT. De exemplu, puteți implementa fiecare dispozitiv ca fișier Python separat și le puteți rula în sesiuni de terminal diferite.

> 💁 Rețineți că unele componente hardware nu vor funcționa dacă sunt accesate simultan de mai multe aplicații.

### Simularea mai multor dispozitive pe un microcontroler

Simularea mai multor dispozitive pe microcontrolere este mai complicată. Spre deosebire de computerele cu o singură placă, acestea nu pot rula mai multe aplicații simultan; trebuie să includeți toată logica pentru toate dispozitivele IoT separate într-o singură aplicație.

Iată câteva sugestii pentru a simplifica acest proces:

* Creați una sau mai multe clase pentru fiecare dispozitiv IoT – de exemplu, clase numite `DistanceSensor`, `ClassifierCamera`, `LEDController`. Fiecare poate avea propriile `setup` și `loop` metode apelate de funcția principală `setup` și `loop` funcții.
* Gestionați comenzile într-un singur loc și direcționați-le către clasa dispozitivului relevantă, după cum este necesar.
* În funcția principală `loop` va trebui să țineți cont de temporizarea fiecărui dispozitiv. De exemplu, dacă aveți o clasă de dispozitiv care trebuie să proceseze datele la fiecare 10 secunde și alta care trebuie să le proceseze la fiecare secundă, atunci, în funcția principală `loop` folosiți o întârziere de 1 secundă. Fiecare apel `loop` declanșează codul relevant pentru dispozitivul care trebuie să proceseze datele în fiecare secundă; folosiți un contor pentru a număra fiecare buclă și procesați celălalt dispozitiv când contorul ajunge la 10 (resetați contorul după aceea).

## Trecerea la producție

Prototipul va constitui baza unui sistem final de producție. Unele dintre diferențele care apar la trecerea la producție ar fi:

* Componente robuste – utilizarea unor componente hardware concepute să reziste la zgomot, căldură, vibrații și solicitările dintr-o fabrică.
* Utilizarea comunicațiilor interne – unele componente ar comunica direct, evitând trecerea prin cloud și trimițându-i date doar pentru stocare. Modul în care se face acest lucru depinde de configurația fabricii: fie prin comunicații directe, fie prin rularea unei părți a serviciului IoT la marginea rețelei, folosind un dispozitiv gateway.
* Opțiuni de configurare – fiecare fabrică și fiecare caz de utilizare sunt diferite, așadar componentele hardware trebuie să poată fi configurate. De exemplu, senzorul de proximitate poate fi nevoit să detecteze fructe diferite la distanțe diferite. În loc să fixați în cod distanța la care se declanșează clasificarea, ați dori ca aceasta să poată fi configurată prin cloud, de exemplu folosind un geamăn digital al dispozitivului
* Îndepărtarea automată a fructelor – în locul unui LED care să avertizeze că un fruct nu este copt, dispozitivele automate l-ar îndepărta.

✅ Documentați-vă: În ce alte moduri ar fi diferite dispozitivele de producție față de kiturile pentru dezvoltatori?

---

## 🚀 Provocare

În această lecție ați învățat câteva dintre conceptele necesare pentru a ști cum să proiectați arhitectura unui sistem IoT. Gândiți-vă la proiectele anterioare. Cum s-ar încadra acestea în arhitectura de referință prezentată mai sus?

Alegeți unul dintre proiectele de până acum și gândiți-vă la proiectarea unei soluții mai complexe, care să reunească mai multe capacități decât cele abordate în proiecte. Desenați arhitectura și gândiți-vă la toate dispozitivele și serviciile de care ați avea nevoie.

De exemplu – un dispozitiv de urmărire a vehiculelor care combină GPS-ul cu senzori pentru a monitoriza aspecte precum temperaturile dintr-un camion frigorific, perioadele în care motorul este pornit și oprit și identitatea șoferului. Ce dispozitive sunt implicate? Dar serviciile? Ce date sunt transmise și ce aspecte legate de securitate și confidențialitate trebuie luate în considerare?

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Recapitulare și studiu individual

* Citiți mai multe despre arhitectura IoT în [documentația despre arhitectura de referință Azure IoT din Microsoft Learn](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Citiți mai multe despre gemenii digitali ai dispozitivelor în [documentația despre înțelegerea și utilizarea gemenilor digitali ai dispozitivelor în IoT Hub din Microsoft Learn](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Citiți despre OPC-UA, un protocol de comunicare între mașini folosit în automatizarea industrială, pe [pagina OPC-UA de pe Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Temă

[Construiți un detector al calității fructelor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->