# Automatizirano zalijevanje biljaka

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ova je lekcija održana u sklopu serije [IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) na platformi [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatizirano zalijevanje biljaka uz IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Uvod

U prethodnoj ste lekciji naučili kako pratiti vlažnost tla. U ovoj ćete lekciji naučiti izraditi osnovne komponente automatiziranog sustava za zalijevanje koji reagira na vlažnost tla. Naučit ćete i o vremenskom usklađivanju – o tome kako senzorima može trebati neko vrijeme da reagiraju na promjene te kako aktuatorima može trebati vremena da promijene svojstva koja senzori mjere.

U ovoj ćemo lekciji obraditi:

* [Upravljanje uređajima velike snage pomoću IoT uređaja male snage](#control-high-power-devices-from-a-low-power-iot-device)
* [Upravljanje relejem](#control-a-relay)
* [Upravljanje biljkom putem MQTT-a](#control-a-relay)
* [Vremensko usklađivanje senzora i aktuatora](#sensor-and-actuator-timing)
* [Dodavanje vremenskog usklađivanja poslužitelju za upravljanje biljkom](#add-timing-to-your-plant-control-server)

## Upravljanje uređajima velike snage pomoću IoT uređaja male snage

IoT uređaji koriste nizak napon. Iako je to dovoljno za senzore i aktuatore male snage, kao što su LED-ice, napon je prenizak za upravljanje većom opremom, primjerice pumpom za vodu koja se koristi za navodnjavanje. Čak i male pumpe koje biste mogli koristiti za sobne biljke troše previše struje za IoT razvojni komplet i mogle bi ga pregorjeti.

> 🎓 Struja, mjerena u amperima (A), količina je elektriciteta koja prolazi kroz strujni krug. Napon stvara potisak, a struja označava koliki se potisak ostvaruje. Više o struji možete pročitati na stranici Wikipedije o [električnoj struji](https://wikipedia.org/wiki/Electric_current).

Rješenje je povezati pumpu s vanjskim izvorom napajanja i pomoću aktuatora uključivati pumpu, slično kao što biste uključili svjetlo. Za to je potrebna tek sićušna količina energije (u obliku energije u vašem tijelu) da prstom prebacite prekidač, čime se svjetlo povezuje s električnom mrežom napona od 110 V/do 240 V.

![Prekidač uključuje napajanje svjetla](../../../../../translated_images/hr/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Električna mreža](https://wikipedia.org/wiki/Mains_electricity) označava električnu energiju koja se u mnogim dijelovima svijeta putem nacionalne infrastrukture isporučuje kućanstvima i poslovnim subjektima.

✅ IoT uređaji obično mogu osigurati napon od 3,3 V ili 5 V, uz struju manju od 1 A (1 A) struje. Usporedite to s električnom mrežom, koja najčešće osigurava napon od 230 V (120 V u Sjevernoj Americi i 100 V u Japanu), a može napajati uređaje koji troše 30 A.

Postoji niz aktuatora koji to mogu učiniti, uključujući mehaničke uređaje koje možete pričvrstiti na postojeće prekidače i koji oponašaju prst koji ih uključuje. Najpopularniji je relej.

### Releji

Relej je elektromehanički prekidač koji električni signal pretvara u mehanički pokret kojim se uključuje prekidač. Osnovni dio releja je elektromagnet.

> 🎓 [Elektromagneti](https://wikipedia.org/wiki/Electromagnet) magneti su koji nastaju propuštanjem električne struje kroz zavojnicu žice. Kad se struja uključi, zavojnica se magnetizira. Kad se struja isključi, zavojnica gubi magnetska svojstva.

![Kad je uključen, elektromagnet stvara magnetsko polje koje uključuje prekidač izlaznog strujnog kruga](../../../../../translated_images/hr/relay-on.4db16a0fd6b66926.webp)

U releju upravljački strujni krug napaja elektromagnet. Kad je elektromagnet uključen, privlači polugu koja pomiče prekidač, zatvara par kontakata i dovršava izlazni strujni krug.

![Kad je isključen, elektromagnet ne stvara magnetsko polje, pa se prekidač izlaznog strujnog kruga isključuje](../../../../../translated_images/hr/relay-off.c34a178a2960fecd.webp)

Kad je upravljački strujni krug isključen, isključuje se i elektromagnet, čime se poluga otpušta, kontakti otvaraju, a izlazni strujni krug isključuje. Releji su digitalni aktuatori – visoki signal uključuje relej, a niski ga isključuje.

Izlazni strujni krug može se upotrijebiti za napajanje dodatne opreme, primjerice sustava za navodnjavanje. IoT uređaj može uključiti relej i tako dovršiti izlazni strujni krug koji napaja sustav za navodnjavanje, čime se biljke zalijevaju. Zatim IoT uređaj može isključiti relej, prekinuti napajanje sustava za navodnjavanje i zaustaviti dovod vode.

![Relej se uključuje i pokreće pumpu koja šalje vodu biljci](../../../../../images/strawberry-pump.gif)

U gornjem se videozapisu uključuje relej. LED-ica na releju svijetli kako bi pokazala da je relej uključen (neke relejne pločice imaju LED-ice koje pokazuju je li relej uključen ili isključen), a napajanje se šalje pumpi, koja se uključuje i pumpa vodu biljci.

> 💁 Releji se mogu koristiti i za prebacivanje između dvaju izlaznih strujnih krugova, umjesto za uključivanje i isključivanje jednoga. Dok se poluga pomiče, ona prebacuje prekidač s dovršavanja jednog izlaznog strujnog kruga na dovršavanje drugog, koji obično dijele zajednički priključak napajanja ili zajedničku uzemljenu vezu.

✅ Istražite: Postoji više vrsta releja, a razlikuju se, primjerice, po tome uključuje li se relej ili isključuje kad se napaja upravljački strujni krug te po broju izlaznih strujnih krugova. Istražite te različite vrste.

Kad se poluga pomakne, obično možete čuti jasno određeni klik kojim dolazi u dodir s elektromagnetom.

> 💁 Relej se može ožičiti tako da uspostavljanje veze zapravo prekine napajanje releja i isključi ga, što zatim ponovno šalje napajanje releju i uključuje ga, i tako dalje. Zbog toga relej klikće iznimno brzo i zuji. Tako su radila neka od prvih zvona na električnim kućnim zvoncima.

### Napajanje releja

Elektromagnetu nije potrebno mnogo energije da bi se aktivirao i povukao polugu; njime se može upravljati izlazom od 3,3 V ili 5 V iz IoT razvojnog kompleta. Izlazni strujni krug može provoditi mnogo veću snagu, ovisno o releju, uključujući mrežni napon ili čak još veće razine snage za industrijsku upotrebu. Tako IoT razvojni komplet može upravljati sustavom za navodnjavanje, od male pumpe za jednu biljku do golemog industrijskog sustava za cijelu komercijalnu farmu.

![Grove relej s oznakama upravljačkog strujnog kruga, izlaznog strujnog kruga i releja](../../../../../translated_images/hr/grove-relay-labelled.293e068f5c3c2a19.webp)

Na gornjoj je slici prikazan Grove relej. Upravljački strujni krug povezuje se s IoT uređajem i uključuje ili isključuje relej pomoću napona od 3,3 V ili 5 V. Izlazni strujni krug ima dva priključka; bilo koji od njih može biti priključak napajanja ili uzemljenja. Izlazni strujni krug može podnijeti do 250 V pri 10 A, što je dovoljno za niz uređaja koji se napajaju iz električne mreže. Dostupni su i releji koji mogu podnijeti još veće razine snage.

![Pumpa spojena preko releja](../../../../../translated_images/hr/pump-wired-to-relay.66c5cfc0d8918990.webp)

Na gornjoj je slici pumpa napajana preko releja. Crvena žica povezuje priključak +5 V USB izvora napajanja s jednim priključkom izlaznog strujnog kruga releja, a druga crvena žica povezuje drugi priključak izlaznog strujnog kruga s pumpom. Crna žica povezuje pumpu s uzemljenjem USB izvora napajanja. Kad se relej uključi, zatvara strujni krug, šalje 5 V pumpi i uključuje je.

## Upravljanje relejem

Relejem možete upravljati sa svojeg IoT razvojnog kompleta.

### Zadatak – upravljanje relejem

Slijedite odgovarajući vodič za upravljanje relejem pomoću IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Računalo s jednom pločom – Raspberry Pi](pi-relay.md)
* [Računalo s jednom pločom – virtualni uređaj](virtual-device-relay.md)

## Upravljanje biljkom putem MQTT-a

Dosad ste relejem upravljali izravno s pomoću IoT uređaja, na temelju jednog očitanja vlažnosti tla. U komercijalnom sustavu za navodnjavanje upravljačka bi logika bila centralizirana, pa bi mogla donositi odluke o zalijevanju na temelju podataka s više senzora i omogućiti promjenu konfiguracije na jednom mjestu. Da biste to simulirali, relejem možete upravljati putem MQTT-a.

### Zadatak – upravljanje relejem putem MQTT-a

1. Dodajte odgovarajuće MQTT biblioteke/pip pakete i kôd u svoj `soil-moisture-sensor` projekt za povezivanje s MQTT-om. ID klijenta nazovite `soilmoisturesensor_client` svojim ID-jem kao prefiksom.

    > ⚠️ Ako je potrebno, pogledajte [upute za povezivanje s MQTT-om u projektu 1, lekciji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Dodajte odgovarajući kôd uređaja za slanje telemetrije s postavkama vlažnosti tla. Svojstvo u poruci telemetrije nazovite `soil_moisture`.

    > ⚠️ Ako je potrebno, pogledajte [upute za slanje telemetrije putem MQTT-a u projektu 1, lekciji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Izradite lokalni kôd poslužitelja za pretplatu na telemetriju i slanje naredbe za upravljanje relejem u mapu nazvanu `soil-moisture-sensor-server`. Nazovite svojstvo u poruci naredbe `relay_on`, a ID klijenta postavite na `soilmoisturesensor_server` svoj ID kao prefiks. Zadržite istu strukturu kao u kôdu poslužitelja koji ste napisali za projekt 1, lekciju 4 jer ćete taj kôd kasnije u ovoj lekciji nadograditi.

    > ⚠️ Ako je potrebno, pogledajte [upute za slanje telemetrije putem MQTT-a](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) i [slanje naredbi putem MQTT-a](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) u projektu 1, lekciji 4.

1. Dodajte odgovarajući kôd uređaja za upravljanje relejem pomoću primljenih naredbi, koristeći `relay_on` svojstvo iz poruke. Pošaljite vrijednost true ako je `relay_on` veći od `soil_moisture` 450; u suprotnom pošaljite vrijednost false, kao i u logici koju ste ranije dodali za IoT uređaj.

    > ⚠️ Ako je potrebno, pogledajte [upute za reagiranje na naredbe primljene putem MQTT-a u projektu 1, lekciji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Ovaj kôd možete pronaći u mapi [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Provjerite radi li kôd na vašem uređaju i lokalnom poslužitelju te ga isprobajte mijenjanjem razine vlažnosti tla. To možete učiniti promjenom vrijednosti koje šalje virtualni senzor ili promjenom vlažnosti tla dodavanjem vode ili vađenjem senzora iz tla.

## Vremensko usklađivanje senzora i aktuatora

U trećoj ste lekciji izradili noćno svjetlo – LED-icu koja se uključuje čim svjetlosni senzor otkrije nisku razinu svjetlosti. Svjetlosni senzor odmah je otkrivao promjenu razine svjetlosti, a uređaj je mogao brzo reagirati; ograničavalo ga je samo trajanje odgode u funkciji `loop` ili u petlji `while True:` . Kao razvojni inženjer za IoT ne možete se uvijek osloniti na tako brz povratni ciklus.

### Vremensko usklađivanje za vlažnost tla

Ako ste prethodnu lekciju o vlažnosti tla radili pomoću fizičkog senzora, primijetili ste da je trebalo nekoliko sekundi da očitanje vlažnosti tla padne nakon što ste zalili biljku. Razlog nije sporost senzora, nego to što je potrebno vrijeme da voda prožme tlo.

> 💁 Ako ste zalili biljku preblizu senzoru, možda ste primijetili da očitanje brzo padne, a zatim ponovno poraste – to uzrokuje voda u blizini senzora koja se širi ostatkom tla i smanjuje vlažnost tla uz senzor.

![Očitanje vlažnosti tla od 658 ne mijenja se tijekom zalijevanja; pada na 320 tek nakon što voda prožme tlo](../../../../../translated_images/hr/soil-moisture-travel.a0e31af222cf1438.webp)

Na gornjem dijagramu očitanje vlažnosti tla iznosi 658. Biljka se zalijeva, no očitanje se ne mijenja odmah jer voda još nije stigla do senzora. Zalijevanje može završiti i prije nego što voda stigne do senzora i vrijednost se smanji kako bi odražavala novu razinu vlažnosti.

Kad biste pisali kôd za upravljanje sustavom za navodnjavanje putem releja na temelju razine vlažnosti tla, morali biste uzeti u obzir to kašnjenje i dodati pametnije vremensko usklađivanje u svoj IoT uređaj.

✅ Zastanite na trenutak i razmislite kako biste to mogli učiniti.

### Upravljanje vremenskim usklađivanjem senzora i aktuatora

Zamislite da ste dobili zadatak izraditi sustav za navodnjavanje farme. Utvrđeno je da idealna razina vlažnosti tla za uzgajane biljke, ovisno o vrsti tla, odgovara analognom očitanju napona od 400 do 450.

Uređaj biste mogli programirati kao noćno svjetlo: dok senzor očitava vrijednost veću od 450, uključuje relej koji pokreće pumpu. Problem je u tome što vodi treba neko vrijeme da iz pumpe prođe kroz tlo i stigne do senzora. Senzor će zaustaviti dovod vode kad otkrije vrijednost 450, ali će očitanje nastaviti padati dok voda koju je pumpa ispumpala upija u tlo. Rezultat je rasipanje vode i opasnost od oštećenja korijena.

✅ Zapamtite – previše vode biljkama može biti jednako štetno kao i premalo, a pritom se rasipa dragocjen resurs.

Bolje je rješenje razumjeti da postoji odgoda između uključivanja aktuatora i promjene svojstva koje senzor očitava. To znači da senzor treba pričekati prije ponovnog mjerenja vrijednosti, ali i da se aktuator mora isključiti neko vrijeme prije sljedećeg mjerenja senzorom.

Koliko dugo relej treba biti uključen svaki put? Bolje je biti oprezan i uključiti relej samo nakratko, zatim pričekati da voda prodre kroz tlo, pa ponovno provjeriti razinu vlage. Uostalom, uvijek ga možete ponovno uključiti kako biste dodali još vode, ali vodu ne možete ukloniti iz tla.

> 💁 Ovakvo vremensko upravljanje vrlo je specifično za IoT uređaj koji izrađujete, svojstvo koje mjerite te korištene senzore i aktuatore.

![Biljka jagode spojena na vodu putem pumpe, pri čemu je pumpa spojena na relej. Relej i senzor vlažnosti tla u biljci spojeni su na Raspberry Pi](../../../../../translated_images/hr/strawberry-with-pump.b410fc72ac6aabad.webp)

Primjerice, imam biljku jagode sa senzorom vlažnosti tla i pumpom kojom upravlja relej. Primijetio sam da nakon dodavanja vode treba oko 20 sekundi da se očitanje vlažnosti tla stabilizira. To znači da moram isključiti relej i pričekati 20 sekundi prije provjere razine vlage. Radije bih dodao premalo vode nego previše — pumpu uvijek mogu ponovno uključiti, ali vodu ne mogu ukloniti iz biljke.

![Korak 1: izmjerite vrijednost. Korak 2: dodajte vodu. Korak 3: pričekajte da voda prodre kroz tlo. Korak 4: ponovno izmjerite vrijednost](../../../../../translated_images/hr/soil-moisture-delay.865f3fae206db01d.webp)

To znači da bi najbolji postupak bio ciklus zalijevanja otprilike ovakav:

* Uključite pumpu na 5 sekundi
* Pričekajte 20 sekundi
* Provjerite vlažnost tla
* Ako je razina i dalje viša od potrebne, ponovite prethodne korake

Pet sekundi može biti predugo za pumpu, osobito ako je razina vlage tek neznatno viša od potrebne. Najbolji način da utvrdite koje vrijeme upotrijebiti jest isprobati ga, a zatim ga prilagoditi na temelju podataka senzora uz stalnu povratnu spregu. Tako možete postići i preciznije vremensko upravljanje, primjerice uključivati pumpu na 1 s za svakih 100 jedinica iznad potrebne vlažnosti tla, umjesto da uvijek koristite fiksnih 5 sekundi.

✅ Istražite: Postoje li još neka vremenska ograničenja? Može li se biljka zalijevati kad god je vlažnost tla preniska ili postoje određena doba dana koja su pogodna ili nepogodna za zalijevanje biljaka?

> 💁 Pri upravljanju automatiziranim sustavima za zalijevanje biljaka na otvorenom mogu se uzeti u obzir i vremenske prognoze. Ako se očekuje kiša, zalijevanje se može odgoditi dok kiša ne prestane. Tada bi tlo moglo biti dovoljno vlažno pa ga neće trebati zalijevati, što je mnogo učinkovitije nego trošiti vodu zalijevanjem neposredno prije kiše.

## Dodajte vremensko upravljanje poslužitelju za upravljanje biljkom

Kôd poslužitelja može se izmijeniti tako da se doda vremensko upravljanje ciklusom zalijevanja i pričekaju promjene razine vlažnosti tla. Logika poslužitelja za upravljanje vremenom rada releja jest sljedeća:

1. Primljena je telemetrijska poruka
1. Provjerite razinu vlažnosti tla
1. Ako je u redu, ne činite ništa. Ako je očitanje previsoko (što znači da je vlažnost tla preniska) zatim:
    1. Pošaljite naredbu za uključivanje releja
    1. Pričekajte 5 sekundi
    1. Pošaljite naredbu za isključivanje releja
    1. Pričekajte 20 sekundi da se razina vlažnosti tla stabilizira

Ciklus zalijevanja, od primanja telemetrijske poruke do spremnosti za ponovnu obradu razine vlažnosti tla, traje oko 25 sekundi. Razine vlažnosti tla šaljemo svakih 10 sekundi, pa dolazi do preklapanja: poruka se prima dok poslužitelj čeka da se razina vlažnosti tla stabilizira, što bi moglo pokrenuti još jedan ciklus zalijevanja.

Postoje dva načina da se to izbjegne:

* Promijenite kôd IoT uređaja tako da telemetriju šalje samo jednom u minuti. Tako će ciklus zalijevanja završiti prije slanja sljedeće poruke.
* Odjavite se od telemetrije tijekom ciklusa zalijevanja

Prva opcija nije uvijek dobro rješenje za velika gospodarstva. Poljoprivrednik bi možda želio zabilježiti razine vlažnosti tla dok se ono zalijeva, primjerice kako bi kasnije analizirao protok vode u različitim dijelovima gospodarstva i preciznije usmjerio zalijevanje. Druga je opcija bolja — kôd jednostavno zanemaruje telemetriju kad je ne može iskoristiti, ali telemetrija je i dalje dostupna drugim uslugama koje su možda pretplaćene na nju.

> 💁 IoT podatke ne šalje samo jedan uređaj samo jednoj usluzi. Umjesto toga, mnogo uređaja može slati podatke brokeru, a mnogo usluga može ih preuzimati s brokera. Primjerice, jedna usluga može primati podatke o vlažnosti tla i pohranjivati ih u bazu podataka za kasniju analizu. Druga usluga može primati istu telemetriju kako bi upravljala sustavom za navodnjavanje.

### Zadatak — dodajte vremensko upravljanje poslužitelju za upravljanje biljkom

Ažurirajte kôd poslužitelja tako da relej radi 5 sekundi, a zatim pričekajte 20 sekundi.

1. Otvorite `soil-moisture-sensor-server` mapu u VS Codeu ako već nije otvorena. Provjerite je li virtualno okruženje aktivirano.

1. Otvorite `app.py` datoteku

1. Dodajte sljedeći kôd u `app.py` datoteku, ispod postojećih uvoza:

    ```python
    import threading
    ```

    Ova naredba uvozi `threading` iz biblioteka Pythona; threading omogućuje Pythonu da izvršava drugi kôd dok čeka.

1. Dodajte sljedeći kôd prije `handle_telemetry` funkcije koja obrađuje telemetrijske poruke primljene u kôdu poslužitelja:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Ovim se određuje koliko dugo će relej raditi (`water_time`), kao i koliko će se dugo nakon toga čekati prije provjere vlažnosti tla (`wait_time`).

1. Ispod tog kôda dodajte sljedeće:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Ovaj kôd definira funkciju pod nazivom `send_relay_command` koja putem MQTT-a šalje naredbu za upravljanje relejem. Telemetrija se izrađuje kao rječnik, a zatim pretvara u JSON niz. Vrijednost proslijeđena funkciji `state` određuje treba li relej biti uključen ili isključen.

1. Nakon funkcije `send_relay_code` dodajte sljedeći kôd:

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

    Ovim se definira funkcija za upravljanje relejem na temelju potrebnog vremenskog rasporeda. Najprije se odjavljuje od telemetrije kako se poruke o vlažnosti tla ne bi obrađivale tijekom zalijevanja. Zatim šalje naredbu za uključivanje releja. Nakon toga čeka `water_time` prije slanja naredbe za isključivanje releja. Naposljetku čeka da se razina vlažnosti tla stabilizira `wait_time` sekundi. Zatim se ponovno pretplaćuje na telemetriju.

1. Promijenite funkciju `handle_telemetry` na sljedeću:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Ovaj kôd provjerava razinu vlažnosti tla. Ako je veća od 450, tlo treba zaliti pa poziva funkciju `control_relay` . Ta se funkcija izvršava u zasebnoj dretvi, u pozadini.

1. Provjerite radi li vaš IoT uređaj, a zatim pokrenite ovaj kôd. Promijenite razinu vlažnosti tla i promatrajte što se događa s relejem — trebao bi se uključiti na 5 sekundi, a zatim ostati isključen najmanje 20 sekundi i ponovno se uključiti samo ako razina vlažnosti tla nije dovoljna.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Dobar način za testiranje simuliranog sustava za navodnjavanje jest upotrijebiti suho tlo, a zatim ručno ulijevati vodu dok je relej uključen i prestati kad se relej isključi.

> 💁 Ovaj kôd možete pronaći u mapi [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Ako želite upotrijebiti pumpu za izradu pravog sustava za navodnjavanje, možete upotrijebiti [pumpu za vodu od 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) s [USB napajanjem s priključnim terminalom](https://www.adafruit.com/product/3628). Provjerite je li napajanje pumpe spojeno preko releja.

---

## 🚀 Izazov

Možete li se sjetiti nekih drugih IoT uređaja ili električnih uređaja koji imaju sličan problem — treba im neko vrijeme da rezultati djelovanja aktuatora dopru do senzora? Vjerojatno ih imate nekoliko kod kuće ili u školi.

* Koja svojstva mjere?
* Koliko je vremena potrebno da se svojstvo promijeni nakon uporabe aktuatora?
* Je li u redu da se svojstvo promijeni iznad potrebne vrijednosti?
* Kako se po potrebi može vratiti na potrebnu vrijednost?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Pregled i samostalno učenje

* Pročitajte više o relejima, uključujući njihovu povijesnu upotrebu u telefonskim centralama, na [stranici Wikipedije o relejima](https://wikipedia.org/wiki/Relay).

## Zadatak

[Izradite učinkovitiji ciklus zalijevanja](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->