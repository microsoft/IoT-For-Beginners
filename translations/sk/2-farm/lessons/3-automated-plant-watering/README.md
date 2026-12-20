# Automatické zavlažovanie rastlín

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Táto lekcia bola súčasťou kurzu [IoT pre začiatočníkov, projekt 2 – Digitálne poľnohospodárstvo](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatické zavlažovanie rastlín s podporou IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Úvod

V predchádzajúcej lekcii ste sa naučili monitorovať vlhkosť pôdy. V tejto lekcii sa naučíte zostaviť základné súčasti automatického zavlažovacieho systému, ktorý reaguje na vlhkosť pôdy. Dozviete sa tiež o časovaní – o tom, ako môže senzorom chvíľu trvať, kým zareagujú na zmeny, a ako môže aktuátorom chvíľu trvať, kým zmenia vlastnosti merané senzormi.

V tejto lekcii sa budeme venovať týmto témam:

* [Ovládanie zariadení s vysokým príkonom pomocou zariadenia IoT s nízkym príkonom](#control-high-power-devices-from-a-low-power-iot-device)
* [Ovládanie relé](#control-a-relay)
* [Ovládanie rastliny cez MQTT](#control-a-relay)
* [Časovanie senzorov a aktuátorov](#sensor-and-actuator-timing)
* [Pridanie časovania do servera na ovládanie rastliny](#add-timing-to-your-plant-control-server)

## Ovládanie zariadení s vysokým príkonom pomocou zariadenia IoT s nízkym príkonom

Zariadenia IoT používajú nízke napätie. To postačuje pre senzory a aktuátory s nízkym príkonom, ako sú LED diódy, no na ovládanie väčších zariadení, napríklad vodného čerpadla používaného na zavlažovanie, je príliš nízke. Aj malé čerpadlá, ktoré by ste mohli použiť na izbové rastliny, odoberajú priveľký prúd pre vývojovú súpravu IoT a mohli by dosku poškodiť.

> 🎓 Prúd, meraný v ampéroch (A), predstavuje množstvo elektriny pretekajúcej obvodom. Napätie zabezpečuje tlak, zatiaľ čo prúd vyjadruje, koľko elektriny sa tlačí. Viac sa o prúde dočítate na stránke [o elektrickom prúde na Wikipédii](https://wikipedia.org/wiki/Electric_current).

Riešením je pripojiť čerpadlo k externému zdroju napájania a pomocou aktuátora ho zapínať podobne, ako by ste zapínali svetlo. Na prepnutie vypínača prstom je potrebné len malé množstvo energie (vo forme energie vo vašom tele) , ktoré pripojí svetlo k elektrickej sieti s napätím 110 V až/240 V.

![Vypínač zapína napájanie svetla](../../../../../translated_images/sk/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Elektrická sieť](https://wikipedia.org/wiki/Mains_electricity) označuje elektrinu dodávanú do domácností a podnikov prostredníctvom celoštátnej infraštruktúry v mnohých častiach sveta.

✅ Zariadenia IoT zvyčajne dokážu poskytovať napätie 3,3 V alebo 5 V pri prúde nižšom ako (1 A) . Porovnajte to s elektrickou sieťou, ktorá má najčastejšie napätie 230 V ((120 V v Severnej Amerike a 100 V v Japonsku))a dokáže napájať zariadenia s odberom 30 A.

Existuje viacero aktuátorov, ktoré to dokážu, vrátane mechanických zariadení, ktoré možno pripevniť k existujúcim vypínačom a ktoré napodobňujú stlačenie vypínača prstom. Najčastejšie sa používa relé.

### Relé

Relé je elektromechanický spínač, ktorý premieňa elektrický signál na mechanický pohyb, ktorým sa zapína spínač. Základnou súčasťou relé je elektromagnet.

> 🎓 [Elektromagnety](https://wikipedia.org/wiki/Electromagnet) sú magnety, ktoré vznikajú, keď elektrický prúd prechádza cievkou z drôtu. Keď sa zapne prúd, cievka sa zmagnetizuje. Keď sa prúd vypne, cievka stratí svoje magnetické vlastnosti.

![Keď je elektromagnet zapnutý, vytvára magnetické pole, ktoré zapína spínač výstupného obvodu](../../../../../translated_images/sk/relay-on.4db16a0fd6b66926.webp)

V relé napája riadiaci obvod elektromagnet. Keď je elektromagnet zapnutý, pritiahne páčku, ktorá posunie spínač, zopne dvojicu kontaktov a uzavrie výstupný obvod.

![Keď je elektromagnet vypnutý, nevytvára magnetické pole, a tým vypína spínač výstupného obvodu](../../../../../translated_images/sk/relay-off.c34a178a2960fecd.webp)

Keď je riadiaci obvod vypnutý, elektromagnet sa vypne, uvoľní páčku a rozpojí kontakty, čím vypne výstupný obvod. Relé sú digitálne aktuátory – vysoká úroveň signálu relé zapne, nízka úroveň ho vypne.

Výstupný obvod možno použiť na napájanie ďalšieho hardvéru, napríklad zavlažovacieho systému. Zariadenie IoT môže zapnúť relé, čím uzavrie výstupný obvod napájajúci zavlažovací systém a zaleje rastliny. Potom môže zariadenie IoT relé vypnúť, prerušiť napájanie zavlažovacieho systému a zastaviť prívod vody.

![Zapnuté relé zapína čerpadlo, ktoré posiela vodu k rastline](../../../../../images/strawberry-pump.gif)

Vo videu vyššie je zapnuté relé. LED dióda na relé sa rozsvieti, čím signalizuje, že je zapnuté (niektoré dosky s relé majú LED diódy signalizujúce, či je relé zapnuté alebo vypnuté), a do čerpadla sa privádza prúd, čím sa zapne a začne čerpať vodu k rastline.

> 💁 Relé možno použiť aj na prepínanie medzi dvoma výstupnými obvodmi, namiesto toho, aby sa jeden obvod zapínal a vypínal. Pri pohybe páčky sa prepína kontakt tak, že sa uzavrie jeden výstupný obvod alebo iný, pričom obvody zvyčajne zdieľajú spoločné napájanie alebo spoločné uzemnenie.

✅ Urobte si prieskum: Existuje viacero typov relé, ktoré sa líšia napríklad tým, či sa riadiacim obvodom relé zapína alebo vypína pri privedení napájania, alebo počtom výstupných obvodov. Zistite, aké typy existujú.

Pri pohybe páčky zvyčajne počujete, ako sa dotkne elektromagnetu a vydá zreteľné cvaknutie.

> 💁 Relé možno zapojiť tak, že vytvorenie spojenia v skutočnosti preruší napájanie relé a vypne ho. Tým sa následne obnoví napájanie relé, ktoré sa znovu zapne, a tak ďalej. Relé potom cvaká neuveriteľne rýchlo a vydáva bzučivý zvuk. Takto fungovali niektoré z prvých bzučiakov používaných v elektrických zvončekoch.

### Napájanie relé

Elektromagnet na aktiváciu a pritiahnutie páčky nepotrebuje veľa energie, takže ho možno ovládať výstupom 3,3 V alebo 5 V z vývojovej súpravy IoT. Výstupný obvod dokáže v závislosti od relé zvládnuť oveľa vyšší výkon vrátane sieťového napätia alebo dokonca vyššieho výkonu pre priemyselné použitie. Vývojová súprava IoT tak môže ovládať zavlažovací systém od malého čerpadla pre jednu rastlinu až po obrovský priemyselný systém pre celú komerčnú farmu.

![Relé Grove s označeným riadiacim obvodom, výstupným obvodom a relé](../../../../../translated_images/sk/grove-relay-labelled.293e068f5c3c2a19.webp)

Na obrázku vyššie je relé Grove. Riadiaci obvod sa pripája k zariadeniu IoT a zapína alebo vypína relé pomocou napätia 3,3 V alebo 5 V. Výstupný obvod má dve svorky, z ktorých každá môže slúžiť ako napájanie alebo uzemnenie. Výstupný obvod zvládne napätie až 250 V pri prúde 10 A, čo postačuje pre rôzne zariadenia napájané zo siete. Môžete si zaobstarať aj relé, ktoré zvládnu ešte vyšší výkon.

![Čerpadlo zapojené cez relé](../../../../../translated_images/sk/pump-wired-to-relay.66c5cfc0d8918990.webp)

Na obrázku vyššie je čerpadlo napájané cez relé. Červený vodič spája svorku +5 V zdroja napájania USB s jednou svorkou výstupného obvodu relé a ďalší červený vodič spája druhú svorku výstupného obvodu s čerpadlom. Čierny vodič spája čerpadlo so zemou zdroja napájania USB. Keď sa relé zapne, uzavrie obvod a privedie do čerpadla napätie 5 V, čím ho zapne.

## Ovládanie relé

Relé môžete ovládať zo svojej vývojovej súpravy IoT.

### Úloha – ovládanie relé

Podľa príslušného návodu ovládajte relé pomocou zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Jednodeskový počítač – Raspberry Pi](pi-relay.md)
* [Jednodeskový počítač – virtuálne zariadenie](virtual-device-relay.md)

## Ovládanie rastliny cez MQTT

Zatiaľ ste relé ovládali priamo zo zariadenia IoT na základe jedného merania vlhkosti pôdy. V komerčnom zavlažovacom systéme by bola riadiaca logika centralizovaná. Mohla by tak rozhodovať o zavlažovaní na základe údajov z viacerých senzorov a všetky nastavenia by sa dali meniť na jednom mieste. Na simuláciu takéhoto systému môžete ovládať relé cez MQTT.

### Úloha – ovládanie relé cez MQTT

1. Pridajte príslušné knižnice MQTT,/balíky pip a kód do svojho `soil-moisture-sensor` projektu na pripojenie k MQTT. Nastavte ID klienta na hodnotu `soilmoisturesensor_client` s predponou tvorenou vaším ID.

    > ⚠️ V prípade potreby si pozrite [pokyny na pripojenie k MQTT v projekte 1, lekcii 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Pridajte príslušný kód zariadenia na odosielanie telemetrie s nastaveniami vlhkosti pôdy. V správe telemetrie pomenujte vlastnosť `soil_moisture`.

    > ⚠️ V prípade potreby si pozrite [pokyny na odosielanie telemetrie do MQTT v projekte 1, lekcii 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Vytvorte lokálny kód servera, ktorý sa prihlási na odber telemetrie a odošle príkaz na ovládanie relé. Uložte ho do priečinka s názvom `soil-moisture-sensor-server`. Pomenujte vlastnosť v správe príkazu `relay_on`a nastavte ID klienta na hodnotu `soilmoisturesensor_server` s predponou tvorenou vaším ID. Zachovajte rovnakú štruktúru, akú má kód servera napísaný v projekte 1, lekcii 4, pretože v tejto lekcii ho budete ďalej rozširovať.

    > ⚠️ V prípade potreby si pozrite [pokyny na odosielanie telemetrie do MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) a [odosielanie príkazov cez MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) v projekte 1, lekcii 4.

1. Pridajte príslušný kód zariadenia na ovládanie relé na základe prijatých príkazov pomocou `relay_on` vlastnosti zo správy. Pošlite hodnotu true, ak `relay_on` je `soil_moisture` väčšie ako 450; v opačnom prípade pošlite hodnotu false, rovnako ako pri logike, ktorú ste predtým pridali do zariadenia IoT.

    > ⚠️ V prípade potreby si pozrite [pokyny na spracovanie príkazov z MQTT v projekte 1, lekcii 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Tento kód nájdete v priečinku [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Skontrolujte, či kód beží na vašom zariadení aj lokálnom serveri, a otestujte ho zmenou úrovne vlhkosti pôdy – buď zmenou hodnôt odosielaných virtuálnym senzorom, alebo zmenou vlhkosti pôdy pridaním vody či vybratím senzora z pôdy.

## Časovanie senzorov a aktuátorov

Vráťme sa k 3. lekcii, v ktorej ste vytvorili nočné svetlo – LED diódu, ktorá sa rozsvieti hneď, ako svetelný senzor zaznamená nízku úroveň svetla. Svetelný senzor zistil zmenu úrovne svetla okamžite a zariadenie dokázalo rýchlo zareagovať. Obmedzovala ho iba dĺžka oneskorenia vo funkcii `loop` alebo `while True:` cykle. Ako vývojár IoT sa nemôžete vždy spoliehať na takú rýchlu spätnú väzbu.

### Časovanie pri meraní vlhkosti pôdy

Ak ste v predchádzajúcej lekcii merali vlhkosť pôdy pomocou fyzického senzora, určite ste si všimli, že po zaliatí rastliny trvalo niekoľko sekúnd, kým nameraná vlhkosť pôdy klesla. Nie je to tým, že by bol senzor pomalý, ale tým, že vode trvá určitý čas, kým vsiakne do pôdy.

> 💁 Ak ste polievali príliš blízko senzora, možno ste si všimli, že nameraná hodnota rýchlo klesla a potom sa opäť zvýšila. Spôsobuje to voda v blízkosti senzora, ktorá sa šíri zvyškom pôdy a znižuje vlhkosť pôdy v okolí senzora.

![Nameraná vlhkosť pôdy 658 sa počas polievania nemení; klesne na 320 až po zaliatí, keď voda vsiakne do pôdy](../../../../../translated_images/sk/soil-moisture-travel.a0e31af222cf1438.webp)

Na obrázku vyššie je nameraná vlhkosť pôdy 658. Rastlina sa zaleje, no nameraná hodnota sa okamžite nezmení, pretože voda sa ešte nedostala k senzoru. Polievanie sa môže skončiť skôr, než voda dosiahne senzor a hodnota klesne, aby odrážala novú úroveň vlhkosti.

Ak by ste písali kód na ovládanie zavlažovacieho systému cez relé na základe vlhkosti pôdy, museli by ste počítať s týmto oneskorením a naprogramovať do zariadenia IoT inteligentnejšie časovanie.

✅ Zamyslite sa na chvíľu nad tým, ako by ste to mohli dosiahnuť.

### Riadenie časovania senzorov a aktuátorov

Predstavte si, že máte za úlohu vytvoriť zavlažovací systém pre farmu. Na základe typu pôdy sa zistilo, že ideálna úroveň vlhkosti pôdy pre pestované rastliny zodpovedá analógovému napätiu s hodnotou 400 až 450.

Zariadenie by ste mohli naprogramovať rovnako ako nočné svetlo: vždy, keď senzor nameria hodnotu vyššiu ako 450, zapne relé, ktoré spustí čerpadlo. Problém je v tom, že vode chvíľu trvá, kým sa dostane z čerpadla cez pôdu až k senzoru. Keď senzor zaznamená hodnotu 450, zastaví prívod vody, no nameraná hodnota bude ďalej klesať, pretože čerpaná voda bude naďalej vsakovať do pôdy. Výsledkom je plytvanie vodou a riziko poškodenia koreňov.

✅ Nezabudnite – priveľa vody môže rastlinám škodiť rovnako ako jej nedostatok a zároveň sa ňou plytvá ako vzácnym zdrojom.

Lepším riešením je uvedomiť si, že medzi zapnutím akčného člena a zmenou vlastnosti, ktorú sníma senzor, je oneskorenie. To znamená, že senzor by mal pred ďalším meraním hodnoty chvíľu počkať a akčný člen by mal byť vypnutý ešte pred ďalším meraním senzorom.

Ako dlho má byť relé zakaždým zapnuté? Lepšie je byť opatrný a zapnúť relé iba na krátky čas, potom počkať, kým voda vsiakne, a následne znova skontrolovať úroveň vlhkosti. Vodu môžete vždy pridať ďalším zapnutím, no z pôdy ju už odstrániť nemôžete.

> 💁 Tento druh časového riadenia závisí od konkrétneho zariadenia IoT, ktoré vytvárate, od meranej vlastnosti a od použitých senzorov a akčných členov.

![Rastlina jahody pripojená k zdroju vody pomocou čerpadla, ktoré je pripojené k relé. Relé aj senzor vlhkosti pôdy v rastline sú pripojené k Raspberry Pi](../../../../../translated_images/sk/strawberry-with-pump.b410fc72ac6aabad.webp)

Napríklad mám rastlinu jahody so senzorom vlhkosti pôdy a čerpadlom ovládaným relé. Zistil som, že po pridaní vody trvá približne 20 sekúnd, kým sa údaj o vlhkosti pôdy ustáli. To znamená, že musím relé vypnúť a pred kontrolou úrovne vlhkosti počkať 20 sekúnd. Radšej jej dám príliš málo vody než priveľa – čerpadlo môžem vždy znova zapnúť, ale vodu z rastliny odobrať nemôžem.

![Krok 1: odmerajte hodnotu. Krok 2: pridajte vodu. Krok 3: počkajte, kým voda vsiakne do pôdy. Krok 4: znova odmerajte hodnotu](../../../../../translated_images/sk/soil-moisture-delay.865f3fae206db01d.webp)

To znamená, že najvhodnejším postupom by bol zavlažovací cyklus podobný tomuto:

* Zapnite čerpadlo na 5 sekúnd
* Počkajte 20 sekúnd
* Skontrolujte vlhkosť pôdy
* Ak je úroveň stále vyššia, než potrebujem, zopakujte uvedené kroky

Päť sekúnd môže byť pre čerpadlo priveľa, najmä ak je úroveň vlhkosti len trochu vyššia než požadovaná hodnota. Najlepšie zistíte vhodné časovanie tak, že ho vyskúšate a potom upravíte podľa údajov zo senzora v rámci neustálej spätnej väzby. Môže to viesť aj k presnejšiemu časovaniu, napríklad zapínať čerpadlo na 1 s za každých 100 jednotiek nad požadovanou vlhkosťou pôdy, namiesto pevne stanovených 5 sekúnd.

✅ Preskúmajte túto tému: Treba zvážiť aj iné časové hľadiská? Môžete rastlinu polievať vždy, keď je vlhkosť pôdy príliš nízka, alebo existujú konkrétne časy dňa, ktoré sú na polievanie vhodné či nevhodné?

> 💁 Pri riadení automatických zavlažovacích systémov na pestovanie vonku možno zohľadniť aj predpoveď počasia. Ak sa očakáva dážď, zavlažovanie možno odložiť, kým dážď neustane. Vtedy môže byť pôda dostatočne vlhká a zavlažovanie nebude potrebné. Je to oveľa efektívnejšie, než plytvať vodou polievaním tesne pred dažďom.

## Pridanie časovania do servera na riadenie rastlín

Kód servera možno upraviť tak, aby riadil časovanie zavlažovacieho cyklu a čakal na zmenu úrovne vlhkosti pôdy. Logika servera na riadenie časovania relé je takáto:

1. Prijmite správu telemetrie
1. Skontrolujte úroveň vlhkosti pôdy
1. Ak je v poriadku, nič nerobte. Ak je nameraná hodnota príliš vysoká (čo znamená, že vlhkosť pôdy je príliš nízka) potom:
    1. Pošlite príkaz na zapnutie relé
    1. Počkajte 5 sekúnd
    1. Pošlite príkaz na vypnutie relé
    1. Počkajte 20 sekúnd, kým sa úroveň vlhkosti pôdy ustáli

Zavlažovací cyklus, teda čas od prijatia správy telemetrie po chvíľu, keď je server pripravený znova spracovať úroveň vlhkosti pôdy, trvá približne 25 sekúnd. Úroveň vlhkosti pôdy odosielame každých 10 sekúnd, takže dochádza k prekrytiu: správa môže prísť, kým server čaká na ustálenie úrovne vlhkosti pôdy, a môže sa tak spustiť ďalší zavlažovací cyklus.

Existujú dva spôsoby, ako tento problém vyriešiť:

* Upravte kód zariadenia IoT tak, aby telemetriu odosielalo iba raz za minútu. Zavlažovací cyklus sa tak dokončí ešte pred odoslaním ďalšej správy.
* Počas zavlažovacieho cyklu sa odhláste z odberu telemetrie

Prvá možnosť nie je vždy vhodná pre veľké farmy. Farmár môže chcieť zaznamenávať úroveň vlhkosti pôdy počas zavlažovania na neskoršiu analýzu, napríklad aby zistil, ako voda prúdi v rôznych častiach farmy, a mohol tak zavlažovanie lepšie zacieliť. Druhá možnosť je lepšia – kód jednoducho ignoruje telemetriu, keď ju nemôže využiť, ale ostatné služby, ktoré si ju odoberajú, k nej majú naďalej prístup.

> 💁 Údaje IoT sa neposielajú iba z jedného zariadenia jednej službe. Namiesto toho môže údaje odosielať mnohé zariadenia sprostredkovateľovi a mnohé služby môžu tieto údaje zo sprostredkovateľa prijímať. Jedna služba môže napríklad prijímať údaje o vlhkosti pôdy a ukladať ich do databázy na neskoršiu analýzu. Ďalšia služba môže prijímať tú istú telemetriu a riadiť zavlažovací systém.

### Úloha – pridajte časovanie do servera na riadenie rastlín

Upravte kód servera tak, aby relé bežalo 5 sekúnd a potom čakalo 20 sekúnd.

1. Otvorte `soil-moisture-sensor-server` priečinok vo VS Code, ak ešte nie je otvorený. Skontrolujte, či je aktivované virtuálne prostredie.

1. Otvorte `app.py` súbor

1. Pridajte nasledujúci kód do `app.py` súboru pod existujúce importy:

    ```python
    import threading
    ```

    Tento príkaz importuje `threading` z knižníc Pythonu. Modul threading umožňuje Pythonu vykonávať iný kód počas čakania.

1. Pridajte nasledujúci kód pred `handle_telemetry` funkciu, ktorá spracúva správy telemetrie prijaté kódom servera:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Týmto sa určuje, ako dlho má byť relé zapnuté (`water_time`), a ako dlho potom počkať pred kontrolou vlhkosti pôdy (`wait_time`).

1. Pod tento kód pridajte nasledujúci kód:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Tento kód definuje funkciu s názvom `send_relay_command` , ktorá odosiela príkaz cez MQTT na ovládanie relé. Telemetria sa vytvorí ako slovník a potom sa prevedie na reťazec JSON. Hodnota odovzdaná do `state` určuje, či má byť relé zapnuté alebo vypnuté.

1. Za funkciu `send_relay_code` pridajte nasledujúci kód:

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

    Týmto sa definuje funkcia na riadenie relé podľa požadovaného časovania. Najprv sa odhlási z odberu telemetrie, aby sa správy o vlhkosti pôdy nespracúvali počas zavlažovania. Potom odošle príkaz na zapnutie relé. Následne počká `water_time` až potom odošle príkaz na vypnutie relé. Nakoniec počká, kým sa úroveň vlhkosti pôdy ustáli, a to `wait_time` sekúnd. Potom sa znova prihlási na odber telemetrie.

1. Upravte funkciu `handle_telemetry` nasledovne:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Tento kód skontroluje úroveň vlhkosti pôdy. Ak je vyššia než 450, treba pôdu zavlažiť, a preto zavolá funkciu `control_relay` . Táto funkcia sa spúšťa vo vlastnom vlákne na pozadí.

1. Skontrolujte, či je zariadenie IoT spustené, a potom spustite tento kód. Zmeňte úroveň vlhkosti pôdy a sledujte, čo sa stane s relé – malo by sa zapnúť na 5 sekúnd a potom zostať vypnuté aspoň 20 sekúnd. Znova sa zapne iba vtedy, ak je úroveň vlhkosti pôdy nedostatočná.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Dobrým spôsobom, ako to otestovať v simulovanom zavlažovacom systéme, je použiť suchú pôdu a potom ručne prilievať vodu, kým je relé zapnuté. Keď sa relé vypne, prestaňte liať.

> 💁 Tento kód nájdete v priečinku [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Ak chcete na zostavenie skutočného zavlažovacieho systému použiť čerpadlo, môžete použiť [6 V vodné čerpadlo](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) s [napájacím zdrojom USB so svorkami](https://www.adafruit.com/product/3628). Uistite sa, že napájanie čerpadla je pripojené cez relé.

---

## 🚀 Výzva

Viete si spomenúť na iné zariadenia IoT alebo elektrické zariadenia, ktoré majú podobný problém, keď chvíľu trvá, kým sa výsledok pôsobenia akčného člena prejaví na senzore? Pravdepodobne ich máte doma alebo v škole niekoľko.

* Aké vlastnosti merajú?
* Ako dlho trvá, kým sa vlastnosť zmení po použití akčného člena?
* Je v poriadku, ak sa vlastnosť zmení nad požadovanú hodnotu?
* Ako ju možno v prípade potreby vrátiť na požadovanú hodnotu?

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Opakovanie a samoštúdium

* Viac informácií o relé vrátane ich historického využitia v telefónnych ústredniach nájdete na stránke [Wikipédie o relé](https://wikipedia.org/wiki/Relay).

## Zadanie

[Vytvorte efektívnejší zavlažovací cyklus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->