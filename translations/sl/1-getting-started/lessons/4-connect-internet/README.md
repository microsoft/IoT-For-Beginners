# Povežite svojo napravo z internetom

![Pregled te lekcije v obliki sketchnote](../../../../../translated_images/sl/lesson-4.7344e074ea68fa54.webp)

> Sketchnote je ustvaril [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta lekcija je bila izvedena v okviru serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) na platformi [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je bila izvedena v dveh videoposnetkih – enourni lekciji in enourni uri za vprašanja, v kateri smo podrobneje obravnavali dele lekcije in odgovarjali na vprašanja.

[![Lekcija 4: Povežite svojo napravo z internetom](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekcija 4: Povežite svojo napravo z internetom – ura za vprašanja](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknite zgornje slike za ogled videoposnetkov

## Kviz pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Uvod

Črka **I** v IoT pomeni **Internet** – povezljivost v oblaku in storitve, ki omogočajo številne funkcije naprav IoT, od zbiranja meritev senzorjev, povezanih z napravo, do pošiljanja sporočil za upravljanje aktuatorjev. Naprave IoT se običajno povežejo z eno samo storitvijo IoT v oblaku prek standardnega komunikacijskega protokola, ta storitev pa je povezana s preostalim delom aplikacije IoT – od storitev umetne inteligence za sprejemanje pametnih odločitev na podlagi podatkov do spletnih aplikacij za upravljanje ali poročanje.

> 🎓 Podatki, zbrani s senzorji in poslani v oblak, se imenujejo telemetrija.

Naprave IoT lahko prejemajo sporočila iz oblaka. Sporočila pogosto vsebujejo ukaze – to so navodila za izvedbo dejanja, bodisi interno (na primer za ponovni zagon ali posodobitev vdelane programske opreme), bodisi z uporabo aktuatorja (na primer za prižig luči).

V tej lekciji bomo predstavili nekaj komunikacijskih protokolov, ki jih naprave IoT lahko uporabljajo za povezavo z oblakom, ter vrste podatkov, ki jih lahko pošiljajo ali prejemajo. Oba boste tudi preizkusili v praksi in svoji nočni lučki dodali internetno upravljanje, tako da boste logiko za upravljanje LED-diode prenesli v »strežniško« kodo, ki se izvaja lokalno.

V tej lekciji bomo obravnavali:

* [Komunikacijski protokoli](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrija](#telemetry)
* [Ukazi](#commands)

## Komunikacijski protokoli

Naprave IoT za komunikacijo z internetom uporabljajo več priljubljenih komunikacijskih protokolov. Najbolj priljubljeni temeljijo na sporočanju z načinom objava/naročnina prek neke vrste posrednika. Naprave IoT se povežejo s posrednikom, objavljajo telemetrijo in se naročajo na ukaze. Tudi storitve v oblaku se povežejo s posrednikom ter se naročijo na vsa telemetrijska sporočila in objavljajo ukaze za posamezne naprave ali skupine naprav.

![Naprave IoT se povežejo s posrednikom, objavljajo telemetrijo in se naročajo na ukaze. Storitve v oblaku se povežejo s posrednikom, naročijo na vso telemetrijo in pošiljajo ukaze določenim napravam.](../../../../../translated_images/sl/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT je najbolj priljubljen komunikacijski protokol za naprave IoT in je obravnavan v tej lekciji. Drugi protokoli vključujejo AMQP in HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) je lahek odprt standardni protokol za sporočanje, ki omogoča pošiljanje sporočil med napravami. Zasnovan je bil leta 1999 za spremljanje naftovodov, 15 let pozneje pa ga je IBM objavil kot odprti standard.

MQTT uporablja enega posrednika in več odjemalcev. Vsi odjemalci se povežejo s posrednikom, ta pa sporočila usmerja do ustreznih odjemalcev. Sporočila se usmerjajo prek poimenovanih tem, namesto da bi bila poslana neposredno posameznemu odjemalcu. Odjemalec lahko objavi sporočilo v temi, vsi odjemalci, naročeni na to temo, pa ga bodo prejeli.

![Naprava IoT objavlja telemetrijo v temi /telemetry, storitev v oblaku pa je naročena na to temo](../../../../../translated_images/sl/mqtt.cbf7f21d9adc3e17.webp)

✅ Raziščite. Če imate veliko naprav IoT, kako lahko zagotovite, da bo vaš posrednik MQTT zmogel obdelati vsa sporočila?

### Povežite svojo napravo IoT z MQTT

Prvi korak pri dodajanju internetnega upravljanja nočni lučki je povezava z MQTT-posrednikom.

#### Naloga

Povežite svojo napravo z MQTT-posrednikom.

V tem delu lekcije boste svojo nočno lučko IoT povezali z internetom, da jo boste lahko upravljali na daljavo. Pozneje v tej lekciji bo vaša naprava IoT poslala sporočilo s telemetrijo prek MQTT-ja javnemu MQTT-posredniku, in sicer z vrednostjo ravni svetlobe. To sporočilo bo prevzela strežniška koda, ki jo boste napisali. Koda bo preverila raven svetlobe in napravi poslala ukazno sporočilo z navodilom, naj vklopi ali izklopi LED-diodo.

Primer uporabe takšne nastavitve v resničnem svetu bi bilo zbiranje podatkov iz več svetlobnih senzorjev pred odločitvijo o prižigu luči na lokaciji z veliko lučmi, na primer na stadionu. Tako bi lahko preprečili prižig luči, če bi bil zakrit le en senzor zaradi oblaka ali ptice, drugi senzorji pa bi zaznavali dovolj svetlobe.

✅ V katerih drugih okoliščinah bi bilo treba oceniti podatke iz več senzorjev, preden bi poslali ukaze?

Namesto da bi se v okviru te naloge ukvarjali z zapleteno nastavitvijo MQTT-posrednika, lahko uporabite javni testni strežnik, ki poganja [Eclipse Mosquitto](https://www.mosquitto.org), odprtokodni MQTT-posrednik. Ta testni posrednik je javno dostopen na naslovu [test.mosquitto.org](https://test.mosquitto.org)in ne zahteva ustvarjanja računa, zato je odlično orodje za preizkušanje odjemalcev in strežnikov MQTT.

> 💁 Ta testni posrednik je javen in nezaščiten. Vsakdo lahko posluša, kaj objavljate, zato ga ne uporabljajte za podatke, ki morajo ostati zasebni.

![Diagram poteka naloge prikazuje odčitavanje in preverjanje ravni svetlobe ter upravljanje LED-diode](../../../../../translated_images/sl/assignment-1-internet-flow.3256feab5f052fd2.webp)

Za povezavo naprave z MQTT-posrednikom sledite ustreznemu spodnjemu koraku:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-mqtt.md)

### Podrobnejši pregled MQTT-ja

Teme so lahko hierarhično organizirane, odjemalci pa se lahko z nadomestnimi znaki naročijo na različne ravni hierarhije. Temperaturna telemetrijska sporočila lahko na primer pošiljate v temo `/telemetry/temperature` , sporočila o vlažnosti pa v temo `/telemetry/humidity` , nato pa se v aplikaciji v oblaku naročite na temo `/telemetry/*` in tako prejemate tako temperaturna telemetrijska sporočila kot sporočila o vlažnosti.

Sporočila je mogoče poslati z določeno ravnjo kakovosti storitve (QoS), ki določa zagotovilo glede prejema sporočila.

* Največ enkrat – sporočilo se pošlje samo enkrat, odjemalec in posrednik pa ne storita ničesar dodatnega za potrditev dostave (pošlji in pozabi).
* Najmanj enkrat – pošiljatelj večkrat znova pošlje sporočilo, dokler ne prejme potrditve (potrjena dostava).
* Točno enkrat – pošiljatelj in prejemnik izvedeta dvosmerno rokovanje, da zagotovita prejem samo ene kopije sporočila (zagotovljena dostava).

✅ V katerih okoliščinah bi bila potrebna zagotovljena dostava namesto načina »pošlji in pozabi«?

Čeprav je izraz Message Queueing (začetnica v MQTT), protokol dejansko ne podpira čakalnih vrst sporočil. To pomeni, da odjemalec po prekinitvi povezave in ponovni povezavi ne bo prejel sporočil, poslanih med prekinitvijo, razen sporočil, ki jih je že začel obdelovati po postopku QoS. Sporočilom je mogoče nastaviti zastavico za ohranitev. Če je ta nastavljena, bo MQTT-posrednik shranil zadnje sporočilo, poslano v tej temi z nastavljeno zastavico, in ga poslal vsem odjemalcem, ki se pozneje naročijo na to temo. Tako bodo odjemalci vedno prejeli najnovejše sporočilo.

MQTT podpira tudi funkcijo ohranjanja povezave, ki med daljšimi presledki med sporočili preverja, ali je povezava še aktivna.

> 🦟 [Mosquitto organizacije Eclipse Foundation](https://mosquitto.org) ponuja brezplačen MQTT-posrednik, ki ga lahko za preizkušanje MQTT-ja zaženete sami, in javni MQTT-posrednik za preizkušanje kode, ki gostuje na naslovu [test.mosquitto.org](https://test.mosquitto.org).

Povezave MQTT so lahko javne in odprte ali pa šifrirane in zaščitene z uporabniškimi imeni in gesli oziroma potrdili.

> 💁 MQTT komunicira prek TCP/IP, enakega osnovnega omrežnega protokola kot HTTP, vendar na drugih vratih. MQTT lahko uporabljate tudi prek spletnih vtičnic za komunikacijo s spletnimi aplikacijami v brskalniku ali v okoliščinah, ko požarni zidovi ali druga omrežna pravila blokirajo običajne povezave MQTT.

## Telemetrija

Beseda telemetrija izhaja iz grških korenov, ki pomenijo merjenje na daljavo. Telemetrija je zbiranje podatkov s senzorjev in njihovo pošiljanje v oblak.

> 💁 Ena prvih telemetrijskih naprav je bila izumljena v Franciji leta 1874 ter je iz Mont Blanca v Pariz v realnem času pošiljala vremenske podatke in višino snega. Uporabljala je fizične žice, saj brezžične tehnologije takrat še niso bile na voljo.

Vrnimo se k primeru pametnega termostata iz 1. lekcije.

![Termostat, povezan z internetom, ki uporablja več senzorjev v prostorih](../../../../../translated_images/sl/telemetry.21e5d8b97649d2eb.webp)

Termostat ima temperaturne senzorje za zbiranje telemetrijskih podatkov. Najverjetneje ima vgrajen en temperaturni senzor, poleg tega pa se lahko prek brezžičnega protokola, kot je [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Primer telemetrijskih podatkov, ki bi jih pošiljal, je:

| Ime | Vrednost | Opis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperatura, ki jo izmeri temperaturni senzor, vgrajen v termostat |
| `livingroom_temperature` | 19 °C | Temperatura, ki jo izmeri oddaljeni temperaturni senzor, poimenovan `livingroom` za prepoznavo prostora, v katerem je |
| `bedroom_temperature` | 21 °C | Temperatura, ki jo izmeri oddaljeni temperaturni senzor, poimenovan `bedroom` za prepoznavo prostora, v katerem je |

Storitev v oblaku lahko nato na podlagi teh telemetrijskih podatkov sprejema odločitve o ukazih za upravljanje ogrevanja.

### Pošiljanje telemetrije iz naprave IoT

Naslednji korak pri dodajanju internetnega upravljanja nočni lučki je pošiljanje telemetrije o ravni svetlobe MQTT-posredniku v temi za telemetrijo.

#### Naloga – pošiljanje telemetrije iz naprave IoT

Pošljite telemetrijo o ravni svetlobe MQTT-posredniku.

Podatki se pošiljajo v obliki JSON – kratica za JavaScript Object Notation, standard za kodiranje podatkov v besedilu z uporabo parov ključ/vrednost.

✅ Če se z JSON še niste srečali, lahko več o njem izveste v dokumentaciji na spletnem mestu [JSON.org](https://www.json.org/).

Za pošiljanje telemetrije iz naprave MQTT-posredniku sledite ustreznemu spodnjemu koraku:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-telemetry.md)

### Prejemanje telemetrije iz MQTT-posrednika

Pošiljanje telemetrije nima smisla, če je na drugi strani nihče ne posluša. Telemetrijo o ravni svetlobe mora nekdo poslušati in obdelati podatke. Takšna »strežniška« koda je podobna kodi, ki bi jo v okviru večje aplikacije IoT namestili v storitev v oblaku, v tem primeru pa jo boste zagnali lokalno v računalniku (ali na svojem Pi-ju, če programirate neposredno na njem). Strežniško kodo sestavlja aplikacija Python, ki prek MQTT-ja posluša telemetrijska sporočila z ravnmi svetlobe. Pozneje v tej lekciji jo boste prilagodili tako, da bo odgovorila z ukaznim sporočilom z navodilom za vklop ali izklop LED-diode.

✅ Raziščite: Kaj se zgodi s sporočili MQTT, če jih nihče ne posluša?

#### Namestitev Pythona in VS Code

Če Python in VS Code še nista nameščena lokalno, ju boste morali namestiti, da boste lahko programirali strežnik. Če uporabljate navidezno napravo IoT ali Raspberry Pi, lahko ta korak preskočite, saj bi morala biti programa že nameščena in nastavljena.

##### Naloga – namestitev Pythona in VS Code

Namestite Python in VS Code.

1. Namestite Python. Navodila za namestitev najnovejše različice Pythona najdete na strani [za prenos Pythona](https://www.python.org/downloads/) .

1. Namestite Visual Studio Code (VS Code). To je urejevalnik, ki ga boste uporabljali za pisanje kode v Pythonu za navidezno napravo. Navodila za namestitev VS Code najdete v [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Če imate za te lekcije raje drugo orodje, lahko uporabite katero koli razvojno okolje ali urejevalnik za Python, vendar bodo navodila temeljila na uporabi VS Code.

1. Namestite razširitev Pylance za VS Code. Ta razširitev za VS Code omogoča podporo za jezik Python. Navodila za namestitev te razširitve v VS Code najdete v [dokumentaciji za razširitev Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Nastavitev navideznega okolja Python

Ena od zmogljivih funkcij Pythona je možnost nameščanja paketov [pip](https://pypi.org) – to so paketi kode, ki so jih napisali drugi in objavili na internetu. Paket pip lahko v računalnik namestite z enim ukazom in ga nato uporabite v svoji kodi. S pipom boste namestili paket za komunikacijo prek MQTT-ja.

Privzeto je paket po namestitvi na voljo povsod v računalniku, kar lahko povzroči težave z različicami paketov – na primer, če je ena aplikacija odvisna od različice paketa, ki preneha delovati, ko za drugo aplikacijo namestite novejšo različico. Tej težavi se lahko izognete tako, da uporabite [navidezno okolje Python](https://docs.python.org/3/library/venv.html), v bistvu kopijo Pythona v namenski mapi. Ko namestite pakete pip, bodo nameščeni samo v to mapo.

##### Naloga – konfigurirajte navidezno okolje Python

Konfigurirajte navidezno okolje Python in namestite pakete pip za MQTT.

1. V terminalu ali ukazni vrstici na poljubnem mestu zaženite naslednji ukaz, da ustvarite novo mapo in se premaknete vanjo:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Zdaj zaženite naslednji ukaz, da ustvarite navidezno okolje v mapi `.venv` mapa

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Izrecno morate poklicati `python3` za ustvarjanje navideznega okolja, če imate poleg Pythona 3 nameščen tudi Python 2 (najnovejšo različico). Če imate nameščen Python 2, bo klic `python` uporabil Python 2 namesto Pythona 3

1. Aktivirajte navidezno okolje:

    * V sistemu Windows:
        * Če uporabljate ukazni poziv ali ukazni poziv v aplikaciji Windows Terminal, zaženite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Če uporabljate PowerShell, zaženite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * V sistemu macOS ali Linux zaženite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Te ukaze zaženite na istem mestu, kjer ste zagnali ukaz za ustvarjanje navideznega okolja. Nikoli se vam ne bo treba premakniti v mapo `.venv` , vedno pa morate ukaz za aktiviranje ter morebitne ukaze za namestitev paketov ali zagon kode zagnati iz mape, v kateri ste ustvarili navidezno okolje.

1. Ko je navidezno okolje aktivirano, bo privzeti ukaz `python` zagnal različico Pythona, ki je bila uporabljena za ustvarjanje navideznega okolja. Različico preverite z naslednjim ukazom:

    ```sh
    python --version
    ```

    Izpis bo podoben temu:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Uporabite trenutno podprto različico Pythona. Paho-MQTT 2 zahteva Python 3.7 ali novejši. Če je vaša različica Pythona prestara, namestite podprto različico in znova ustvarite to navidezno okolje.

1. Za namestitev paketa pip zaženite naslednje ukaze: [Paho-MQTT](https://pypi.org/project/paho-mqtt/), priljubljeno knjižnico MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ta paket pip bo nameščen samo v navideznem okolju in zunaj njega ne bo na voljo.

#### Napišite kodo strežnika

Zdaj lahko kodo strežnika napišete v Pythonu.

##### Naloga – napišite kodo strežnika

Napišite kodo strežnika.

1. V terminalu ali ukazni vrstici znotraj navideznega okolja zaženite naslednji ukaz, da ustvarite datoteko Python z imenom `app.py`:

    * V sistemu Windows zaženite:

        ```cmd
        type nul > app.py
        ```

    * V sistemu macOS ali Linux zaženite:

        ```cmd
        touch app.py
        ```

1. Odprite trenutno mapo v VS Code:

    ```sh
    code .
    ```

1. Ko se zažene VS Code, bo aktiviral navidezno okolje Python. To bo prikazano v vrstici stanja na dnu:

    ![VS Code z izbranim navideznim okoljem](../../../../../translated_images/sl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Če terminal VS Code že deluje, ko zaženete VS Code, v njem navidezno okolje ne bo aktivirano. Najlažje je, da zaprete terminal z gumbom **Zapri aktivni primerek terminala** :

    ![Gumb za zapiranje aktivnega primerka terminala v VS Code](../../../../../translated_images/sl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Odprite nov terminal VS Code tako, da izberete *Terminal –> Nov terminal ali pritisnete `` CTRL+` ``. V novem terminalu se bo naložilo navidezno okolje, v terminalu pa bo prikazan klic za njegovo aktiviranje. Ime navideznega okolja (`.venv`) bo prav tako prikazano v pozivu:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Odprite datoteko `app.py` v raziskovalcu VS Code in dodajte naslednjo kodo:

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

    Zamenjajte `<ID>` v 6. vrstici z enoličnim ID-jem, ki ste ga uporabili pri ustvarjanju kode za napravo.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. V terminalu VS Code zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python app.py
    ```

    Aplikacija bo začela poslušati sporočila naprave IoT.

1. Preverite, ali naprava deluje in pošilja telemetrijska sporočila. Spreminjajte raven svetlobe, ki jo zazna fizična ali navidezna naprava. Prejeta sporočila bodo izpisana v terminalu.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Datoteka app.py v navideznem okolju nightlight mora biti zagnana, da lahko datoteka app.py v navideznem okolju nightlight-server prejema poslana sporočila.

> 💁 To kodo najdete v mapi [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Kako pogosto je treba pošiljati telemetrijo?

Pri telemetriji je pomembno vprašanje, kako pogosto meriti in pošiljati podatke. Odgovor je: odvisno. Če merite pogosto, se lahko hitreje odzovete na spremembe meritev, vendar porabite več energije, več pasovne širine, ustvarite več podatkov in potrebujete več virov v oblaku za njihovo obdelavo. Meriti morate dovolj pogosto, vendar ne prepogosto.

Pri termostatu je merjenje vsakih nekaj minut verjetno več kot dovolj, saj se temperature ne spreminjajo tako pogosto. Če merite samo enkrat na dan, lahko sredi sončnega dne ogrevate hišo na podlagi nočnih temperatur. Če pa merite vsako sekundo, boste ustvarili na tisoče nepotrebnih podvojenih meritev temperature, ki bodo porabljale internetno hitrost in pasovno širino uporabnikov (kar je težava za ljudi z omejenimi paketi prenosa podatkov), porabljale več energije, kar je lahko težava pri napravah na baterije, kot so oddaljeni senzorji, ter povečale stroške ponudnikovih virov računalništva v oblaku za obdelavo in shranjevanje podatkov.

Če spremljate podatke o stroju v tovarni, katerega okvara bi lahko povzročila katastrofalno škodo in milijonsko izgubo prihodkov, bo morda potrebno merjenje večkrat na sekundo. Bolje je porabiti pasovno širino kot spregledati telemetrijske podatke, ki kažejo, da je treba stroj ustaviti in popraviti, preden se pokvari.

> 💁 V tem primeru lahko razmislite o uporabi robne naprave za predhodno obdelavo telemetrije in zmanjšanje odvisnosti od interneta.

### Izguba povezljivosti

Internetne povezave so lahko nezanesljive, izpadi pa so pogosti. Kaj naj v takih okoliščinah naredi naprava IoT – naj izgubi podatke ali jih shrani, dokler se povezljivost ne vzpostavi? Tudi tu je odgovor: odvisno.

Pri termostatu je podatke verjetno mogoče zavreči takoj, ko je opravljena nova meritev temperature. Ogrevalnega sistema ne zanima, da je bila temperatura pred 20 minutami 20,5 °C, če je zdaj 19 °C; o tem, ali naj bo ogrevanje vklopljeno ali izklopljeno, odloča trenutna temperatura.

Pri strojih boste morda želeli podatke ohraniti, zlasti če jih uporabljate za iskanje trendov. Obstajajo modeli strojnega učenja, ki lahko zaznajo nepravilnosti v tokovih podatkov tako, da analizirajo podatke iz določenega časovnega obdobja (na primer iz zadnje ure) in prepoznajo nepravilne podatke. To se pogosto uporablja za prediktivno vzdrževanje, pri katerem iščemo znake, da bi se lahko nekaj kmalu pokvarilo, da lahko to popravimo ali zamenjamo, preden se to zgodi. Morda boste želeli poslati vse telemetrijske podatke stroja, da jih bo mogoče obdelati za zaznavanje nepravilnosti. Ko se naprava IoT znova poveže, bo tako poslala vse telemetrijske podatke, ustvarjene med izpadom interneta.

Oblikovalci naprav IoT morajo razmisliti tudi o tem, ali je mogoče napravo uporabljati med izpadom interneta ali izgubo signala zaradi lokacije. Pametni termostat bi moral biti sposoben sprejemati nekatere omejene odločitve za upravljanje ogrevanja, če zaradi izpada ne more pošiljati telemetrije v oblak.

[![Ta ferrari je postal neuporaben, ker ga je nekdo poskušal nadgraditi pod zemljo, kjer ni mobilnega signala](../../../../../translated_images/sl/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Da bi MQTT obravnaval izgubo povezljivosti, morata koda naprave in strežnika po potrebi zagotavljati dostavo sporočil. To lahko na primer dosežeta tako, da zahtevata odgovor na vsako poslano sporočilo prek dodatnih sporočil na temi za odgovore, sporočila brez odgovora pa ročno postavita v čakalno vrsto za poznejše ponovno pošiljanje.

## Ukazi

Ukazi so sporočila, ki jih oblak pošlje napravi z navodilom, naj nekaj stori. Večinoma gre za ukaz za izvedbo neke vrste izhoda prek aktuatorja, lahko pa je to tudi navodilo za samo napravo, na primer za ponovni zagon ali zbiranje dodatnih telemetrijskih podatkov in pošiljanje odgovora na ukaz.

![Termostat, povezan z internetom, prejme ukaz za vklop ogrevanja](../../../../../translated_images/sl/commands.d6c06bbbb3a02cce.webp)

Termostat lahko od oblaka prejme ukaz za vklop ogrevanja. Če se je storitev v oblaku na podlagi telemetrijskih podatkov vseh senzorjev odločila, da mora biti ogrevanje vklopljeno, pošlje ustrezen ukaz.

### Pošiljanje ukazov posredniku MQTT

Naslednji korak pri naši nočni lučki, upravljani prek interneta, je, da koda strežnika pošlje ukaz nazaj napravi IoT in tako upravlja lučko glede na zaznano raven svetlobe.

1. Odprite kodo strežnika v VS Code

1. Za deklaracijo `client_telemetry_topic` dodajte naslednjo vrstico, da določite temo, na katero boste pošiljali ukaze:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Na konec funkcije `handle_telemetry` dodajte naslednjo kodo:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    S tem se v temo za ukaze pošlje sporočilo JSON z vrednostjo `led_on` nastavljeno na true ali false, odvisno od tega, ali je raven svetlobe nižja od 300. Če je raven svetlobe nižja od 300, se pošlje true, s čimer se napravi naroči, naj vklopi LED-diodo.

1. Kodo zaženite kot prej

1. Spreminjajte raven svetlobe, ki jo zazna fizična ali navidezna naprava. Prejeta sporočila in poslani ukazi bodo izpisani v terminalu:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrija in ukazi se pošiljajo vsak na svojo temo. To pomeni, da bodo telemetrijski podatki več naprav prikazani na isti temi za telemetrijo, ukazi za več naprav pa na isti temi za ukaze. Če želite poslati ukaz določeni napravi, lahko uporabite več tem z imeni, ki vsebujejo enolični ID naprave, na primer `/commands/device1`, `/commands/device2`. Tako lahko naprava posluša samo sporočila, namenjena prav njej.

> 💁 To kodo najdete v mapi [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Obravnava ukazov v napravi IoT

Zdaj se ukazi pošiljajo s strežnika, zato lahko napravi IoT dodate kodo za njihovo obravnavo in upravljanje LED-diode.

Sledite ustreznemu spodnjemu koraku za poslušanje ukazov posrednika MQTT:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-commands.md)

Ko napišete in zaženete to kodo, preizkusite spreminjanje ravni svetlobe. Spremljajte izpis strežnika in naprave ter opazujte LED-diodo, ko spreminjate raven svetlobe.

### Izguba povezljivosti

Kaj naj naredi storitev v oblaku, če mora poslati ukaz napravi IoT, ki ni povezana? Tudi tu je odgovor: odvisno.

Če novejši ukaz razveljavi prejšnjega, lahko prejšnje ukaze verjetno prezremo. Če storitev v oblaku pošlje ukaz za vklop ogrevanja in nato ukaz za njegov izklop, lahko ukaz za vklop prezremo in ga ne pošljemo znova.

Če je treba ukaze obdelati po vrsti, na primer najprej dvigniti robotsko roko, nato pa zapreti prijemalo, jih je treba po vzpostavitvi povezave poslati v pravilnem vrstnem redu.

✅ Kako bi lahko koda naprave ali strežnika po potrebi zagotovila, da se ukazi prek MQTT vedno pošiljajo in obravnavajo v pravilnem vrstnem redu?

---

## 🚀 Izziv

Izziv v zadnjih treh lekcijah je bil našteti čim več naprav IoT, ki jih imate doma, v šoli ali na delovnem mestu, ugotoviti, ali temeljijo na mikrokrmilnikih, enoploščnih računalnikih ali kombinaciji obojega, ter razmisliti o senzorjih in aktuatorjih, ki jih uporabljajo.

Pri teh napravah razmislite, katera sporočila bi lahko pošiljale ali prejemale. Katere telemetrijske podatke pošiljajo? Katera sporočila ali ukaze bi lahko prejemale? Ali menite, da so varne?

## Preizkus znanja po predavanju

[Preizkus znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ponovitev in samostojno učenje

Več o MQTT preberite na strani [MQTT v Wikipediji](https://wikipedia.org/wiki/MQTT).

Poskusite sami zagnati posrednik MQTT z uporabo [Mosquitto](https://www.mosquitto.org) in se z njim povežite iz svoje naprave IoT in strežniške kode.

> 💁 Namig – Mosquitto privzeto ne dovoljuje anonimnih povezav (torej povezav brez uporabniškega imena in gesla), prav tako pa ne dovoljuje povezav izven računalnika, v katerem se izvaja.
> To lahko popravite s [`mosquitto.conf` konfiguracijsko datoteko](https://www.mosquitto.org/man/mosquitto-conf-5.html) z naslednjo vsebino:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Naloga

[Primerjajte MQTT z drugimi komunikacijskimi protokoli in opišite podobnosti ter razlike](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->