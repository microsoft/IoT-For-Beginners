# Păstrează-ți planta în siguranță

![O prezentare generală a lecției sub formă de schiță](../../../../../translated_images/ro/lesson-10.829c86b80b9403bb.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Fă clic pe imagine pentru o versiune mai mare.

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introducere

În ultimele lecții ai creat un dispozitiv IoT de monitorizare a solului și l-ai conectat la cloud. Dar ce s-ar întâmpla dacă hackerii care lucrează pentru un fermier rival ar reuși să preia controlul asupra dispozitivelor tale IoT? Dacă ar trimite valori ridicate ale umidității solului, astfel încât plantele tale să nu fie udate niciodată, sau ar porni sistemul de irigare ca să funcționeze încontinuu, omorându-ți plantele prin udare excesivă și costându-te o mică avere la factura de apă?

În această lecție vei învăța despre securizarea dispozitivelor IoT. Fiind ultima lecție a acestui proiect, vei învăța și cum să cureți resursele din cloud, reducând astfel eventualele costuri.

În această lecție vom aborda:

* [De ce trebuie să securizezi dispozitivele IoT?](#why-do-you-need-to-secure-iot-devices)
* [Criptografie](#cryptography)
* [Securizează-ți dispozitivele IoT](#secure-your-iot-devices)
* [Generează și folosește un certificat X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Aceasta este ultima lecție din acest proiect, așa că, după ce termini lecția și tema, nu uita să cureți serviciile cloud. Vei avea nevoie de servicii pentru a termina tema, așa că asigură-te că o finalizezi mai întâi.
>
> Consultă [ghidul pentru curățarea proiectului](../../../clean-up.md) dacă ai nevoie de instrucțiuni despre cum să faci acest lucru.

## De ce trebuie să securizezi dispozitivele IoT?

Securitatea IoT presupune să te asiguri că numai dispozitivele așteptate se pot conecta la serviciul IoT din cloud și îi pot trimite date de telemetrie, iar numai serviciul tău cloud poate trimite comenzi dispozitivelor tale. Datele IoT pot fi și personale, inclusiv date medicale sau intime, așa că întreaga aplicație trebuie să țină cont de securitate pentru a împiedica scurgerea acestor date.

Dacă aplicația ta IoT nu este securizată, există o serie de riscuri:

* Un dispozitiv fals ar putea trimite date incorecte, făcând aplicația să reacționeze greșit. De exemplu, ar putea trimite constant valori ridicate ale umidității solului, astfel încât sistemul de irigare să nu pornească niciodată, iar plantele să moară din cauza lipsei de apă
* Utilizatorii neautorizați ar putea citi date de pe dispozitivele IoT, inclusiv date personale sau esențiale pentru afacere
* Hackerii ar putea trimite comenzi pentru a controla un dispozitiv într-un mod care ar putea provoca daune dispozitivului sau echipamentelor conectate
* Conectându-se la un dispozitiv IoT, hackerii îl pot folosi pentru a accesa alte rețele și a obține acces la sisteme private
* Utilizatorii rău intenționați ar putea accesa date personale și le-ar putea folosi pentru șantaj

Acestea sunt situații din lumea reală și se întâmplă tot timpul. Câteva exemple au fost prezentate în lecțiile anterioare, dar iată câteva în plus:

* În 2018, hackerii au folosit un punct de acces Wi-Fi deschis de pe termostatul unui acvariu pentru a pătrunde în rețeaua unui cazinou și a fura date. [The Hacker News - Un cazinou a fost spart prin intermediul termometrului conectat la internet al unui acvariu](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* În 2016, botnetul Mirai a lansat un atac de tip denial-of-service împotriva furnizorului de servicii de internet Dyn, afectând mari porțiuni ale internetului. Acest botnet a folosit programe malware pentru a se conecta la dispozitive IoT, precum DVR-uri și camere, care foloseau nume de utilizator și parole implicite, iar apoi a lansat atacul. [The Guardian - Atacul DDoS care a perturbat internetul a fost cel mai mare de acest fel din istorie, spun experții](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys avea o bază de date cu utilizatorii jucăriilor conectate CloudPets, disponibilă public pe internet. [Troy Hunt - Datele de la ursuleții de pluș conectați CloudPets au fost divulgate și s-a cerut o răscumpărare, expunând mesajele vocale ale copiilor](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava a identificat alergătorii pe lângă care ai trecut și le-a afișat traseele, permițându-le străinilor să vadă, în esență, unde locuiești. [Kim Komndo - Aplicația de fitness ar putea conduce un străin chiar la tine acasă — schimbă această setare](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Documentează-te: caută alte exemple de atacuri informatice și breșe de date IoT, în special în cazul obiectelor personale, precum periuțele de dinți sau cântarele conectate la internet. Gândește-te la impactul pe care aceste atacuri l-ar putea avea asupra victimelor sau clienților.

> 💁 Securitatea este un subiect vast, iar această lecție va aborda doar câteva noțiuni de bază despre conectarea dispozitivului la cloud. Alte subiecte care nu vor fi abordate includ monitorizarea modificărilor datelor în timpul transmiterii, piratarea directă a dispozitivelor sau modificările configurațiilor acestora. Atacurile asupra dispozitivelor IoT reprezintă o amenințare atât de mare, încât au fost dezvoltate instrumente precum [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Aceste instrumente sunt similare programelor antivirus și instrumentelor de securitate pe care le-ai putea avea pe computer, doar că sunt concepute pentru dispozitive IoT mici și cu consum redus de energie.

## Criptografie

Când un dispozitiv se conectează la un serviciu IoT, folosește un ID pentru a se identifica. Problema este că acest ID poate fi clonat — un hacker ar putea configura un dispozitiv rău intenționat care folosește același ID ca un dispozitiv real, dar trimite date false.

![Atât dispozitivele legitime, cât și cele rău intenționate ar putea folosi același ID pentru a trimite date de telemetrie](../../../../../translated_images/ro/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Soluția este să transformi datele trimise într-un format codificat, folosind o anumită valoare pentru codificare, cunoscută numai de dispozitiv și de cloud. Acest proces se numește *criptare*, iar valoarea folosită pentru criptarea datelor se numește *cheie de criptare*.

![Dacă se folosește criptarea, vor fi acceptate numai mesajele criptate; celelalte vor fi respinse](../../../../../translated_images/ro/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Serviciul cloud poate apoi transforma datele înapoi într-un format lizibil, folosind un proces numit *decriptare*, folosind fie aceeași cheie de criptare, fie o *cheie de decriptare*. Dacă mesajul criptat nu poate fi decriptat cu cheia, dispozitivul a fost piratat, iar mesajul este respins.

Tehnica prin care se realizează criptarea și decriptarea se numește *criptografie*.

### Criptografia timpurie

Cele mai vechi forme de criptografie au fost cifrurile de substituție, care datează de acum 3.500 de ani. Cifrurile de substituție înlocuiesc o literă cu alta. De exemplu, cifrul [Cezar](https://wikipedia.org/wiki/Caesar_cipher) presupune deplasarea alfabetului cu un număr stabilit de poziții, doar expeditorul mesajului criptat și destinatarul vizat știind câte litere trebuie deplasate.

Cifrul [Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) a dus acest principiu mai departe, folosind cuvinte pentru a cripta textul, astfel încât fiecare literă din textul original să fie deplasată cu un număr diferit de poziții, în loc să fie deplasată mereu cu același număr de litere.

Criptografia a fost folosită într-o gamă largă de scopuri, precum protejarea rețetei pentru glazura olarilor în Mesopotamia antică, scrierea unor bilețele de dragoste secrete în India sau păstrarea secretă a vrăjilor din Egiptul antic.

### Criptografia modernă

Criptografia modernă este mult mai avansată, ceea ce o face mai greu de spart decât metodele timpurii. Criptografia modernă folosește matematică complexă pentru a cripta datele, având un număr mult prea mare de chei posibile pentru a permite atacuri prin forță brută.

Criptografia este folosită în multe moduri diferite pentru comunicații securizate. Dacă citești această pagină pe GitHub, este posibil să observi că adresa site-ului începe cu *HTTPS*, ceea ce înseamnă că legătura dintre browserul tău și serverele web ale GitHub este criptată. Dacă cineva ar putea citi traficul de internet care circulă între browserul tău și GitHub, nu ar putea citi datele, deoarece acestea sunt criptate. Este posibil chiar ca computerul tău să cripteze toate datele de pe hard disk, astfel încât, dacă cineva îl fură, să nu poată citi niciuna dintre datele tale fără parola ta.

> 🎓 HTTPS este prescurtarea de la HyperText Transfer Protocol **Secure**

Din păcate, nu toate dispozitivele sunt securizate. Unele nu au deloc securitate, altele sunt securizate cu chei ușor de spart sau, uneori, toate dispozitivele de același tip folosesc aceeași cheie. Au existat cazuri în care dispozitive IoT foarte personale aveau toate aceeași parolă pentru conectarea prin Wi-Fi sau Bluetooth. Dacă te poți conecta la propriul dispozitiv, te poți conecta și la dispozitivul altcuiva. Odată conectat, ai putea accesa date foarte private sau ai putea controla dispozitivul acelei persoane.

> 💁 În ciuda complexității criptografiei moderne și a afirmațiilor că spargerea criptării poate dura miliarde de ani, apariția calculului cuantic a adus posibilitatea de a sparge toate formele de criptare cunoscute într-un timp foarte scurt!

### Chei simetrice și asimetrice

Criptarea este de două tipuri — simetrică și asimetrică.

**Simetrică** criptarea simetrică folosește aceeași cheie pentru a cripta și decripta datele. Atât expeditorul, cât și destinatarul trebuie să cunoască aceeași cheie. Acesta este tipul cel mai puțin sigur, deoarece cheia trebuie partajată într-un fel. Pentru a trimite un mesaj criptat unui destinatar, expeditorul ar putea fi nevoit să îi trimită mai întâi cheia.

![Criptarea cu cheie simetrică folosește aceeași cheie pentru criptarea și decriptarea unui mesaj](../../../../../translated_images/ro/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Dacă cheia este furată în timpul transmiterii sau dacă expeditorul ori destinatarul este piratat și cheia este descoperită, criptarea poate fi spartă.

![Criptarea cu cheie simetrică este sigură numai dacă un hacker nu obține cheia — în caz contrar, acesta poate intercepta și decripta mesajul](../../../../../translated_images/ro/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asimetrică** criptarea asimetrică folosește 2 chei — o cheie de criptare și o cheie de decriptare, denumite pereche de chei publică/și privată. Cheia publică este folosită pentru criptarea mesajului, dar nu poate fi folosită pentru decriptarea lui; cheia privată este folosită pentru decriptarea mesajului, dar nu poate fi folosită pentru criptarea lui.

![Criptarea asimetrică folosește chei diferite pentru criptare și decriptare. Cheia de criptare este trimisă tuturor expeditorilor mesajelor, astfel încât aceștia să poată cripta un mesaj înainte de a-l trimite destinatarului care deține cheile](../../../../../translated_images/ro/send-message-asymmetric.7abe327c62615b8c.webp)

Destinatarul își partajează cheia publică, iar expeditorul o folosește pentru a cripta mesajul. După trimiterea mesajului, destinatarul îl decriptează cu cheia sa privată. Criptarea asimetrică este mai sigură, deoarece cheia privată este păstrată secretă de destinatar și nu este niciodată partajată. Oricine poate avea cheia publică, deoarece aceasta poate fi folosită doar pentru criptarea mesajelor.

Criptarea simetrică este mai rapidă decât cea asimetrică, iar cea asimetrică este mai sigură. Unele sisteme le folosesc pe amândouă — utilizează criptarea asimetrică pentru a cripta și partaja cheia simetrică, apoi folosesc cheia simetrică pentru a cripta toate datele. Astfel, partajarea cheii simetrice între expeditor și destinatar este mai sigură, iar criptarea și decriptarea datelor sunt mai rapide.

## Securizează-ți dispozitivele IoT

Dispozitivele IoT pot fi securizate folosind criptare simetrică sau asimetrică. Metoda simetrică este mai simplă, dar mai puțin sigură.

### Chei simetrice

Când ai configurat dispozitivul IoT pentru a interacționa cu IoT Hub, ai folosit un șir de conexiune. Iată un exemplu de șir de conexiune:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Acest șir de conexiune este alcătuit din trei părți separate prin punct și virgulă, fiecare parte fiind formată dintr-o cheie și o valoare:

| Cheie | Valoare | Descriere |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | Adresa URL a IoT Hub |
| DeviceId | `soil-moisture-sensor` | ID-ul unic al dispozitivului |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | O cheie simetrică cunoscută de dispozitiv și de IoT Hub |

Ultima parte a acestui șir de conexiune, `SharedAccessKey`, este cheia simetrică cunoscută atât de dispozitiv, cât și de IoT Hub. Această cheie nu este trimisă niciodată de la dispozitiv la cloud sau de la cloud la dispozitiv. În schimb, este folosită pentru a cripta datele trimise sau primite.

✅ Fă un experiment. Ce crezi că se va întâmpla dacă modifici partea `SharedAccessKey` din șirul de conexiune când conectezi dispozitivul IoT? Încearcă.

Când dispozitivul încearcă să se conecteze pentru prima dată, trimite o semnătură de acces partajat (SAS) un token care conține adresa URL a IoT Hub, un marcaj de timp care indică momentul expirării semnăturii de acces (de obicei la o zi de la momentul actual), precum și o semnătură. Această semnătură conține adresa URL și timpul de expirare, criptate cu cheia de acces partajat din șirul de conexiune.

IoT Hub decriptează această semnătură cu cheia de acces partajat și, dacă valoarea decriptată corespunde adresei URL și timpului de expirare, dispozitivului i se permite să se conecteze. De asemenea, verifică dacă ora curentă este anterioară expirării, pentru a împiedica un dispozitiv rău intenționat să captureze tokenul SAS al unui dispozitiv real și să îl folosească.

Aceasta este o metodă elegantă de a verifica dacă expeditorul este dispozitivul corect. Trimițând anumite date cunoscute atât în formă decriptată, cât și în formă criptată, serverul poate verifica dispozitivul, asigurându-se că rezultatul obținut la decriptarea datelor criptate corespunde versiunii decriptate trimise. Dacă valorile corespund, înseamnă că atât expeditorul, cât și destinatarul au aceeași cheie de criptare simetrică.

> 💁 Din cauza timpului de expirare, dispozitivul tău IoT trebuie să cunoască ora exactă, de obicei citită de la un server [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Dacă ora nu este exactă, conexiunea va eșua.

După conectare, toate datele trimise către IoT Hub de la dispozitiv sau către dispozitiv de la IoT Hub vor fi criptate cu cheia de acces partajat.

✅ Ce crezi că se va întâmpla dacă mai multe dispozitive folosesc același șir de conexiune?

> 💁 Stocarea acestei chei în cod este o practică nesigură. Dacă un hacker obține codul sursă, poate obține și cheia. De asemenea, este mai dificil la lansarea codului, deoarece ar trebui să îl recompilați cu o cheie actualizată pentru fiecare dispozitiv. Este mai bine să încărcați această cheie dintr-un modul hardware de securitate — un cip de pe dispozitivul IoT care stochează valori criptate ce pot fi citite de codul dumneavoastră.
>
> Când învățați despre IoT, adesea este mai ușor să puneți cheia în cod, așa cum ați făcut într-o lecție anterioară, dar trebuie să vă asigurați că această cheie nu este inclusă în sistemul public de control al codului sursă.

Dispozitivele au 2 chei și 2 șiruri de conexiune corespunzătoare. Acest lucru vă permite să alternați cheile — adică să treceți de la o cheie la alta dacă prima este compromisă și să regenerați prima cheie.

### Certificate X.509

Când utilizați criptarea asimetrică cu o pereche de chei publică/și privată, trebuie să le furnizați cheia publică tuturor celor care doresc să vă trimită date. Problema este: cum poate destinatarul cheii dumneavoastră să fie sigur că este într-adevăr cheia dumneavoastră publică și nu a altcuiva care pretinde că sunteți dumneavoastră? În loc să furnizați o cheie, puteți furniza cheia publică într-un certificat verificat de o terță parte de încredere, numit certificat X.509.

Certificatele X.509 sunt documente digitale care conțin partea cu cheia publică a perechii de chei publică/și privată. De obicei, sunt emise de una dintre mai multe organizații de încredere numite [autorități de certificare](https://wikipedia.org/wiki/Certificate_authority) (AC), și semnate digital de AC pentru a indica faptul că cheia este validă și vă aparține. Aveți încredere în certificat și în faptul că cheia publică aparține persoanei indicate în certificat, deoarece aveți încredere în AC, la fel cum ați avea încredere într-un pașaport sau într-un permis de conducere deoarece aveți încredere în țara emitentă. Certificatele costă bani, așa că puteți și să vă „auto-semnați”, adică să creați dumneavoastră un certificat semnat de dumneavoastră, în scopuri de testare.

> 💁 Nu trebuie să utilizați niciodată un certificat auto-semnat pentru o versiune destinată producției.

Aceste certificate conțin mai multe câmpuri, inclusiv informații despre cui îi aparține cheia publică, detaliile AC care a emis-o, perioada de valabilitate și cheia publică propriu-zisă. Înainte de a utiliza un certificat, este recomandat să îl verificați, confirmând că a fost semnat de AC emitentă inițială.

✅ Puteți consulta lista completă a câmpurilor din certificat în [tutorialul Microsoft despre înțelegerea certificatelor cu chei publice X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Când utilizează certificate X.509, atât expeditorul, cât și destinatarul au propriile chei publice și private, precum și certificate X.509 care conțin cheia publică. Apoi fac schimb de certificate X.509 într-un fel sau altul, folosind cheile publice ale celuilalt pentru a cripta datele pe care le trimit și propria cheie privată pentru a decripta datele pe care le primesc.

![În loc să partajați o cheie publică, puteți partaja un certificat. Utilizatorul certificatului poate verifica dacă acesta provine de la dumneavoastră, verificând la autoritatea de certificare care l-a semnat.](../../../../../translated_images/ro/send-message-certificate.9cc576ac1e46b76e.webp)

Un mare avantaj al utilizării certificatelor X.509 este că acestea pot fi partajate între dispozitive. Puteți crea un certificat, îl puteți încărca în IoT Hub și îl puteți utiliza pentru toate dispozitivele dumneavoastră. Fiecare dispozitiv trebuie apoi doar să cunoască cheia privată pentru a decripta mesajele pe care le primește de la IoT Hub.

Certificatul utilizat de dispozitivul dumneavoastră pentru a cripta mesajele trimise către IoT Hub este publicat de Microsoft. Este același certificat pe care îl utilizează multe servicii Azure și, uneori, este inclus în SDK-uri

> 💁 Rețineți: o cheie publică este exact ceea ce îi spune numele — publică. Cheia publică Azure poate fi utilizată doar pentru a cripta datele trimise către Azure, nu și pentru a le decripta, așa că poate fi partajată oriunde, inclusiv în codul sursă. De exemplu, o puteți găsi în [codul sursă al Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Certificatele X.509 implică mult jargon. Puteți citi definițiile unora dintre termenii pe care îi puteți întâlni în [Ghidul pe înțelesul tuturor despre jargonul certificatelor X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generarea și utilizarea unui certificat X.509

Pașii pentru generarea unui certificat X.509 sunt:

1. Creați o pereche de chei publică/și privată. Unul dintre cei mai utilizați algoritmi pentru generarea unei perechi de chei publică/și privată se numește [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Trimiteți cheia publică împreună cu datele asociate pentru semnare, fie de către o AC, fie prin auto-semnare

Azure CLI are comenzi pentru a crea o identitate nouă de dispozitiv în IoT Hub și pentru a genera automat perechea de chei publică/și privată și a crea un certificat auto-semnat.

> 💁 Dacă doriți să vedeți pașii în detaliu, în loc să utilizați Azure CLI, îi găsiți în [tutorialul despre utilizarea OpenSSL pentru crearea de certificate auto-semnate din documentația Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Sarcină — creați o identitate de dispozitiv folosind un certificat X.509

1. Executați următoarea comandă pentru a înregistra noua identitate de dispozitiv, generând automat cheile și certificatele:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele pe care l-ați folosit pentru IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Sarcină — utilizați certificatul X.509 în codul dispozitivului

Parcurgeți ghidul corespunzător pentru a conecta dispozitivul IoT la cloud folosind certificatul X.509:

* [Arduino — Wio Terminal](wio-terminal-x509.md)
* [Computer cu o singură placă — Raspberry Pi/Dispozitiv IoT virtual](single-board-computer-x509.md)

---

## 🚀 Provocare

Există mai multe moduri de a crea, gestiona și șterge servicii Azure, cum ar fi grupurile de resurse și IoT Hub. O variantă este [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) — o interfață web care oferă o interfață grafică pentru gestionarea serviciilor Azure.

Accesați [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) și explorați portalul. Încercați să creați un IoT Hub folosind portalul, apoi să îl ștergeți.

**Sugestie** — când creați servicii prin portal, nu este nevoie să creați dinainte un grup de resurse; acesta poate fi creat în timpul creării serviciului. Asigurați-vă că îl ștergeți când ați terminat!

Puteți găsi o mulțime de documentație, tutoriale și ghiduri despre Azure Portal în [documentația Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Recapitulare și studiu individual

* Citiți despre istoria criptografiei pe pagina [Istoria criptografiei de pe Wikipedia](https://wikipedia.org/wiki/History_of_cryptography).
* Citiți despre certificatele X.509 pe pagina [X.509 de pe Wikipedia](https://wikipedia.org/wiki/X.509).

## Temă

[Construiți un dispozitiv IoT nou](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->