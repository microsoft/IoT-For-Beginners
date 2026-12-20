# Povežite svoj uređaj s internetom

![Sketchnote pregled ove lekcije](../../../../../translated_images/hr/lesson-4.7344e074ea68fa54.webp)

> Sketchnote izradio [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ova lekcija održana je u sklopu [serije Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) iz [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je održana u obliku dvaju videozapisa – jednosatne lekcije i jednosatnog termina za pitanja tijekom kojeg se detaljnije obrađuju dijelovi lekcije i odgovara na pitanja.

[![Lekcija 4: Povežite svoj uređaj s internetom](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekcija 4: Povežite svoj uređaj s internetom – termin za pitanja](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknite slike iznad da biste pogledali videozapise

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Uvod

Slovo **I** u IoT-u označava **Internet** – povezivost s oblakom i usluge koje omogućuju mnoge značajke IoT uređaja, od prikupljanja mjerenja sa senzora povezanih s uređajem do slanja poruka za upravljanje aktuatorima. IoT uređaji obično se povezuju s jednom IoT uslugom u oblaku pomoću standardnog komunikacijskog protokola, a ta je usluga povezana s ostatkom vaše IoT aplikacije – od usluga umjetne inteligencije za donošenje pametnih odluka na temelju vaših podataka do web-aplikacija za upravljanje ili izvještavanje.

> 🎓 Podaci prikupljeni senzorima i poslani u oblak nazivaju se telemetrijom.

IoT uređaji mogu primati poruke iz oblaka. Poruke često sadrže naredbe, odnosno upute za izvođenje neke radnje, bilo interno (primjerice ponovno pokretanje ili ažuriranje firmvera), bilo pomoću aktuatora (primjerice uključivanjem svjetla).

U ovoj ćete lekciji naučiti o nekim komunikacijskim protokolima koje IoT uređaji mogu upotrebljavati za povezivanje s oblakom te o vrstama podataka koje mogu slati ili primati. Isprobat ćete oboje u praksi i dodati internetsko upravljanje svojoj noćnoj svjetiljci, premjestivši logiku upravljanja LED-om u lokalno pokrenuti „poslužiteljski” kod.

U ovoj ćemo lekciji obraditi:

* [Komunikacijski protokoli](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrija](#telemetry)
* [Naredbe](#commands)

## Komunikacijski protokoli

Postoji niz popularnih komunikacijskih protokola kojima se IoT uređaji služe za komunikaciju s internetom. Najpopularniji se temelje na razmjeni poruka prema modelu objavljivanja/pretplate putem neke vrste posrednika. IoT uređaji povezuju se s posrednikom, objavljuju telemetriju i pretplaćuju se na naredbe. Usluge u oblaku također se povezuju s posrednikom, pretplaćuju se na sve telemetrijske poruke i objavljuju naredbe za određene uređaje ili skupine uređaja.

![IoT uređaji povezuju se s posrednikom, objavljuju telemetriju i pretplaćuju se na naredbe. Usluge u oblaku povezuju se s posrednikom, pretplaćuju se na svu telemetriju i šalju naredbe određenim uređajima.](../../../../../translated_images/hr/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT je najpopularniji komunikacijski protokol za IoT uređaje i obrađuje se u ovoj lekciji. Drugi protokoli uključuju AMQP i HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) lagan je protokol za razmjenu poruka otvorenog standarda kojim se poruke mogu slati između uređaja. Osmišljen je 1999. za nadzor naftovoda, a IBM ga je objavio kao otvoreni standard 15 godina poslije.

MQTT ima jednog posrednika i više klijenata. Svi se klijenti povezuju s posrednikom, koji zatim usmjerava poruke odgovarajućim klijentima. Poruke se usmjeravaju pomoću imenovanih tema, a ne šalju izravno pojedinom klijentu. Klijent može objaviti poruku na temu, a svi klijenti pretplaćeni na tu temu primit će je.

![IoT uređaj koji objavljuje telemetriju na /temi telemetrije, a usluga u oblaku pretplaćena je na tu temu](../../../../../translated_images/hr/mqtt.cbf7f21d9adc3e17.webp)

✅ Istražite. Ako imate mnogo IoT uređaja, kako možete osigurati da vaš MQTT posrednik može obraditi sve poruke?

### Povežite svoj IoT uređaj s MQTT-om

Prvi korak u dodavanju internetskog upravljanja noćnoj svjetiljci jest njezino povezivanje s MQTT posrednikom.

#### Zadatak

Povežite svoj uređaj s MQTT posrednikom.

U ovom ćete dijelu lekcije povezati svoju IoT noćnu svjetiljku s internetom kako biste njome mogli upravljati na daljinu. Kasnije u ovoj lekciji vaš će IoT uređaj poslati telemetrijsku poruku o razini osvjetljenja putem MQTT-a javnom MQTT posredniku. Neki poslužiteljski kod koji ćete napisati preuzet će tu poruku, provjeriti razinu osvjetljenja i poslati uređaju povratnu naredbu za uključivanje ili isključivanje LED-a.

Primjer primjene takvog sustava u stvarnom svijetu mogao bi biti prikupljanje podataka s više svjetlosnih senzora prije nego što se odluči uključiti svjetla na mjestu s mnogo svjetala, primjerice na stadionu. Time bi se spriječilo uključivanje svjetala ako je oblacima ili pticom zaklonjen samo jedan senzor, dok ostali senzori bilježe dovoljno svjetla.

✅ U kojim bi još situacijama trebalo procijeniti podatke s više senzora prije slanja naredbi?

Umjesto da se u sklopu ovog zadatka bavite složenim postavljanjem MQTT posrednika, možete upotrijebiti javni testni poslužitelj koji pokreće [Eclipse Mosquitto](https://www.mosquitto.org), MQTT posrednik otvorenog koda. Taj je testni posrednik javno dostupan na adresi [test.mosquitto.org](https://test.mosquitto.org), a za njegovo korištenje nije potrebno otvoriti račun, pa je izvrstan alat za testiranje MQTT klijenata i poslužitelja.

> 💁 Ovaj je testni posrednik javan i nezaštićen. Svatko može prisluškivati ono što objavite, stoga ga ne biste trebali upotrebljavati za podatke koji moraju ostati privatni

![Dijagram toka zadatka prikazuje očitavanje i provjeru razina osvjetljenja te upravljanje LED-om](../../../../../translated_images/hr/assignment-1-internet-flow.3256feab5f052fd2.webp)

Slijedite odgovarajuće upute u nastavku da biste povezali uređaj s MQTT posrednikom:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Jednopalno računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-mqtt.md)

### Detaljnije o MQTT-u

Teme mogu imati hijerarhijsku strukturu, a klijenti se mogu pretplatiti na različite razine hijerarhije pomoću zamjenskih znakova. Primjerice, poruke telemetrije temperature možete slati na temu `/telemetry/temperature` a poruke o vlažnosti na temu `/telemetry/humidity` zatim se u svojoj aplikaciji u oblaku pretplatiti na temu `/telemetry/*` kako biste primali i poruke telemetrije temperature i vlažnosti.

Poruke se mogu slati uz određenu razinu kvalitete usluge (QoS), koja određuje jamstvo primitka poruke.

* Najviše jednom – poruka se šalje samo jednom, a klijent i posrednik ne poduzimaju dodatne korake za potvrdu isporuke (pošalji i zaboravi).
* Najmanje jednom – pošiljatelj više puta ponovno šalje poruku dok ne primi potvrdu (potvrđena isporuka).
* Točno jednom – pošiljatelj i primatelj provode dvorazinsko rukovanje kako bi osigurali primitak samo jedne kopije poruke (zajamčena isporuka).

✅ U kojim bi situacijama bila potrebna zajamčena isporuka poruke, a ne pristup „pošalji i zaboravi”?

Iako naziv sadrži riječi Message Queueing (od kojih potječe kratica MQTT), protokol zapravo ne podržava redove čekanja poruka. To znači da klijent koji se odspoji pa ponovno poveže neće primiti poruke poslane tijekom prekida veze, osim poruka čiju je obradu već započeo prema postupku QoS. Porukama se može postaviti zastavica zadržavanja. Ako je postavljena, MQTT posrednik pohranit će posljednju poruku poslanu na temu s tom zastavicom i poslati je svim klijentima koji se poslije pretplate na tu temu. Tako će klijenti uvijek primiti najnoviju poruku.

MQTT podržava i funkciju održavanja veze koja provjerava je li veza i dalje aktivna tijekom dugih razdoblja između poruka.

> 🦟 [Mosquitto organizacije Eclipse Foundation](https://mosquitto.org) nudi besplatan MQTT posrednik koji možete sami pokrenuti za eksperimentiranje s MQTT-om, kao i javni MQTT posrednik za testiranje koda, dostupan na adresi [test.mosquitto.org](https://test.mosquitto.org).

MQTT veze mogu biti javne i otvorene ili šifrirane i zaštićene korisničkim imenima i lozinkama ili certifikatima.

> 💁 MQTT komunicira putem TCP-a/IP-a, istog temeljnog mrežnog protokola kao HTTP, ali na drugom priključku. MQTT možete upotrebljavati i putem WebSocketa za komunikaciju s web-aplikacijama koje se izvode u pregledniku ili u situacijama kada vatrozidi ili druga mrežna pravila blokiraju standardne MQTT veze.

## Telemetrija

Riječ telemetrija potječe od grčkih korijena koji znače daljinsko mjerenje. Telemetrija je prikupljanje podataka sa senzora i njihovo slanje u oblak.

> 💁 Jedan od najranijih telemetrijskih uređaja izumljen je u Francuskoj 1874. i slao je podatke o vremenu u stvarnom vremenu te visini snijega s Mont Blanca u Pariz. Upotrebljavao je fizičke žice jer bežične tehnologije tada nisu bile dostupne.

Vratimo se primjeru pametnog termostata iz 1. lekcije.

![Termostat povezan s internetom koji upotrebljava više sobnih senzora](../../../../../translated_images/hr/telemetry.21e5d8b97649d2eb.webp)

Termostat ima temperaturne senzore za prikupljanje telemetrije. Najvjerojatnije bi imao jedan ugrađeni temperaturni senzor, a mogao bi se povezati s više vanjskih temperaturnih senzora putem bežičnog protokola kao što je [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Primjer telemetrijskih podataka koje bi slao mogao bi biti:

| Naziv | Vrijednost | Opis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperatura izmjerena ugrađenim temperaturnim senzorom termostata |
| `livingroom_temperature` | 19 °C | Temperatura koju je izmjerio udaljeni temperaturni senzor nazvan `livingroom` radi označavanja prostorije u kojoj se nalazi |
| `bedroom_temperature` | 21 °C | Temperatura koju je izmjerio udaljeni temperaturni senzor nazvan `bedroom` radi označavanja prostorije u kojoj se nalazi |

Usluga u oblaku zatim može upotrijebiti te telemetrijske podatke za donošenje odluka o tome koje naredbe poslati za upravljanje grijanjem.

### Slanje telemetrije s IoT uređaja

Sljedeći korak u dodavanju internetskog upravljanja noćnoj svjetiljci jest slanje telemetrijskih podataka o razini osvjetljenja MQTT posredniku na temu telemetrije.

#### Zadatak – slanje telemetrije s IoT uređaja

Pošaljite telemetrijske podatke o razini osvjetljenja MQTT posredniku.

Podaci se šalju kodirani u JSON-u – kratica za JavaScript Object Notation, standard za kodiranje podataka u tekstu pomoću parova/ključa i vrijednosti.

✅ Ako se još niste susreli s JSON-om, više o njemu možete saznati u dokumentaciji na [JSON.org](https://www.json.org/).

Slijedite odgovarajuće upute u nastavku da biste poslali telemetriju s uređaja MQTT posredniku:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Jednopalno računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-telemetry.md)

### Primanje telemetrije s MQTT posrednika

Nema smisla slati telemetriju ako je nitko ne prima. Podaci o razini osvjetljenja trebaju se obrađivati, pa ih nešto mora slušati. Takav „poslužiteljski” kod obično biste postavili u uslugu u oblaku kao dio veće IoT aplikacije, no ovdje ćete ga pokrenuti lokalno na računalu (ili na svom Pi-ju, ako kod pišete izravno na njemu). Poslužiteljski kod sastoji se od aplikacije Python koja sluša telemetrijske poruke o razini osvjetljenja putem MQTT-a. Kasnije u ovoj lekciji omogućit ćete joj da odgovori naredbom s uputama za uključivanje ili isključivanje LED-a.

✅ Istražite: Što se događa s MQTT porukama ako ih nitko ne sluša?

#### Pythonin ja VS Coden asentaminen

Jos Python ja VS Code eivät ole asennettuina paikallisesti, sinun on asennettava molemmat palvelinkoodin kirjoittamista varten. Jos käytät virtuaalista IoT-laitetta tai työskentelet Raspberry Pi:llä, voit ohittaa tämän vaiheen, sillä niiden pitäisi olla jo asennettuina ja määritettyinä.

##### Zadatak – instaliranje Pythona i VS Coda

Instalirajte Python i VS Code.

1. Instalirajte Python. Upute potražite na stranici [za preuzimanje Pythona](https://www.python.org/downloads/) o instaliranju najnovije verzije Pythona.

1. Instalirajte Visual Studio Code (VS Code). To je uređivač koji ćete upotrebljavati za pisanje koda virtualnog uređaja u Pythonu. Upute potražite u [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) o instaliranju VS Coda.

    > 💁 Za ove lekcije možete upotrebljavati bilo koje Pythonovo razvojno okruženje ili uređivač ako imate omiljeni alat, no upute će se temeljiti na upotrebi VS Coda.

1. Instalirajte proširenje Pylance za VS Code. To je proširenje za VS Code koje pruža podršku za jezik Python. Upute potražite u [dokumentaciji za proširenje Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) o instaliranju tog proširenja u VS Code.

#### Konfiguriranje Pythonova virtualnog okruženja

Jedna od moćnih značajki Pythona jest mogućnost instaliranja [pip paketa](https://pypi.org) – paketa koda koje su napisali drugi i objavili na internetu. Pip paket možete instalirati na računalo jednom naredbom, a zatim ga upotrebljavati u svom kodu. Upotrijebit ćete pip za instaliranje paketa za komunikaciju putem MQTT-a.

Prema zadanim postavkama, kada instalirate paket, dostupan je svugdje na vašem računalu, što može dovesti do problema s verzijama paketa – primjerice, jedna aplikacija može ovisiti o verziji paketa koja prestane raditi kada instalirate novu verziju za drugu aplikaciju. Da biste zaobišli taj problem, možete upotrijebiti [virtualno okruženje Pythona](https://docs.python.org/3/library/venv.html), u osnovi kopiju Pythona u posebnoj mapi; kada instalirate pip pakete, oni se instaliraju samo u tu mapu.

##### Zadatak – konfigurirajte virtualno okruženje Pythona

Konfigurirajte virtualno okruženje Pythona i instalirajte MQTT pip pakete.

1. U terminalu ili naredbenom retku pokrenite sljedeću naredbu na željenom mjestu da biste izradili novu mapu i otvorili je:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Sada pokrenite sljedeću naredbu da biste izradili virtualno okruženje u mapi `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Morate izričito pozvati `python3` da biste izradili virtualno okruženje, za slučaj da uz Python 3 imate instaliran i Python 2 (najnovija verzija). Ako imate instaliran Python 2, pozivanje naredbe `python` upotrijebit će Python 2 umjesto Pythona 3

1. Aktivirajte virtualno okruženje:

    * U sustavu Windows:
        * Ako upotrebljavate naredbeni redak ili naredbeni redak u aplikaciji Windows Terminal, pokrenite:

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

    > 💁 Te naredbe treba pokrenuti na istom mjestu na kojem ste pokrenuli naredbu za izradu virtualnog okruženja. Nikada nećete morati otvoriti mapu `.venv` , uvijek biste trebali pokrenuti naredbu za aktivaciju te sve naredbe za instalaciju paketa ili pokretanje koda iz mape u kojoj ste izradili virtualno okruženje.

1. Nakon aktivacije virtualnog okruženja, zadana naredba `python` pokrenut će verziju Pythona koja je upotrijebljena za izradu virtualnog okruženja. Pokrenite sljedeću naredbu da biste provjerili verziju:

    ```sh
    python --version
    ```

    Izlaz će biti sličan sljedećemu:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Upotrijebite verziju Pythona koja je trenutačno podržana. Paho-MQTT 2 zahtijeva Python 3.7 ili noviji. Ako je vaša verzija Pythona prestara, instalirajte podržanu verziju i ponovno izradite ovo virtualno okruženje.

1. Pokrenite sljedeće naredbe da biste instalirali pip paket za [Paho-MQTT](https://pypi.org/project/paho-mqtt/), popularnu MQTT biblioteku.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ovaj pip paket instalirat će se samo u virtualno okruženje i neće biti dostupan izvan njega.

#### Napišite kod poslužitelja

Sada možete napisati kod poslužitelja u Pythonu.

##### Zadatak – napišite kod poslužitelja

Napišite kod poslužitelja.

1. U terminalu ili naredbenom retku, dok je virtualno okruženje aktivirano, pokrenite sljedeću naredbu da biste izradili Pythonovu datoteku pod nazivom `app.py`:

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

1. Kada se VS Code pokrene, aktivirat će virtualno okruženje Pythona. To će biti prikazano na donjoj traci stanja:

    ![VS Code s odabranim virtualnim okruženjem](../../../../../translated_images/hr/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ako je terminal u VS Codeu već pokrenut prilikom pokretanja VS Codea, u njemu neće biti aktivirano virtualno okruženje. Najjednostavnije je zatvoriti terminal pomoću gumba **Zatvori aktivni terminal** :

    ![Gumb Zatvori aktivni terminal u VS Codeu](../../../../../translated_images/hr/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Pokrenite novi terminal u VS Codeu tako da odaberete *Terminal –> Novi terminal ili pritisnete `` CTRL+` ``. Novi terminal učitat će virtualno okruženje, a naredba za njegovu aktivaciju prikazat će se u terminalu. Naziv virtualnog okruženja (`.venv`) bit će prikazan i u upitu:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otvorite datoteku `app.py` u pregledniku datoteka u VS Codeu i dodajte sljedeći kod:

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

    Zamijenite `<ID>` u retku 6 jedinstvenim ID-jem koji ste upotrijebili prilikom izrade koda uređaja.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. U terminalu VS Codea pokrenite sljedeću naredbu da biste pokrenuli Pythonovu aplikaciju:

    ```sh
    python app.py
    ```

    Aplikacija će početi slušati poruke s IoT uređaja.

1. Provjerite je li vaš uređaj pokrenut i šalje li telemetrijske poruke. Promijenite razine osvjetljenja koje detektira vaš fizički ili virtualni uređaj. Primljene poruke ispisat će se u terminalu.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Datoteka app.py u virtualnom okruženju nightlight mora biti pokrenuta da bi datoteka app.py u virtualnom okruženju nightlight-server mogla primati poslane poruke.

> 💁 Ovaj kod možete pronaći u mapi [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Koliko često treba slati telemetriju?

Pri radu s telemetrijom važno je razmotriti koliko često mjeriti i slati podatke. Odgovor glasi: ovisi. Ako često mjerite, možete brže reagirati na promjene mjerenja, ali trošite više energije i propusnosti, stvarate više podataka i trebate više resursa u oblaku za njihovu obradu. Mjerenja trebate obavljati dovoljno često, ali ne i prečesto.

Kod termostata je vjerojatno sasvim dovoljno mjeriti svakih nekoliko minuta jer se temperatura ne mijenja tako često. Ako mjerite samo jednom dnevno, mogli biste grijati kuću zbog noćnih temperatura usred sunčanog dana, dok biste mjerenjem svake sekunde dobili tisuće nepotrebno dupliciranih mjerenja temperature koja bi trošila internetsku brzinu i propusnost korisnika (što je problem za osobe s tarifnim planovima s ograničenom propusnošću), trošila bi više energije, što može biti problem za uređaje na baterije, poput udaljenih senzora, te povećala troškove resursa pružatelja usluga računalstva u oblaku za njihovu obradu i pohranu.

Ako pratite podatke o stroju u tvornici, čiji bi kvar mogao prouzročiti katastrofalnu štetu i gubitak prihoda od milijuna dolara, možda će biti potrebno mjeriti više puta u sekundi. Bolje je trošiti propusnost nego propustiti telemetriju koja pokazuje da stroj treba zaustaviti i popraviti prije nego što se pokvari.

> 💁 U toj situaciji možete razmotriti upotrebu rubnog uređaja za prethodnu obradu telemetrije i smanjenje ovisnosti o internetu.

### Gubitak povezivosti

Internetske veze mogu biti nepouzdane, a prekidi su česti. Što bi IoT uređaj trebao učiniti u takvim okolnostima – izgubiti podatke ili ih pohraniti dok se veza ne uspostavi? Odgovor, opet, glasi: ovisi.

Kod termostata se podaci vjerojatno mogu izgubiti čim se napravi novo mjerenje temperature. Sustav grijanja ne mari za to što je prije 20 minuta bilo 20,5 °C ako je temperatura sada 19 °C; upravo trenutačna temperatura određuje treba li grijanje biti uključeno ili isključeno.

Kod strojeva možda ćete htjeti zadržati podatke, osobito ako se upotrebljavaju za traženje trendova. Postoje modeli strojnog učenja koji otkrivaju anomalije u nizovima podataka analizirajući podatke prikupljene tijekom određenog razdoblja (primjerice tijekom posljednjeg sata) i uočavajući neuobičajene podatke. To se često upotrebljava za prediktivno održavanje, odnosno za traženje naznaka da bi se nešto uskoro moglo pokvariti kako biste to mogli popraviti ili zamijeniti prije nego što se to dogodi. Možda ćete htjeti poslati svu telemetriju sa stroja kako bi se mogla obraditi radi otkrivanja anomalija. Tako će IoT uređaj, čim se ponovno poveže, poslati svu telemetriju prikupljenu tijekom prekida internetske veze.

Dizajneri IoT uređaja trebali bi razmotriti i može li se IoT uređaj upotrebljavati tijekom prekida internetske veze ili gubitka signala zbog lokacije. Pametni termostat trebao bi moći donositi neke ograničene odluke o upravljanju grijanjem ako zbog prekida ne može slati telemetriju u oblak.

[![Ovaj je Ferrari prestao raditi jer ga je netko pokušao nadograditi pod zemljom, gdje nema mobilnog signala](../../../../../translated_images/hr/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Da bi MQTT mogao obraditi gubitak povezivosti, uređaj i kod poslužitelja moraju se pobrinuti za isporuku poruka ako je to potrebno. Primjerice, mogu zahtijevati da na svaku poslanu poruku stigne odgovor u obliku dodatne poruke na temi za odgovor; ako odgovor ne stigne, poruka se ručno stavlja u red čekanja za kasnije ponovno slanje.

## Naredbe

Naredbe su poruke koje se iz oblaka šalju uređaju i upućuju ga da nešto učini. Najčešće se time preko aktuatora zadaje neka vrsta izlaza, ali naredba može biti i uputa samom uređaju, primjerice da se ponovno pokrene ili prikupi dodatnu telemetriju i vrati je kao odgovor na naredbu.

![Termostat povezan s internetom prima naredbu za uključivanje grijanja](../../../../../translated_images/hr/commands.d6c06bbbb3a02cce.webp)

Termostat bi mogao primiti naredbu iz oblaka da uključi grijanje. Na temelju telemetrijskih podataka svih senzora, ako je oblačna usluga odlučila da grijanje treba biti uključeno, šalje odgovarajuću naredbu.

### Slanje naredbi MQTT brokeru

Sljedeći je korak za naše noćno svjetlo kojim se upravlja putem interneta slanje naredbe s poslužitelja IoT uređaju kako bi se svjetlom upravljalo na temelju razina osvjetljenja koje uređaj očitava.

1. Otvorite kod poslužitelja u VS Codeu

1. Dodajte sljedeći redak nakon deklaracije `client_telemetry_topic` da biste odredili temu na koju će se slati naredbe:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Dodajte sljedeći kod na kraj funkcije `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Time se šalje JSON poruka na temu za naredbe, a vrijednost `led_on` postavlja se na true ili false, ovisno o tome je li razina osvjetljenja manja od 300. Ako je manja od 300, šalje se true kako bi se uređaju naredilo da uključi LED diodu.

1. Pokrenite kod kao i prije

1. Promijenite razine osvjetljenja koje detektira vaš fizički ili virtualni uređaj. Primljene poruke i poslane naredbe ispisat će se u terminalu:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrija i naredbe šalju se na zasebnu temu za svaku vrstu poruke. To znači da će se telemetrija s više uređaja prikazivati na istoj temi za telemetriju, a naredbe za više uređaja na istoj temi za naredbe. Ako želite poslati naredbu određenom uređaju, možete upotrijebiti više tema s jedinstvenim ID-jem uređaja u nazivu, primjerice `/commands/device1`, `/commands/device2`. Tako uređaj može slušati samo poruke namijenjene upravo njemu.

> 💁 Ovaj kod možete pronaći u mapi [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Obrada naredbi na IoT uređaju

Sada kada se naredbe šalju s poslužitelja, možete dodati kod na IoT uređaj da ih obradi i upravlja LED diodom.

Slijedite odgovarajući korak u nastavku da biste slušali naredbe s MQTT brokera:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Jednoplanski računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-commands.md)

Nakon što napišete i pokrenete ovaj kod, eksperimentirajte s promjenom razina osvjetljenja. Pratite izlazne podatke s poslužitelja i uređaja te LED diodu dok mijenjate razine osvjetljenja.

### Gubitak povezivosti

Što bi oblačna usluga trebala učiniti ako treba poslati naredbu IoT uređaju koji nije na mreži? Odgovor, opet, glasi: ovisi.

Ako najnovija naredba nadjačava prethodnu, starije se naredbe vjerojatno mogu zanemariti. Ako oblačna usluga pošalje naredbu za uključivanje grijanja, a zatim naredbu za njegovo isključivanje, naredba za uključivanje može se zanemariti i ne mora se ponovno slati.

Ako se naredbe moraju izvršavati redom, primjerice podići robotsku ruku, a zatim zatvoriti hvataljku, nakon ponovne uspostave veze moraju se poslati tim redoslijedom.

✅ Kako bi kod uređaja ili poslužitelja mogao osigurati da se naredbe uvijek šalju i obrađuju pravilnim redoslijedom putem MQTT-a, ako je to potrebno?

---

## 🚀 Izazov

U izazovu iz prethodne tri lekcije trebali ste navesti što više IoT uređaja koje možete pronaći u svojem domu, školi ili na radnome mjestu te odrediti temelje li se na mikrokontrolerima ili jednoplanskim računalima, ili možda na kombinaciji obojega. Razmislite i o senzorima i aktuatorima koje upotrebljavaju.

Razmislite o tome kakve bi poruke ti uređaji mogli slati ili primati. Kakvu telemetriju šalju? Kakve bi poruke ili naredbe mogli primati? Mislite li da su sigurni?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ponavljanje i samostalno učenje

Pročitajte više o MQTT-u na [stranici Wikipedije o MQTT-u](https://wikipedia.org/wiki/MQTT).

Pokušajte sami pokrenuti MQTT broker koristeći [Mosquitto](https://www.mosquitto.org) i povežite se s njim sa svog IoT uređaja i koda poslužitelja.

> 💁 Savjet – Mosquitto prema zadanim postavkama ne dopušta anonimne veze (odnosno povezivanje bez korisničkog imena i lozinke), niti dopušta povezivanje izvan računala na kojem se izvodi.
> To možete riješiti pomoću [`mosquitto.conf` konfiguracijske datoteke](https://www.mosquitto.org/man/mosquitto-conf-5.html) sa sljedećim sadržajem:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Zadatak

[Usporedite MQTT s drugim komunikacijskim protokolima i uočite razlike](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->