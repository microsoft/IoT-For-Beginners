# Připojte zařízení k internetu

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-4.7344e074ea68fa54.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Tato lekce byla součástí série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) platformy [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekce byla rozdělena do 2 videí – hodinové lekce a hodinových konzultačních hodin, kde jsme se podrobněji věnovali některým částem lekce a odpovídali na otázky.

[![Lekce 4: Připojení zařízení k internetu](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekce 4: Připojení zařízení k internetu – konzultační hodiny](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknutím na obrázky výše spustíte videa

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Úvod

Písmeno **I** v IoT znamená **Internet** – cloudové připojení a služby, které umožňují mnoho funkcí zařízení IoT, od shromažďování měření ze senzorů připojených k zařízení až po odesílání zpráv pro ovládání akčních členů. Zařízení IoT se obvykle připojují k jediné cloudové službě IoT pomocí standardního komunikačního protokolu. Tato služba je propojena se zbytkem vaší aplikace IoT – od služeb AI pro chytré rozhodování na základě vašich dat až po webové aplikace pro ovládání nebo vytváření přehledů.

> 🎓 Data shromážděná ze senzorů a odeslaná do cloudu se nazývají telemetrie.

Zařízení IoT mohou přijímat zprávy z cloudu. Tyto zprávy často obsahují příkazy, tedy pokyny k provedení akce buď interně (například restartování nebo aktualizaci firmwaru), nebo pomocí akčního členu (například rozsvícením světla).

V této lekci se seznámíte s některými komunikačními protokoly, pomocí kterých se zařízení IoT mohou připojit ke cloudu, a s typy dat, která mohou odesílat nebo přijímat. Vyzkoušíte si také obojí v praxi: přidáte do svého nočního světla ovládání přes internet a přesunete logiku ovládání LED do kódu „serveru“, který poběží lokálně.

V této lekci probereme:

* [Komunikační protokoly](#communication-protocols)
* [Přenos telemetrie ve frontě zpráv (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrie](#telemetry)
* [Příkazy](#commands)

## Komunikační protokoly

Zařízení IoT používají ke komunikaci s internetem řadu oblíbených komunikačních protokolů. Nejoblíbenější jsou založeny na zasílání zpráv typu publikování/a odběru prostřednictvím určitého zprostředkovatele. Zařízení IoT se připojují ke zprostředkovateli, publikují telemetrii a odebírají příkazy. Ke zprostředkovateli se připojují také cloudové služby, které odebírají všechny telemetrické zprávy a publikují příkazy buď konkrétním zařízením, nebo skupinám zařízení.

![Zařízení IoT se připojují ke zprostředkovateli, publikují telemetrii a odebírají příkazy. Cloudové služby se připojují ke zprostředkovateli, odebírají veškerou telemetrii a odesílají příkazy konkrétním zařízením.](../../../../../translated_images/cs/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT je nejoblíbenějším komunikačním protokolem pro zařízení IoT a věnuje se mu tato lekce. Mezi další protokoly patří AMQP a HTTP/HTTPS.

## Přenos telemetrie ve frontě zpráv (MQTT)

[MQTT](http://mqtt.org) je lehký otevřený standardní protokol pro zasílání zpráv mezi zařízeními. Byl navržen v roce 1999 ke sledování ropovodů a o 15 let později jej společnost IBM zveřejnila jako otevřený standard.

MQTT využívá jednoho zprostředkovatele a více klientů. Všichni klienti se připojují ke zprostředkovateli, který směruje zprávy příslušným klientům. Zprávy se směrují pomocí pojmenovaných témat, místo aby se odesílaly přímo jednotlivým klientům. Klient může publikovat do tématu a zprávu obdrží všichni klienti, kteří jsou k odběru tohoto tématu přihlášeni.

![Zařízení IoT publikuje telemetrii do tématu /telemetrie a cloudová služba toto téma odebírá](../../../../../translated_images/cs/mqtt.cbf7f21d9adc3e17.webp)

✅ Proveďte průzkum. Pokud máte mnoho zařízení IoT, jak zajistíte, aby váš zprostředkovatel MQTT zvládl všechny zprávy?

### Připojení zařízení IoT k MQTT

Prvním krokem při přidávání ovládání nočního světla přes internet je jeho připojení ke zprostředkovateli MQTT.

#### Úkol

Připojte zařízení ke zprostředkovateli MQTT.

V této části lekce připojíte své noční světlo IoT k internetu, abyste ho mohli ovládat na dálku. Později v lekci vaše zařízení IoT odešle prostřednictvím MQTT veřejnému zprostředkovateli MQTT telemetrickou zprávu s úrovní osvětlení. Zprávu zachytí serverový kód, který napíšete. Tento kód zkontroluje úroveň osvětlení a odešle zařízení příkaz, aby LED rozsvítilo nebo zhaslo.

V praxi by se takové zapojení dalo použít například ke shromažďování dat z více světelných senzorů před rozhodnutím o rozsvícení světel v místě, kde je jich hodně, například na stadionu. Tím by se zabránilo rozsvícení světel v případě, že jeden senzor zakryje mrak nebo pták, ale ostatní senzory stále zaznamenávají dostatek světla.

✅ V jakých dalších situacích by bylo potřeba před odesláním příkazů vyhodnotit data z více senzorů?

Místo toho, abyste v rámci tohoto úkolu řešili složité nastavování zprostředkovatele MQTT, můžete použít veřejný testovací server, na kterém běží [Eclipse Mosquitto](https://www.mosquitto.org), open-source zprostředkovatel MQTT. Tento testovací zprostředkovatel je veřejně dostupný na adrese [test.mosquitto.org](https://test.mosquitto.org)a nevyžaduje založení účtu, takže je skvělým nástrojem pro testování klientů a serverů MQTT.

> 💁 Tento testovací zprostředkovatel je veřejný a nezabezpečený. Kdokoli může sledovat, co publikujete, proto byste ho neměli používat pro data, která je třeba uchovat v soukromí

![Vývojový diagram úkolu znázorňující měření a kontrolu úrovně osvětlení a ovládání LED](../../../../../translated_images/cs/assignment-1-internet-flow.3256feab5f052fd2.webp)

Připojte zařízení ke zprostředkovateli MQTT podle příslušného postupu níže:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-mqtt.md)

### Podrobnější pohled na MQTT

Témata mohou mít hierarchickou strukturu a klienti se mohou přihlásit k odběru různých úrovní hierarchie pomocí zástupných znaků. Například můžete odesílat telemetrické zprávy o teplotě do tématu `/telemetry/temperature` a zprávy o vlhkosti do tématu `/telemetry/humidity` , a pak se ve své cloudové aplikaci přihlásit k odběru tématu `/telemetry/*` a přijímat tak telemetrické zprávy o teplotě i vlhkosti.

Zprávy lze odesílat s úrovní kvality služby (QoS), která určuje, jaká záruka se vztahuje na doručení zprávy.

* Nejvýše jednou – zpráva se odešle pouze jednou a klient ani zprostředkovatel nepodnikají žádné další kroky k potvrzení doručení (odeslat a zapomenout).
* Alespoň jednou – odesílatel zprávu opakovaně posílá, dokud nedostane potvrzení (potvrzené doručení).
* Právě jednou – odesílatel a příjemce provedou dvoufázové potvrzení, aby zajistili přijetí pouze jedné kopie zprávy (zaručené doručení).

✅ V jakých situacích byste zvolili zprávu se zaručeným doručením místo zprávy typu „odeslat a zapomenout“?

Ačkoli název zní Přenos telemetrie ve frontě zpráv (zkratka v MQTT), MQTT ve skutečnosti fronty zpráv nepodporuje. To znamená, že pokud se klient odpojí a poté znovu připojí, nedostane zprávy odeslané během odpojení. Výjimkou jsou zprávy, které již začal zpracovávat s využitím mechanismu QoS. Zprávy mohou mít nastavený příznak uchování. Pokud je nastaven, zprostředkovatel MQTT uloží poslední zprávu odeslanou do daného tématu s tímto příznakem a odešle ji všem klientům, kteří se k odběru tématu přihlásí později. Klienti tak vždy dostanou nejnovější zprávu.

MQTT také podporuje funkci udržování spojení, která při dlouhých přestávkách mezi zprávami ověřuje, zda je připojení stále aktivní.

> 🦟 [Mosquitto od nadace Eclipse Foundation](https://mosquitto.org) nabízí bezplatný zprostředkovatel MQTT, který můžete spustit sami a experimentovat s MQTT, a také veřejný zprostředkovatel MQTT, na kterém můžete testovat svůj kód. Je dostupný na adrese [test.mosquitto.org](https://test.mosquitto.org).

Připojení MQTT mohou být veřejná a otevřená, nebo šifrovaná a zabezpečená pomocí uživatelských jmen a hesel či certifikátů.

> 💁 MQTT komunikuje přes TCP/IP, tedy stejný základní síťový protokol jako HTTP, ale na jiném portu. MQTT můžete používat také přes websockets pro komunikaci s webovými aplikacemi spuštěnými v prohlížeči nebo v situacích, kdy standardní připojení MQTT blokují firewally či jiná síťová pravidla.

## Telemetrie

Slovo telemetrie pochází z řeckých kořenů a znamená měřit na dálku. Telemetrie je proces shromažďování dat ze senzorů a jejich odesílání do cloudu.

> 💁 Jeden z prvních telemetrických přístrojů byl vynalezen ve Francii v roce 1874 a odesílal do Paříže aktuální informace o počasí a výšce sněhové pokrývky z Mont Blancu. Využíval fyzické vodiče, protože bezdrátové technologie tehdy ještě nebyly k dispozici.

Vraťme se k příkladu chytrého termostatu z 1. lekce.

![Termostat připojený k internetu, který využívá více pokojových senzorů](../../../../../translated_images/cs/telemetry.21e5d8b97649d2eb.webp)

Termostat má teplotní senzory pro shromažďování telemetrie. Nejspíš bude mít jeden vestavěný teplotní senzor a může se bezdrátově připojovat k několika externím teplotním senzorům pomocí protokolu, jako je například [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Příklad telemetrických dat, která by odesílal:

| Název | Hodnota | Popis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Teplota naměřená vestavěným teplotním senzorem termostatu |
| `livingroom_temperature` | 19 °C | Teplota naměřená vzdáleným teplotním senzorem pojmenovaným `livingroom` podle místnosti, ve které se nachází |
| `bedroom_temperature` | 21 °C | Teplota naměřená vzdáleným teplotním senzorem pojmenovaným `bedroom` podle místnosti, ve které se nachází |

Cloudová služba pak může tato telemetrická data využít k rozhodování o tom, jaké příkazy odeslat pro ovládání vytápění.

### Odesílání telemetrie ze zařízení IoT

Dalším krokem při přidávání ovládání nočního světla přes internet je odesílání telemetrie o úrovni osvětlení zprostředkovateli MQTT do tématu určeného pro telemetrii.

#### Úkol – odesílání telemetrie ze zařízení IoT

Odesílejte zprostředkovateli MQTT telemetrii o úrovni osvětlení.

Data se odesílají zakódovaná ve formátu JSON – zkratka pro JavaScript Object Notation, standard pro kódování dat v textu pomocí dvojic klíč/– hodnota.

✅ Pokud jste se s formátem JSON dosud nesetkali, více informací najdete v [dokumentaci na JSON.org](https://www.json.org/).

Telemetrii ze zařízení ke zprostředkovateli MQTT odešlete podle příslušného postupu níže:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-telemetry.md)

### Příjem telemetrie od zprostředkovatele MQTT

Odesílat telemetrii nemá smysl, pokud ji na druhé straně nikdo neposlouchá. Telemetrie o úrovni osvětlení potřebuje posluchač, který data zpracuje. Tento „serverový“ kód odpovídá typu kódu, který nasadíte do cloudové služby jako součást větší aplikace IoT. V tomto případě ho ale spustíte lokálně na svém počítači (nebo na Raspberry Pi, pokud na něm programujete přímo). Serverový kód tvoří aplikace v Pythonu, která naslouchá telemetrickým zprávám s údaji o úrovni osvětlení posílaným přes MQTT. Později v této lekci ji upravíte tak, aby odesílala zpět příkaz, který LED rozsvítí nebo zhasne.

✅ Proveďte průzkum: Co se stane se zprávami MQTT, pokud je nikdo neposlouchá?

#### Instalace Pythonu a VS Code

Pokud nemáte Python a VS Code nainstalované lokálně, budete je muset nainstalovat, abyste mohli naprogramovat server. Pokud používáte virtuální zařízení IoT nebo pracujete na Raspberry Pi, můžete tento krok přeskočit, protože byste už měli mít vše nainstalované a nakonfigurované.

##### Úkol – instalace Pythonu a VS Code

Nainstalujte Python a VS Code.

1. Nainstalujte Python. Pokyny k instalaci nejnovější verze Pythonu najdete na stránce [ke stažení Pythonu](https://www.python.org/downloads/) .

1. Nainstalujte Visual Studio Code (VS Code). Tento editor budete používat k psaní kódu pro virtuální zařízení v Pythonu. Pokyny k instalaci VS Code najdete v [dokumentaci k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Pokud v těchto lekcích dáváte přednost jinému nástroji, můžete použít libovolné IDE nebo editor pro Python. Pokyny v lekcích ale vycházejí z používání VS Code.

1. Nainstalujte rozšíření Pylance pro VS Code. Toto rozšíření poskytuje podporu jazyka Python ve VS Code. Pokyny k instalaci tohoto rozšíření ve VS Code najdete v [dokumentaci k rozšíření Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Nastavení virtuálního prostředí Pythonu

Jednou z užitečných vlastností Pythonu je možnost instalovat [balíčky pip](https://pypi.org) – tedy balíčky kódu, které napsali jiní lidé a zveřejnili na internetu. Balíček pip můžete do počítače nainstalovat jediným příkazem a pak ho používat ve svém kódu. Pomocí pip nainstalujete balíček pro komunikaci přes MQTT.

Ve výchozím nastavení je nainstalovaný balíček dostupný všude v počítači, což může vést k problémům s verzemi balíčků – například když jedna aplikace závisí na určité verzi balíčku, která přestane fungovat po instalaci novější verze pro jinou aplikaci. Tento problém můžete obejít tak, že použijete [virtuální prostředí Pythonu](https://docs.python.org/3/library/venv.html), v podstatě kopii Pythonu ve vyhrazené složce. Když nainstalujete balíčky pip, nainstalují se pouze do této složky.

##### Úkol – konfigurace virtuálního prostředí Pythonu

Nakonfigurujte virtuální prostředí Pythonu a nainstalujte balíčky pip pro MQTT.

1. V terminálu nebo na příkazovém řádku na zvoleném místě spusťte následující příkaz, kterým vytvoříte nový adresář a přejdete do něj:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Nyní spusťte následující příkaz a vytvořte virtuální prostředí ve složce `.venv` složce

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Pro vytvoření virtuálního prostředí musíte výslovně zavolat `python3` pro případ, že máte vedle Pythonu 3 nainstalovaný také Python 2 (nejnovější verze). Pokud máte nainstalovaný Python 2 a zavoláte `python` použije se Python 2 namísto Pythonu 3

1. Aktivujte virtuální prostředí:

    * Ve Windows:
        * Pokud používáte příkazový řádek nebo příkazový řádek v aplikaci Windows Terminal, spusťte:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Pokud používáte PowerShell, spusťte:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * V systému macOS nebo Linux spusťte:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Tyto příkazy spusťte ze stejného umístění, ze kterého jste spustili příkaz pro vytvoření virtuálního prostředí. Nikdy nemusíte přecházet do složky `.venv` , vždy spusťte aktivační příkaz a všechny příkazy pro instalaci balíčků nebo spuštění kódu ze složky, ve které jste virtuální prostředí vytvořili.

1. Po aktivaci virtuálního prostředí se výchozí příkaz `python` spustí verzi Pythonu, která byla použita k vytvoření virtuálního prostředí. Verzi zjistíte spuštěním následujícího příkazu:

    ```sh
    python --version
    ```

    Výstup bude podobný tomuto:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Používejte aktuálně podporovanou verzi Pythonu. Paho-MQTT 2 vyžaduje Python 3.7 nebo novější. Pokud je vaše verze Pythonu příliš stará, nainstalujte podporovanou verzi a vytvořte toto virtuální prostředí znovu.

1. Spuštěním následujících příkazů nainstalujte balíček pip pro knihovnu [Paho-MQTT](https://pypi.org/project/paho-mqtt/), oblíbenou knihovnu MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Tento balíček pip se nainstaluje pouze do virtuálního prostředí a mimo něj nebude dostupný.

#### Napište kód serveru

Nyní lze napsat kód serveru v Pythonu.

##### Úkol – napsání kódu serveru

Napište kód serveru.

1. V terminálu nebo na příkazovém řádku spusťte ve virtuálním prostředí následující příkaz a vytvořte soubor Pythonu s názvem `app.py`:

    * Ve Windows spusťte:

        ```cmd
        type nul > app.py
        ```

    * V systému macOS nebo Linux spusťte:

        ```cmd
        touch app.py
        ```

1. Otevřete aktuální složku ve VS Code:

    ```sh
    code .
    ```

1. Po spuštění VS Code se aktivuje virtuální prostředí Pythonu. Bude to vidět ve stavovém řádku dole:

    ![VS Code se zvoleným virtuálním prostředím](../../../../../translated_images/cs/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Pokud je terminál VS Code spuštěný už při spuštění VS Code, virtuální prostředí v něm aktivované nebude. Nejjednodušší je ukončit terminál pomocí tlačítka **Ukončit aktivní instanci terminálu** :

    ![Tlačítko VS Code „Ukončit aktivní instanci terminálu“](../../../../../translated_images/cs/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Spusťte nový terminál VS Code výběrem položky *Terminál –> Nový terminál nebo stisknutím kláves `` CTRL+` ``. V novém terminálu se načte virtuální prostředí a v terminálu se zobrazí příkaz k jeho aktivaci. Název virtuálního prostředí (`.venv`) bude také uveden v příkazovém řádku:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Otevřete soubor `app.py` v průzkumníku VS Code a přidejte následující kód:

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

    Nahraďte `<ID>` na řádku 6 jedinečným ID, které jste použili při vytváření kódu zařízení.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. V terminálu VS Code spusťte následující příkaz a spusťte aplikaci Pythonu:

    ```sh
    python app.py
    ```

    Aplikace začne naslouchat zprávám ze zařízení IoT.

1. Ujistěte se, že je vaše zařízení spuštěné a odesílá zprávy telemetrie. Upravte úroveň osvětlení zaznamenávanou fyzickým nebo virtuálním zařízením. Přijímané zprávy se budou vypisovat do terminálu.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Soubor app.py ve virtuálním prostředí nightlight musí být spuštěný, aby soubor app.py ve virtuálním prostředí nightlight-server mohl přijímat odesílané zprávy.

> 💁 Tento kód najdete ve složce [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Jak často se má telemetrie odesílat?

Jednou z důležitých otázek týkajících se telemetrie je, jak často měřit a odesílat data. Odpověď zní: záleží na situaci. Častým měřením můžete rychleji reagovat na změny, ale spotřebujete více energie, využijete větší šířku pásma, vytvoříte více dat a budete potřebovat více cloudových prostředků na jejich zpracování. Měřit je potřeba dostatečně často, ale ne příliš často.

U termostatu bude měření každých několik minut pravděpodobně více než dostačující, protože teplota se nemění tak často. Pokud měříte jen jednou denně, můžete uprostřed slunečného dne vytápět dům podle nočních teplot. Pokud naopak měříte každou sekundu, vytvoříte tisíce zbytečně duplicitních měření teploty, která budou ubírat uživatelům rychlost a šířku pásma internetu (což je problém pro lidi s omezeným datovým tarifem), spotřebovávat více energie, což může být problém u zařízení napájených bateriemi, jako jsou vzdálené senzory, a zvyšovat náklady poskytovatelů na cloudové výpočetní prostředky pro jejich zpracování a ukládání.

Pokud sledujete data ze strojního zařízení v továrně, jehož porucha by mohla způsobit katastrofální škody a ztráty v řádu milionů dolarů, může být nezbytné měřit několikrát za sekundu. Je lepší plýtvat šířkou pásma, než přehlédnout telemetrii signalizující, že je třeba stroj zastavit a opravit, než se porouchá.

> 💁 V této situaci můžete zvážit použití okrajového zařízení, které telemetrii nejprve zpracuje, aby se snížila závislost na internetu.

### Ztráta připojení

Připojení k internetu mohou být nespolehlivá a výpadky jsou běžné. Co má zařízení IoT za těchto okolností dělat – má data ztratit, nebo je uchovávat, dokud se připojení neobnoví? Odpověď opět závisí na situaci.

U termostatu lze data pravděpodobně zahodit, jakmile se pořídí nové měření teploty. Pokud má topný systém nyní udržovat teplotu 19 °C, nezáleží na tom, že před 20 minutami bylo 20,5 °C – o zapnutí nebo vypnutí topení rozhoduje aktuální teplota.

U strojního zařízení můžete chtít data uchovávat, zejména pokud se používají k hledání trendů. Existují modely strojového učení, které dokážou odhalit anomálie v datových proudech tím, že analyzují data z určitého časového úseku (například z poslední hodiny) a hledají v nich neobvyklé hodnoty. To se často používá při prediktivní údržbě, kdy se hledají známky toho, že by se něco mohlo brzy porouchat, aby bylo možné zařízení opravit nebo vyměnit dříve, než k tomu dojde. Můžete chtít odesílat veškerou telemetrii ze stroje, aby ji bylo možné zpracovat pro detekci anomálií. Jakmile se tedy zařízení IoT znovu připojí, odešle veškerou telemetrii vytvořenou během výpadku internetu.

Návrháři zařízení IoT by měli také zvážit, zda lze zařízení používat během výpadku internetu nebo ztráty signálu způsobené jeho umístěním. Chytrý termostat by měl být schopný provádět alespoň některá omezená rozhodnutí o řízení vytápění, i když kvůli výpadku nemůže odesílat telemetrii do cloudu.

[![Toto Ferrari bylo znefunkčněno, protože se ho někdo pokusil aktualizovat v podzemí, kde není mobilní signál](../../../../../translated_images/cs/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Aby MQTT zvládlo ztrátu připojení, musí kód zařízení i serveru zajistit doručení zpráv, pokud je to potřeba. Lze například vyžadovat, aby na všechny odeslané zprávy odpovídaly další zprávy na tématu pro odpovědi; pokud odpověď nepřijde, zprávy se ručně zařadí do fronty a odešlou později.

## Příkazy

Příkazy jsou zprávy odesílané z cloudu do zařízení, které mu dávají pokyn něco provést. Většinou jde o zadání nějakého výstupu prostřednictvím akčního členu, ale může jít také o pokyn samotnému zařízení, například aby se restartovalo nebo shromáždilo další telemetrii a vrátilo ji jako odpověď na příkaz.

![Termostat připojený k internetu přijímá příkaz k zapnutí topení](../../../../../translated_images/cs/commands.d6c06bbbb3a02cce.webp)

Termostat může přijmout příkaz z cloudu k zapnutí topení. Pokud cloudová služba na základě telemetrických dat ze všech senzorů rozhodne, že má být topení zapnuté, odešle příslušný příkaz.

### Odesílání příkazů do zprostředkovatele MQTT

Dalším krokem při vytváření nočního světla ovládaného přes internet je doplnit do kódu serveru odesílání příkazu zpět do zařízení IoT, který bude podle naměřené úrovně osvětlení ovládat světlo.

1. Otevřete kód serveru ve VS Code

1. Za deklaraci `client_telemetry_topic` přidejte následující řádek, který určí téma pro odesílání příkazů:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Na konec funkce `handle_telemetry` přidejte následující kód:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Tím se do tématu pro příkazy odešle zpráva JSON s hodnotou `led_on` nastavenou na true nebo false podle toho, zda je úroveň osvětlení nižší než 300. Pokud je nižší než 300, odešle se true, které zařízení instruuje k zapnutí LED.

1. Spusťte kód stejně jako předtím

1. Upravte úroveň osvětlení zaznamenávanou fyzickým nebo virtuálním zařízením. Přijímané zprávy a odesílané příkazy se budou vypisovat do terminálu:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrie i příkazy se odesílají vždy do jediného tématu. To znamená, že telemetrie z více zařízení se bude zobrazovat ve stejném tématu telemetrie a příkazy pro více zařízení se budou zobrazovat ve stejném tématu příkazů. Pokud chcete odeslat příkaz konkrétnímu zařízení, můžete použít více témat pojmenovaných jedinečným ID zařízení, například `/commands/device1`, `/commands/device2`. Zařízení pak může naslouchat zprávám určeným pouze jemu.

> 💁 Tento kód najdete ve složce [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Zpracování příkazů v zařízení IoT

Nyní, když se příkazy odesílají ze serveru, můžete do zařízení IoT přidat kód, který je bude zpracovávat a ovládat LED.

Při naslouchání příkazům ze zprostředkovatele MQTT postupujte podle příslušného kroku níže:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-commands.md)

Po napsání a spuštění tohoto kódu zkuste měnit úroveň osvětlení. Sledujte výstup serveru a zařízení i LED při změně úrovně osvětlení.

### Ztráta připojení

Co má cloudová služba dělat, když potřebuje odeslat příkaz do zařízení IoT, které je offline? Odpověď opět závisí na situaci.

Pokud nejnovější příkaz nahrazuje předchozí, lze starší příkazy pravděpodobně ignorovat. Jestliže cloudová služba odešle příkaz k zapnutí topení a poté příkaz k jeho vypnutí, lze příkaz k zapnutí ignorovat a znovu jej neposílat.

Pokud je třeba příkazy zpracovat v pořadí, například nejprve zvednout rameno robota a poté zavřít úchopné zařízení, musí se po obnovení připojení odeslat ve správném pořadí.

✅ Jak by kód zařízení nebo serveru mohl v případě potřeby zajistit, aby se příkazy přes MQTT vždy odesílaly a zpracovávaly ve správném pořadí?

---

## 🚀 Výzva

Úkolem v posledních třech lekcích bylo sepsat co nejvíce zařízení IoT, která máte doma, ve škole nebo na pracovišti, rozhodnout, zda jsou založena na mikrokontrolérech, jednodeskových počítačích, případně jejich kombinaci, a zamyslet se nad tím, jaké senzory a akční členy používají.

U těchto zařízení se zamyslete, jaké zprávy mohou odesílat nebo přijímat. Jakou telemetrii odesílají? Jaké zprávy nebo příkazy mohou přijímat? Myslíte si, že jsou zabezpečená?

## Kvíz po přednášce

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Opakování a samostudium

Další informace o MQTT najdete na stránce [MQTT na Wikipedii](https://wikipedia.org/wiki/MQTT).

Zkuste si sami spustit broker MQTT pomocí [Mosquitto](https://www.mosquitto.org) a připojte se k němu ze svého zařízení IoT a ze serverového kódu.

> 💁 Tip – Mosquitto ve výchozím nastavení nepovoluje anonymní připojení (tedy připojení bez uživatelského jména a hesla), a nepovoluje připojení z jiných počítačů.
> Můžete to napravit pomocí [`mosquitto.conf` konfiguračního souboru](https://www.mosquitto.org/man/mosquitto-conf-5.html) s následujícím obsahem:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Zadání

[Porovnejte MQTT s jinými komunikačními protokoly a popište rozdíly](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->