# Povežite uređaj s internetom

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-4.7344e074ea68fa54.webp)

> Sketchnote je izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za prikaz veće verzije.

Ova je lekcija održana u sklopu serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) tvrtke [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je održana u obliku dvaju videozapisa – jednosatne lekcije i jednosatnog termina za pitanja i odgovore, tijekom kojeg se detaljnije obrađuju dijelovi lekcije i odgovara na pitanja.

[![Lekcija 4: Povežite uređaj s internetom](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekcija 4: Povežite uređaj s internetom – termin za pitanja i odgovore](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknite slike iznad da biste pogledali videozapise

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Uvod

Slovo **I** u IoT-u označava **Internet** – povezivost s oblakom i usluge koje omogućuju brojne značajke IoT uređaja, od prikupljanja mjerenja sa senzora povezanih s uređajem do slanja poruka za upravljanje aktuatorima. IoT uređaji obično se povezuju s jednom IoT uslugom u oblaku putem standardnog komunikacijskog protokola, a ta je usluga povezana s ostatkom vaše IoT aplikacije – od usluga umjetne inteligencije za donošenje pametnih odluka na temelju vaših podataka do web-aplikacija za upravljanje ili izvješćivanje.

> 🎓 Podaci prikupljeni senzorima i poslani u oblak nazivaju se telemetrijom.

IoT uređaji mogu primati poruke iz oblaka. Poruke često sadrže naredbe – odnosno upute za izvršavanje neke radnje, bilo izravno (primjerice ponovno pokretanje ili ažuriranje firmvera), bilo pomoću aktuatora (primjerice uključivanjem svjetla).

U ovoj ćete lekciji upoznati neke komunikacijske protokole koje IoT uređaji mogu upotrebljavati za povezivanje s oblakom te vrste podataka koje mogu slati ili primati. Također ćete ih praktično isprobati: dodat ćete internetsko upravljanje noćnom svjetlu i premjestiti logiku upravljanja LED-icom u „poslužiteljski” kod koji se izvršava lokalno.

U ovoj ćemo lekciji obraditi:

* [Komunikacijske protokole](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetriju](#telemetry)
* [Naredbe](#commands)

## Komunikacijski protokoli

IoT uređaji za komunikaciju s internetom upotrebljavaju razne popularne komunikacijske protokole. Najpopularniji se temelje na modelu objavljivanja/i pretplate na poruke putem neke vrste posrednika. IoT uređaji povezuju se s posrednikom, objavljuju telemetrijske podatke i pretplaćuju se na naredbe. Usluge u oblaku također se povezuju s posrednikom te se pretplaćuju na sve telemetrijske poruke i objavljuju naredbe namijenjene određenim uređajima ili skupinama uređaja.

![IoT uređaji povezuju se s posrednikom, objavljuju telemetrijske podatke i pretplaćuju se na naredbe. Usluge u oblaku povezuju se s posrednikom, pretplaćuju se na sve telemetrijske podatke i šalju naredbe određenim uređajima.](../../../../../translated_images/hr/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT je najpopularniji komunikacijski protokol za IoT uređaje i obrađuje se u ovoj lekciji. Ostali protokoli uključuju AMQP i HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) lagani je protokol za razmjenu poruka otvorenog standarda kojim se poruke mogu slati između uređaja. Osmišljen je 1999. za nadzor naftovoda, a IBM ga je 15 godina poslije objavio kao otvoreni standard.

MQTT ima jednog posrednika i više klijenata. Svi se klijenti povezuju s posrednikom, a posrednik usmjerava poruke odgovarajućim klijentima. Poruke se usmjeravaju prema imenovanim temama, umjesto da se šalju izravno pojedinom klijentu. Klijent može objavljivati poruke na neku temu, a svi klijenti pretplaćeni na tu temu primit će poruku.

![IoT uređaj objavljuje telemetrijske podatke na temi /telemetrije, a usluga u oblaku pretplaćena je na tu temu](../../../../../translated_images/hr/mqtt.cbf7f21d9adc3e17.webp)

✅ Istražite. Ako imate mnogo IoT uređaja, kako možete osigurati da vaš MQTT posrednik može obraditi sve poruke?

### Povežite IoT uređaj s MQTT-om

Prvi korak u dodavanju internetskog upravljanja noćnom svjetlu jest povezivanje s MQTT posrednikom.

#### Zadatak

Povežite uređaj s MQTT posrednikom.

U ovom ćete dijelu lekcije povezati svoje IoT noćno svjetlo s internetom kako biste njime mogli upravljati na daljinu. Kasnije u lekciji vaš će IoT uređaj putem MQTT-a poslati telemetrijsku poruku s razinom osvjetljenja javnom MQTT posredniku. Tu će poruku preuzeti poslužiteljski kod koji ćete napisati. Taj će kod provjeriti razinu osvjetljenja i poslati naredbu natrag uređaju s uputom da uključi ili isključi LED-icu.

Primjer primjene u stvarnom svijetu mogao bi biti prikupljanje podataka s više svjetlosnih senzora prije donošenja odluke o uključivanju svjetala na lokaciji s mnogo svjetala, primjerice na stadionu. Tako bi se spriječilo uključivanje svjetala ako je oblak ili ptica zaklonila samo jedan senzor, dok su ostali senzori zabilježili dovoljno svjetla.

✅ U kojim bi još situacijama trebalo procijeniti podatke s više senzora prije slanja naredbi?

Umjesto da se u sklopu ovog zadatka bavite složenim postavljanjem MQTT posrednika, možete upotrijebiti javni testni poslužitelj koji pokreće [Eclipse Mosquitto](https://www.mosquitto.org), MQTT posrednik otvorenog koda. Taj je testni posrednik javno dostupan na adresi [test.mosquitto.org](https://test.mosquitto.org)i ne zahtijeva otvaranje računa, pa je izvrstan alat za testiranje MQTT klijenata i poslužitelja.

> 💁 Ovaj je testni posrednik javan i nije zaštićen. Svatko može slušati ono što objavljujete, stoga ga nemojte upotrebljavati za podatke koji moraju ostati privatni

![Dijagram tijeka zadatka koji prikazuje očitavanje i provjeru razine osvjetljenja te upravljanje LED-icom](../../../../../translated_images/hr/assignment-1-internet-flow.3256feab5f052fd2.webp)

U nastavku odaberite odgovarajući postupak za povezivanje uređaja s MQTT posrednikom:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Jednoplčano računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-mqtt.md)

### Detaljnije o MQTT-u

Teme mogu biti hijerarhijski organizirane, a klijenti se mogu pretplatiti na različite razine hijerarhije pomoću zamjenskih znakova. Primjerice, poruke telemetrijskih podataka o temperaturi možete slati na `/telemetry/temperature` temu, a poruke o vlažnosti na `/telemetry/humidity` temu, a zatim se u aplikaciji u oblaku pretplatiti na `/telemetry/*` temu kako biste primali poruke telemetrijskih podataka o temperaturi i vlažnosti.

Poruke se mogu slati uz određenu razinu kvalitete usluge (QoS), koja određuje jamstvo primitka poruke.

* Najviše jednom – poruka se šalje samo jednom, a klijent i posrednik ne poduzimaju dodatne korake za potvrdu isporuke (slanje bez potvrde).
* Najmanje jednom – pošiljatelj više puta ponovno šalje poruku dok ne primi potvrdu (potvrđena isporuka).
* Točno jednom – pošiljatelj i primatelj provode dvorazinsko rukovanje kako bi se osiguralo primanje samo jedne kopije poruke (zajamčena isporuka).

✅ U kojim bi situacijama bila potrebna poruka sa zajamčenom isporukom, a ne poruka koja se šalje bez potvrde?

Iako naziv sadrži izraz Message Queueing (odnosno početna slova u MQTT-u), protokol zapravo ne podržava redove čekanja poruka. To znači da klijent koji se odspoji pa ponovno poveže neće primiti poruke poslane tijekom prekida veze, osim poruka čiju je obradu već započeo upotrebljavajući postupak QoS. Porukama se može postaviti oznaka zadržavanja. Ako je postavljena, MQTT posrednik pohranit će posljednju poruku poslanu na temu s tom oznakom i poslati je svim klijentima koji se naknadno pretplate na tu temu. Tako će klijenti uvijek dobiti najnoviju poruku.

MQTT podržava i funkciju održavanja veze, koja provjerava je li veza i dalje aktivna tijekom duljih razdoblja bez poruka.

> 🦟 [Mosquitto organizacije Eclipse Foundation](https://mosquitto.org) nudi besplatan MQTT posrednik koji možete sami pokrenuti za eksperimentiranje s MQTT-om, kao i javni MQTT posrednik za testiranje koda, dostupan na adresi [test.mosquitto.org](https://test.mosquitto.org).

MQTT veze mogu biti javne i otvorene ili šifrirane i zaštićene korisničkim imenima i lozinkama ili certifikatima.

> 💁 MQTT komunicira putem TCP-a/IP-a, istog osnovnog mrežnog protokola kao HTTP, ali na drugom priključku. MQTT možete upotrebljavati i preko web-socket veza za komunikaciju s web-aplikacijama koje se izvode u pregledniku ili u situacijama kada vatrozidi ili druga mrežna pravila blokiraju standardne MQTT veze.

## Telemetrija

Riječ telemetrija potječe od grčkih korijena koji znače daljinsko mjerenje. Telemetrija je prikupljanje podataka sa senzora i njihovo slanje u oblak.

> 💁 Jedan od najranijih telemetrijskih uređaja izumljen je u Francuskoj 1874. i slao je podatke o vremenu i dubini snijega s Mont Blanca u Pariz u stvarnom vremenu. Upotrebljavao je fizičke žice jer bežične tehnologije tada nisu bile dostupne.

Vratimo se primjeru pametnog termostata iz 1. lekcije.

![Termostat povezan s internetom koji upotrebljava više sobnih senzora](../../../../../translated_images/hr/telemetry.21e5d8b97649d2eb.webp)

Termostat ima senzore temperature za prikupljanje telemetrijskih podataka. Najvjerojatnije ima jedan ugrađeni senzor temperature, a možda se bežičnim protokolom kao što je [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

mogao povezati s više vanjskih senzora temperature. Primjer telemetrijskih podataka koje bi slao:

| Naziv | Vrijednost | Opis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperatura koju je izmjerio ugrađeni senzor temperature termostata |
| `livingroom_temperature` | 19 °C | Temperatura koju je izmjerio udaljeni senzor temperature nazvan `livingroom` radi označavanja prostorije u kojoj se nalazi |
| `bedroom_temperature` | 21 °C | Temperatura koju je izmjerio udaljeni senzor temperature nazvan `bedroom` radi označavanja prostorije u kojoj se nalazi |

Usluga u oblaku zatim može upotrijebiti te telemetrijske podatke za donošenje odluka o tome koje naredbe poslati radi upravljanja grijanjem.

### Slanje telemetrijskih podataka s IoT uređaja

Sljedeći korak u dodavanju internetskog upravljanja noćnom svjetlu jest slanje telemetrijskih podataka o razini osvjetljenja MQTT posredniku na temu telemetrije.

#### Zadatak – slanje telemetrijskih podataka s IoT uređaja

Pošaljite telemetrijske podatke o razini osvjetljenja MQTT posredniku.

Podaci se šalju kodirani u JSON-u – kratici za JavaScript Object Notation, standardu za kodiranje podataka u tekstualnom obliku pomoću parova/ključ–vrijednost.

✅ Ako se još niste susreli s JSON-om, više o njemu možete saznati u dokumentaciji [JSON.org](https://www.json.org/).

U nastavku odaberite odgovarajući postupak za slanje telemetrijskih podataka s uređaja MQTT posredniku:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Jednoplčano računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-telemetry.md)

### Primanje telemetrijskih podataka s MQTT posrednika

Slanje telemetrijskih podataka nema smisla ako ih nitko ne sluša. Netko mora slušati telemetrijske podatke o razini osvjetljenja kako bi ih obradio. Takva vrsta „poslužiteljskog” koda obično se postavlja u uslugu u oblaku kao dio veće IoT aplikacije, no ovdje ćete ga pokrenuti lokalno na računalu (ili na svojem Pi uređaju ako ondje izravno pišete kod). Poslužiteljski kod čini Python aplikacija koja putem MQTT-a sluša telemetrijske poruke s podacima o razini osvjetljenja. Kasnije u ovoj lekciji proširit ćete je tako da odgovara porukom s naredbom za uključivanje ili isključivanje LED-ice.

✅ Istražite: Što se događa s MQTT porukama ako ih nitko ne sluša?

#### Instalacija Pythona i VS Codea

Ako Python i VS Code nisu instalirani na vašem računalu, morat ćete instalirati oboje da biste mogli pisati poslužiteljski kod. Ako upotrebljavate virtualni IoT uređaj ili radite na Raspberry Pi uređaju, ovaj korak možete preskočiti jer bi sve već trebalo biti instalirano i konfigurirano.

##### Zadatak – instalacija Pythona i VS Codea

Instalirajte Python i VS Code.

1. Instalirajte Python. Upute za instalaciju najnovije verzije Pythona potražite na stranici [za preuzimanje Pythona](https://www.python.org/downloads/) .

1. Instalirajte Visual Studio Code (VS Code). To je uređivač koji ćete upotrebljavati za pisanje koda virtualnog uređaja u Pythonu. Upute za instalaciju VS Codea potražite u [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Ako vam više odgovara neki drugi alat, slobodno upotrijebite bilo koje Pythonovo razvojno okruženje ili uređivač za ove lekcije, no upute u lekcijama temeljit će se na upotrebi VS Codea.

1. Instalirajte proširenje Pylance za VS Code. To je proširenje za VS Code koje pruža podršku za programski jezik Python. Upute za instalaciju ovog proširenja u VS Codeu potražite u [dokumentaciji za proširenje Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Konfiguracija Pythonova virtualnog okruženja

Jedna je od moćnih značajki Pythona mogućnost instaliranja [pip paketa](https://pypi.org) – paketa koda koje su napisali drugi i objavili na internetu. Pip paket možete instalirati na računalo jednom naredbom, a zatim ga upotrebljavati u svojem kodu. Upotrijebit ćete pip za instalaciju paketa za komunikaciju putem MQTT-a.

Prema zadanim postavkama, kada instalirate paket, dostupan je svugdje na računalu, što može dovesti do problema s verzijama paketa – primjerice, jedna aplikacija može ovisiti o jednoj verziji paketa koja prestane raditi nakon što instalirate novu verziju za drugu aplikaciju. Da biste zaobišli taj problem, možete upotrijebiti [virtualno okruženje za Python](https://docs.python.org/3/library/venv.html), odnosno kopiju Pythona u zasebnoj mapi. Kada instalirate pip pakete, instaliraju se samo u tu mapu.

##### Zadatak – konfiguriranje virtualnog okruženja za Python

Konfigurirajte virtualno okruženje za Python i instalirajte MQTT pip pakete.

1. U terminalu ili naredbenom retku pokrenite sljedeću naredbu na željenom mjestu kako biste stvorili novu mapu i prešli u nju:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Zatim pokrenite sljedeću naredbu da biste stvorili virtualno okruženje u mapi `.venv` mapa

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Morate izričito pozvati `python3` kako biste stvorili virtualno okruženje, za slučaj da je uz Python 3 instaliran i Python 2 (najnoviju verziju). Ako imate instaliran Python 2, poziv `python` upotrijebit će Python 2 umjesto Pythona 3

1. Aktivirajte virtualno okruženje:

    * U sustavu Windows:
        * Ako upotrebljavate naredbeni redak ili naredbeni redak u sklopu Windows Terminala, pokrenite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ako upotrebljavate PowerShell, pokrenite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * U sustavu macOS ili Linux pokrenite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te naredbe treba pokrenuti na istom mjestu na kojem ste pokrenuli naredbu za stvaranje virtualnog okruženja. Nikada nećete morati prijeći u mapu `.venv` , već biste uvijek trebali pokrenuti naredbu za aktivaciju te sve naredbe za instaliranje paketa ili pokretanje koda iz mape u kojoj ste stvorili virtualno okruženje.

1. Nakon aktivacije virtualnog okruženja, zadana naredba `python` pokrenut će verziju Pythona koja je upotrijebljena za stvaranje virtualnog okruženja. Pokrenite sljedeću naredbu da biste saznali verziju:

    ```sh
    python --version
    ```

    Ispis će biti sličan sljedećem:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Upotrebljavajte trenutačno podržanu verziju Pythona. Paho-MQTT 2 zahtijeva Python 3.7 ili noviji. Ako je vaša verzija Pythona prestara, instalirajte podržanu verziju i ponovno stvorite ovo virtualno okruženje.

1. Pokrenite sljedeće naredbe da biste instalirali pip paket za [Paho-MQTT](https://pypi.org/project/paho-mqtt/), popularnu MQTT biblioteku.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ovaj pip paket instalirat će se samo u virtualno okruženje i neće biti dostupan izvan njega.

#### Pisanje koda poslužitelja

Sada možete napisati kod poslužitelja u Pythonu.

##### Zadatak – pisanje koda poslužitelja

Napišite kod poslužitelja.

1. U terminalu ili naredbenom retku, unutar virtualnog okruženja, pokrenite sljedeću naredbu da biste stvorili Python datoteku naziva `app.py`:

    * U sustavu Windows pokrenite:

        ```cmd
        type nul > app.py
        ```

    * U sustavu macOS ili Linux pokrenite:

        ```cmd
        touch app.py
        ```

1. Otvorite trenutačnu mapu u VS Codeu:

    ```sh
    code .
    ```

1. Kada se VS Code pokrene, aktivirat će virtualno okruženje za Python. To će biti prikazano na donjoj traci stanja:

    ![VS Code s prikazanim odabranim virtualnim okruženjem](../../../../../translated_images/hr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ako je terminal u VS Codeu već pokrenut pri pokretanju VS Codea, u njemu neće biti aktivirano virtualno okruženje. Najjednostavnije je zatvoriti terminal pomoću gumba **Prekini aktivnu instancu terminala** :

    ![Gumb Prekini aktivnu instancu terminala u VS Codeu](../../../../../translated_images/hr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Pokrenite novi terminal u VS Codeu tako da odaberete *Terminal –> Novi terminal ili pritisnete `` CTRL+` ``. Novi terminal učitat će virtualno okruženje, a poziv za aktivaciju prikazat će se u terminalu. Naziv virtualnog okruženja (`.venv`) bit će prikazan i u upitu:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otvorite datoteku `app.py` u pregledniku VS Codea i dodajte sljedeći kod:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Zamijenite `<ID>` u retku 6 jedinstvenim ID-jem koji ste upotrijebili pri stvaranju koda uređaja.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. U terminalu VS Codea pokrenite sljedeću naredbu da biste pokrenuli Python aplikaciju:

    ```sh
    python app.py
    ```

    Aplikacija će početi slušati poruke s IoT uređaja.

1. Provjerite je li uređaj pokrenut i šalje li telemetrijske poruke. Promijenite razine osvjetljenja koje prepoznaje vaš fizički ili virtualni uređaj. Primljene poruke ispisat će se u terminalu.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Datoteka app.py u virtualnom okruženju nightlight mora biti pokrenuta da bi datoteka app.py u virtualnom okruženju nightlight-server mogla primati poslane poruke.

> 💁 Ovaj kod možete pronaći u mapi [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Koliko često treba slati telemetriju?

Jedno je važno pitanje kod telemetrije koliko često mjeriti i slati podatke. Odgovor je: ovisi. Ako često mjerite, možete brže reagirati na promjene mjerenja, ali trošite više energije i propusnosti, stvarate više podataka te su vam potrebni veći resursi u oblaku za njihovu obradu. Mjerenja trebaju biti dovoljno česta, ali ne pretjerano česta.

Kod termostata je mjerenje svakih nekoliko minuta vjerojatno sasvim dovoljno jer se temperatura ne mijenja često. Ako mjerite samo jednom dnevno, mogli biste grijati kuću zbog noćnih temperatura usred sunčanog dana. S druge strane, ako mjerite svake sekunde, imat ćete tisuće nepotrebnih ponovljenih mjerenja temperature koja će trošiti internetsku brzinu i propusnost korisnika (što je problem za osobe s ograničenim podatkovnim paketima), trošiti više energije, što može biti problem za uređaje na baterije poput udaljenih senzora, te povećati troškove resursa računalstva u oblaku pružatelja usluge za njihovu obradu i pohranu.

Ako nadzirete podatke o stroju u tvornici čiji bi kvar mogao prouzročiti katastrofalnu štetu i milijunske gubitke prihoda, možda će biti potrebno mjeriti nekoliko puta u sekundi. Bolje je trošiti propusnost nego propustiti telemetrijski podatak koji pokazuje da stroj treba zaustaviti i popraviti prije nego što se pokvari.

> 💁 U takvoj situaciji mogli biste razmotriti upotrebu rubnog uređaja za prethodnu obradu telemetrijskih podataka kako biste smanjili ovisnost o internetu.

### Gubitak povezivosti

Internetske veze mogu biti nepouzdane, a prekidi su česti. Što bi IoT uređaj trebao učiniti u takvim okolnostima – izgubiti podatke ili ih pohraniti dok se veza ne uspostavi? Odgovor opet glasi: ovisi.

Kod termostata podatke vjerojatno možete odbaciti čim se obavi novo mjerenje temperature. Sustavu grijanja nije važno što je temperatura prije 20 minuta bila 20,5 °C ako je sada 19 °C; o tome treba li grijanje biti uključeno ili isključeno odlučuje trenutačna temperatura.

Kod strojeva možda ćete htjeti zadržati podatke, osobito ako se upotrebljavaju za pronalaženje trendova. Postoje modeli strojnog učenja koji otkrivaju anomalije u tokovima podataka analizirajući podatke iz određenog vremenskog razdoblja (primjerice posljednjeg sata) i pronalazeći anomalne podatke. To se često upotrebljava za prediktivno održavanje, odnosno traženje naznaka da bi se nešto uskoro moglo pokvariti kako biste to mogli popraviti ili zamijeniti prije nego što se to dogodi. Možda ćete htjeti poslati svaki telemetrijski podatak sa stroja kako bi se mogao obraditi radi otkrivanja anomalija. Kad se IoT uređaj ponovno poveže, poslat će sve telemetrijske podatke nastale tijekom prekida internetske veze.

Dizajneri IoT uređaja trebali bi razmotriti i može li se uređaj upotrebljavati tijekom prekida internetske veze ili gubitka signala zbog lokacije. Pametni termostat trebao bi moći donijeti neke ograničene odluke o upravljanju grijanjem ako zbog prekida ne može slati telemetrijske podatke u oblak.

[![Ovaj Ferrari je postao neupotrebljiv jer ga je netko pokušao nadograditi pod zemljom, gdje nema mobilnog signala](../../../../../translated_images/hr/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Kako bi MQTT mogao podnijeti gubitak povezivosti, kod uređaja i poslužitelja mora biti odgovoran za pouzdanu isporuku poruka, ako je to potrebno. Primjerice, može zahtijevati da se na svaku poslanu poruku odgovori dodatnom porukom na temi za odgovore, a ako odgovora nema, poruke se mogu ručno staviti u red čekanja i poslati kasnije.

## Naredbe

Naredbe su poruke koje se šalju iz oblaka uređaju kako bi mu se zadalo da nešto učini. Najčešće se njima zadaje neki izlaz putem aktuatora, ali mogu biti i upute samom uređaju, primjerice da se ponovno pokrene ili prikupi dodatne telemetrijske podatke i vrati ih kao odgovor na naredbu.

![Termostat povezan s internetom prima naredbu za uključivanje grijanja](../../../../../translated_images/hr/commands.d6c06bbbb3a02cce.webp)

Termostat bi mogao primiti naredbu iz oblaka da uključi grijanje. Ako je oblak na temelju telemetrijskih podataka svih senzora odlučio da grijanje treba biti uključeno, poslat će odgovarajuću naredbu.

### Slanje naredbi posredniku MQTT

Sljedeći je korak za našu noćnu svjetiljku kojom se upravlja putem interneta da kod poslužitelja pošalje naredbu IoT uređaju i upravlja svjetlom na temelju razina osvjetljenja koje uređaj očitava.

1. Otvorite kod poslužitelja u VS Codeu

1. Dodajte sljedeći redak nakon deklaracije `client_telemetry_topic` kako biste odredili temu na koju će se slati naredbe:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Dodajte sljedeći kod na kraj funkcije `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Time se šalje JSON poruka na temu naredbi, a vrijednost `led_on` postavlja se na true ili false, ovisno o tome je li razina osvjetljenja manja od 300. Ako je manja od 300, šalje se true, čime se uređaju nalaže da uključi LED žaruljicu.

1. Pokrenite kod kao i prije

1. Promijenite razine osvjetljenja koje prepoznaje vaš fizički ili virtualni uređaj. Primljene poruke i poslane naredbe ispisat će se u terminalu:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrija i naredbe šalju se na po jednu temu. To znači da će se telemetrija s više uređaja prikazivati na istoj temi telemetrije, a naredbe za više uređaja na istoj temi naredbi. Ako želite poslati naredbu određenom uređaju, možete upotrijebiti više tema s nazivima koji sadržavaju jedinstveni ID uređaja, primjerice `/commands/device1`, `/commands/device2`. Tako uređaj može slušati samo poruke namijenjene njemu.

> 💁 Ovaj kod možete pronaći u mapi [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Obrada naredbi na IoT uređaju

Sada kada se naredbe šalju s poslužitelja, možete dodati kod na IoT uređaj kako bi ih obrađivao i upravljao LED žaruljicom.

Slijedite odgovarajući korak u nastavku da biste slušali naredbe s posrednika MQTT:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Jednobočno računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-commands.md)

Nakon što napišete i pokrenete ovaj kod, isprobajte promjenu razina osvjetljenja. Pratite izlazne podatke na poslužitelju i uređaju te LED žaruljicu dok mijenjate razine osvjetljenja.

### Gubitak povezivosti

Što bi usluga u oblaku trebala učiniti ako mora poslati naredbu IoT uređaju koji je izvan mreže? Odgovor opet glasi: ovisi.

Ako najnovija naredba poništava prethodnu, prethodne se vjerojatno mogu zanemariti. Ako usluga u oblaku pošalje naredbu za uključivanje grijanja, a zatim naredbu za njegovo isključivanje, naredba za uključivanje može se zanemariti i ne mora se ponovno slati.

Ako naredbe treba obraditi redom, primjerice pomaknuti robotsku ruku prema gore, a zatim zatvoriti hvataljku, nakon ponovne uspostave veze treba ih poslati tim redoslijedom.

✅ Kako bi kod uređaja ili poslužitelja mogao osigurati da se naredbe uvijek šalju i obrađuju pravilnim redoslijedom putem MQTT-a, ako je to potrebno?

---

## 🚀 Izazov

U izazovu iz prethodne tri lekcije trebali ste navesti što više IoT uređaja u svom domu, školi ili na radnom mjestu, odlučiti temelje li se na mikrokontrolerima, jednobočnim računalima ili kombinaciji obaju te razmisliti o senzorima i aktuatorima koje upotrebljavaju.

Za te uređaje razmislite o porukama koje bi mogli slati ili primati. Koje telemetrijske podatke šalju? Koje bi poruke ili naredbe mogli primati? Mislite li da su sigurni?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ponavljanje i samostalno učenje

Pročitajte više o MQTT-u na stranici [Wikipedije o MQTT-u](https://wikipedia.org/wiki/MQTT).

Pokušajte sami pokrenuti MQTT broker pomoću [Mosquitto](https://www.mosquitto.org) i povezati se s njim iz koda svojeg IoT uređaja i poslužitelja.

> 💁 Savjet – Mosquitto prema zadanim postavkama ne dopušta anonimne veze (odnosno povezivanje bez korisničkog imena i lozinke), niti dopušta veze izvan računala na kojem je pokrenut.
> To možete riješiti pomoću [`mosquitto.conf` konfiguracijske datoteke](https://www.mosquitto.org/man/mosquitto-conf-5.html) sa sljedećim sadržajem:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Zadatak

[Usporedite MQTT s drugim komunikacijskim protokolima i istaknite razlike](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->