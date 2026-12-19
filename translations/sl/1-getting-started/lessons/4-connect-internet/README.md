# Povežite napravo z internetom

![Pregledna sketchnote ponazoritev te lekcije](../../../../../translated_images/sl/lesson-4.7344e074ea68fa54.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta lekcija je bila izvedena v okviru serije [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) pri [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcija je bila izvedena v obliki dveh videoposnetkov – enourne lekcije in enournih uradnih ur, na katerih so podrobneje obravnavani deli lekcije in odgovori na vprašanja.

[![Lekcija 4: Povežite napravo z internetom](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekcija 4: Povežite napravo z internetom – uradne ure](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknite zgornje slike za ogled videoposnetkov

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Uvod

Črka **I** v IoT pomeni **Internet** – povezljivost z oblakom in storitve, ki omogočajo številne funkcije naprav IoT: od zbiranja meritev s senzorjev, povezanih z napravo, do pošiljanja sporočil za upravljanje aktuatorjev. Naprave IoT se običajno povežejo z eno samo storitvijo IoT v oblaku prek standardnega komunikacijskega protokola, ta storitev pa je povezana s preostalimi deli vaše aplikacije IoT – od storitev umetne inteligence za sprejemanje pametnih odločitev na podlagi podatkov do spletnih aplikacij za upravljanje ali poročanje.

> 🎓 Podatki, zbrani s senzorji in poslani v oblak, se imenujejo telemetrija.

Naprave IoT lahko prejemajo sporočila iz oblaka. Sporočila pogosto vsebujejo ukaze – torej navodila za izvedbo dejanja, bodisi znotraj naprave (na primer za ponovni zagon ali posodobitev vdelane programske opreme), bodisi z uporabo aktuatorja (na primer za prižig luči).

V tej lekciji boste spoznali nekatere komunikacijske protokole, ki jih naprave IoT lahko uporabljajo za povezovanje z oblakom, in vrste podatkov, ki jih lahko pošiljajo ali prejemajo. Preizkusili boste oboje in svoji nočni lučki dodali upravljanje prek interneta, logiko za upravljanje LED-diode pa premaknili v kodo »strežnika«, ki se izvaja lokalno.

V tej lekciji bomo obravnavali:

* [Komunikacijski protokoli](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrija](#telemetry)
* [Ukazi](#commands)

## Komunikacijski protokoli

Naprave IoT za komunikacijo z internetom uporabljajo več priljubljenih komunikacijskih protokolov. Najbolj priljubljeni temeljijo na sporočanju z objavljanjem/in naročanjem prek neke vrste posrednika. Naprave IoT se povežejo s posrednikom, objavljajo telemetrijo in se naročijo na ukaze. Storitve v oblaku se prav tako povežejo s posrednikom, se naročijo na vsa telemetrična sporočila in objavljajo ukaze za posamezne naprave ali skupine naprav.

![Naprave IoT se povežejo s posrednikom, objavljajo telemetrijo in se naročijo na ukaze. Storitve v oblaku se povežejo s posrednikom, se naročijo na vso telemetrijo in pošiljajo ukaze posameznim napravam.](../../../../../translated_images/sl/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT je najbolj priljubljen komunikacijski protokol za naprave IoT in je obravnavan v tej lekciji. Med drugimi protokoli sta AMQP in HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) je lahek odprt standardni protokol za sporočanje, ki omogoča pošiljanje sporočil med napravami. Zasnovan je bil leta 1999 za spremljanje naftovodov, 15 let pozneje pa ga je IBM objavil kot odprt standard.

MQTT uporablja enega posrednika in več odjemalcev. Vsi odjemalci se povežejo s posrednikom, ta pa sporočila posreduje ustreznim odjemalcem. Sporočila se usmerjajo po poimenovanih temah, namesto da bi bila poslana neposredno posameznemu odjemalcu. Odjemalec lahko objavi sporočilo v temi, vsi odjemalci, naročeni na to temo, pa ga prejmejo.

![Naprava IoT objavlja telemetrijo v temi /telemetry, storitev v oblaku pa je naročena na to temo](../../../../../translated_images/sl/mqtt.cbf7f21d9adc3e17.webp)

✅ Raziščite: Če imate veliko naprav IoT, kako lahko zagotovite, da bo vaš posrednik MQTT zmogel obdelati vsa sporočila?

### Povežite napravo IoT z MQTT

Prvi korak pri dodajanju upravljanja prek interneta vaši nočni lučki je povezava z MQTT-posrednikom.

#### Naloga

Povežite napravo z MQTT-posrednikom.

V tem delu lekcije boste svojo nočno lučko IoT povezali z internetom, da jo boste lahko upravljali na daljavo. Pozneje v lekciji bo vaša naprava IoT prek MQTT poslala telemetrično sporočilo z ravnjo svetlobe javnemu MQTT-posredniku. Sporočilo bo prejel strežniški program, ki ga boste napisali. Ta program bo preveril raven svetlobe in napravi poslal ukazno sporočilo z navodilom, naj prižge ali ugasne LED-diodo.

Primer uporabe take postavitve v resničnem svetu bi bilo zbiranje podatkov z več svetlobnih senzorjev, preden bi se odločili prižgati luči na mestu z veliko lučmi, na primer na stadionu. Tako bi preprečili prižig luči, če bi bil zakrit le en senzor, na primer zaradi oblaka ali ptice, drugi senzorji pa bi zaznavali dovolj svetlobe.

✅ V katerih drugih okoliščinah bi bilo treba pred pošiljanjem ukazov oceniti podatke z več senzorjev?

Namesto da bi se pri tej nalogi ukvarjali z zapleteno vzpostavitvijo MQTT-posrednika, lahko uporabite javni testni strežnik, na katerem deluje [Eclipse Mosquitto](https://www.mosquitto.org), odprtokodni MQTT-posrednik. Ta testni posrednik je javno dostopen na naslovu [test.mosquitto.org](https://test.mosquitto.org)in za uporabo ne zahteva ustvarjanja računa, zato je odlično orodje za preizkušanje odjemalcev in strežnikov MQTT.

> 💁 Ta testni posrednik je javen in ni varen. Vaše objave lahko posluša kdor koli, zato ga ne uporabljajte za podatke, ki morajo ostati zasebni

![Diagram poteka naloge, ki prikazuje odčitavanje in preverjanje ravni svetlobe ter upravljanje LED-diode](../../../../../translated_images/sl/assignment-1-internet-flow.3256feab5f052fd2.webp)

Za povezavo naprave z MQTT-posrednikom upoštevajte ustrezna navodila spodaj:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-mqtt.md)

### Podrobneje o MQTT

Teme so lahko hierarhične, odjemalci pa se lahko naročijo na različne ravni hierarhije z uporabo nadomestnih znakov. Primer: telemetrična sporočila o temperaturi lahko pošiljate v temo `/telemetry/temperature` in sporočila o vlažnosti v temo `/telemetry/humidity` nato pa se v aplikaciji v oblaku naročite na temo `/telemetry/*` in prejemate telemetrična sporočila o temperaturi in vlažnosti.

Sporočila je mogoče pošiljati z določeno ravnjo kakovosti storitve (QoS), ki določa jamstvo za prejem sporočila.

* Največ enkrat – sporočilo je poslano samo enkrat, odjemalec in posrednik pa ne storita ničesar dodatnega za potrditev dostave (pošlji in pozabi).
* Vsaj enkrat – pošiljatelj večkrat poskusi znova poslati sporočilo, dokler ne prejme potrditve (potrjena dostava).
* Točno enkrat – pošiljatelj in prejemnik izvedeta dvostopenjsko rokovanje, da zagotovita prejem samo ene kopije sporočila (zajamčena dostava).

✅ V katerih primerih bi potrebovali sporočilo z zajamčeno dostavo namesto sporočila po načelu »pošlji in pozabi«?

Čeprav ime vsebuje besedno zvezo Message Queueing (začetnice v MQTT), MQTT v resnici ne podpira čakalnih vrst sporočil. To pomeni, da odjemalec ob prekinitvi povezave in ponovni povezavi ne prejme sporočil, poslanih med prekinitvijo, razen tistih, ki jih je že začel obdelovati s postopkom QoS. Sporočila lahko označite z zastavico za ohranitev. Če je ta zastavica nastavljena, MQTT-posrednik shrani zadnje sporočilo, poslano v temi s to zastavico, in ga pošlje vsem odjemalcem, ki se pozneje naročijo na to temo. Tako odjemalci vedno prejmejo najnovejše sporočilo.

MQTT podpira tudi funkcijo ohranjanja povezave, ki med daljšimi premori med sporočili preverja, ali je povezava še vzpostavljena.

> 🦟 [Mosquitto organizacije Eclipse Foundation](https://mosquitto.org) ponuja brezplačen MQTT-posrednik, ki ga lahko za preizkušanje MQTT zaženete sami, pa tudi javni MQTT-posrednik za preizkušanje kode, ki gostuje na naslovu [test.mosquitto.org](https://test.mosquitto.org).

Povezave MQTT so lahko javne in odprte ali pa šifrirane in zaščitene z uporabniškimi imeni in gesli oziroma potrdili.

> 💁 MQTT za komunikacijo uporablja TCP/IP, isti osnovni omrežni protokol kot HTTP, vendar na drugih vratih. MQTT lahko uporabljate tudi prek spletnih vtičnic za komunikacijo s spletnimi aplikacijami v brskalniku ali v primerih, ko požarni zidovi oziroma druga omrežna pravila blokirajo običajne povezave MQTT.

## Telemetrija

Beseda telemetrija izhaja iz grških korenov, ki pomenijo merjenje na daljavo. Telemetrija je zbiranje podatkov s senzorjev in njihovo pošiljanje v oblak.

> 💁 Ena prvih telemetričnih naprav je bila izumljena v Franciji leta 1874. V Pariz je z Mont Blanca pošiljala podatke o vremenu in višini snežne odeje v realnem času. Uporabljala je fizične žice, saj brezžične tehnologije takrat še niso bile na voljo.

Vrnimo se k primeru pametnega termostata iz 1. lekcije.

![Termostat, povezan z internetom, ki uporablja več sobnih senzorjev](../../../../../translated_images/sl/telemetry.21e5d8b97649d2eb.webp)

Termostat ima temperaturne senzorje za zbiranje telemetrije. Najverjetneje ima vgrajen en temperaturni senzor, lahko pa se prek brezžičnega protokola, kot je [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

primer telemetričnih podatkov, ki bi jih pošiljal, pa bi bil:

| Ime | Vrednost | Opis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperatura, ki jo je izmeril vgrajeni temperaturni senzor termostata |
| `livingroom_temperature` | 19 °C | Temperatura, ki jo je izmeril oddaljeni temperaturni senzor z imenom `livingroom` za določitev prostora, v katerem je |
| `bedroom_temperature` | 21 °C | Temperatura, ki jo je izmeril oddaljeni temperaturni senzor z imenom `bedroom` za določitev prostora, v katerem je |

Storitev v oblaku lahko nato te telemetrične podatke uporabi za sprejemanje odločitev o tem, katere ukaze poslati za upravljanje ogrevanja.

### Pošiljanje telemetrije iz naprave IoT

Naslednji korak pri dodajanju upravljanja prek interneta vaši nočni lučki je pošiljanje telemetričnih podatkov o ravni svetlobe v MQTT-posrednik prek telemetrične teme.

#### Naloga – pošiljanje telemetrije iz naprave IoT

Pošljite telemetrične podatke o ravni svetlobe v MQTT-posrednik.

Podatki so poslani v obliki JSON – okrajšavi za JavaScript Object Notation, standard za kodiranje podatkov v besedilu z uporabo parov/ključ-vrednost.

✅ Če se z JSON še niste srečali, lahko več izveste v dokumentaciji na [JSON.org](https://www.json.org/).

Za pošiljanje telemetrije iz naprave v MQTT-posrednik upoštevajte ustrezna navodila spodaj:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-telemetry.md)

### Prejemanje telemetrije iz MQTT-posrednika

Pošiljanje telemetrije nima smisla, če je na drugi strani nihče ne posluša. Telemetrijske podatke o ravni svetlobe mora nekaj poslušati in obdelati. Takšna »strežniška« koda je vrsta kode, ki bi jo v okviru večje aplikacije IoT namestili v storitev v oblaku, tukaj pa jo boste zagnali lokalno v računalniku (ali na svojem Pi, če programirate neposredno na njem). Strežniško kodo sestavlja aplikacija Python, ki prek MQTT posluša telemetrična sporočila o ravni svetlobe. Pozneje v tej lekciji jo boste dopolnili tako, da bo v odgovor poslala ukazno sporočilo z navodilom za prižig ali ugasnitev LED-diode.

✅ Raziščite: Kaj se zgodi s sporočili MQTT, če jih nihče ne posluša?

#### Namestitev Pythona in VS Code

Če Pythona in VS Code še nimate nameščenih lokalno, ju boste morali namestiti za pisanje strežniške kode. Če uporabljate navidezno napravo IoT ali delate na računalniku Raspberry Pi, lahko ta korak preskočite, saj bi morala biti programa že nameščena in nastavljena.

##### Naloga – namestitev Pythona in VS Code

Namestite Python in VS Code.

1. Namestite Python. Navodila za namestitev najnovejše različice Pythona najdete na strani [za prenos Pythona](https://www.python.org/downloads/) .

1. Namestite Visual Studio Code (VS Code). To je urejevalnik, ki ga boste uporabljali za pisanje kode za navidezno napravo v Pythonu. Navodila za namestitev VS Code najdete v [dokumentaciji za VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Če imate priljubljeno orodje, lahko pri teh lekcijah uporabite kateri koli Pythonov IDE ali urejevalnik, vendar bodo navodila temeljila na uporabi VS Code.

1. Namestite razširitev Pylance za VS Code. Ta razširitev za VS Code zagotavlja podporo za jezik Python. Navodila za namestitev razširitve najdete v [dokumentaciji za razširitev Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Nastavitev navideznega okolja Python

Ena od zmogljivih funkcij Pythona je možnost nameščanja [paketov pip](https://pypi.org) – to so paketi kode, ki so jih napisali drugi in objavili na internetu. Paket pip lahko z enim ukazom namestite v računalnik in ga nato uporabite v svoji kodi. S pip boste namestili paket za komunikacijo prek MQTT.

Privzeto je paket po namestitvi na voljo povsod v računalniku, kar lahko povzroči težave z različicami paketov – na primer, če je ena aplikacija odvisna od različice paketa, ki preneha delovati, ko za drugo aplikacijo namestite novo različico. Tej težavi se lahko izognete tako, da uporabite [navidezno okolje Python](https://docs.python.org/3/library/venv.html), ki je v bistvu kopija Pythona v namenski mapi. Ko namestite pakete pip, se namestijo samo v to mapo.

##### Naloga – nastavitev navideznega okolja Python

Nastavite navidezno okolje Python in namestite pakete pip za MQTT.

1. V terminalu ali ukazni vrstici na poljubnem mestu zaženite naslednji ukaz, da ustvarite novo mapo in se premaknete vanjo:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Zdaj zaženite naslednje, da ustvarite navidezno okolje v mapi `.venv` mapa

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Za ustvarjanje navideznega okolja morate izrecno poklicati `python3` za vsak primer, če imate poleg Pythona 3 nameščen tudi Python 2 (najnovejšo različico). Če imate nameščen Python 2 in pokličete `python` , bo namesto Pythona 3 uporabljen Python 2

1. Aktivirajte navidezno okolje:

    * V sistemu Windows:
        * Če uporabljate ukazni poziv ali ukazni poziv v Windows Terminalu, zaženite:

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

    > 💁 Te ukaze zaženite na istem mestu, kjer ste zagnali ukaz za ustvarjanje navideznega okolja. Nikoli se vam ne bo treba premakniti v mapo `.venv` ; vedno zaženite ukaz za aktivacijo ter vse ukaze za nameščanje paketov ali izvajanje kode iz mape, v kateri ste ustvarili navidezno okolje.

1. Ko je navidezno okolje aktivirano, bo privzeti ukaz `python` zagnal različico Pythona, s katero je bilo ustvarjeno navidezno okolje. Za prikaz različice zaženite naslednji ukaz:

    ```sh
    python --version
    ```

    Izpis bo podoben temu:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Uporabite trenutno podprto različico Pythona. Paho-MQTT 2 zahteva Python 3.7 ali novejši. Če je vaša različica Pythona prestara, namestite podprto različico in znova ustvarite to navidezno okolje.

1. Zaženite naslednje ukaze, da namestite paket pip za [Paho-MQTT](https://pypi.org/project/paho-mqtt/), priljubljeno knjižnico za MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Ta paket pip bo nameščen samo v navideznem okolju in zunaj njega ne bo na voljo.

#### Pisanje kode strežnika

Zdaj lahko kodo strežnika napišete v Pythonu.

##### Naloga – pisanje kode strežnika

Napišite kodo strežnika.

1. V terminalu ali ukazni vrstici zaženite naslednji ukaz v navideznem okolju, da ustvarite datoteko Python z imenom `app.py`:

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

1. Ko se zažene VS Code, bo aktiviral navidezno okolje Python. To bo prikazano v spodnji vrstici stanja:

    ![VS Code s prikazanim izbranim navideznim okoljem](../../../../../translated_images/sl/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Če terminal VS Code že deluje, ko se VS Code zažene, navidezno okolje v njem ne bo aktivirano. Najlažje je, da terminal zaprete z gumbom **Zapri aktivni primerek terminala** :

    ![Gumb »Zapri aktivni primerek terminala« v VS Code](../../../../../translated_images/sl/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Zaženite nov terminal VS Code tako, da izberete *Terminal –> Nov terminal ali pritisnete `` CTRL+` ``. V novem terminalu se bo naložilo navidezno okolje, ukaz za njegovo aktivacijo pa bo prikazan v terminalu. Ime navideznega okolja (`.venv`) bo prikazano tudi v pozivu:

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

    Zamenjajte `<ID>` v 6. vrstici z enoličnim ID-jem, ki ste ga uporabili pri ustvarjanju kode naprave.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. V terminalu VS Code zaženite naslednji ukaz, da zaženete aplikacijo Python:

    ```sh
    python app.py
    ```

    Aplikacija bo začela poslušati sporočila naprave IoT.

1. Prepričajte se, da naprava deluje in pošilja telemetrijska sporočila. Spreminjajte ravni svetlobe, ki jih zaznava fizična ali navidezna naprava. Prejeta sporočila bodo izpisana v terminalu.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Datoteka app.py v navideznem okolju nightlight mora delovati, da lahko datoteka app.py v navideznem okolju nightlight-server prejema poslana sporočila.

> 💁 To kodo najdete v mapi [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Kako pogosto je treba pošiljati telemetrijo?

Pri telemetriji je pomembno razmisliti, kako pogosto meriti in pošiljati podatke. Odgovor je: odvisno. Če merite pogosto, se lahko hitreje odzovete na spremembe meritev, vendar porabite več energije, več pasovne širine, ustvarite več podatkov in potrebujete več virov v oblaku za njihovo obdelavo. Meriti morate dovolj pogosto, vendar ne prepogosto.

Pri termostatu je merjenje vsakih nekaj minut verjetno več kot dovolj, saj se temperature ne spreminjajo tako pogosto. Če merite samo enkrat na dan, lahko sredi sončnega dne ogrevate hišo zaradi nočnih temperatur. Če pa merite vsako sekundo, boste imeli na tisoče po nepotrebnem podvojenih meritev temperature, ki bodo obremenjevale internetno hitrost in pasovno širino uporabnikov (; to je lahko težava za ljudi z omejenimi paketi prenosa podatkov), porabljale bodo več energije, kar je lahko težava pri baterijskih napravah, kot so oddaljeni senzorji, ter povečale stroške ponudnikov za obdelavo in shranjevanje podatkov v oblaku.

Če spremljate podatke o stroju v tovarni, katerega okvara bi lahko povzročila katastrofalno škodo in milijonske izgube prihodkov, bo morda treba meriti večkrat na sekundo. Bolje je porabiti nekaj pasovne širine, kot pa spregledati telemetrijo, ki kaže, da je treba stroj ustaviti in popraviti, preden se pokvari.

> 💁 V tem primeru lahko razmislite o uporabi robne naprave za predhodno obdelavo telemetrije in s tem zmanjšate odvisnost od interneta.

### Izguba povezljivosti

Internetne povezave so lahko nezanesljive, izpadi pa pogosti. Kaj naj naprava IoT stori v takih okoliščinah – naj izgubi podatke ali jih shrani, dokler se povezava ne vzpostavi? Tudi tukaj je odgovor: odvisno.

Pri termostatu se podatki verjetno lahko izgubijo, takoj ko je izmerjena nova temperatura. Ogrevalnega sistema ne zanima, da je bila temperatura pred 20 minutami 20,5 °C, če je zdaj 19 °C; o vklopu ali izklopu ogrevanja odloča trenutna temperatura.

Pri strojih boste morda želeli podatke ohraniti, zlasti če jih uporabljate za iskanje trendov. Obstajajo modeli strojnega učenja, ki lahko zaznajo anomalije v podatkovnih tokovih tako, da analizirajo podatke iz določenega obdobja (– na primer zadnje ure –) in poiščejo neobičajne podatke. To se pogosto uporablja za prediktivno vzdrževanje, pri katerem iščemo znake, da bi se lahko nekaj kmalu pokvarilo, da lahko to popravimo ali zamenjamo, preden se to zgodi. Morda boste želeli poslati vsako telemetrijsko informacijo o stroju, da jo bo mogoče obdelati za zaznavanje anomalij. Ko se naprava IoT znova poveže, bo tako poslala vso telemetrijo, ustvarjeno med izpadom interneta.

Načrtovalci naprav IoT bi morali razmisliti tudi o tem, ali je napravo mogoče uporabljati med izpadom interneta ali izgubo signala zaradi lokacije. Pametni termostat bi moral biti sposoben sprejemati nekatere omejene odločitve o upravljanju ogrevanja, če zaradi izpada ne more pošiljati telemetrije v oblak.

[![Ta ferrari je postal neuporaben, ker ga je nekdo poskušal nadgraditi pod zemljo, kjer ni mobilnega signala](../../../../../translated_images/sl/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Da bi MQTT obvladal izgubo povezljivosti, morata naprava in koda strežnika po potrebi zagotoviti dostavo sporočil. To lahko na primer storita tako, da zahtevata odgovor na vsako poslano sporočilo z dodatnim sporočilom na povratni temi; če odgovora ni, se sporočila ročno postavijo v čakalno vrsto za poznejše ponovno pošiljanje.

## Ukazi

Ukazi so sporočila, ki jih oblak pošlje napravi in ji naročajo, naj nekaj stori. Večinoma gre za ustvarjanje neke vrste izhoda prek aktuatorja, lahko pa je ukaz namenjen sami napravi, na primer za ponovni zagon ali zbiranje dodatne telemetrije in pošiljanje odgovora na ukaz.

![Termostat, povezan z internetom, prejme ukaz za vklop ogrevanja](../../../../../translated_images/sl/commands.d6c06bbbb3a02cce.webp)

Termostat lahko od oblaka prejme ukaz za vklop ogrevanja. Storitev v oblaku na podlagi telemetrijskih podatkov vseh senzorjev odloči, da mora biti ogrevanje vklopljeno, in pošlje ustrezen ukaz.

### Pošiljanje ukazov posredniku MQTT

Naslednji korak pri naši nočni lučki, upravljani prek interneta, je, da koda strežnika napravi IoT pošlje ukaz za upravljanje luči na podlagi zaznane ravni svetlobe.

1. Odprite kodo strežnika v VS Code

1. Za deklaracijo dodajte naslednjo vrstico `client_telemetry_topic` in določite, na katero temo pošiljati ukaze:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Na konec funkcije `handle_telemetry` dodajte naslednjo kodo:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    S tem se na temo za ukaze pošlje sporočilo JSON, v katerem je vrednost `led_on` nastavljena na true ali false, odvisno od tega, ali je raven svetlobe nižja od 300. Če je nižja od 300, se pošlje true, da naprava prižge LED.

1. Kodo zaženite kot prej

1. Spreminjajte ravni svetlobe, ki jih zaznava fizična ali navidezna naprava. Prejeta sporočila in poslani ukazi bodo izpisani v terminalu:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrija in ukazi se pošiljajo vsak na svojo temo. To pomeni, da se bo telemetrija več naprav prikazovala na isti telemetrijski temi, ukazi za več naprav pa na isti temi za ukaze. Če želite poslati ukaz določeni napravi, lahko uporabite več tem, poimenovanih z enoličnim ID-jem naprave, na primer `/commands/device1`, `/commands/device2`. Tako lahko naprava posluša samo sporočila, namenjena njej.

> 💁 To kodo najdete v mapi [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Obravnava ukazov v napravi IoT

Zdaj, ko se ukazi pošiljajo s strežnika, lahko napravi IoT dodate kodo za njihovo obravnavo in upravljanje LED.

Upoštevajte ustrezni spodnji korak za poslušanje ukazov posrednika MQTT:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-commands.md)

Ko napišete in zaženete to kodo, poskusite spreminjati ravni svetlobe. Opazujte izhod na strežniku in napravi ter spremljajte LED med spreminjanjem ravni svetlobe.

### Izguba povezljivosti

Kaj naj stori storitev v oblaku, če mora poslati ukaz napravi IoT, ki ni povezana? Tudi tukaj je odgovor: odvisno.

Če najnovejši ukaz nadomesti prejšnjega, lahko prejšnje ukaze verjetno prezremo. Če storitev v oblaku pošlje ukaz za vklop ogrevanja in nato še ukaz za izklop, lahko ukaz za vklop prezremo in ga ne pošljemo znova.

Če je treba ukaze obdelati v zaporedju – na primer dvigniti robotsko roko in nato zapreti prijemalo – jih je treba po ponovni vzpostavitvi povezave poslati v pravilnem vrstnem redu.

✅ Kako bi lahko koda naprave ali strežnika po potrebi zagotovila, da se ukazi prek MQTT vedno pošljejo in obravnavajo v pravilnem vrstnem redu?

---

## 🚀 Izziv

Izziv v zadnjih treh lekcijah je bil našteti čim več naprav IoT, ki jih imate doma, v šoli ali na delovnem mestu, ugotoviti, ali temeljijo na mikrokontrolerjih, enoploščnih računalnikih ali kombinaciji obojega, ter razmisliti, katere senzorje in aktuatorje uporabljajo.

Pri teh napravah razmislite, katera sporočila bi lahko pošiljale ali prejemale. Kakšno telemetrijo pošiljajo? Katera sporočila ali ukaze bi lahko prejemale? Ali menite, da so varne?

## Preverjanje znanja po predavanju

[Preverjanje znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Ponovitev in samostojno učenje

Več o MQTT preberite na strani [MQTT v Wikipediji](https://wikipedia.org/wiki/MQTT).

Poskusite sami zagnati posrednik MQTT z uporabo [Mosquitto](https://www.mosquitto.org) in se z njim povežite iz kode naprave IoT in strežnika.

> 💁 Namig – Mosquitto privzeto ne dovoljuje anonimnih povezav (tj. povezovanja brez uporabniškega imena in gesla), prav tako pa ne dovoljuje povezav zunaj računalnika, v katerem se izvaja.
> To lahko odpravite z [`mosquitto.conf` konfiguracijsko datoteko](https://www.mosquitto.org/man/mosquitto-conf-5.html) z naslednjo vsebino:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Naloga

[Primerjajte MQTT z drugimi komunikacijskimi protokoli in opišite razlike](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->