# Udarea automată a plantelor

![O prezentare schițată a acestei lecții](../../../../../translated_images/ro/lesson-7.30b5f577d3cb8e03.webp)

> Schiță realizată de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru o versiune mai mare.

Această lecție a fost predată ca parte a seriei [Proiectul 2 IoT pentru începători – Agricultura digitală](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) de la [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Udarea automată a plantelor cu ajutorul IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Test înainte de lecție

[Test înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introducere

În ultima lecție, ați învățat cum să monitorizați umiditatea solului. În această lecție, veți învăța cum să construiți componentele de bază ale unui sistem automat de udare care reacționează la umiditatea solului. Veți învăța și despre temporizare – cât timp le poate lua senzorilor să reacționeze la schimbări și cât timp le poate lua actuatoarelor să modifice proprietățile măsurate de senzori.

În această lecție vom aborda:

* [Controlul dispozitivelor de mare putere de la un dispozitiv IoT de putere mică](#control-high-power-devices-from-a-low-power-iot-device)
* [Controlul unui releu](#control-a-relay)
* [Controlarea plantei prin MQTT](#control-a-relay)
* [Temporizarea senzorilor și actuatoarelor](#sensor-and-actuator-timing)
* [Adăugarea temporizării la serverul de control al plantei](#add-timing-to-your-plant-control-server)

## Controlul dispozitivelor de mare putere de la un dispozitiv IoT de putere mică

Dispozitivele IoT folosesc o tensiune joasă. Deși aceasta este suficientă pentru senzori și actuatoare de putere mică, precum LED-urile, nu este suficientă pentru a controla echipamente mai mari, cum ar fi o pompă de apă folosită pentru irigare. Chiar și pompele mici, pe care le-ați putea folosi pentru plantele de apartament, consumă prea mult curent pentru un kit de dezvoltare IoT și ar arde placa.

> 🎓 Curentul electric, măsurat în amperi (A), este cantitatea de electricitate care circulă printr-un circuit. Tensiunea furnizează impulsul, iar curentul reprezintă cât de mult este împins. Puteți citi mai multe despre curent pe pagina despre [curentul electric de pe Wikipedia](https://wikipedia.org/wiki/Electric_current).

Soluția este să conectați pompa la o sursă de alimentare externă și să folosiți un actuator pentru a porni pompa, la fel cum ați aprinde o lumină. Este nevoie de foarte puțină energie (sub formă de energie din corpul dumneavoastră) pentru ca degetul să acționeze un întrerupător, iar acesta conectează lumina la rețeaua electrică de 110 V/240 V.

![Un întrerupător aprinde o lumină](../../../../../translated_images/ro/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Electricitatea de la rețea](https://wikipedia.org/wiki/Mains_electricity) se referă la electricitatea furnizată locuințelor și companiilor prin infrastructura națională în multe părți ale lumii.

✅ Dispozitivele IoT pot furniza de obicei 3,3 V sau 5 V, la un curent mai mic de 1 amper (1 A) de curent. Comparați acest lucru cu electricitatea de la rețea, care are de obicei 230 V (120 V în America de Nord și 100 V în Japonia), și poate alimenta dispozitive care consumă 30 A.

Există mai multe actuatoare care pot face acest lucru, inclusiv dispozitive mecanice pe care le puteți atașa la întrerupătoarele existente și care imită un deget ce le pornește. Cel mai popular este releul.

### Relee

Un releu este un întrerupător electromecanic care transformă un semnal electric într-o mișcare mecanică ce acționează un întrerupător. Componenta de bază a unui releu este un electromagnet.

> 🎓 [Electromagneții](https://wikipedia.org/wiki/Electromagnet) sunt magneți creați prin trecerea curentului electric printr-o bobină de sârmă. Când curentul este pornit, bobina se magnetizează. Când curentul este oprit, bobina își pierde magnetismul.

![Când este pornit, electromagnetul creează un câmp magnetic, activând întrerupătorul circuitului de ieșire](../../../../../translated_images/ro/relay-on.4db16a0fd6b66926.webp)

Într-un releu, un circuit de comandă alimentează electromagnetul. Când electromagnetul este pornit, acesta trage o pârghie care deplasează un întrerupător, închizând o pereche de contacte și completând un circuit de ieșire.

![Când este oprit, electromagnetul nu creează un câmp magnetic, dezactivând întrerupătorul circuitului de ieșire](../../../../../translated_images/ro/relay-off.c34a178a2960fecd.webp)

Când circuitul de comandă este oprit, electromagnetul se dezactivează, eliberează pârghia și deschide contactele, oprind circuitul de ieșire. Releele sunt actuatoare digitale – un semnal de nivel ridicat pornește releul, iar un semnal de nivel scăzut îl oprește.

Circuitul de ieșire poate fi folosit pentru a alimenta echipamente suplimentare, precum un sistem de irigare. Dispozitivul IoT poate porni releul, completând circuitul de ieșire care alimentează sistemul de irigare, iar plantele sunt udate. Apoi, dispozitivul IoT poate opri releul, întrerupând alimentarea sistemului de irigare și oprind apa.

![Un releu pornește o pompă care trimite apă către o plantă](../../../../../images/strawberry-pump.gif)

În videoclipul de mai sus, un releu este pornit. Un LED de pe releu se aprinde pentru a indica faptul că acesta este pornit (unele plăci cu releu au LED-uri care indică dacă releul este pornit sau oprit), iar pompa este alimentată, pornește și pompează apă către o plantă.

> 💁 Releele pot fi folosite și pentru a comuta între două circuite de ieșire, în loc să pornească și să oprească unul singur. Pe măsură ce pârghia se mișcă, aceasta deplasează un întrerupător de la completarea unui circuit de ieșire la completarea unui alt circuit de ieșire, care de obicei are o conexiune comună de alimentare sau de masă.

✅ Documentați-vă: Există mai multe tipuri de relee, cu diferențe precum modul în care circuitul de comandă pornește sau oprește releul la aplicarea alimentării și numărul circuitelor de ieșire. Aflați mai multe despre aceste tipuri.

Când pârghia se mișcă, de obicei puteți auzi cum face contact cu electromagnetul, producând un clic distinct.

> 💁 Un releu poate fi conectat astfel încât realizarea conexiunii să întrerupă, de fapt, alimentarea releului, oprindu-l; apoi, acesta realimentează releul, care pornește din nou, și tot așa. Astfel, releul face clicuri foarte rapide, producând un bâzâit. Așa funcționau unele dintre primele sonerii electrice.

### Alimentarea releului

Electromagnetul nu are nevoie de multă energie pentru a se activa și a trage pârghia; poate fi controlat folosind ieșirea de 3,3 V sau 5 V a unui kit de dezvoltare IoT. Circuitul de ieșire poate suporta o putere mult mai mare, în funcție de releu, inclusiv tensiunea rețelei electrice sau chiar niveluri de putere mai mari, pentru uz industrial. În acest fel, un kit de dezvoltare IoT poate controla un sistem de irigare, de la o pompă mică pentru o singură plantă până la un sistem industrial uriaș pentru o întreagă fermă comercială.

![Un releu Grove cu circuitul de comandă, circuitul de ieșire și releul etichetate](../../../../../translated_images/ro/grove-relay-labelled.293e068f5c3c2a19.webp)

Imaginea de mai sus prezintă un releu Grove. Circuitul de comandă se conectează la un dispozitiv IoT și pornește sau oprește releul folosind 3,3 V sau 5 V. Circuitul de ieșire are două borne; oricare dintre ele poate fi pentru alimentare sau masă. Circuitul de ieșire poate suporta până la 250 V la 10 A, suficient pentru o gamă largă de dispozitive alimentate de la rețea. Puteți găsi relee care suportă niveluri de putere și mai mari.

![O pompă conectată printr-un releu](../../../../../translated_images/ro/pump-wired-to-relay.66c5cfc0d8918990.webp)

În imaginea de mai sus, pompa este alimentată printr-un releu. Un fir roșu conectează borna de +5 V a unei surse de alimentare USB la una dintre bornele circuitului de ieșire al releului, iar un alt fir roșu conectează cealaltă bornă a circuitului de ieșire la pompă. Un fir negru conectează pompa la borna de masă a sursei de alimentare USB. Când releul pornește, acesta completează circuitul, trimițând 5 V către pompă, care pornește.

## Controlul unui releu

Puteți controla un releu de la kitul dumneavoastră de dezvoltare IoT.

### Sarcină – controlarea unui releu

Parcurgeți ghidul corespunzător pentru a controla un releu folosind dispozitivul IoT:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Computer cu o singură placă – Raspberry Pi](pi-relay.md)
* [Computer cu o singură placă – dispozitiv virtual](virtual-device-relay.md)

## Controlarea plantei prin MQTT

Până acum, releul este controlat direct de dispozitivul IoT, pe baza unei singure citiri a umidității solului. Într-un sistem comercial de irigare, logica de control este centralizată, ceea ce îi permite să ia decizii privind udarea folosind date de la mai mulți senzori și să schimbe orice configurație dintr-un singur loc. Pentru a simula acest lucru, puteți controla releul prin MQTT.

### Sarcină – controlarea releului prin MQTT

1. Adăugați bibliotecile MQTT corespunzătoare/pachetele pip și codul în `soil-moisture-sensor` proiect pentru a vă conecta la MQTT. Denumiți ID-ul clientului `soilmoisturesensor_client` urmat de ID-ul dumneavoastră.

    > ⚠️ Puteți consulta [instrucțiunile pentru conectarea la MQTT din proiectul 1, lecția 4, dacă este necesar](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Adăugați codul corespunzător pentru dispozitiv, ca să trimiteți telemetrie cu valorile umidității solului. Pentru mesajul de telemetrie, denumiți proprietatea `soil_moisture`.

    > ⚠️ Puteți consulta [instrucțiunile pentru trimiterea telemetriei către MQTT din proiectul 1, lecția 4, dacă este necesar](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Creați cod pentru un server local care să se aboneze la telemetrie și să trimită o comandă pentru controlarea releului, într-un dosar numit `soil-moisture-sensor-server`. Denumiți proprietatea din mesajul de comandă `relay_on`și setați ID-ul clientului la `soilmoisturesensor_server` urmat de ID-ul dumneavoastră. Păstrați aceeași structură ca în codul serverului scris pentru proiectul 1, lecția 4, deoarece veți adăuga la acest cod mai târziu în această lecție.

    > ⚠️ Puteți consulta [instrucțiunile pentru trimiterea telemetriei către MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) și [trimiterea comenzilor prin MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) din proiectul 1, lecția 4, dacă este necesar.

1. Adăugați codul corespunzător pentru dispozitiv, astfel încât să controleze releul pe baza comenzilor primite, folosind proprietatea `relay_on` din mesaj. Trimiteți true pentru `relay_on` dacă valoarea `soil_moisture` este mai mare decât 450; în caz contrar, trimiteți false, la fel ca în logica adăugată anterior pentru dispozitivul IoT.

    > ⚠️ Puteți consulta [instrucțiunile pentru răspunsul la comenzile primite prin MQTT din proiectul 1, lecția 4, dacă este necesar](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Puteți găsi acest cod în dosarul [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Asigurați-vă că acest cod rulează pe dispozitiv și pe serverul local, apoi testați-l schimbând nivelurile de umiditate ale solului, fie prin modificarea valorilor trimise de senzorul virtual, fie prin modificarea nivelului de umiditate al solului, adăugând apă sau scoțând senzorul din sol.

## Temporizarea senzorilor și actuatoarelor

În lecția 3, ați construit o lumină de veghe – un LED care se aprinde imediat ce un senzor de lumină detectează un nivel scăzut de lumină. Senzorul de lumină detecta instantaneu schimbările nivelurilor de lumină, iar dispozitivul putea reacționa rapid, fiind limitat doar de durata întârzierii din funcția `loop` sau din `while True:` buclă. În calitate de dezvoltator IoT, nu vă puteți baza întotdeauna pe o buclă de reacție atât de rapidă.

### Temporizarea în cazul umidității solului

Dacă ați făcut lecția anterioară despre umiditatea solului folosind un senzor fizic, probabil ați observat că au trecut câteva secunde până când valoarea umidității solului a scăzut după ce ați udat planta. Nu pentru că senzorul este lent, ci pentru că apa are nevoie de timp să se infiltreze în sol.

> 💁 Dacă ați udat prea aproape de senzor, este posibil să fi văzut valoarea scăzând rapid, apoi crescând din nou – acest lucru se întâmplă deoarece apa din apropierea senzorului se răspândește în restul solului, reducând umiditatea solului din jurul senzorului.

![O măsurătoare a umidității solului de 658 nu se schimbă în timpul udării; scade la 320 abia după ce apa s-a infiltrat în sol](../../../../../translated_images/ro/soil-moisture-travel.a0e31af222cf1438.webp)

În diagrama de mai sus, valoarea umidității solului este 658. Planta este udată, dar această valoare nu se schimbă imediat, deoarece apa încă nu a ajuns la senzor. Udarea se poate chiar termina înainte ca apa să ajungă la senzor și valoarea să scadă pentru a reflecta noul nivel de umiditate.

Dacă ați scrie cod pentru a controla un sistem de irigare printr-un releu, pe baza nivelului de umiditate a solului, ar trebui să luați în considerare această întârziere și să implementați o temporizare mai inteligentă în dispozitivul IoT.

✅ Gândiți-vă puțin cum ați putea face acest lucru.

### Controlul temporizării senzorilor și actuatoarelor

Imaginați-vă că vi s-a cerut să construiți un sistem de irigare pentru o fermă. Pe baza tipului de sol, s-a constatat că nivelul ideal de umiditate a solului pentru plantele cultivate corespunde unei citiri a tensiunii analogice de 400–450.

Ați putea programa dispozitivul la fel ca lumina de veghe: ori de câte ori senzorul citește o valoare mai mare de 450, porniți un releu pentru a activa o pompă. Problema este că apa are nevoie de timp pentru a ajunge de la pompă, prin sol, până la senzor. Senzorul va opri apa când detectează valoarea 450, dar valoarea va continua să scadă pe măsură ce apa pompată se infiltrează în sol. Rezultatul este risipirea apei și riscul de deteriorare a rădăcinilor.

✅ Rețineți – prea multă apă poate fi la fel de dăunătoare pentru plante ca prea puțină și irosește o resursă prețioasă.

Soluția mai bună este să înțelegi că există o întârziere între momentul în care actuatorul se activează și momentul în care se schimbă proprietatea citită de senzor. Asta înseamnă că senzorul nu ar trebui doar să aștepte un timp înainte de a măsura din nou valoarea, ci și actuatorul ar trebui să fie oprit o perioadă înainte de următoarea măsurătoare a senzorului.

Cât timp ar trebui să fie pornit releul de fiecare dată? Este mai bine să fii precaut și să pornești releul doar pentru scurt timp, apoi să aștepți ca apa să se infiltreze și să verifici din nou nivelul de umiditate. La urma urmei, îl poți porni oricând din nou pentru a adăuga mai multă apă, dar nu poți scoate apa din sol.

> 💁 Acest tip de control al temporizării depinde foarte mult de dispozitivul IoT pe care îl construiești, de proprietatea pe care o măsori și de senzorii și actuatorii utilizați.

![O plantă de căpșuni conectată la o sursă de apă printr-o pompă, pompa fiind conectată la un releu. Atât releul, cât și un senzor de umiditate a solului din plantă sunt conectate la un Raspberry Pi](../../../../../translated_images/ro/strawberry-with-pump.b410fc72ac6aabad.webp)

De exemplu, am o plantă de căpșuni cu un senzor de umiditate a solului și o pompă controlată de un releu. Am observat că, atunci când adaug apă, durează aproximativ 20 de secunde până când valoarea umidității solului se stabilizează. Asta înseamnă că trebuie să opresc releul și să aștept 20 de secunde înainte de a verifica nivelul de umiditate. Prefer să fie prea puțină apă decât prea multă — pot porni din nou pompa, dar nu pot scoate apa din plantă.

![Pasul 1: efectuați o măsurătoare. Pasul 2: adăugați apă. Pasul 3: așteptați ca apa să se infiltreze în sol. Pasul 4: efectuați din nou o măsurătoare](../../../../../translated_images/ro/soil-moisture-delay.865f3fae206db01d.webp)

Asta înseamnă că procesul optim ar fi un ciclu de udare de tipul următor:

* Porniți pompa timp de 5 secunde
* Așteptați 20 de secunde
* Verificați umiditatea solului
* Dacă nivelul este încă peste cel necesar, repetați pașii de mai sus

5 secunde ar putea fi prea mult pentru pompă, mai ales dacă nivelul de umiditate este doar puțin peste cel necesar. Cel mai bun mod de a afla ce temporizare să folosiți este să o încercați, apoi să o ajustați pe baza datelor de la senzor, folosind o buclă de feedback constantă. Astfel se poate ajunge chiar la o temporizare mai precisă, de exemplu pornirea pompei timp de 1 s pentru fiecare 100 de unități peste umiditatea necesară a solului, în locul unei durate fixe de 5 secunde.

✅ Documentează-te: Există și alte aspecte legate de temporizare de care trebuie să ții cont? Planta poate fi udată oricând umiditatea solului este prea scăzută sau există anumite momente ale zilei potrivite ori nepotrivite pentru udarea plantelor?

> 💁 Prognozele meteo pot fi luate în considerare și atunci când controlezi sisteme automate de udare pentru culturi în aer liber. Dacă se așteaptă ploaie, udarea poate fi amânată până după ce se oprește ploaia. În acel moment, solul poate fi suficient de umed încât să nu mai fie nevoie de udare, ceea ce este mult mai eficient decât să irosești apă udând chiar înainte de ploaie.

## Adăugați temporizarea la serverul de control al plantei

Codul serverului poate fi modificat pentru a adăuga controlul temporizării ciclului de udare și pentru a aștepta schimbarea nivelului de umiditate a solului. Logica serverului pentru controlul temporizării releului este următoarea:

1. Se primește un mesaj de telemetrie
1. Se verifică nivelul de umiditate a solului
1. Dacă este în regulă, nu se face nimic. Dacă valoarea este prea mare (adică umiditatea solului este prea scăzută) atunci:
    1. Se trimite o comandă pentru a porni releul
    1. Se așteaptă 5 secunde
    1. Se trimite o comandă pentru a opri releul
    1. Se așteaptă 20 de secunde pentru ca nivelul de umiditate a solului să se stabilizeze

Ciclul de udare — procesul de la primirea mesajului de telemetrie până când sistemul este pregătit să proceseze din nou nivelul de umiditate a solului — durează aproximativ 25 de secunde. Trimitem nivelurile de umiditate a solului la fiecare 10 secunde, așa că există o suprapunere: se primește un mesaj în timp ce serverul așteaptă stabilizarea nivelului de umiditate a solului, ceea ce ar putea declanșa un alt ciclu de udare.

Există două opțiuni pentru a rezolva această problemă:

* Modificați codul dispozitivului IoT astfel încât să trimită telemetrie doar o dată pe minut; astfel, ciclul de udare se va încheia înainte de trimiterea mesajului următor
* Dezabonați-vă de la telemetrie pe durata ciclului de udare

Prima opțiune nu este întotdeauna o soluție bună pentru fermele mari. Fermierul ar putea dori să înregistreze nivelurile de umiditate a solului în timp ce solul este udat, pentru analize ulterioare, de exemplu, pentru a observa debitul de apă în diferite zone ale fermei și a putea direcționa udarea mai precis. A doua opțiune este mai bună — codul pur și simplu ignoră telemetria atunci când nu o poate folosi, dar telemetria este în continuare disponibilă pentru alte servicii care s-ar putea abona la ea.

> 💁 Datele IoT nu sunt trimise doar de la un singur dispozitiv către un singur serviciu; mai multe dispozitive pot trimite date către un broker, iar mai multe servicii pot asculta datele de la broker. De exemplu, un serviciu ar putea asculta datele privind umiditatea solului și le-ar putea stoca într-o bază de date pentru analize ulterioare. Un alt serviciu poate asculta aceeași telemetrie pentru a controla un sistem de irigare.

### Sarcină — adăugați temporizarea la serverul de control al plantei

Actualizați codul serverului astfel încât să pornească releul timp de 5 secunde, apoi să aștepte 20 de secunde.

1. Deschideți `soil-moisture-sensor-server` folderul în VS Code dacă nu este deja deschis. Asigurați-vă că mediul virtual este activat.

1. Deschideți `app.py` fișierul

1. Adăugați următorul cod în `app.py` fișier, după importurile existente:

    ```python
    import threading
    ```

    Această instrucțiune importă `threading` din bibliotecile Python; threading permite Python să execute alt cod în timp ce așteaptă.

1. Adăugați următorul cod înaintea funcției `handle_telemetry` care gestionează mesajele de telemetrie primite de codul serverului:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Aceasta definește durata de funcționare a releului (`water_time`)și durata așteptării ulterioare înainte de a verifica umiditatea solului (`wait_time`).

1. Adăugați următorul cod sub acest cod:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Acest cod definește o funcție numită `send_relay_command` care trimite o comandă prin MQTT pentru a controla releul. Telemetria este creată sub forma unui dicționar, apoi convertită într-un șir JSON. Valoarea transmisă către `state` stabilește dacă releul trebuie să fie pornit sau oprit.

1. După funcția `send_relay_code` adăugați următorul cod:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Aceasta definește o funcție pentru controlul releului în funcție de temporizarea necesară. Mai întâi, se dezabonează de la telemetrie, astfel încât mesajele despre umiditatea solului să nu fie procesate în timpul udării. Apoi trimite o comandă pentru a porni releul. După aceea, așteaptă `water_time` înainte de a trimite o comandă pentru a opri releul. În final, așteaptă ca nivelul de umiditate a solului să se stabilizeze timp de `wait_time` secunde. Apoi se abonează din nou la telemetrie.

1. Modificați funcția `handle_telemetry` după cum urmează:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Acest cod verifică nivelul de umiditate a solului. Dacă este mai mare de 450, solul trebuie udat, așa că apelează funcția `control_relay` . Această funcție rulează pe un fir de execuție separat, în fundal.

1. Asigurați-vă că dispozitivul IoT funcționează, apoi rulați acest cod. Modificați nivelurile de umiditate a solului și observați ce se întâmplă cu releul — ar trebui să pornească timp de 5 secunde, apoi să rămână oprit cel puțin 20 de secunde, pornind din nou doar dacă nivelul de umiditate a solului nu este suficient.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    O modalitate bună de a testa acest lucru într-un sistem de irigare simulat este să folosiți sol uscat, apoi să turnați apă manual în timp ce releul este pornit și să vă opriți când releul se dezactivează.

> 💁 Puteți găsi acest cod în folderul [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Dacă doriți să folosiți o pompă pentru a construi un sistem de irigare real, puteți utiliza o [pompă de apă de 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) cu o [sursă de alimentare USB cu borne](https://www.adafruit.com/product/3628). Asigurați-vă că alimentarea electrică a pompei este conectată prin releu.

---

## 🚀 Provocare

Vă puteți gândi la alte dispozitive IoT sau electrice care au o problemă asemănătoare, în care durează un timp până când efectele actuatorului ajung să fie detectate de senzor? Probabil aveți câteva astfel de dispozitive acasă sau la școală.

* Ce proprietăți măsoară?
* Cât durează până când se schimbă proprietatea după folosirea unui actuator?
* Este în regulă ca proprietatea să depășească valoarea necesară?
* Cum poate fi readusă la valoarea necesară, dacă este nevoie?

## Test după lecție

[Test după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Recapitulare și studiu individual

* Citiți mai multe despre relee, inclusiv despre utilizarea lor istorică în centralele telefonice, pe [pagina Wikipedia despre relee](https://wikipedia.org/wiki/Relay).

## Temă

[Construiți un ciclu de udare mai eficient](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->