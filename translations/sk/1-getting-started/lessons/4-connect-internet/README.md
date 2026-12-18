# Pripojte svoje zariadenie k internetu

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-4.7344e074ea68fa54.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Táto lekcia bola súčasťou [série Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekcia pozostávala z 2 videí – hodinovej lekcie a hodinovej konzultačnej hodiny, ktorá sa podrobnejšie venovala častiam lekcie a odpovedala na otázky.

[![Lekcia 4: Pripojte svoje zariadenie k internetu](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekcia 4: Pripojte svoje zariadenie k internetu – konzultačná hodina](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknutím na obrázky vyššie si pozriete videá

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Úvod

Písmeno **I** v IoT znamená **internet** – cloudové pripojenie a služby, ktoré umožňujú množstvo funkcií zariadení IoT, od zhromažďovania meraní zo snímačov pripojených k zariadeniu až po odosielanie správ na ovládanie akčných členov. Zariadenia IoT sa zvyčajne pripájajú k jedinej cloudovej službe IoT pomocou štandardného komunikačného protokolu. Táto služba je následne prepojená so zvyškom vašej aplikácie IoT – od služieb AI, ktoré na základe vašich údajov prijímajú inteligentné rozhodnutia, až po webové aplikácie na ovládanie alebo vytváranie prehľadov.

> 🎓 Údaje zozbierané zo snímačov a odoslané do cloudu sa nazývajú telemetria.

Zariadenia IoT môžu prijímať správy z cloudu. Tieto správy často obsahujú príkazy, teda pokyny na vykonanie určitej akcie, buď interne (napríklad reštartovanie alebo aktualizáciu firmvéru), alebo pomocou akčného člena (napríklad rozsvietenie svetla).

V tejto lekcii sa oboznámite s niektorými komunikačnými protokolmi, ktoré môžu zariadenia IoT používať na pripojenie ku cloudu, a s typmi údajov, ktoré môžu odosielať alebo prijímať. Vyskúšate si oboje v praxi a pridáte do nočného svetla ovládanie cez internet, pričom logiku ovládania LED presuniete do kódu „servera“, ktorý sa spúšťa lokálne.

V tejto lekcii sa budeme venovať týmto témam:

* [Komunikačné protokoly](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetria](#telemetry)
* [Príkazy](#commands)

## Komunikačné protokoly

Zariadenia IoT na komunikáciu s internetom používajú viacero obľúbených komunikačných protokolov. Najobľúbenejšie sú založené na správach typu publikovanie//odber cez nejaký druh sprostredkovateľa. Zariadenia IoT sa pripájajú k sprostredkovateľovi, publikujú telemetriu a prihlasujú sa na odber príkazov. Cloudové služby sa tiež pripájajú k sprostredkovateľovi, prihlasujú sa na odber všetkých telemetrických správ a publikujú príkazy určené konkrétnym zariadeniam alebo skupinám zariadení.

![Zariadenia IoT sa pripájajú k sprostredkovateľovi, publikujú telemetriu a prihlasujú sa na odber príkazov. Cloudové služby sa pripájajú k sprostredkovateľovi, prihlasujú sa na odber všetkej telemetrie a odosielajú príkazy konkrétnym zariadeniam.](../../../../../translated_images/sk/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT je najobľúbenejší komunikačný protokol pre zariadenia IoT a venujeme sa mu v tejto lekcii. Medzi ďalšie protokoly patria AMQP a HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) je ľahký otvorený štandardný protokol na výmenu správ medzi zariadeniami. Bol navrhnutý v roku 1999 na monitorovanie ropovodov a o 15 rokov neskôr ho spoločnosť IBM sprístupnila ako otvorený štandard.

MQTT používa jedného sprostredkovateľa a viacerých klientov. Všetci klienti sa pripájajú k sprostredkovateľovi, ktorý smeruje správy príslušným klientom. Správy sa smerujú pomocou pomenovaných tém, nie priamo jednotlivým klientom. Klient môže publikovať do témy a správu dostanú všetci klienti, ktorí sa prihlásili na jej odber.

![Zariadenie IoT publikuje telemetriu do témy /telemetria a cloudová služba odoberá správy z tejto témy](../../../../../translated_images/sk/mqtt.cbf7f21d9adc3e17.webp)

✅ Zistite viac. Ak máte veľa zariadení IoT, ako zabezpečíte, aby váš sprostredkovateľ MQTT zvládol všetky správy?

### Pripojenie zariadenia IoT k MQTT

Prvým krokom pri pridávaní internetového ovládania nočného svetla je jeho pripojenie k sprostredkovateľovi MQTT.

#### Úloha

Pripojte svoje zariadenie k sprostredkovateľovi MQTT.

V tejto časti lekcie pripojíte svoje nočné svetlo IoT k internetu, aby sa dalo ovládať na diaľku. Neskôr v tejto lekcii vaše zariadenie IoT odošle cez MQTT správu telemetrie s úrovňou osvetlenia do verejného sprostredkovateľa MQTT. Správu spracuje kód servera, ktorý napíšete. Tento kód skontroluje úroveň osvetlenia a odošle zariadeniu späť príkaz na zapnutie alebo vypnutie LED diódy.

Takéto riešenie by sa v praxi dalo použiť napríklad na zhromažďovanie údajov z viacerých svetelných snímačov pred rozsvietením svetiel na mieste s množstvom svetiel, napríklad na štadióne. Mohlo by zabrániť rozsvieteniu svetiel, ak by jeden snímač zakryl oblak alebo vták, zatiaľ čo ostatné snímače by zaznamenali dostatok svetla.

✅ V akých ďalších situáciách by bolo potrebné vyhodnotiť údaje z viacerých snímačov pred odoslaním príkazov?

Namiesto toho, aby ste v rámci tejto úlohy riešili zložité nastavovanie sprostredkovateľa MQTT, môžete použiť verejný testovací server so systémom [Eclipse Mosquitto](https://www.mosquitto.org), čo je sprostredkovateľ MQTT s otvoreným zdrojovým kódom. Tento testovací sprostredkovateľ je verejne dostupný na adrese [test.mosquitto.org](https://test.mosquitto.org)a nevyžaduje vytvorenie účtu, takže je skvelým nástrojom na testovanie klientov a serverov MQTT.

> 💁 Tento testovací sprostredkovateľ je verejný a nezabezpečený. Každý môže počúvať správy, ktoré publikujete, preto ho nepoužívajte na údaje, ktoré musia zostať súkromné

![Vývojový diagram úlohy znázorňujúci načítanie a kontrolu úrovne osvetlenia a ovládanie LED diódy](../../../../../translated_images/sk/assignment-1-internet-flow.3256feab5f052fd2.webp)

Ak chcete zariadenie pripojiť k sprostredkovateľovi MQTT, postupujte podľa príslušného návodu nižšie:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-mqtt.md)

### Podrobnejšie o MQTT

Témy môžu mať hierarchickú štruktúru a klienti sa môžu pomocou zástupných znakov prihlasovať na odber rôznych úrovní tejto hierarchie. Môžete napríklad odosielať správy s telemetrickými údajmi o teplote do témy `/telemetry/temperature` a správy o vlhkosti do témy `/telemetry/humidity` a potom sa vo svojej cloudovej aplikácii prihlásiť na odber témy `/telemetry/*` a prijímať tak správy s telemetrickými údajmi o teplote aj vlhkosti.

Správy možno odosielať s úrovňou kvality služby (QoS), ktorá určuje, do akej miery je zaručené doručenie správy.

* Najviac raz – správa sa odošle iba raz a klient ani sprostredkovateľ nepodniknú žiadne ďalšie kroky na potvrdenie doručenia (odoslanie bez potvrdenia).
* Aspoň raz – odosielateľ opakovane odošle správu, kým nedostane potvrdenie (doručenie s potvrdením).
* Presne raz – odosielateľ a prijímateľ vykonajú dvojúrovňovú výmenu správ, aby sa zabezpečilo prijatie iba jednej kópie správy (zaručené doručenie).

✅ V akých situáciách by mohlo byť potrebné zaručené doručenie namiesto odoslania bez potvrdenia?

Hoci názov Message Queueing (znamená skratka MQTT), protokol v skutočnosti nepodporuje fronty správ. Ak sa teda klient odpojí a potom znova pripojí, nedostane správy odoslané počas jeho odpojenia. Výnimkou sú správy, ktoré už začal spracúvať pomocou procesu QoS. Správy možno označiť príznakom zachovania. Ak je tento príznak nastavený, sprostredkovateľ MQTT uloží poslednú správu odoslanú do danej témy s týmto príznakom a odošle ju všetkým klientom, ktorí sa na odber témy prihlásia neskôr. Klienti tak vždy dostanú najnovšiu správu.

MQTT podporuje aj funkciu keep alive, ktorá počas dlhších prestávok medzi správami kontroluje, či je pripojenie stále aktívne.

> 🦟 [Mosquitto od Eclipse Foundation](https://mosquitto.org) ponúka bezplatného sprostredkovateľa MQTT, ktorého môžete spustiť sami a experimentovať s MQTT. K dispozícii je aj verejný sprostredkovateľ MQTT na testovanie vášho kódu, ktorý je hosťovaný na adrese [test.mosquitto.org](https://test.mosquitto.org).

Pripojenia MQTT môžu byť verejné a otvorené alebo šifrované a zabezpečené používateľskými menami a heslami či certifikátmi.

> 💁 MQTT komunikuje cez protokol TCP/IP, teda rovnaký základný sieťový protokol ako HTTP, ale na inom porte. Na komunikáciu s webovými aplikáciami spustenými v prehliadači alebo v situáciách, keď brány firewall či iné sieťové pravidlá blokujú štandardné pripojenia MQTT, môžete použiť aj MQTT cez websockets.

## Telemetria

Slovo telemetria pochádza z gréckych koreňov a znamená vzdialené meranie. Telemetria je zhromažďovanie údajov zo snímačov a ich odosielanie do cloudu.

> 💁 Jeden z prvých telemetrických prístrojov bol vynájdený vo Francúzsku v roku 1874 a odosielal aktuálne informácie o počasí a výške snehu z Mont Blancu do Paríža. Používal fyzické káble, pretože bezdrôtové technológie v tom čase ešte neboli k dispozícii.

Vráťme sa k príkladu inteligentného termostatu z 1. lekcie.

![Termostat pripojený na internet, ktorý používa viacero izbových snímačov](../../../../../translated_images/sk/telemetry.21e5d8b97649d2eb.webp)

Termostat má teplotné snímače na zhromažďovanie telemetrie. S najväčšou pravdepodobnosťou bude mať jeden vstavaný teplotný snímač a môže sa bezdrôtovo pripojiť k viacerým externým teplotným snímačom pomocou protokolu, ako je [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Príklad telemetrických údajov, ktoré by odosielal:

| Názov | Hodnota | Opis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Teplota nameraná vstavaným teplotným snímačom termostatu |
| `livingroom_temperature` | 19 °C | Teplota nameraná vzdialeným teplotným snímačom, ktorý dostal názov `livingroom` na označenie miestnosti, v ktorej sa nachádza |
| `bedroom_temperature` | 21 °C | Teplota nameraná vzdialeným teplotným snímačom, ktorý dostal názov `bedroom` na označenie miestnosti, v ktorej sa nachádza |

Cloudová služba potom môže pomocou týchto telemetrických údajov rozhodovať o tom, aké príkazy odoslať na ovládanie vykurovania.

### Odosielanie telemetrie zo zariadenia IoT

Ďalším krokom pri pridávaní internetového ovládania nočného svetla je odosielanie telemetrických údajov o úrovni osvetlenia do sprostredkovateľa MQTT, do témy určenej na telemetriu.

#### Úloha – odosielanie telemetrie zo zariadenia IoT

Odošlite telemetrické údaje o úrovni osvetlenia do sprostredkovateľa MQTT.

Údaje sa odosielajú zakódované vo formáte JSON, čo je skratka pre JavaScript Object Notation. Ide o štandard na kódovanie údajov v texte pomocou dvojíc/kľúč – hodnota.

✅ Ak ste sa s formátom JSON ešte nestretli, viac sa o ňom dozviete v dokumentácii na stránke [JSON.org](https://www.json.org/).

Ak chcete odoslať telemetriu zo zariadenia do sprostredkovateľa MQTT, postupujte podľa príslušného návodu nižšie:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-telemetry.md)

### Prijímanie telemetrie zo sprostredkovateľa MQTT

Odosielať telemetriu nemá zmysel, ak na druhej strane nikto nečaká, aby ju prijal. Na spracovanie telemetrických údajov o úrovni osvetlenia musí niečo počúvať. Takýto kód „servera“ by ste nasadili do cloudovej služby ako súčasť väčšej aplikácie IoT, no v tejto úlohe ho spustíte lokálne na počítači (alebo na zariadení Pi, ak programujete priamo na ňom). Kód servera tvorí aplikácia v Pythone, ktorá cez MQTT počúva telemetrické správy obsahujúce úrovne osvetlenia. Neskôr v tejto lekcii ju upravíte tak, aby odpovedala správou s príkazom na zapnutie alebo vypnutie LED diódy.

✅ Zistite viac: Čo sa stane so správami MQTT, ak ich nikto nepočúva?

#### Inštalácia Pythonu a VS Code

Ak nemáte lokálne nainštalované Python a VS Code, budete ich musieť nainštalovať, aby ste mohli vytvoriť kód servera. Ak používate virtuálne zariadenie IoT alebo pracujete na zariadení Raspberry Pi, môžete tento krok preskočiť, pretože tieto nástroje by už mali byť nainštalované a nakonfigurované.

##### Úloha – inštalácia Pythonu a VS Code

Nainštalujte Python a VS Code.

1. Nainštalujte Python. Pokyny na inštaláciu najnovšej verzie Pythonu nájdete na stránke [Python downloads](https://www.python.org/downloads/) .

1. Nainštalujte Visual Studio Code (VS Code). Tento editor budete používať na písanie kódu virtuálneho zariadenia v Pythone. Pokyny na inštaláciu nájdete v dokumentácii [VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 V týchto lekciách môžete používať ľubovoľné IDE alebo editor pre Python, ak už máte obľúbený nástroj. Pokyny v lekciách však vychádzajú z používania VS Code.

1. Nainštalujte rozšírenie Pylance pre VS Code. Toto rozšírenie poskytuje podporu jazyka Python vo VS Code. Pokyny na inštaláciu nájdete v dokumentácii [rozšírenia Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Konfigurácia virtuálneho prostredia Pythonu

Jednou z výkonných funkcií Pythonu je možnosť inštalovať [balíky pip](https://pypi.org) – ide o balíky s kódom, ktorý vytvorili iní ľudia a zverejnili na internete. Balík pip môžete nainštalovať do počítača jediným príkazom a potom ho používať vo svojom kóde. Pomocou pip nainštalujete balík na komunikáciu cez MQTT.

Štandardne je balík po nainštalovaní dostupný všade v počítači, čo môže viesť k problémom s verziami balíkov – napríklad keď aplikácia závisí od jednej verzie balíka, ktorá prestane fungovať po nainštalovaní novej verzie pre inú aplikáciu. Tento problém môžete obísť použitím [virtuálneho prostredia Pythonu](https://docs.python.org/3/library/venv.html), teda v podstate kópie Pythonu vo vyhradenom priečinku. Keď nainštalujete balíky pip, nainštalujú sa iba do tohto priečinka.

##### Úloha – nastavenie virtuálneho prostredia Pythonu

Nastavte virtuálne prostredie Pythonu a nainštalujte balíky MQTT pomocou pip.

1. V termináli alebo príkazovom riadku spustite na ľubovoľnom mieste podľa vlastného výberu nasledujúci príkaz, ktorým vytvoríte nový adresár a prejdete doň:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Teraz spustite nasledujúci príkaz, ktorým vytvoríte virtuálne prostredie v priečinku `.venv` priečinok

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Na vytvorenie virtuálneho prostredia musíte výslovne zavolať `python3` pre prípad, že máte okrem Pythonu 3 nainštalovaný aj Python 2 (najnovšia verzia). Ak máte nainštalovaný Python 2, zavolaním `python` sa namiesto Pythonu 3 použije Python 2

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

    > 💁 Tieto príkazy spúšťajte z toho istého miesta, z ktorého ste spustili príkaz na vytvorenie virtuálneho prostredia. Nikdy nemusíte prechádzať do priečinka `.venv` , príkaz na aktiváciu aj všetky príkazy na inštaláciu balíkov alebo spúšťanie kódu by ste mali spúšťať z priečinka, v ktorom ste virtuálne prostredie vytvorili.

1. Po aktivovaní virtuálneho prostredia sa predvoleným príkazom `python` spustí verzia Pythonu, pomocou ktorej bolo virtuálne prostredie vytvorené. Verziu zistíte spustením nasledujúceho príkazu:

    ```sh
    python --version
    ```

    Výstup bude podobný tomuto:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Používajte aktuálne podporovanú verziu Pythonu. Paho-MQTT 2 vyžaduje Python 3.7 alebo novší. Ak je vaša verzia Pythonu príliš stará, nainštalujte podporovanú verziu a vytvorte toto virtuálne prostredie znova.

1. Spustením nasledujúcich príkazov nainštalujte balík pip pre [Paho-MQTT](https://pypi.org/project/paho-mqtt/), obľúbenú knižnicu MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Tento balík pip sa nainštaluje iba do virtuálneho prostredia a mimo neho nebude dostupný.

#### Napísanie kódu servera

Teraz možno napísať kód servera v jazyku Python.

##### Úloha – napíšte kód servera

Napíšte kód servera.

1. V termináli alebo príkazovom riadku spustite vo virtuálnom prostredí nasledujúci príkaz a vytvorte súbor Python s názvom `app.py`:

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

1. Po spustení VS Code sa aktivuje virtuálne prostredie Pythonu. Informácia o tom sa zobrazí v stavovom riadku v dolnej časti:

    ![VS Code so zobrazeným vybratým virtuálnym prostredím](../../../../../translated_images/sk/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Ak je terminál VS Code už spustený pri štarte VS Code, virtuálne prostredie v ňom nebude aktivované. Najjednoduchšie je ukončiť terminál pomocou tlačidla **Ukončiť aktívnu inštanciu terminálu** :

    ![Tlačidlo VS Code „Ukončiť aktívnu inštanciu terminálu“](../../../../../translated_images/sk/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Spustite nový terminál VS Code výberom možnosti *Terminál –> Nový terminál alebo stlačením `` CTRL+` ``. V novom termináli sa načíta virtuálne prostredie a príkaz na jeho aktiváciu sa zobrazí v termináli. Názov virtuálneho prostredia (`.venv`) sa zobrazí aj vo výzve príkazového riadka:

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

1. Skontrolujte, či je zariadenie spustené a odosiela telemetrické správy. Zmeňte úrovne osvetlenia snímané fyzickým alebo virtuálnym zariadením. Prijaté správy sa vypíšu v termináli.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Súbor app.py vo virtuálnom prostredí nightlight musí byť spustený, aby súbor app.py vo virtuálnom prostredí nightlight-server mohol prijímať odosielané správy.

> 💁 Tento kód nájdete v priečinku [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Ako často sa má odosielať telemetria?

Pri telemetrii je dôležité zvážiť, ako často merať a odosielať údaje. Odpoveď znie: záleží na situácii. Ak meriate často, môžete rýchlejšie reagovať na zmeny meraní, spotrebujete však viac energie a šírky pásma, vytvoríte viac údajov a na ich spracovanie budete potrebovať viac cloudových zdrojov. Meranie musí byť dostatočne časté, ale nie príliš časté.

Pri termostate pravdepodobne stačí merať každých pár minút, pretože teploty sa nemenia až tak často. Ak budete merať iba raz denne, môžete začať vykurovať dom na nočnú teplotu uprostred slnečného dňa. Ak však budete merať každú sekundu, získate tisíce zbytočne duplicitných meraní teploty, ktoré budú zvyšovať spotrebu internetového pripojenia a šírky pásma používateľov (čo môže byť problémom pre ľudí s dátovými tarifami s obmedzeným objemom), spotrebúvať viac energie, čo môže byť problém pri zariadeniach napájaných z batérie, ako sú vzdialené senzory, a zvyšovať náklady na cloudové výpočtové zdroje poskytovateľa potrebné na spracovanie a ukladanie údajov.

Ak monitorujete údaje o stroji vo výrobnom závode a jeho porucha by mohla spôsobiť katastrofálne škody a stratu miliónov dolárov na tržbách, možno bude potrebné merať niekoľkokrát za sekundu. Je lepšie plytvať šírkou pásma, než prehliadnuť telemetriu, ktorá signalizuje, že stroj treba zastaviť a opraviť skôr, než sa pokazí.

> 💁 V takejto situácii môžete zvážiť použitie okrajového zariadenia, ktoré telemetriu najprv spracuje a zníži tak závislosť od internetu.

### Strata pripojenia

Internetové pripojenia môžu byť nespoľahlivé a výpadky sú bežné. Čo má za takýchto okolností robiť zariadenie IoT – zahodiť údaje alebo ich uložiť, kým sa pripojenie neobnoví? Aj tu záleží na situácii.

V prípade termostatu možno údaje zahodiť hneď po zaznamenaní novej teploty. Vykurovaciemu systému nezáleží na tom, že pred 20 minútami bolo 20,5 °C, ak je teraz 19 °C. Práve aktuálna teplota určuje, či má byť kúrenie zapnuté alebo vypnuté.

Pri strojoch možno budete chcieť údaje uchovávať, najmä ak sa používajú na hľadanie trendov. Existujú modely strojového učenia, ktoré dokážu odhaliť anomálie v dátových tokoch tým, že analyzujú údaje z určeného časového obdobia (napríklad za poslednú hodinu) a hľadajú v nich nezvyčajné údaje. Často sa to používa pri prediktívnej údržbe, keď sa hľadajú náznaky, že sa niečo čoskoro pokazí, aby sa to dalo opraviť alebo vymeniť ešte pred poruchou. Možno budete chcieť odosielať všetku telemetriu zo stroja, aby sa dala spracovať na účely detekcie anomálií. Keď sa teda zariadenie IoT znova pripojí, odošle všetku telemetriu vytvorenú počas výpadku internetu.

Návrhári zariadení IoT by mali zvážiť aj to, či sa zariadenie IoT dá používať počas výpadku internetu alebo straty signálu spôsobenej jeho umiestnením. Inteligentný termostat by mal vedieť do istej miery regulovať kúrenie aj vtedy, keď pre výpadok nedokáže odosielať telemetriu do cloudu.

[![Toto Ferrari prestalo fungovať, pretože sa ho niekto pokúsil aktualizovať v podzemí, kde nie je mobilný signál](../../../../../translated_images/sk/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Aby MQTT zvládlo stratu pripojenia, zariadenie a kód servera musia v prípade potreby zabezpečiť doručenie správ. Môžu napríklad vyžadovať, aby na každú odoslanú správu prišla odpoveď v podobe ďalšej správy na téme odpovedí. Ak odpoveď nepríde, správy sa môžu manuálne zaradiť do frontu a odoslať neskôr.

## Príkazy

Príkazy sú správy, ktoré cloud odosiela zariadeniu, aby mu určil, čo má urobiť. Väčšinou ide o pokyn na vytvorenie nejakého výstupu pomocou akčného člena, ale môže ísť aj o pokyn určený samotnému zariadeniu, napríklad na reštartovanie alebo zhromaždenie ďalšej telemetrie a jej vrátenie ako odpovede na príkaz.

![Termostat pripojený k internetu, ktorý prijíma príkaz na zapnutie kúrenia](../../../../../translated_images/sk/commands.d6c06bbbb3a02cce.webp)

Termostat môže prijať z cloudu príkaz na zapnutie kúrenia. Cloudová služba na základe telemetrických údajov zo všetkých senzorov rozhodne, že kúrenie sa má zapnúť, a odošle príslušný príkaz.

### Odosielanie príkazov sprostredkovateľovi MQTT

Ďalším krokom pri našom internetom ovládanom nočnom svetle je doplniť do kódu servera odosielanie príkazu zariadeniu IoT, aby ovládalo svetlo podľa nameranej úrovne osvetlenia.

1. Otvorte kód servera vo VS Code

1. Za deklaráciu `client_telemetry_topic` pridajte nasledujúci riadok, ktorým určíte tému, na ktorú sa majú odosielať príkazy:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Na koniec funkcie `handle_telemetry` pridajte nasledujúci kód:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Tým sa odošle správa JSON do témy príkazov s hodnotou `led_on` nastavenou na true alebo false podľa toho, či je úroveň osvetlenia nižšia ako 300. Ak je úroveň osvetlenia nižšia ako 300, odošle sa true, čím sa zariadeniu prikáže zapnúť LED.

1. Spustite kód ako predtým

1. Zmeňte úrovne osvetlenia snímané fyzickým alebo virtuálnym zariadením. Prijaté správy a odosielané príkazy sa vypíšu v termináli:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetria aj príkazy sa odosielajú vždy na jednu spoločnú tému. To znamená, že telemetria z viacerých zariadení sa zobrazí na tej istej téme telemetrie a príkazy pre viacero zariadení sa zobrazia na tej istej téme príkazov. Ak chcete odoslať príkaz konkrétnemu zariadeniu, môžete použiť viacero tém pomenovaných jedinečným ID zariadenia, napríklad `/commands/device1`, `/commands/device2`. Zariadenie tak môže počúvať správy určené iba jemu.

> 💁 Tento kód nájdete v priečinku [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Spracovanie príkazov na zariadení IoT

Teraz, keď sa príkazy odosielajú zo servera, môžete do zariadenia IoT pridať kód, ktorý ich bude spracúvať a ovládať LED.

Postupujte podľa príslušného kroku nižšie a začnite počúvať príkazy zo sprostredkovateľa MQTT:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-commands.md)

Po napísaní a spustení tohto kódu skúšajte meniť úrovne osvetlenia. Sledujte výstup zo servera aj zo zariadenia a pozorujte LED pri zmene úrovne osvetlenia.

### Strata pripojenia

Čo má cloudová služba robiť, ak potrebuje odoslať príkaz zariadeniu IoT, ktoré je offline? Aj tu záleží na situácii.

Ak najnovší príkaz nahrádza predchádzajúci, staršie príkazy možno ignorovať. Ak cloudová služba odošle príkaz na zapnutie kúrenia a potom príkaz na jeho vypnutie, príkaz na zapnutie možno ignorovať a neposielať ho znova.

Ak sa príkazy musia spracovať v poradí, napríklad zdvihnúť rameno robota a potom zatvoriť uchopovač, po obnovení pripojenia sa musia odoslať v správnom poradí.

✅ Ako by mohol kód zariadenia alebo servera v prípade potreby zabezpečiť, aby sa príkazy cez MQTT vždy odosielali a spracúvali v správnom poradí?

---

## 🚀 Výzva

Výzvou v posledných troch lekciách bolo vymenovať čo najviac zariadení IoT, ktoré máte doma, v škole alebo na pracovisku, a určiť, či sú postavené na mikrokontroléroch, jednodoskových počítačoch alebo na kombinácii oboch. Zamyslite sa aj nad tým, aké senzory a akčné členy používajú.

Pri týchto zariadeniach sa zamyslite, aké správy môžu odosielať alebo prijímať. Akú telemetriu odosielajú? Aké správy alebo príkazy môžu prijímať? Myslíte si, že sú zabezpečené?

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Opakovanie a samostatné štúdium

Viac informácií o MQTT nájdete na stránke [MQTT na Wikipédii](https://wikipedia.org/wiki/MQTT).

Skúste spustiť vlastný broker MQTT pomocou [Mosquitto](https://www.mosquitto.org) a pripojiť sa k nemu z kódu vášho zariadenia IoT a servera.

> 💁 Tip – Mosquitto predvolene nepovoľuje anonymné pripojenia (teda pripojenie bez používateľského mena a hesla), ani pripojenia z počítačov mimo toho, na ktorom je spustený.
> Môžete to vyriešiť pomocou [`mosquitto.conf` konfiguračného súboru](https://www.mosquitto.org/man/mosquitto-conf-5.html) s nasledujúcim obsahom:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Úloha

[Porovnajte MQTT s ostatnými komunikačnými protokolmi a opíšte ich podobnosti a rozdiely](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->