# Pripojte svoje zariadenie na internet

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-4.7344e074ea68fa54.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Táto lekcia bola súčasťou série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) od spoločnosti [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcia bola rozdelená na 2 videá – hodinovú lekciu a hodinové konzultačné stretnutie, ktoré sa podrobnejšie venovalo častiam lekcie a odpovedalo na otázky.

[![Lekcia 4: Pripojte svoje zariadenie na internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekcia 4: Pripojte svoje zariadenie na internet – konzultačné hodiny](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknutím na obrázky vyššie si pozrite videá

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Úvod

Písmeno **I** v IoT znamená **Internet** – cloudové pripojenie a služby, ktoré umožňujú využívať mnohé funkcie zariadení IoT, od zhromažďovania meraní zo senzorov pripojených k zariadeniu až po odosielanie správ na ovládanie akčných členov. Zariadenia IoT sa zvyčajne pripájajú k jednej cloudovej službe IoT pomocou štandardného komunikačného protokolu. Táto služba je následne prepojená so zvyškom vašej aplikácie IoT, od služieb umelej inteligencie na inteligentné rozhodovanie na základe vašich údajov až po webové aplikácie na ovládanie alebo vytváranie prehľadov.

> 🎓 Údaje zhromaždené zo senzorov a odoslané do cloudu sa nazývajú telemetria.

Zariadenia IoT môžu prijímať správy z cloudu. Správy často obsahujú príkazy, teda pokyny na vykonanie určitej akcie, a to buď interne (napríklad reštartovanie alebo aktualizáciu firmvéru), alebo pomocou akčného člena (napríklad zapnutím svetla).

V tejto lekcii sa oboznámite s niektorými komunikačnými protokolmi, pomocou ktorých sa zariadenia IoT môžu pripájať ku cloudu, a s typmi údajov, ktoré môžu odosielať alebo prijímať. Vyskúšate si oboje v praxi a pridáte internetové ovládanie nočnej lampy, pričom logiku ovládania LED diódy presuniete do „serverového“ kódu spúšťaného lokálne.

V tejto lekcii sa budeme venovať:

* [Komunikačné protokoly](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Príkazy](#commands)

## Komunikačné protokoly

Zariadenia IoT používajú na komunikáciu s internetom viacero obľúbených komunikačných protokolov. Najpopulárnejšie sú založené na posielaní správ typu publikovanie//odoberanie prostredníctvom určitého sprostredkovateľa. Zariadenia IoT sa pripájajú k sprostredkovateľovi, publikujú telemetriu a odoberajú príkazy. Ku sprostredkovateľovi sa pripájajú aj cloudové služby, ktoré odoberajú všetky telemetrické správy a publikujú príkazy pre konkrétne zariadenia alebo skupiny zariadení.

![Zariadenia IoT sa pripájajú k sprostredkovateľovi, publikujú telemetriu a odoberajú príkazy. Cloudové služby sa pripájajú k sprostredkovateľovi, odoberajú všetku telemetriu a odosielajú príkazy konkrétnym zariadeniam.](../../../../../translated_images/sk/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT je najpopulárnejší komunikačný protokol pre zariadenia IoT a venujeme sa mu v tejto lekcii. Medzi ďalšie protokoly patria AMQP a HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) je odľahčený otvorený štandardný protokol na posielanie správ medzi zariadeniami. Bol navrhnutý v roku 1999 na monitorovanie ropovodov a o 15 rokov neskôr ho spoločnosť IBM zverejnila ako otvorený štandard.

MQTT využíva jedného sprostredkovateľa a viacerých klientov. Všetci klienti sa pripájajú k sprostredkovateľovi, ktorý smeruje správy príslušným klientom. Správy sa smerujú pomocou pomenovaných tém, nie priamo jednotlivým klientom. Klient môže publikovať do témy a správu dostanú všetci klienti, ktorí odoberajú túto tému.

![Zariadenie IoT publikuje telemetriu do témy /telemetry a cloudová služba odoberá správy z tejto témy](../../../../../translated_images/sk/mqtt.cbf7f21d9adc3e17.webp)

✅ Urobte si prieskum. Ak máte veľa zariadení IoT, ako zabezpečíte, aby váš sprostredkovateľ MQTT zvládol všetky správy?

### Pripojte zariadenie IoT k MQTT

Prvým krokom pri pridávaní internetového ovládania nočnej lampy je jej pripojenie k sprostredkovateľovi MQTT.

#### Úloha

Pripojte zariadenie k sprostredkovateľovi MQTT.

V tejto časti lekcie pripojíte nočnú lampu IoT na internet, aby ju bolo možné ovládať na diaľku. Neskôr v tejto lekcii vaše zariadenie IoT odošle cez MQTT správu s telemetriou úrovne osvetlenia do verejného sprostredkovateľa MQTT. Túto správu spracuje serverový kód, ktorý napíšete. Kód skontroluje úroveň osvetlenia a odošle zariadeniu späť príkazovú správu, ktorá mu povie, aby LED diódu zaplo alebo vyplo.

Príkladom využitia takéhoto nastavenia v praxi môže byť zhromažďovanie údajov z viacerých svetelných senzorov pred rozhodnutím o zapnutí svetiel na mieste s veľkým počtom svetiel, napríklad na štadióne. Vďaka tomu by sa svetlá nezapli, ak by bol zakrytý iba jeden senzor, napríklad oblakom alebo vtákom, a ostatné senzory by zaznamenali dostatok svetla.

✅ V akých ďalších situáciách by bolo potrebné vyhodnotiť údaje z viacerých senzorov pred odoslaním príkazov?

Namiesto toho, aby ste v rámci tejto úlohy riešili zložité nastavovanie sprostredkovateľa MQTT, môžete použiť verejný testovací server, na ktorom beží [Eclipse Mosquitto](https://www.mosquitto.org), sprostredkovateľ MQTT s otvoreným zdrojovým kódom. Tento testovací sprostredkovateľ je verejne dostupný na adrese [test.mosquitto.org](https://test.mosquitto.org)a nevyžaduje vytvorenie účtu, takže je skvelým nástrojom na testovanie klientov a serverov MQTT.

> 💁 Tento testovací sprostredkovateľ je verejný a nezabezpečený. Ktokoľvek môže počúvať, čo publikujete, preto by ste ho nemali používať na žiadne údaje, ktoré majú zostať súkromné

![Vývojový diagram úlohy znázorňujúci odčítavanie a kontrolu úrovne osvetlenia a ovládanie LED diódy](../../../../../translated_images/sk/assignment-1-internet-flow.3256feab5f052fd2.webp)

Podľa príslušného postupu nižšie pripojte zariadenie k sprostredkovateľovi MQTT:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-mqtt.md)

### Podrobnejšie o MQTT

Témy môžu mať hierarchickú štruktúru a klienti sa môžu prihlasovať na odber rôznych úrovní hierarchie pomocou zástupných znakov. Môžete napríklad odosielať telemetrické správy o teplote do témy `/telemetry/temperature` a správy o vlhkosti do témy `/telemetry/humidity` a potom sa vo svojej cloudovej aplikácii prihlásiť na odber témy `/telemetry/*` a prijímať tak telemetrické správy o teplote aj vlhkosti.

Správy možno odosielať s úrovňou kvality služby (QoS), ktorá určuje záruku doručenia správy.

* Najviac raz – správa sa odošle iba raz a klient ani sprostredkovateľ nepodniknú ďalšie kroky na potvrdenie jej doručenia (odoslanie bez potvrdenia).
* Aspoň raz – odosielateľ opakovane posiela správu, kým nedostane potvrdenie (potvrdené doručenie).
* Presne raz – odosielateľ a príjemca uskutočnia dvojúrovňový handshake, aby sa zaistilo prijatie iba jednej kópie správy (zaručené doručenie).

✅ V akých situáciách by mohlo byť potrebné zaručené doručenie namiesto odoslania bez potvrdenia?

Hoci názov Message Queueing (v skratke MQTT), tento protokol v skutočnosti nepodporuje fronty správ. To znamená, že ak sa klient odpojí a potom znova pripojí, nedostane správy odoslané počas jeho odpojenia, s výnimkou správ, ktorých spracovanie už začal v rámci procesu QoS. Správam možno nastaviť príznak uchovávania. Ak je nastavený, sprostredkovateľ MQTT uloží poslednú správu odoslanú do témy s týmto príznakom a pošle ju každému klientovi, ktorý sa neskôr prihlási na odber tejto témy. Klienti tak vždy dostanú najnovšiu správu.

MQTT podporuje aj funkciu udržiavania spojenia, ktorá počas dlhších prestávok medzi správami kontroluje, či je spojenie stále aktívne.

> 🦟 [Mosquitto od Eclipse Foundation](https://mosquitto.org) ponúka bezplatného sprostredkovateľa MQTT, ktorého môžete spustiť sami a experimentovať s MQTT, ako aj verejného sprostredkovateľa MQTT na testovanie kódu, ktorý je dostupný na adrese [test.mosquitto.org](https://test.mosquitto.org).

Pripojenia MQTT môžu byť verejné a otvorené alebo šifrované a zabezpečené pomocou používateľských mien a hesiel či certifikátov.

> 💁 MQTT komunikuje cez TCP/IP, rovnaký základný sieťový protokol ako HTTP, ale na inom porte. MQTT môžete používať aj cez websockets na komunikáciu s webovými aplikáciami spustenými v prehliadači alebo v situáciách, keď brány firewall či iné sieťové pravidlá blokujú štandardné pripojenia MQTT.

## Telemetria

Slovo telemetria pochádza z gréckych koreňov a znamená vzdialené meranie. Telemetria je zhromažďovanie údajov zo senzorov a ich odosielanie do cloudu.

> 💁 Jeden z prvých telemetrických prístrojov bol vynájdený vo Francúzsku v roku 1874 a odosielal aktuálne údaje o počasí a výške snehu z Mont Blancu do Paríža. Využíval fyzické káble, keďže bezdrôtové technológie v tom čase neboli dostupné.

Vráťme sa k príkladu inteligentného termostatu z 1. lekcie.

![Termostat pripojený na internet, ktorý využíva viacero izbových senzorov](../../../../../translated_images/sk/telemetry.21e5d8b97649d2eb.webp)

Termostat má teplotné senzory na zhromažďovanie telemetrie. S najväčšou pravdepodobnosťou má jeden zabudovaný teplotný senzor a môže sa bezdrôtovo pripájať k viacerým externým teplotným senzorom pomocou protokolu, ako je napríklad [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Príklad telemetrických údajov, ktoré by odosielal:

| Názov | Hodnota | Popis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Teplota nameraná zabudovaným teplotným senzorom termostatu |
| `livingroom_temperature` | 19 °C | Teplota nameraná vzdialeným teplotným senzorom s názvom `livingroom` označujúcim miestnosť, v ktorej sa nachádza |
| `bedroom_temperature` | 21 °C | Teplota nameraná vzdialeným teplotným senzorom s názvom `bedroom` označujúcim miestnosť, v ktorej sa nachádza |

Cloudová služba potom môže pomocou týchto telemetrických údajov rozhodnúť, aké príkazy odoslať na ovládanie kúrenia.

### Odosielanie telemetrie zo zariadenia IoT

Ďalším krokom pri pridávaní internetového ovládania nočnej lampy je odosielanie telemetrie úrovne osvetlenia do sprostredkovateľa MQTT v téme určenej pre telemetriu.

#### Úloha – odosielanie telemetrie zo zariadenia IoT

Odošlite telemetriu úrovne osvetlenia do sprostredkovateľa MQTT.

Údaje sa odosielajú zakódované vo formáte JSON, čo je skratka pre JavaScript Object Notation, štandard na kódovanie textových údajov pomocou dvojíc kľúč/– hodnota.

✅ Ak ste sa s formátom JSON ešte nestretli, viac informácií nájdete v dokumentácii na stránke [JSON.org](https://www.json.org/).

Podľa príslušného postupu nižšie odošlite telemetriu zo zariadenia do sprostredkovateľa MQTT:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-telemetry.md)

### Prijímanie telemetrie zo sprostredkovateľa MQTT

Odosielanie telemetrie nemá zmysel, ak ju na druhej strane nikto nepočúva. Na spracovanie údajov musí telemetriu o úrovni osvetlenia niečo prijímať. Tento „serverový“ kód je podobný kódu, ktorý by ste nasadili do cloudovej služby ako súčasť väčšej aplikácie IoT, no v tomto prípade ho spustíte lokálne na počítači (alebo na zariadení Pi, ak na ňom programujete priamo). Serverový kód tvorí aplikácia v jazyku Python, ktorá cez MQTT počúva telemetrické správy s údajmi o úrovni osvetlenia. Neskôr v tejto lekcii ju upravíte tak, aby odosielala späť príkazovú správu s pokynmi na zapnutie alebo vypnutie LED diódy.

✅ Urobte si prieskum: Čo sa stane so správami MQTT, ak ich nikto nepočúva?

#### Inštalácia Pythonu a VS Code

Ak nemáte lokálne nainštalovaný Python a VS Code, budete si ich musieť nainštalovať, aby ste mohli vytvoriť serverový kód. Ak používate virtuálne zariadenie IoT alebo pracujete na Raspberry Pi, tento krok môžete preskočiť, pretože by už mali byť nainštalované a nakonfigurované.

##### Úloha – inštalácia Pythonu a VS Code

Nainštalujte Python a VS Code.

1. Nainštalujte Python. Pokyny na inštaláciu najnovšej verzie Pythonu nájdete na stránke [na stiahnutie Pythonu](https://www.python.org/downloads/) .

1. Nainštalujte Visual Studio Code (VS Code). Tento editor budete používať na písanie kódu virtuálneho zariadenia v jazyku Python. Pokyny na inštaláciu nájdete v [dokumentácii k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Ak máte obľúbený nástroj, na tieto lekcie môžete použiť ľubovoľné vývojové prostredie alebo editor pre Python. Pokyny v lekciách však vychádzajú z používania VS Code.

1. Nainštalujte rozšírenie Pylance pre VS Code. Toto rozšírenie poskytuje podporu jazyka Python pre VS Code. Pokyny nájdete v [dokumentácii k rozšíreniu Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Konfigurácia virtuálneho prostredia Pythonu

Jednou z výkonných funkcií Pythonu je možnosť inštalovať [balíky pip](https://pypi.org) – ide o balíky kódu, ktoré napísali iní ľudia a zverejnili na internete. Balík pip môžete nainštalovať do počítača jediným príkazom a potom ho použiť vo svojom kóde. Pomocou pip nainštalujete balík na komunikáciu cez MQTT.

Štandardne je balík po nainštalovaní dostupný v celom počítači, čo môže viesť k problémom s verziami balíkov – napríklad keď jedna aplikácia závisí od určitej verzie balíka, ktorá prestane fungovať po nainštalovaní novej verzie pre inú aplikáciu. Tomuto problému sa môžete vyhnúť pomocou [virtuálneho prostredia Pythonu](https://docs.python.org/3/library/venv.html), čo je v podstate kópia Pythonu vo vyhradenom priečinku. Po nainštalovaní balíkov pip sa nainštalujú iba do tohto priečinka.

##### Úloha – konfigurácia virtuálneho prostredia Pythonu

Nakonfigurujte virtuálne prostredie Pythonu a nainštalujte balíky MQTT pomocou pip.

1. V termináli alebo príkazovom riadku spustite na ľubovoľnom mieste nasledujúci príkaz, ktorým vytvoríte nový priečinok a prejdete doň:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Teraz spustite nasledujúci príkaz na vytvorenie virtuálneho prostredia v priečinku `.venv` priečinka

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Na vytvorenie virtuálneho prostredia musíte explicitne zavolať `python3` pre prípad, že máte okrem Pythonu 3 nainštalovaný aj Python 2, (najnovšiu verziu). Ak máte nainštalovaný Python 2 a zavoláte `python` , použije sa Python 2 namiesto Pythonu 3

1. Aktivujte virtuálne prostredie:

    * V systéme Windows:
        * Ak používate príkazový riadok alebo príkazový riadok v aplikácii Windows Terminal, spustite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Ak používate PowerShell, spustite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * V systéme macOS alebo Linux spustite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Tieto príkazy by ste mali spúšťať z rovnakého umiestnenia, v ktorom ste spustili príkaz na vytvorenie virtuálneho prostredia. Nikdy nebudete musieť prejsť do priečinka `.venv` . Príkaz na aktiváciu, ako aj príkazy na inštaláciu balíkov alebo spustenie kódu, vždy spúšťajte z priečinka, v ktorom ste vytvorili virtuálne prostredie.

1. Po aktivovaní virtuálneho prostredia spustí predvolený príkaz `python` verziu Pythonu, pomocou ktorej bolo virtuálne prostredie vytvorené. Verziu zistíte spustením nasledujúceho príkazu:

    ```sh
    python --version
    ```

    Výstup bude podobný tomuto:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Používajte aktuálne podporovanú verziu Pythonu. Paho-MQTT 2 vyžaduje Python 3.7 alebo novší. Ak je vaša verzia Pythonu príliš stará, nainštalujte podporovanú verziu a vytvorte toto virtuálne prostredie znova.

1. Spustite nasledujúce príkazy na inštaláciu balíka pip pre [Paho-MQTT](https://pypi.org/project/paho-mqtt/), obľúbenú knižnicu MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Tento balík pip sa nainštaluje iba do virtuálneho prostredia a mimo neho nebude dostupný.

#### Napíšte kód servera

Kód servera teraz môžete napísať v jazyku Python.

##### Úloha – napísanie kódu servera

Napíšte kód servera.

1. V termináli alebo príkazovom riadku spustite v rámci virtuálneho prostredia nasledujúci príkaz, ktorým vytvoríte súbor Python s názvom `app.py`:

    * V systéme Windows spustite:

        ```cmd
        type nul > app.py
        ```

    * V systéme macOS alebo Linux spustite:

        ```cmd
        touch app.py
        ```

1. Otvorte aktuálny priečinok vo VS Code:

    ```sh
    code .
    ```

1. Po spustení VS Code sa aktivuje virtuálne prostredie Pythonu. Informácia o tom sa zobrazí v dolnom stavovom riadku:

    ![VS Code so zobrazeným vybratým virtuálnym prostredím](../../../../../translated_images/sk/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ak už bol terminál VS Code spustený pri štarte VS Code, virtuálne prostredie v ňom nebude aktivované. Najjednoduchšie je ukončiť terminál pomocou tlačidla **Ukončiť aktívnu inštanciu terminálu** :

    ![Tlačidlo VS Code na ukončenie aktívnej inštancie terminálu](../../../../../translated_images/sk/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Spustite nový terminál VS Code výberom možnosti *Terminál –> Nový terminál alebo stlačením `` CTRL+` ``. V novom termináli sa načíta virtuálne prostredie a zobrazí sa volanie na jeho aktiváciu. Názov virtuálneho prostredia (`.venv`) sa zobrazí aj v príkazovom riadku:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otvorte súbor `app.py` v prieskumníkovi VS Code a pridajte nasledujúci kód:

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

    Nahraďte `<ID>` na riadku 6 jedinečným ID, ktoré ste použili pri vytváraní kódu zariadenia.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. V termináli VS Code spustite nasledujúci príkaz na spustenie aplikácie Python:

    ```sh
    python app.py
    ```

    Aplikácia začne počúvať správy zo zariadenia IoT.

1. Uistite sa, že vaše zariadenie beží a odosiela telemetrické správy. Zmeňte úrovne osvetlenia zaznamenávané fyzickým alebo virtuálnym zariadením. Prijímané správy sa budú vypisovať v termináli.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Súbor app.py vo virtuálnom prostredí nightlight musí byť spustený, aby súbor app.py vo virtuálnom prostredí nightlight-server mohol prijímať odosielané správy.

> 💁 Tento kód nájdete v priečinku [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Ako často by sa mala odosielať telemetria?

Pri telemetrii je dôležité zvážiť, ako často merať a odosielať údaje. Odpoveď znie: záleží na okolnostiach. Častým meraním môžete rýchlejšie reagovať na zmeny nameraných hodnôt, spotrebujete však viac energie a šírky pásma, vytvoríte viac údajov a na ich spracovanie budete potrebovať viac cloudových zdrojov. Merajte dostatočne často, ale nie príliš často.

V prípade termostatu pravdepodobne úplne stačí merať každých pár minút, pretože teploty sa tak často nemenia. Ak budete merať iba raz denne, môže sa stať, že budete uprostred slnečného dňa vykurovať dom podľa nočných teplôt. Ak budete merať každú sekundu, získate tisíce zbytočne duplicitných meraní teploty, ktoré budú spotrebúvať internetovú rýchlosť a šírku pásma používateľov (čo je problém pre ľudí s tarifami s obmedzeným objemom dát), spotrebúvať viac energie, čo môže byť problém pri zariadeniach napájaných z batérií, ako sú vzdialené snímače, a zvyšovať náklady poskytovateľa na cloudové výpočtové zdroje potrebné na spracovanie a ukladanie údajov.

Ak monitorujete údaje zo zariadenia v továrni, ktorého porucha by mohla spôsobiť katastrofálne škody a straty príjmov v miliónoch dolárov, môže byť potrebné merať niekoľkokrát za sekundu. Je lepšie plytvať šírkou pásma, ako prehliadnuť telemetriu signalizujúcu, že treba stroj zastaviť a opraviť skôr, než sa pokazí.

> 💁 V takom prípade môžete zvážiť použitie okrajového zariadenia, ktoré telemetriu najprv spracuje a zníži tak závislosť od internetu.

### Strata pripojenia

Internetové pripojenia môžu byť nespoľahlivé a výpadky sú bežné. Čo má zariadenie IoT v takej situácii robiť – stratiť údaje alebo ich ukladať, kým sa pripojenie neobnoví? Aj tu záleží na okolnostiach.

V prípade termostatu možno údaje zahodiť hneď po zaznamenaní novej teploty. Vykurovací systém nezaujíma, že pred 20 minútami bolo 20,5 °C, ak je teraz 19 °C. O tom, či má byť kúrenie zapnuté alebo vypnuté, rozhoduje aktuálna teplota.

V prípade strojov možno budete chcieť údaje uchovávať, najmä ak sa používajú na vyhľadávanie trendov. Existujú modely strojového učenia, ktoré dokážu odhaliť anomálie v prúdoch údajov tak, že analyzujú údaje za vymedzené časové obdobie (napríklad za poslednú hodinu) a vyhľadávajú neobvyklé údaje. Často sa to používa na prediktívnu údržbu, pri ktorej sa hľadajú náznaky, že sa niečo čoskoro pokazí, aby sa to dalo opraviť alebo vymeniť skôr, než k tomu dôjde. Možno budete chcieť odosielať na spracovanie každý kúsok telemetrie zo stroja, aby sa dali odhaľovať anomálie. Keď sa teda zariadenie IoT znova pripojí, odošle všetku telemetriu vytvorenú počas výpadku internetu.

Návrhári zariadení IoT by tiež mali zvážiť, či sa zariadenie dá používať počas výpadku internetu alebo straty signálu spôsobenej jeho umiestnením. Inteligentný termostat by mal byť schopný vykonať aspoň niekoľko základných rozhodnutí o ovládaní kúrenia, aj keď pre výpadok nemôže odosielať telemetriu do cloudu.

[![Toto Ferrari sa znefunkčnilo, pretože sa ho niekto pokúsil aktualizovať v podzemí, kde nie je mobilný signál](../../../../../translated_images/sk/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Aby MQTT zvládlo stratu pripojenia, zariadenie a kód servera musia zabezpečiť doručenie správ, ak je to potrebné. Môžu napríklad vyžadovať, aby každá odoslaná správa dostala odpoveď v podobe ďalšej správy na téme odpovedí; ak odpoveď nepríde, správa sa manuálne zaradí do frontu na neskoršie opätovné odoslanie.

## Príkazy

Príkazy sú správy odosielané z cloudu do zariadenia, ktoré mu určujú, aby niečo vykonalo. Väčšinou ide o pokyn na určitý výstup prostredníctvom akčného člena, no môže ísť aj o pokyn určený samotnému zariadeniu, napríklad na reštartovanie alebo zhromaždenie ďalšej telemetrie a jej odoslanie ako odpovede na príkaz.

![Termostat pripojený na internet prijíma príkaz na zapnutie kúrenia](../../../../../translated_images/sk/commands.d6c06bbbb3a02cce.webp)

Termostat môže z cloudu dostať príkaz na zapnutie kúrenia. Ak sa cloudová služba na základe telemetrických údajov zo všetkých snímačov rozhodne, že kúrenie má byť zapnuté, odošle príslušný príkaz.

### Odosielanie príkazov do sprostredkovateľa MQTT

Ďalším krokom pri našom nočnom svetle ovládanom cez internet je doplniť do kódu servera odosielanie príkazov zariadeniu IoT, aby sa svetlo ovládalo podľa zaznamenanej úrovne osvetlenia.

1. Otvorte kód servera vo VS Code

1. Pridajte nasledujúci riadok za deklaráciu `client_telemetry_topic` a určte tak tému, na ktorú sa budú odosielať príkazy:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Pridajte nasledujúci kód na koniec funkcie `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Týmto sa na tému príkazov odošle správa JSON s hodnotou `led_on` nastavenou na true alebo false podľa toho, či je úroveň osvetlenia nižšia ako 300. Ak je nižšia ako 300, odošle sa true, čím sa zariadeniu prikáže zapnúť LED.

1. Spustite kód ako predtým

1. Zmeňte úrovne osvetlenia zaznamenávané fyzickým alebo virtuálnym zariadením. Prijímané správy a odosielané príkazy sa zobrazia v termináli:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetria aj príkazy sa odosielajú vždy na jednu spoločnú tému. To znamená, že telemetria z viacerých zariadení sa zobrazí na rovnakej téme telemetrie a príkazy pre viaceré zariadenia sa zobrazia na rovnakej téme príkazov. Ak chcete odoslať príkaz konkrétnemu zariadeniu, môžete použiť viacero tém pomenovaných podľa jedinečného ID zariadenia, napríklad `/commands/device1`, `/commands/device2`. Zariadenie tak môže počúvať správy určené iba jemu.

> 💁 Tento kód nájdete v priečinku [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Spracovanie príkazov v zariadení IoT

Keďže server teraz odosiela príkazy, môžete do zariadenia IoT pridať kód, ktorý ich bude spracúvať a ovládať LED.

Podľa toho, aké zariadenie používate, postupujte podľa príslušného kroku na počúvanie príkazov zo sprostredkovateľa MQTT:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-commands.md)

Po napísaní a spustení tohto kódu skúšajte meniť úrovne osvetlenia. Sledujte výstup servera a zariadenia aj LED pri zmene úrovne osvetlenia.

### Strata pripojenia

Čo má cloudová služba robiť, ak potrebuje odoslať príkaz zariadeniu IoT, ktoré je offline? Aj tu záleží na okolnostiach.

Ak novší príkaz nahrádza starší, staršie príkazy možno možno ignorovať. Ak cloudová služba odošle príkaz na zapnutie kúrenia a potom príkaz na jeho vypnutie, príkaz na zapnutie možno ignorovať a neposielať znova.

Ak je potrebné príkazy spracovať v poradí, napríklad najprv zdvihnúť rameno robota a potom zatvoriť chápadlo, po obnovení pripojenia ich treba odoslať v správnom poradí.

✅ Ako by mohlo zariadenie alebo kód servera zabezpečiť, aby sa príkazy v prípade potreby vždy odosielali a spracúvali v správnom poradí cez MQTT?

---

## 🚀 Výzva

Výzvou v predchádzajúcich troch lekciách bolo spísať čo najviac zariadení IoT vo vašej domácnosti, škole alebo na pracovisku, rozhodnúť, či sú založené na mikrokontroléroch alebo jednodoskových počítačoch, prípadne na ich kombinácii, a zamyslieť sa nad tým, aké snímače a akčné členy používajú.

Pri týchto zariadeniach sa zamyslite nad tým, aké správy môžu odosielať alebo prijímať. Akú telemetriu odosielajú? Aké správy alebo príkazy môžu prijímať? Myslíte si, že sú zabezpečené?

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Opakovanie a samoštúdium

Prečítajte si viac o MQTT na stránke [Wikipedia o MQTT](https://wikipedia.org/wiki/MQTT).

Skúste spustiť vlastný broker MQTT pomocou [Mosquitto](https://www.mosquitto.org) a pripojte sa k nemu zo svojho IoT zariadenia a kódu servera.

> 💁 Tip – Mosquitto predvolene nepovoľuje anonymné pripojenia (teda pripojenie bez používateľského mena a hesla), ani pripojenia mimo počítača, na ktorom beží.
> Môžete to napraviť pomocou [`mosquitto.conf` konfiguračného súboru](https://www.mosquitto.org/man/mosquitto-conf-5.html) s nasledujúcim obsahom:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Zadanie

[Porovnajte MQTT s inými komunikačnými protokolmi a poukážte na rozdiely.](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->