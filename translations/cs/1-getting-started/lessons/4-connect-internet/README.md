# Připojte zařízení k internetu

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-4.7344e074ea68fa54.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Tato lekce byla součástí série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lekce byla rozdělena do 2 videí – hodinové lekce a hodinové konzultace, která se podrobněji věnuje některým částem lekce a odpovídá na otázky.

[![Lekce 4: Připojte zařízení k internetu](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lekce 4: Připojte zařízení k internetu – konzultace](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Kliknutím na obrázky výše přehrajete videa

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Úvod

Písmeno **I** v IoT znamená **Internet** – cloudové připojení a služby, které umožňují mnoho funkcí zařízení IoT, od shromažďování měření ze senzorů připojených k zařízení až po odesílání zpráv pro ovládání akčních členů. Zařízení IoT se obvykle připojují k jediné cloudové službě IoT pomocí standardního komunikačního protokolu. Tato služba je propojena se zbytkem vaší aplikace IoT – od služeb AI, které na základě vašich dat přijímají chytrá rozhodnutí, až po webové aplikace pro ovládání nebo vytváření sestav.

> 🎓 Data shromážděná ze senzorů a odeslaná do cloudu se nazývají telemetrie.

Zařízení IoT mohou přijímat zprávy z cloudu. Tyto zprávy často obsahují příkazy – tedy pokyny k provedení akce, ať už interně (například restartování nebo aktualizaci firmwaru), nebo pomocí akčního členu (například rozsvícením světla).

V této lekci se seznámíte s některými komunikačními protokoly, které mohou zařízení IoT používat k připojení ke cloudu, a s typy dat, která mohou odesílat nebo přijímat. Vyzkoušíte si obojí v praxi a přidáte internetové ovládání ke svému nočnímu světlu. Logiku ovládání LED přesunete do kódu „serveru“, který poběží lokálně.

V této lekci probereme:

* [Komunikační protokoly](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrie](#telemetry)
* [Příkazy](#commands)

## Komunikační protokoly

Zařízení IoT používají ke komunikaci s internetem řadu oblíbených komunikačních protokolů. Ty nejrozšířenější jsou založeny na modelu publish/subscribe pro zasílání zpráv prostřednictvím nějakého typu brokeru. Zařízení IoT se připojují k brokeru, publikují telemetrii a odebírají příkazy. Ke brokeru se připojují také cloudové služby, které odebírají všechny zprávy s telemetrií a publikují příkazy buď konkrétním zařízením, nebo skupinám zařízení.

![Zařízení IoT se připojují k brokeru, publikují telemetrii a odebírají příkazy. Cloudové služby se připojují k brokeru, odebírají veškerou telemetrii a odesílají příkazy konkrétním zařízením.](../../../../../translated_images/cs/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT je nejoblíbenější komunikační protokol pro zařízení IoT a věnuje se mu tato lekce. Mezi další protokoly patří AMQP a HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) je odlehčený otevřený standard pro zasílání zpráv mezi zařízeními. Byl navržen v roce 1999 ke sledování ropovodů a o 15 let později jej společnost IBM zveřejnila jako otevřený standard.

MQTT má jednoho brokera a více klientů. Všichni klienti se připojují k brokeru, který směruje zprávy příslušným klientům. Zprávy se směrují pomocí pojmenovaných témat, nikoli přímo jednotlivým klientům. Klient může publikovat do tématu a zprávu obdrží všichni klienti, kteří toto téma odebírají.

![Zařízení IoT publikuje telemetrii do tématu /telemetrie a cloudová služba toto téma odebírá](../../../../../translated_images/cs/mqtt.cbf7f21d9adc3e17.webp)

✅ Proveďte průzkum. Pokud máte mnoho zařízení IoT, jak zajistíte, aby váš broker MQTT zvládl všechny zprávy?

### Připojte zařízení IoT k MQTT

Prvním krokem k přidání internetového ovládání do nočního světla je jeho připojení k brokeru MQTT.

#### Úkol

Připojte zařízení k brokeru MQTT.

V této části lekce připojíte své noční světlo IoT k internetu, abyste je mohli ovládat na dálku. Později v lekci bude vaše zařízení IoT odesílat prostřednictvím MQTT zprávu s telemetrií o úrovni osvětlení do veřejného brokeru MQTT. Zprávu zpracuje serverový kód, který napíšete. Tento kód zkontroluje úroveň osvětlení a odešle zařízení zpět zprávu s příkazem, aby LED zapnulo nebo vypnulo.

V praxi lze takové uspořádání využít například ke sběru dat z několika světelných senzorů před rozhodnutím o rozsvícení světel na místě s mnoha světly, například na stadionu. Díky tomu se světla nerozsvítí, pokud je zakrytý pouze jeden senzor, například mrakem nebo ptákem, zatímco ostatní senzory detekují dostatek světla.

✅ V jakých dalších situacích je před odesláním příkazů třeba vyhodnotit data z více senzorů?

Místo abyste v rámci tohoto úkolu řešili složitosti spojené s nastavením brokeru MQTT, můžete použít veřejný testovací server, na kterém běží [Eclipse Mosquitto](https://www.mosquitto.org), broker MQTT s otevřeným zdrojovým kódem. Tento testovací broker je veřejně dostupný na adrese [test.mosquitto.org](https://test.mosquitto.org)a nevyžaduje vytvoření účtu, takže je skvělým nástrojem pro testování klientů a serverů MQTT.

> 💁 Tento testovací broker je veřejný a nezabezpečený. Kdokoli může sledovat, co publikujete, proto byste ho neměli používat s daty, která mají zůstat soukromá

![Vývojový diagram úkolu znázorňující odečítání a kontrolu úrovně osvětlení a ovládání LED](../../../../../translated_images/cs/assignment-1-internet-flow.3256feab5f052fd2.webp)

Připojte zařízení k brokeru MQTT podle příslušného níže uvedeného postupu:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-mqtt.md)

### Podrobnější pohled na MQTT

Témata mohou mít hierarchickou strukturu a klienti se mohou pomocí zástupných znaků přihlásit k odběru různých úrovní této hierarchie. Například můžete odesílat zprávy s telemetrií teploty do tématu `/telemetry/temperature` a zprávy s vlhkostí do tématu `/telemetry/humidity` a ve své cloudové aplikaci se přihlásit k odběru tématu `/telemetry/*` a přijímat tak zprávy s telemetrií teploty i vlhkosti.

Zprávy lze odesílat s úrovní kvality služby (QoS), která určuje záruku doručení zprávy.

* Nejvýše jednou – zpráva se odešle pouze jednou a klient ani broker nepodnikají žádné další kroky k potvrzení doručení (odeslat a zapomenout).
* Nejméně jednou – odesílatel zprávu opakovaně odesílá, dokud neobdrží potvrzení (potvrzené doručení).
* Přesně jednou – odesílatel a příjemce provedou dvoufázovou výměnu zpráv, aby se zajistilo přijetí pouze jedné kopie zprávy (zaručené doručení).

✅ V jakých situacích byste mohli potřebovat zprávu se zaručeným doručením místo zprávy typu „odeslat a zapomenout“?

Ačkoli název Message Queueing (je základem zkratky MQTT), nepodporuje ve skutečnosti fronty zpráv. Pokud se tedy klient odpojí a znovu připojí, neobdrží zprávy odeslané během odpojení, s výjimkou zpráv, které již začal zpracovávat pomocí mechanismu QoS. Zprávy mohou mít nastavený příznak retained. Pokud je nastaven, broker MQTT uloží poslední zprávu odeslanou do daného tématu s tímto příznakem a odešle ji všem klientům, kteří se k tématu přihlásí později. Klienti tak vždy získají nejnovější zprávu.

MQTT podporuje také funkci keep alive, která během dlouhých přestávek mezi zprávami ověřuje, zda je připojení stále aktivní.

> 🦟 [Mosquitto od Eclipse Foundation](https://mosquitto.org) nabízí bezplatný broker MQTT, který můžete spustit sami a experimentovat s MQTT, a také veřejný broker MQTT pro testování kódu, dostupný na adrese [test.mosquitto.org](https://test.mosquitto.org).

Připojení MQTT mohou být veřejná a otevřená, nebo šifrovaná a zabezpečená pomocí uživatelských jmen a hesel či certifikátů.

> 💁 MQTT komunikuje prostřednictvím TCP/IP, tedy stejného základního síťového protokolu jako HTTP, ale na jiném portu. MQTT můžete používat také přes websockets ke komunikaci s webovými aplikacemi spuštěnými v prohlížeči nebo v situacích, kdy brány firewall či jiná síťová pravidla blokují standardní připojení MQTT.

## Telemetrie

Slovo telemetrie pochází z řeckých kořenů a znamená vzdálené měření. Telemetrie je shromažďování dat ze senzorů a jejich odesílání do cloudu.

> 💁 Jeden z prvních telemetrických přístrojů byl vynalezen ve Francii v roce 1874 a odesílal v reálném čase údaje o počasí a výšce sněhové pokrývky z Mont Blancu do Paříže. Používal fyzické vodiče, protože bezdrátové technologie tehdy nebyly k dispozici.

Vraťme se k příkladu chytrého termostatu z 1. lekce.

![Termostat připojený k internetu, který využívá několik pokojových senzorů](../../../../../translated_images/cs/telemetry.21e5d8b97649d2eb.webp)

Termostat má teplotní senzory pro sběr telemetrie. Pravděpodobně má jeden vestavěný teplotní senzor a může se bezdrátovým protokolem, například [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

připojovat k několika externím teplotním senzorům. Příklad telemetrických dat, která by odesílal:

| Název | Hodnota | Popis |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Teplota naměřená vestavěným teplotním senzorem termostatu |
| `livingroom_temperature` | 19 °C | Teplota naměřená vzdáleným teplotním senzorem, který byl pojmenován `livingroom` podle místnosti, ve které se nachází |
| `bedroom_temperature` | 21 °C | Teplota naměřená vzdáleným teplotním senzorem, který byl pojmenován `bedroom` podle místnosti, ve které se nachází |

Cloudová služba pak může tato telemetrická data využít k rozhodování o tom, jaké příkazy odeslat pro ovládání vytápění.

### Odesílání telemetrie ze zařízení IoT

Dalším krokem k přidání internetového ovládání nočního světla je odesílání telemetrie o úrovni osvětlení do brokeru MQTT v tématu telemetrie.

#### Úkol – odesílání telemetrie ze zařízení IoT

Odešlete telemetrii o úrovni osvětlení do brokeru MQTT.

Data se odesílají zakódovaná ve formátu JSON, což je zkratka pro JavaScript Object Notation, standard pro textové kódování dat pomocí dvojic klíč/– hodnota.

✅ Pokud jste se s JSON ještě nesetkali, více informací najdete v dokumentaci na webu [JSON.org](https://www.json.org/).

Odešlete telemetrii ze svého zařízení do brokeru MQTT podle příslušného níže uvedeného postupu:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-telemetry.md)

### Příjem telemetrie z brokeru MQTT

Odesílat telemetrii nemá smysl, pokud ji na druhém konci nikdo neposlouchá. Data o úrovni osvětlení musí někdo přijímat a zpracovávat. Tento „serverový“ kód je typ kódu, který byste nasadili do cloudové služby jako součást větší aplikace IoT, ale zde jej spustíte lokálně na svém počítači (nebo na svém Pi, pokud na něm programujete přímo). Serverový kód tvoří aplikace Python, která naslouchá zprávám MQTT s údaji o úrovni osvětlení. Později v této lekci ji upravíte tak, aby odpovídala zprávou s příkazem, který zařízení instruuje k zapnutí nebo vypnutí LED.

✅ Proveďte průzkum: Co se stane se zprávami MQTT, pokud jim nenaslouchá žádný příjemce?

#### Instalace Pythonu a VS Code

Pokud nemáte lokálně nainstalovaný Python a VS Code, budete je muset nainstalovat, abyste mohli naprogramovat server. Pokud používáte virtuální zařízení IoT nebo pracujete na Raspberry Pi, můžete tento krok přeskočit, protože by tyto nástroje již měly být nainstalované a nakonfigurované.

##### Úkol – instalace Pythonu a VS Code

Nainstalujte Python a VS Code.

1. Nainstalujte Python. Pokyny k instalaci nejnovější verze Pythonu najdete na stránce [ke stažení Pythonu](https://www.python.org/downloads/) .

1. Nainstalujte Visual Studio Code (VS Code). Tento editor budete používat k psaní kódu virtuálního zařízení v Pythonu. Pokyny k instalaci VS Code najdete v [dokumentaci k VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) .

    > 💁 Pokud dáváte přednost jinému nástroji, můžete při těchto lekcích používat libovolné vývojové prostředí nebo editor pro Python. Pokyny v lekcích však vycházejí z používání VS Code.

1. Nainstalujte rozšíření Pylance pro VS Code. Toto rozšíření poskytuje podporu jazyka Python pro VS Code. Pokyny k instalaci tohoto rozšíření ve VS Code najdete v [dokumentaci k rozšíření Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) .

#### Nastavení virtuálního prostředí Pythonu

Jednou z užitečných vlastností Pythonu je možnost instalovat [balíčky pip](https://pypi.org) – balíčky s kódem, který napsali jiní lidé a zveřejnili na internetu. Balíček pip můžete do počítače nainstalovat jediným příkazem a poté jej použít ve svém kódu. Pomocí pip nainstalujete balíček pro komunikaci přes MQTT.

Ve výchozím nastavení je po instalaci balíček dostupný v celém počítači, což může vést k problémům s verzemi balíčků – například když jedna aplikace závisí na verzi balíčku, která přestane fungovat po instalaci nové verze pro jinou aplikaci. Tomuto problému se můžete vyhnout použitím [virtuálního prostředí Pythonu](https://docs.python.org/3/library/venv.html), což je v podstatě kopie Pythonu ve vyhrazené složce. Když pak nainstalujete balíčky pip, nainstalují se pouze do této složky.

##### Úkol – nastavení virtuálního prostředí Pythonu

Nastavte virtuální prostředí Pythonu a nainstalujte balíčky MQTT pomocí pip.

1. V terminálu nebo příkazovém řádku spusťte na libovolném místě následující příkaz, kterým vytvoříte nový adresář a přejdete do něj:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Nyní spusťte následující příkaz, kterým vytvoříte virtuální prostředí ve složce `.venv` složce

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Pro vytvoření virtuálního prostředí musíte výslovně zavolat `python3` , abyste měli jistotu, že se vytvoří pomocí Pythonu 3, i pokud máte nainstalovaný také Python 2 (nejnovější verze). Pokud máte nainstalovaný Python 2, volání `python` použije Python 2 místo Pythonu 3

1. Aktivujte virtuální prostředí:

    * V systému Windows:
        * Pokud používáte Příkazový řádek nebo Příkazový řádek v prostředí Windows Terminal, spusťte:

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

    > 💁 Tyto příkazy spouštějte ze stejného umístění, odkud jste spustili příkaz pro vytvoření virtuálního prostředí. Nikdy nemusíte přecházet do složky `.venv` . Příkaz activate i příkazy pro instalaci balíčků nebo spuštění kódu vždy spouštějte ze složky, ve které jste virtuální prostředí vytvořili.

1. Po aktivaci virtuálního prostředí se výchozí příkaz `python` spustí verzi Pythonu, pomocí které bylo virtuální prostředí vytvořeno. Verzi zjistíte spuštěním následujícího příkazu:

    ```sh
    python --version
    ```

    Výstup bude podobný následujícímu:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Použijte aktuálně podporovanou verzi Pythonu. Paho-MQTT 2 vyžaduje Python 3.7 nebo novější. Pokud je vaše verze Pythonu příliš stará, nainstalujte podporovanou verzi a vytvořte toto virtuální prostředí znovu.

1. Spuštěním následujících příkazů nainstalujte balíček pip pro [Paho-MQTT](https://pypi.org/project/paho-mqtt/), oblíbenou knihovnu MQTT.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Tento balíček pip se nainstaluje pouze do virtuálního prostředí a mimo něj nebude dostupný.

#### Napište kód serveru

Nyní můžete napsat kód serveru v Pythonu.

##### Úkol – napsání kódu serveru

Napište kód serveru.

1. V terminálu nebo příkazovém řádku spusťte ve virtuálním prostředí následující příkaz a vytvořte soubor Pythonu s názvem `app.py`:

    * V systému Windows spusťte:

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

1. Po spuštění VS Code se aktivuje virtuální prostředí Pythonu. Uvidíte to ve stavovém řádku dole:

    ![VS Code se zvoleným virtuálním prostředím](../../../../../translated_images/cs/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Pokud už při spuštění VS Code běží jeho terminál, virtuální prostředí v něm nebude aktivované. Nejjednodušší je ukončit terminál pomocí tlačítka **Ukončit aktivní instanci terminálu** :

    ![Tlačítko VS Code pro ukončení aktivní instance terminálu](../../../../../translated_images/cs/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Spusťte nový terminál VS Code výběrem položky *Terminál –> Nový terminál nebo stisknutím `` CTRL+` ``. V novém terminálu se načte virtuální prostředí a v terminálu se zobrazí příkaz k jeho aktivaci. Název virtuálního prostředí (`.venv`) se zobrazí také v příkazovém řádku:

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

1. V terminálu VS Code spusťte následující příkaz, kterým spustíte aplikaci v Pythonu:

    ```sh
    python app.py
    ```

    Aplikace začne naslouchat zprávám ze zařízení IoT.

1. Ujistěte se, že je zařízení spuštěné a odesílá telemetrické zprávy. Změňte úroveň osvětlení, kterou zjišťuje vaše fyzické nebo virtuální zařízení. Přijímané zprávy se budou vypisovat do terminálu.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Aby soubor app.py ve virtuálním prostředí nightlight-server přijímal odesílané zprávy, musí být spuštěný soubor app.py ve virtuálním prostředí nightlight.

> 💁 Tento kód najdete ve složce [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Jak často se má odesílat telemetrie?

Jedním z důležitých aspektů telemetrie je, jak často měřit a odesílat data. Odpověď zní: záleží na situaci. Pokud měříte často, můžete rychleji reagovat na změny naměřených hodnot, ale spotřebujete více energie i šířky pásma, vytvoříte více dat a budete potřebovat více cloudových prostředků na jejich zpracování. Měřit je třeba dostatečně často, ale ne příliš často.

U termostatu bude pravděpodobně víc než dostačující měření každých několik minut, protože teploty se tak často nemění. Pokud budete měřit jen jednou denně, může se stát, že budete uprostřed slunečného dne vytápět dům na noční teplotu. Pokud naopak budete měřit každou sekundu, získáte tisíce zbytečně duplicitních měření teploty, která budou zabírat uživatelům rychlost připojení k internetu a šířku pásma (což je problém pro lidi s omezeným datovým tarifem), spotřebovávat více energie, což může být problém u zařízení napájených bateriemi, jako jsou vzdálené senzory, a zvyšovat náklady na cloudové prostředky poskytovatele potřebné k jejich zpracování a ukládání.

Pokud sledujete data ze stroje v továrně, jehož porucha by mohla způsobit katastrofální škody a ztrátu milionů dolarů na příjmech, může být nutné měřit několikrát za sekundu. Je lepší plýtvat šířkou pásma než přehlédnout telemetrii, která signalizuje, že je třeba stroj zastavit a opravit, než se porouchá.

> 💁 V takové situaci můžete zvážit použití okrajového zařízení, které telemetrii nejprve zpracuje a sníží tak závislost na internetu.

### Ztráta připojení

Připojení k internetu může být nespolehlivé a výpadky jsou běžné. Co má za takových okolností zařízení IoT dělat – má data zahodit, nebo je uchovávat, dokud se připojení neobnoví? Odpověď opět zní: záleží na situaci.

U termostatu lze data pravděpodobně zahodit, jakmile se pořídí nové měření teploty. Pokud je nyní teplota 19 °C, topný systém nemusí vědět, že před 20 minutami bylo 20,5 °C. O tom, zda má být topení zapnuté, rozhoduje aktuální teplota.

U strojů možná budete chtít data uchovávat, zvláště pokud se používají k hledání trendů. Existují modely strojového učení, které dokážou odhalovat anomálie v datových proudech tak, že procházejí data za určité časové období (například za poslední hodinu) a hledají neobvyklá data. Tento postup se často používá při prediktivní údržbě, tedy při hledání příznaků, že by se mohlo něco brzy porouchat, abyste to mohli opravit nebo vyměnit ještě předtím, než k tomu dojde. Možná budete chtít odesílat veškerou telemetrii ze stroje, aby ji bylo možné zpracovat a odhalit anomálie. Jakmile se zařízení IoT znovu připojí, odešle tedy všechna data telemetrie vytvořená během výpadku internetu.

Návrháři zařízení IoT by také měli zvážit, zda lze zařízení používat při výpadku internetu nebo ztrátě signálu způsobené jeho umístěním. Chytrý termostat by měl být schopen přijímat omezená rozhodnutí o řízení topení, i když kvůli výpadku nemůže odesílat telemetrii do cloudu.

[![Toto ferrari přestalo fungovat, protože se ho někdo pokusil aktualizovat v podzemí, kde není mobilní signál](../../../../../translated_images/cs/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Aby MQTT zvládlo ztrátu připojení, musí kód zařízení i serveru zajistit doručení zpráv, pokud je to potřeba. Lze například vyžadovat, aby na každou odeslanou zprávu přišla odpověď v podobě další zprávy na tématu pro odpovědi. Pokud odpověď nepřijde, zprávy se ručně zařadí do fronty a odešlou později.

## Příkazy

Příkazy jsou zprávy odesílané z cloudu do zařízení, které mu říkají, co má udělat. Většinou jde o pokyn k určitému výstupu přes akční člen, ale může jít i o pokyn pro samotné zařízení, například aby se restartovalo nebo shromáždilo další telemetrii a vrátilo ji jako odpověď na příkaz.

![Termostat připojený k internetu přijímá příkaz k zapnutí topení](../../../../../translated_images/cs/commands.d6c06bbbb3a02cce.webp)

Termostat může z cloudu přijmout příkaz k zapnutí topení. Pokud cloudová služba na základě telemetrických dat ze všech senzorů rozhodne, že má být topení zapnuté, odešle příslušný příkaz.

### Odesílání příkazů do zprostředkovatele MQTT

Dalším krokem u našeho nočního světla ovládaného přes internet je doplnit kód serveru tak, aby odesílal příkaz zpět do zařízení IoT a ovládal světlo podle úrovně osvětlení, kterou zařízení zaznamená.

1. Otevřete kód serveru ve VS Code

1. Přidejte následující řádek za deklaraci `client_telemetry_topic` a určete tak, na jaké téma se mají odesílat příkazy:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Přidejte následující kód na konec funkce `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Tím se na téma příkazů odešle zpráva JSON s hodnotou `led_on` nastavenou na true nebo false podle toho, zda je úroveň osvětlení nižší než 300. Pokud je nižší než 300, odešle se true, aby se zařízení rozsvítila LED.

1. Spusťte kód jako předtím

1. Změňte úroveň osvětlení, kterou zjišťuje vaše fyzické nebo virtuální zařízení. Přijímané zprávy a odesílané příkazy se budou vypisovat do terminálu:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrie i příkazy se odesílají vždy na jedno společné téma. To znamená, že telemetrie z více zařízení se bude zobrazovat na stejném tématu telemetrie a příkazy pro více zařízení na stejném tématu příkazů. Pokud byste chtěli odeslat příkaz konkrétnímu zařízení, mohli byste použít více témat pojmenovaných jedinečným ID zařízení, například `/commands/device1`, `/commands/device2`. Zařízení pak může naslouchat zprávám určeným pouze jemu.

> 💁 Tento kód najdete ve složce [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Zpracování příkazů v zařízení IoT

Nyní, když server odesílá příkazy, můžete do zařízení IoT přidat kód, který je zpracuje a bude ovládat LED.

Při naslouchání příkazům ze zprostředkovatele MQTT postupujte podle příslušného kroku níže:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-commands.md)

Po napsání a spuštění tohoto kódu zkuste měnit úroveň osvětlení. Sledujte výstup ze serveru i zařízení a při změně osvětlení také LED.

### Ztráta připojení

Co má cloudová služba dělat, pokud potřebuje odeslat příkaz do zařízení IoT, které je offline? Odpověď opět zní: záleží na situaci.

Pokud nejnovější příkaz nahrazuje předchozí, lze starší příkazy pravděpodobně ignorovat. Jestliže cloudová služba odešle příkaz k zapnutí topení a pak příkaz k jeho vypnutí, lze příkaz k zapnutí ignorovat a znovu ho neposílat.

Pokud je nutné příkazy zpracovat v pořadí, například zvednout rameno robota a potom zavřít chapadlo, musí se po obnovení připojení odeslat ve správném pořadí.

✅ Jak by zařízení nebo kód serveru mohly v případě potřeby zajistit, aby se příkazy přes MQTT vždy odesílaly a zpracovávaly ve správném pořadí?

---

## 🚀 Výzva

Ve výzvě z posledních tří lekcí jste měli vyjmenovat co nejvíce zařízení IoT, která máte doma, ve škole nebo na pracovišti, určit, zda jsou založena na mikrokontrolérech či jednodeskových počítačích, případně na kombinaci obojího, a zamyslet se nad tím, jaké senzory a akční členy používají.

U těchto zařízení se zamyslete, jaké zprávy mohou odesílat nebo přijímat. Jakou telemetrii odesílají? Jaké zprávy nebo příkazy mohou přijímat? Myslíte si, že jsou zabezpečená?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Opakování a samostudium

Přečtěte si více o MQTT na stránce [MQTT na Wikipedii](https://wikipedia.org/wiki/MQTT).

Zkuste si spustit MQTT broker pomocí [Mosquitto](https://www.mosquitto.org) a připojte se k němu ze svého IoT zařízení a kódu serveru.

> 💁 Tip – Mosquitto ve výchozím nastavení nepovoluje anonymní připojení (tedy připojení bez uživatelského jména a hesla), a nepovoluje připojení zvenčí počítače, na kterém běží.
> Můžete to vyřešit pomocí [`mosquitto.conf` konfiguračního souboru](https://www.mosquitto.org/man/mosquitto-conf-5.html) s následujícím obsahem:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Zadání

[Porovnejte MQTT s ostatními komunikačními protokoly a popište jejich rozdíly](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->