# Automatické zavlažování rostlin

![Přehled lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Tato lekce byla součástí série [IoT pro začátečníky, projekt 2 – Digitální zemědělství](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) pořádané [Microsoft Reactorem](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatické zavlažování rostlin pomocí IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Úvod

V minulé lekci jste se naučili sledovat vlhkost půdy. V této lekci se naučíte sestavit základní součásti automatického zavlažovacího systému, který reaguje na vlhkost půdy. Dozvíte se také něco o časování – o tom, že senzory mohou reagovat na změny se zpožděním a akční členy mohou potřebovat čas, než změní vlastnosti měřené senzory.

V této lekci se budeme věnovat těmto tématům:

* [Ovládání zařízení s vysokým příkonem pomocí IoT zařízení s nízkým příkonem](#control-high-power-devices-from-a-low-power-iot-device)
* [Ovládání relé](#control-a-relay)
* [Ovládání rostliny přes MQTT](#control-a-relay)
* [Časování senzorů a akčních členů](#sensor-and-actuator-timing)
* [Přidání časování do serveru pro ovládání rostliny](#add-timing-to-your-plant-control-server)

## Ovládání zařízení s vysokým příkonem pomocí IoT zařízení s nízkým příkonem

IoT zařízení pracují s nízkým napětím. To stačí pro senzory a akční členy s nízkým příkonem, jako jsou LED diody, ale neumožňuje to ovládat větší zařízení, například vodní čerpadlo používané k zavlažování. I malá čerpadla, která byste mohli použít pro pokojové rostliny, odebírají příliš mnoho proudu na to, aby je zvládla IoT vývojová sada, a mohly by desku spálit.

> 🎓 Proud měřený v ampérech (A)je množství elektřiny protékající obvodem. Napětí zajišťuje tlak, proud vyjadřuje, jaké množství elektřiny je tímto tlakem protlačeno. Více se o proudu dočtete na stránce Wikipedie věnované [elektrickému proudu](https://wikipedia.org/wiki/Electric_current).

Řešením je připojit čerpadlo k externímu napájecímu zdroji a pomocí akčního členu čerpadlo zapínat, podobně jako byste rozsvítili světlo. K přepnutí vypínače stačí nepatrné množství energie (ve vašem těle) a váš prst tak propojí světlo se síťovým napětím 110 V/240 V.

![Vypínač rozsvítí světlo](../../../../../translated_images/cs/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Síťová elektřina](https://wikipedia.org/wiki/Mains_electricity) označuje elektřinu dodávanou do domácností a firem prostřednictvím národní infrastruktury v mnoha částech světa.

✅ IoT zařízení obvykle dokážou poskytovat 3,3 V nebo 5 V při proudu menším než (1 A) . Porovnejte to se síťovým napětím, které obvykle činí 230 V (120 V v Severní Americe a 100 V v Japonsku)a může napájet zařízení s odběrem proudu až 30 A.

Existuje řada akčních členů, které to dokážou, včetně mechanických zařízení, jež lze připevnit ke stávajícím vypínačům a která napodobují zapnutí prstem. Nejběžnější z nich je relé.

### Relé

Relé je elektromechanický spínač, který převádí elektrický signál na mechanický pohyb, jenž sepne spínač. Základem relé je elektromagnet.

> 🎓 [Elektromagnety](https://wikipedia.org/wiki/Electromagnet) jsou magnety, které vznikají průchodem elektřiny cívkou z drátu. Když se zapne proud, cívka se zmagnetuje. Když se proud vypne, cívka své magnetické vlastnosti ztratí.

![Při zapnutí elektromagnet vytvoří magnetické pole, které sepne spínač výstupního obvodu](../../../../../translated_images/cs/relay-on.4db16a0fd6b66926.webp)

V relé napájí řídicí obvod elektromagnet. Když je elektromagnet zapnutý, přitáhne páčku, která pohne spínačem a sepne dvojici kontaktů, čímž se uzavře výstupní obvod.

![Při vypnutí elektromagnet nevytváří magnetické pole, a tím vypne spínač výstupního obvodu](../../../../../translated_images/cs/relay-off.c34a178a2960fecd.webp)

Když je řídicí obvod vypnutý, elektromagnet se vypne, uvolní páčku a rozpojí kontakty, čímž se vypne výstupní obvod. Relé jsou digitální akční členy – vysoká úroveň signálu relé zapne, nízká úroveň ho vypne.

Výstupní obvod lze použít k napájení dalšího hardwaru, například zavlažovacího systému. IoT zařízení může zapnout relé, čímž uzavře výstupní obvod napájející zavlažovací systém a rostliny se zavlaží. Poté může IoT zařízení relé vypnout, přerušit napájení zavlažovacího systému a zastavit přívod vody.

![Relé se sepne a zapne čerpadlo, které přivádí vodu k rostlině](../../../../../images/strawberry-pump.gif)

Ve videu výše se relé zapne. Rozsvítí se LED dioda na relé, která signalizuje, že je zapnuté (některé reléové desky mají LED diody, které ukazují, zda je relé zapnuté, nebo vypnuté), a do čerpadla začne proudit proud, takže se zapne a čerpá vodu k rostlině.

> 💁 Relé lze také použít k přepínání mezi dvěma výstupními obvody, nejen k zapínání a vypínání jednoho obvodu. Když se páčka pohne, přepne spínač z uzavření jednoho výstupního obvodu na uzavření jiného, přičemž obvody obvykle sdílejí společné napájení nebo společné uzemnění.

✅ Zjistěte si více: Existuje několik typů relé, které se liší například tím, zda řídicí obvod relé při přivedení napájení zapne, nebo vypne, a také počtem výstupních obvodů. Zjistěte si o těchto různých typech více.

Při pohybu páčky obvykle uslyšíte, jak naváže kontakt s elektromagnetem – ozve se zřetelné cvaknutí.

> 💁 Relé lze zapojit tak, že vytvoření spojení ve skutečnosti přeruší napájení relé a vypne ho. Tím se následně znovu zapne jeho napájení, a tak pořád dokola. Relé proto začne cvakat velmi rychle a vydávat bzučivý zvuk. Takto fungovaly některé z prvních bzučáků používaných v elektrických zvoncích.

### Napájení relé

Elektromagnet k aktivaci a přitažení páčky nepotřebuje mnoho energie, takže ho lze ovládat výstupem 3,3 V nebo 5 V z IoT vývojové sady. Výstupní obvod může podle typu relé přenášet mnohem vyšší výkon, včetně síťového napětí nebo dokonce vyšších úrovní výkonu pro průmyslové využití. IoT vývojová sada tak může ovládat zavlažovací systém od malého čerpadla pro jednu rostlinu až po obrovský průmyslový systém pro celou komerční farmu.

![Relé Grove s popisky řídicího obvodu, výstupního obvodu a relé](../../../../../translated_images/cs/grove-relay-labelled.293e068f5c3c2a19.webp)

Obrázek výše znázorňuje relé Grove. Řídicí obvod se připojuje k IoT zařízení a pomocí 3,3 V nebo 5 V relé zapíná či vypíná. Výstupní obvod má dvě svorky, z nichž kterákoli může sloužit jako napájení nebo uzemnění. Výstupní obvod zvládne až 250 V při 10 A, což stačí pro řadu zařízení napájených ze sítě. K dispozici jsou také relé, která zvládnou ještě vyšší výkon.

![Čerpadlo zapojené přes relé](../../../../../translated_images/cs/pump-wired-to-relay.66c5cfc0d8918990.webp)

Na obrázku výše je čerpadlo napájeno přes relé. Červený vodič propojuje svorku +5 V zdroje USB s jednou svorkou výstupního obvodu relé a další červený vodič propojuje druhou svorku výstupního obvodu s čerpadlem. Černý vodič propojuje čerpadlo se zemí zdroje USB. Když se relé sepne, uzavře obvod, do čerpadla začne proudit 5 V a čerpadlo se zapne.

## Ovládání relé

Relé můžete ovládat z IoT vývojové sady.

### Úkol – ovládání relé

Podle příslušného návodu ovládejte relé pomocí svého IoT zařízení:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Jednodeskový počítač – Raspberry Pi](pi-relay.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-relay.md)

## Ovládání rostliny přes MQTT

Zatím jste relé ovládali přímo pomocí IoT zařízení na základě jediného měření vlhkosti půdy. V komerčním zavlažovacím systému je řídicí logika centralizovaná, takže může rozhodovat o zavlažování na základě údajů z několika senzorů a veškerou konfiguraci lze měnit na jednom místě. Můžete si to nasimulovat ovládáním relé přes MQTT.

### Úkol – ovládání relé přes MQTT

1. Přidejte příslušné knihovny MQTT/a balíčky pip a kód do svého `soil-moisture-sensor` projektu, abyste se připojili k MQTT. Jako ID klienta nastavte `soilmoisturesensor_client` s předponou tvořenou vaším ID.

    > ⚠️ V případě potřeby se můžete řídit [pokyny k připojení k MQTT v projektu 1, lekci 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Přidejte příslušný kód zařízení, který bude odesílat telemetrii s údaji o vlhkosti půdy. V telemetrické zprávě pojmenujte vlastnost `soil_moisture`.

    > ⚠️ V případě potřeby se můžete řídit [pokyny k odesílání telemetrie přes MQTT v projektu 1, lekci 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Vytvořte kód místního serveru, který se přihlásí k odběru telemetrie a odešle příkaz k ovládání relé, ve složce s názvem `soil-moisture-sensor-server`. Pojmenujte vlastnost v příkazové zprávě `relay_on`a nastavte ID klienta na `soilmoisturesensor_server` s předponou tvořenou vaším ID. Zachovejte stejnou strukturu jako v kódu serveru, který jste napsali pro projekt 1, lekci 4, protože tento kód budete v této lekci dále rozšiřovat.

    > ⚠️ V případě potřeby se můžete řídit [pokyny k odesílání telemetrie přes MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) a [odesílání příkazů přes MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) v projektu 1, lekci 4.

1. Přidejte příslušný kód zařízení, který bude ovládat relé podle přijatých příkazů, a použijte `relay_on` vlastnost ze zprávy. Odešlete hodnotu true, pokud `relay_on` je `soil_moisture` větší než 450; v opačném případě odešlete hodnotu false, stejně jako v logice, kterou jste dříve přidali do IoT zařízení.

    > ⚠️ V případě potřeby se můžete řídit [pokyny k reakci na příkazy z MQTT v projektu 1, lekci 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Tento kód najdete ve složce [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Ujistěte se, že kód běží na vašem zařízení i místním serveru, a vyzkoušejte ho změnou úrovně vlhkosti půdy – buď změňte hodnoty odesílané virtuálním senzorem, nebo upravte vlhkost půdy přidáním vody či vyjmutím senzoru z půdy.

## Časování senzorů a akčních členů

V lekci 3 jste vytvořili noční světlo – LED diodu, která se rozsvítí, jakmile světelný senzor zaznamená nízkou úroveň osvětlení. Světelný senzor změnu úrovně osvětlení zaznamenal okamžitě a zařízení dokázalo rychle reagovat; jediným omezením byla délka prodlevy ve funkci `loop` nebo `while True:` smyčce. Jako vývojář IoT se nemůžete vždy spoléhat na tak rychlou zpětnou vazbu.

### Časování měření vlhkosti půdy

Pokud jste v minulé lekci pracovali s fyzickým senzorem vlhkosti půdy, jistě jste si všimli, že po zalití rostliny trvalo několik sekund, než naměřená vlhkost půdy klesla. Není to tím, že by byl senzor pomalý, ale tím, že voda potřebuje čas, aby prosákla půdou.

> 💁 Pokud jste zalévali příliš blízko senzoru, možná jste viděli, jak naměřená hodnota rychle klesla a pak se zase zvýšila – voda poblíž senzoru se totiž šíří zbytkem půdy, takže vlhkost půdy u senzoru klesá.

![Naměřená vlhkost půdy 658 se během zalévání nemění; na hodnotu 320 klesne až poté, co voda prosákne půdou](../../../../../translated_images/cs/soil-moisture-travel.a0e31af222cf1438.webp)

Na diagramu výše je naměřená vlhkost půdy 658. Rostlina se zalévá, ale tato hodnota se okamžitě nezmění, protože voda se k senzoru ještě nedostala. Zalévání může dokonce skončit ještě předtím, než voda dosáhne senzoru a naměřená hodnota klesne, aby odpovídala nové úrovni vlhkosti.

Pokud byste psali kód pro ovládání zavlažovacího systému přes relé na základě vlhkosti půdy, museli byste toto zpoždění vzít v úvahu a naprogramovat do IoT zařízení chytřejší časování.

✅ Zamyslete se, jak byste to mohli udělat.

### Řízení časování senzorů a akčních členů

Představte si, že máte za úkol vytvořit zavlažovací systém pro farmu. Bylo zjištěno, že ideální vlhkost půdy pro pěstované rostliny odpovídá analogovému napětí v rozmezí 400–450, a to na základě typu půdy.

Zařízení byste mohli naprogramovat stejně jako noční světlo – kdykoli senzor naměří hodnotu vyšší než 450, zapne relé a tím i čerpadlo. Problém je v tom, že voda potřebuje čas, než se dostane z čerpadla přes půdu až k senzoru. Jakmile senzor zaznamená hodnotu 450, zastaví přívod vody, ale naměřená hodnota bude dál klesat, protože načerpaná voda stále prosakuje půdou. Výsledkem je plýtvání vodou a riziko poškození kořenů.

✅ Nezapomeňte – příliš mnoho vody může rostlinám škodit stejně jako příliš málo vody a navíc se tím plýtvá vzácným zdrojem.

Lepším řešením je uvědomit si, že mezi zapnutím akčního členu a změnou vlastnosti, kterou snímač měří, dochází ke zpoždění. To znamená, že snímač musí před dalším měřením hodnoty chvíli počkat a akční člen musí být před dalším měřením snímačem nějakou dobu vypnutý.

Jak dlouho má být relé pokaždé zapnuté? Je lepší postupovat opatrně a zapnout relé jen na krátkou dobu, pak počkat, až se voda vsákne, a znovu zkontrolovat úroveň vlhkosti. Koneckonců ho můžete vždy znovu zapnout a přidat další vodu, ale vodu z půdy odebrat nemůžete.

> 💁 Tento druh časového řízení velmi závisí na zařízení IoT, které vytváříte, měřené vlastnosti a použitých snímačích a akčních členech.

![Rostlina jahodníku připojená k vodě pomocí čerpadla, které je připojeno k relé. Relé i snímač vlhkosti půdy umístěný u rostliny jsou připojeny k Raspberry Pi](../../../../../translated_images/cs/strawberry-with-pump.b410fc72ac6aabad.webp)

Například mám rostlinu jahodníku se snímačem vlhkosti půdy a čerpadlem ovládaným relé. Zjistil jsem, že po zalití trvá přibližně 20 sekund, než se údaj o vlhkosti půdy ustálí. To znamená, že musím relé vypnout a počkat 20 sekund, než zkontroluji úroveň vlhkosti. Raději rostlinu zaliji méně než příliš – čerpadlo můžu kdykoli znovu zapnout, ale vodu z rostliny odebrat nemůžu.

![Krok 1: proveďte měření. Krok 2: přidejte vodu. Krok 3: počkejte, až se voda vsákne do půdy. Krok 4: proveďte nové měření](../../../../../translated_images/cs/soil-moisture-delay.865f3fae206db01d.webp)

Nejvhodnější postup by tedy byl zavlažovací cyklus, který by vypadal přibližně takto:

* Zapněte čerpadlo na 5 sekund
* Počkejte 20 sekund
* Zkontrolujte vlhkost půdy
* Pokud je úroveň stále vyšší, než potřebuji, opakujte výše uvedené kroky

Pět sekund může být pro čerpadlo příliš dlouhá doba, zvlášť pokud je úroveň vlhkosti jen mírně nad požadovanou hodnotou. Nejlepší způsob, jak zjistit vhodné načasování, je vyzkoušet ho a pak ho upravit podle údajů ze snímače v rámci nepřetržité zpětné vazby. Můžete tak nastavit i přesnější časování, například zapínat čerpadlo na 1 s za každých 100 jednotek nad požadovanou vlhkostí půdy, místo pevných 5 sekund.

✅ Zjistěte si více: Existují i další hlediska týkající se načasování? Lze rostlinu zalévat kdykoli, když je vlhkost půdy příliš nízká, nebo jsou pro zalévání rostlin některé části dne vhodné a jiné nevhodné?

> 💁 Při řízení automatických zavlažovacích systémů pro venkovní pěstování lze zohlednit také předpověď počasí. Pokud se očekává déšť, lze zavlažování pozastavit až do jeho skončení. V té chvíli může být půda dostatečně vlhká a zalévání nebude potřeba. Je to mnohem účinnější než plýtvat vodou zaléváním těsně před deštěm.

## Přidejte časování do serveru pro řízení rostliny

Kód serveru lze upravit tak, aby se přidalo řízení časování zavlažovacího cyklu a čekání na změnu úrovně vlhkosti půdy. Logika serveru pro řízení časování relé je následující:

1. Přijmout zprávu telemetrie
1. Zkontrolovat úroveň vlhkosti půdy
1. Pokud je v pořádku, nic nedělat. Pokud je naměřená hodnota příliš vysoká (tedy pokud je vlhkost půdy příliš nízká) pak:
    1. Odeslat příkaz k zapnutí relé
    1. Počkat 5 sekund
    1. Odeslat příkaz k vypnutí relé
    1. Počkat 20 sekund, než se úroveň vlhkosti půdy ustálí

Zavlažovací cyklus, tedy doba od přijetí zprávy telemetrie do chvíle, kdy lze znovu zpracovávat úroveň vlhkosti půdy, trvá přibližně 25 sekund. Úroveň vlhkosti půdy odesíláme každých 10 sekund, takže zpráva může dorazit právě ve chvíli, kdy server čeká na ustálení vlhkosti půdy, a tím může spustit další zavlažovací cyklus.

Existují dvě možnosti, jak tento problém obejít:

* Upravit kód zařízení IoT tak, aby odesílalo telemetrii jen jednou za minutu. Zavlažovací cyklus tak skončí ještě před odesláním další zprávy.
* Odhlásit se od odběru telemetrie během zavlažovacího cyklu

První možnost není vždy vhodným řešením pro velké farmy. Zemědělec může chtít zaznamenávat úroveň vlhkosti půdy během zavlažování pro pozdější analýzu, například aby zjistil, jak voda proudí v různých částech farmy, a mohl tak zavlažování lépe zacílit. Druhá možnost je lepší – kód jednoduše ignoruje telemetrii, když ji nemůže využít, ale telemetrie je stále dostupná dalším službám, které ji mohou odebírat.

> 💁 Data IoT neodesílá pouze jedno zařízení jediné službě. Mnoho zařízení může odesílat data brokeru a mnoho služeb může data z brokeru odebírat. Jedna služba může například naslouchat údajům o vlhkosti půdy a ukládat je do databáze pro pozdější analýzu. Jiná služba může odebírat stejnou telemetrii a řídit zavlažovací systém.

### Úkol – přidejte časování do serveru pro řízení rostliny

Upravte kód serveru tak, aby relé běželo 5 sekund a poté se čekalo 20 sekund.

1. Otevřete `soil-moisture-sensor-server` složku ve VS Code, pokud již není otevřená. Zkontrolujte, zda je aktivní virtuální prostředí.

1. Otevřete `app.py` soubor

1. Přidejte následující kód do `app.py` souboru pod stávající importy:

    ```python
    import threading
    ```

    Tento příkaz importuje `threading` z knihoven Pythonu; modul threading umožňuje Pythonu během čekání spouštět další kód.

1. Přidejte následující kód před `handle_telemetry` funkci, která zpracovává zprávy telemetrie přijaté kódem serveru:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Tím se určuje, jak dlouho má být relé zapnuté (`water_time`), a jak dlouho poté čekat, než se zkontroluje vlhkost půdy (`wait_time`).

1. Pod tento kód přidejte následující:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Tento kód definuje funkci nazvanou `send_relay_command` která odesílá příkaz přes MQTT k ovládání relé. Telemetrie se vytvoří jako slovník a poté převede na řetězec JSON. Hodnota předaná do `state` určuje, zda má být relé zapnuté, nebo vypnuté.

1. Po funkci `send_relay_code` přidejte následující kód:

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

    Tím se definuje funkce pro ovládání relé podle požadovaného časování. Nejprve se odhlásí odběr telemetrie, aby se zprávy o vlhkosti půdy nezpracovávaly během zavlažování. Poté odešle příkaz k zapnutí relé. Následně počká po dobu `water_time` a teprve potom odešle příkaz k vypnutí relé. Nakonec počká, než se úroveň vlhkosti půdy ustálí, po dobu `wait_time` sekund. Poté se znovu přihlásí k odběru telemetrie.

1. Upravte funkci `handle_telemetry` následovně:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Tento kód kontroluje úroveň vlhkosti půdy. Pokud je vyšší než 450, je třeba půdu zalít, a proto zavolá funkci `control_relay` Tato funkce se spouští ve zvláštním vlákně a běží na pozadí.

1. Ujistěte se, že zařízení IoT běží, a poté spusťte tento kód. Změňte úroveň vlhkosti půdy a sledujte, co se děje s relé – mělo by se zapnout na 5 sekund a poté zůstat vypnuté alespoň 20 sekund. Znovu se zapne pouze tehdy, pokud úroveň vlhkosti půdy není dostatečná.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Dobrým způsobem, jak to otestovat v simulovaném zavlažovacím systému, je použít suchou půdu a potom ručně nalévat vodu, dokud je relé zapnuté. Přestaňte nalévat, jakmile se relé vypne.

> 💁 Tento kód najdete ve složce [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Pokud chcete pomocí čerpadla sestavit skutečný zavlažovací systém, můžete použít [vodní čerpadlo 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) s [napájecím zdrojem USB se svorkami](https://www.adafruit.com/product/3628). Zajistěte, aby bylo napájení čerpadla připojeno přes relé.

---

## 🚀 Výzva

Napadají vás nějaká další zařízení IoT nebo jiná elektrická zařízení, u kterých se vyskytuje podobný problém, kdy chvíli trvá, než se účinky akčního členu projeví na snímači? Několik jich pravděpodobně máte doma nebo ve škole.

* Jaké vlastnosti měří?
* Jak dlouho po použití akčního členu trvá, než se daná vlastnost změní?
* Je v pořádku, když se vlastnost změní nad požadovanou hodnotu?
* Jak ji lze v případě potřeby vrátit na požadovanou hodnotu?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Opakování a samostudium

* Přečtěte si více o relé, včetně jejich historického využití v telefonních ústřednách, na stránce [Wikipedia o relé](https://wikipedia.org/wiki/Relay).

## Zadání

[Vytvořte účinnější zavlažovací cyklus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->