# Migrujte svoju rastlinu do cloudu

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Táto lekcia bola súčasťou série [Projekt 2 – Digitálne poľnohospodárstvo z kurzu IoT for Beginners](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) v rámci [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Pripojte svoje zariadenie ku cloudu pomocou Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Úvod

V minulej lekcii ste sa naučili pripojiť svoju rastlinu k sprostredkovateľovi MQTT a ovládať relé pomocou kódu servera, ktorý beží lokálne. To tvorí základ automatického zavlažovacieho systému pripojeného k internetu, ktorý sa používa od jednotlivých rastlín v domácnostiach až po komerčné farmy.

Zariadenie IoT komunikovalo s verejným sprostredkovateľom MQTT, aby demonštrovalo základné princípy, ale nejde o najspoľahlivejší ani najbezpečnejší spôsob. V tejto lekcii sa dozviete o cloude a možnostiach IoT, ktoré poskytujú verejné cloudové služby. Naučíte sa tiež migrovať svoju rastlinu z verejného sprostredkovateľa MQTT do jednej z týchto cloudových služieb.

V tejto lekcii sa budeme venovať týmto témam:

* [Čo je cloud?](#what-is-the-cloud)
* [Vytvorenie cloudového predplatného](#create-a-cloud-subscription)
* [Cloudové služby IoT](#cloud-iot-services)
* [Vytvorenie služby IoT v cloude](#create-an-iot-service-in-the-cloud)
* [Komunikácia so službou IoT Hub](#communicate-with-iot-hub)
* [Pripojenie zariadenia k službe IoT](#connect-your-device-to-the-iot-service)

## Čo je cloud?

Pred nástupom cloudu, keď chcela spoločnosť poskytovať služby svojim zamestnancom (napríklad databázy alebo úložisko súborov), prípadne verejnosti (napríklad webové stránky), vytvorila a prevádzkovala dátové centrum. Mohlo ísť o miestnosť s niekoľkými počítačmi alebo o budovu s množstvom počítačov. Spoločnosť spravovala všetko vrátane:

* Nákupu počítačov
* Údržby hardvéru
* Napájania a chladenia
* Sieťovej infraštruktúry
* Zabezpečenia vrátane ochrany budovy a softvéru v počítačoch
* Inštalácie a aktualizácií softvéru

Mohlo to byť veľmi drahé, vyžadovalo si to široké spektrum kvalifikovaných zamestnancov a v prípade potreby sa zmeny zavádzali veľmi pomaly. Ak napríklad internetový obchod potreboval počítať s rušnou sviatočnou sezónou, musel mesiace vopred naplánovať nákup ďalšieho hardvéru, jeho konfiguráciu a inštaláciu aj inštaláciu softvéru potrebného na spracovanie predaja. Keď sa sviatočná sezóna skončila a predaj opäť klesol, zostali mu počítače, za ktoré zaplatil a ktoré nečinne stáli až do ďalšej rušnej sezóny.

✅ Myslíte si, že by to spoločnostiam umožnilo rýchlo reagovať? Ak by sa internetový obchod s oblečením zrazu stal populárnym, pretože by nejakú celebritu videli v jeho oblečení, dokázal by dostatočne rýchlo zvýšiť výpočtový výkon, aby zvládol náhly prílev objednávok?

### Počítač niekoho iného

Cloudu sa často žartovne hovorí „počítač niekoho iného“. Pôvodná myšlienka bola jednoduchá – namiesto nákupu počítačov si prenajmete počítač niekoho iného. Niekto iný, poskytovateľ cloudových výpočtových služieb, spravuje obrovské dátové centrá. Zodpovedá za nákup a inštaláciu hardvéru, napájanie a chladenie, sieťovú infraštruktúru, zabezpečenie budov, aktualizácie hardvéru a softvéru – skrátka za všetko. Ako zákazník si prenajmete potrebné počítače, pri zvýšení dopytu si ich prenajmete viac a pri poklese dopytu ich počet znížite. Tieto cloudové dátové centrá sa nachádzajú po celom svete.

![Cloudové dátové centrum spoločnosti Microsoft](../../../../../translated_images/sk/azure-region-existing.73f704604f2aa6cb.webp)
![Plánované rozšírenie cloudového dátového centra spoločnosti Microsoft](../../../../../translated_images/sk/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Tieto dátové centrá môžu mať rozlohu niekoľkých štvorcových kilometrov. Obrázky vyššie boli urobené pred niekoľkými rokmi v cloudovom dátovom centre spoločnosti Microsoft a zobrazujú jeho pôvodnú veľkosť a plánované rozšírenie. Plocha vyčistená na rozšírenie má rozlohu viac ako 5 štvorcových kilometrov.

> 💁 Tieto dátové centrá potrebujú také veľké množstvo energie, že niektoré majú vlastné elektrárne. Vďaka ich veľkosti a investíciám poskytovateľov cloudových služieb sú zvyčajne veľmi šetrné k životnému prostrediu. Sú efektívnejšie než veľké množstvo malých dátových centier, fungujú prevažne na obnoviteľnú energiu a poskytovatelia cloudových služieb usilovne pracujú na znižovaní odpadu a spotreby vody a na opätovnom zalesňovaní plôch vyrúbaných kvôli výstavbe dátových centier. Viac o tom, ako jeden z poskytovateľov cloudových služieb pracuje na udržateľnosti, sa dozviete na stránke [Azure o udržateľnosti](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Zistite viac: Prečítajte si o hlavných cloudových službách, ako sú [Azure od spoločnosti Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) alebo [GCP od spoločnosti Google](https://cloud.google.com). Koľko majú dátových centier a kde vo svete sa nachádzajú?

Používanie cloudu znižuje náklady spoločností a umožňuje im sústrediť sa na to, čo robia najlepšie, zatiaľ čo odborné znalosti v oblasti cloudových výpočtových služieb prenechávajú poskytovateľovi. Spoločnosti už nemusia prenajímať ani kupovať priestory pre dátové centrá, platiť rôznym poskytovateľom za pripojenie a energiu ani zamestnávať odborníkov. Namiesto toho môžu platiť jeden mesačný účet poskytovateľovi cloudových služieb, ktorý sa postará o všetko.

Poskytovateľ cloudových služieb môže využiť úspory z rozsahu na zníženie nákladov: nakupovať počítače vo veľkom za nižšie ceny, investovať do nástrojov, ktoré znížia množstvo práce potrebnej na údržbu, a dokonca navrhovať a vyrábať vlastný hardvér s cieľom zlepšiť svoje cloudové služby.

### Microsoft Azure

Azure je vývojársky cloud od spoločnosti Microsoft a práve tento cloud budete používať v týchto lekciách. Video nižšie prináša stručný prehľad služby Azure:

[![Video s prehľadom služby Azure](../../../../../translated_images/sk/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Vytvorenie cloudového predplatného

Ak chcete využívať cloudové služby, musíte si u poskytovateľa cloudových služieb zaregistrovať predplatné. V tejto lekcii si zaregistrujete predplatné Microsoft Azure. Ak už predplatné Azure máte, túto úlohu môžete preskočiť. Informácie o predplatnom uvedené tu boli správne v čase písania, ale môžu sa zmeniť.

> 💁 Ak k týmto lekciám pristupujete prostredníctvom svojej školy, možno už máte k dispozícii predplatné Azure. Overte si to u svojho učiteľa.

Môžete si zaregistrovať dva rôzne typy bezplatného predplatného Azure:

* **Azure for Students** – Toto predplatné je určené študentom starším ako 18 rokov. Na registráciu nepotrebujete kreditnú kartu a svoj študentský status overíte pomocou školskej e-mailovej adresy. Po registrácii získate kredit v hodnote US$100 na využitie cloudových zdrojov a prístup k bezplatným službám vrátane bezplatnej verzie služby IoT. Predplatné platí 12 mesiacov a môžete si ho každý rok obnoviť, kým zostávate študentom.

* **Bezplatné predplatné Azure** – Toto predplatné je určené všetkým, ktorí nie sú študentmi. Na jeho registráciu budete potrebovať kreditnú kartu, ale nič sa vám z nej nestrhne. Slúži len na overenie, že ste skutočný človek, nie bot. Získate kredit v hodnote $200, ktorý môžete počas prvých 30 dní využiť na ľubovoľnú službu, a tiež prístup k bezplatným úrovniam služieb Azure. Po vyčerpaní kreditu vám z karty nebudú strhnuté žiadne peniaze, pokiaľ neprejdete na predplatné s priebežnými platbami.

> 💁 Microsoft ponúka aj predplatné Azure for Students Starter pre študentov mladších ako 18 rokov, no v čase písania nepodporovalo žiadne služby IoT.

### Úloha – zaregistrujte si bezplatné cloudové predplatné

Ak ste študentom vo veku aspoň 18 rokov, môžete si zaregistrovať predplatné Azure for Students. Svoj status musíte overiť pomocou školskej e-mailovej adresy. Môžete to urobiť jedným z týchto dvoch spôsobov:

* Zaregistrujte sa do študentského balíka GitHub Student Developer Pack na stránke [education.github.com/pack](https://education.github.com/pack). Získate tak prístup k rôznym nástrojom a ponukám vrátane GitHubu a Microsoft Azure. Po registrácii do balíka pre vývojárov môžete aktivovať ponuku Azure for Students.

* Zaregistrujte si účet Azure for Students priamo na stránke [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Ak sa vaša školská e-mailová adresa nerozpozná, vytvorte [požiadavku v tomto repozitári](https://github.com/Microsoft/IoT-For-Beginners/issues) a pokúsime sa ju pridať do zoznamu povolených adries pre Azure for Students.

Ak nie ste študentom alebo nemáte platnú školskú e-mailovú adresu, môžete si zaregistrovať bezplatné predplatné Azure.

* Zaregistrujte si bezplatné predplatné Azure na stránke [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Cloudové služby IoT

Verejný testovací sprostredkovateľ MQTT, ktorý ste doteraz používali, je pri učení skvelým nástrojom, no na komerčné použitie má viacero nevýhod:

* Spoľahlivosť – ide o bezplatnú službu bez záruk, ktorú možno kedykoľvek vypnúť
* Zabezpečenie – služba je verejná, takže ktokoľvek môže počúvať vašu telemetriu alebo posielať príkazy na ovládanie hardvéru
* Výkon – služba je navrhnutá len na niekoľko testovacích správ, takže by nezvládla veľké množstvo odosielaných správ
* Zisťovanie zariadení – neexistuje spôsob, ako zistiť, ktoré zariadenia sú pripojené

Cloudové služby IoT riešia tieto problémy. Spravujú ich veľkí poskytovatelia cloudových služieb, ktorí výrazne investujú do spoľahlivosti a sú pripravení riešiť prípadné problémy. Zabezpečenie majú zabudované tak, aby zabránili hackerom čítať vaše údaje alebo odosielať neautorizované príkazy. Ponúkajú tiež vysoký výkon, dokážu denne spracovať mnoho miliónov správ a podľa potreby sa škálujú s využitím cloudu.

> 💁 Za tieto výhody síce platíte mesačný poplatok, no väčšina poskytovateľov cloudových služieb ponúka bezplatnú verziu svojej služby IoT s obmedzeným počtom správ za deň alebo počtom zariadení, ktoré sa môžu pripojiť. Táto bezplatná verzia zvyčajne vývojárom na oboznámenie sa so službou úplne postačuje. V tejto lekcii budete používať bezplatnú verziu.

Zariadenia IoT sa pripájajú ku cloudovej službe buď pomocou súpravy SDK pre zariadenie (knižnice, ktorá poskytuje kód na prácu s funkciami služby), alebo priamo prostredníctvom komunikačného protokolu, napríklad MQTT alebo HTTP. Použitie súpravy SDK pre zariadenie je zvyčajne najjednoduchšie, pretože všetko vybaví za vás, napríklad určí, do ktorých tém publikovať alebo ktoré odoberať, a ako zaistiť zabezpečenie.

![Zariadenia sa pripájajú k službe pomocou súpravy SDK pre zariadenie. Kód servera sa k službe pripája tiež prostredníctvom súpravy SDK](../../../../../translated_images/sk/iot-service-connectivity.7e873847921a5d6f.webp)

Vaše zariadenie potom prostredníctvom tejto služby komunikuje s ostatnými časťami vašej aplikácie – podobne ako ste odosielali telemetriu a prijímali príkazy cez MQTT. Zvyčajne sa na to používa súprava SDK služby alebo podobná knižnica. Správy prichádzajú zo zariadenia do služby, kde ich môžu čítať ostatné súčasti aplikácie, a následne možno odosielať správy späť do zariadenia.

![Zariadenia bez platného tajného kľúča sa nemôžu pripojiť k službe IoT](../../../../../translated_images/sk/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Tieto služby zabezpečujú systém tak, že evidujú všetky zariadenia, ktoré sa môžu pripojiť a odosielať údaje. Zariadenia môžu byť vopred zaregistrované v službe alebo môžu dostať tajné kľúče či certifikáty, pomocou ktorých sa pri prvom pripojení zaregistrujú. Neznáme zariadenia sa nemôžu pripojiť; ak sa o to pokúsia, služba pripojenie odmietne a ich správy ignoruje.

✅ Zistite viac: Akou nevýhodou je otvorená služba IoT, ku ktorej sa môže pripojiť ľubovoľné zariadenie alebo kód? Nájdete konkrétne príklady hackerov, ktorí to zneužili?

Ostatné súčasti vašej aplikácie sa môžu pripojiť k službe IoT a zistiť, ktoré zariadenia sú pripojené alebo zaregistrované, a komunikovať s nimi priamo, hromadne alebo jednotlivo.

> 💁 Služby IoT poskytujú aj ďalšie funkcie a poskytovatelia cloudových služieb ponúkajú ďalšie služby a aplikácie, ktoré možno k danej službe pripojiť. Ak napríklad chcete ukladať všetky telemetrické správy odoslané všetkými zariadeniami do databázy, na pripojenie služby k databáze a prenos údajov do nej zvyčajne stačí niekoľko kliknutí v konfiguračnom nástroji poskytovateľa cloudových služieb.

## Vytvorenie služby IoT v cloude

Teraz, keď máte predplatné Azure, sa môžete zaregistrovať do služby IoT. Služba IoT od spoločnosti Microsoft sa volá Azure IoT Hub.

![Logo služby Azure IoT Hub](../../../../../translated_images/sk/azure-iot-hub-logo.28a19de76d0a1932.webp)

Video nižšie prináša stručný prehľad služby Azure IoT Hub:

[![Video s prehľadom služby Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Kliknutím na obrázok vyššie spustíte video

✅ Nájdite si chvíľu na prieskum a prečítajte si prehľad služby IoT Hub v [dokumentácii k Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Cloudové služby dostupné v Azure možno konfigurovať prostredníctvom webového portálu alebo rozhrania príkazového riadka (CLI). V tejto úlohe použijete CLI.

### Úloha – nainštalujte Azure CLI

Ak chcete používať Azure CLI, najprv ho musíte nainštalovať do počítača PC alebo Mac.

1. Pri inštalácii CLI postupujte podľa pokynov v [dokumentácii k Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) .

1. Azure CLI podporuje množstvo rozšírení, ktoré pridávajú možnosti správy širokej škály služieb Azure. Nainštalujte rozšírenie IoT spustením nasledujúceho príkazu v príkazovom riadku alebo termináli:

    ```sh
    az extension add --name azure-iot
    ```

1. Ak sa chcete prihlásiť do svojho predplatného Azure pomocou Azure CLI, spustite v príkazovom riadku alebo termináli nasledujúci príkaz.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Ak máte viacero predplatných Azure, napríklad predplatné poskytnuté školou a vlastné predplatné Azure for Students, budete musieť vybrať, ktoré chcete použiť. Spustením nasledujúceho príkazu zobrazíte zoznam všetkých predplatných, ku ktorým máte prístup:

    ```sh
    az account list --output table
    ```

    Vo výstupe sa zobrazí názov každého predplatného spolu s jeho `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Ak chcete vybrať predplatné, ktoré chcete použiť, použite nasledujúci príkaz:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Nahraďte `<SubscriptionId>` ID predplatného, ktoré chcete použiť. Po spustení tohto príkazu znova spustite príkaz na zobrazenie zoznamu svojich účtov. Uvidíte, že stĺpec `IsDefault` bude označený ako `True` pri práve nastavenom predplatnom.

### Úloha – vytvorenie skupiny prostriedkov

Služby Azure, ako sú inštancie IoT Hub, virtuálne počítače, databázy alebo služby umelej inteligencie, sa označujú ako **prostriedky**. Každý prostriedok musí byť súčasťou **skupiny prostriedkov**, čo je logické zoskupenie jedného alebo viacerých prostriedkov.

> 💁 Skupiny prostriedkov umožňujú spravovať viacero služieb naraz. Keď napríklad dokončíte všetky lekcie tohto projektu, môžete odstrániť skupinu prostriedkov a automaticky sa odstránia všetky prostriedky, ktoré obsahuje.

1. Po celom svete sa nachádza viacero dátových centier Azure, ktoré sú rozdelené do oblastí. Pri vytváraní prostriedku Azure alebo skupiny prostriedkov musíte určiť, kde sa má vytvoriť. Zoznam umiestnení získate spustením nasledujúceho príkazu:

    ```sh
    az account list-locations --output table
    ```

    Zobrazí sa zoznam umiestnení. Bude pomerne dlhý.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Poznačte si hodnotu zo stĺpca `Name` pre oblasť, ktorá je vám najbližšie. Oblasti nájdete na mape na stránke [Geografické oblasti Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Spustením nasledujúceho príkazu vytvorte skupinu prostriedkov s názvom `soil-moisture-sensor`. Názvy skupín prostriedkov musia byť v rámci predplatného jedinečné.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Nahraďte `<location>` umiestnením, ktoré ste vybrali v predchádzajúcom kroku.

### Úloha – vytvorenie IoT Hub

Teraz môžete vytvoriť prostriedok IoT Hub vo svojej skupine prostriedkov.

1. Pomocou nasledujúceho príkazu vytvorte prostriedok IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom svojho centra. Tento názov musí byť jedinečný na celom svete – žiadne iné centrum IoT Hub vytvorené kýmkoľvek nesmie mať rovnaký názov. Názov sa používa v adrese URL odkazujúcej na centrum, preto musí byť jedinečný. Použite napríklad niečo ako `soil-moisture-sensor-` a na koniec pridajte jedinečný identifikátor, napríklad náhodné slová alebo svoje meno.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Centrum IoT Hub sa vytvorí. Dokončenie môže trvať približne minútu.

## Komunikácia s IoT Hub

V predchádzajúcej lekcii ste použili MQTT a posielali správy tam a späť na rôznych témach, pričom každá téma mala iný účel. Namiesto posielania správ na rôzne témy ponúka IoT Hub niekoľko definovaných spôsobov, ako môže zariadenie komunikovať s centrom alebo centrum so zariadením.

> 💁 Komunikácia medzi IoT Hub a vaším zariadením môže v zákulisí využívať MQTT, HTTPS alebo AMQP.

* Zo zariadenia do cloudu (D2C) správy – ide o správy odoslané zo zariadenia do IoT Hub, napríklad telemetrické údaje. Vaša aplikácia ich potom môže čítať z IoT Hub.

    > 🎓 IoT Hub v zákulisí využíva službu Azure s názvom [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Pri písaní kódu na čítanie správ odoslaných do centra sa tieto správy často označujú ako udalosti.

* Z cloudu do zariadenia (C2D) správy – ide o správy odoslané z kódu aplikácie cez IoT Hub do zariadenia IoT

* Požiadavky na priame metódy – ide o správy odoslané z kódu aplikácie cez IoT Hub do zariadenia IoT so žiadosťou, aby zariadenie niečo vykonalo, napríklad ovládalo akčný člen. Tieto správy vyžadujú odpoveď, aby kód aplikácie vedel, či boli úspešne spracované.

* Dvojníci zariadení – ide o dokumenty JSON, ktoré sa synchronizujú medzi zariadením a IoT Hub. Používajú sa na ukladanie nastavení alebo iných vlastností, ktoré zariadenie buď nahlásilo, alebo ktoré má nastaviť (označované ako požadované) službou IoT Hub.

IoT Hub môže ukladať správy a požiadavky na priame metódy počas nastaviteľného obdobia (predvolene jeden deň), takže ak sa zariadenie alebo kód aplikácie odpojí, po opätovnom pripojení môže stále získať správy odoslané počas jeho neprítomnosti. Dvojníci zariadení sa v IoT Hub uchovávajú natrvalo, takže zariadenie sa môže kedykoľvek znova pripojiť a získať najnovší dvojník zariadenia.

✅ Preskúmajte tému: Viac informácií o týchto typoch správ nájdete v príručke [Pokyny ku komunikácii zo zariadenia do cloudu](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)a v príručke [Pokyny ku komunikácii z cloudu do zariadenia](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) v dokumentácii k IoT Hub.

## Pripojenie zariadenia k službe IoT

Po vytvorení centra sa k nemu môže pripojiť vaše zariadenie IoT. K službe sa môžu pripojiť iba zaregistrované zariadenia, preto budete musieť najskôr zaregistrovať svoje zariadenie. Pri registrácii získate pripájací reťazec, ktorý môže zariadenie použiť na pripojenie. Tento pripájací reťazec je špecifický pre dané zariadenie a obsahuje informácie o IoT Hub, zariadení a tajný kľúč, ktorý tomuto zariadeniu umožní pripojiť sa.

> 🎓 Pripájací reťazec je všeobecný názov pre text obsahujúci podrobnosti o pripojení. Používa sa pri pripájaní k službám IoT Hub, databázam a mnohým ďalším službám. Zvyčajne obsahuje identifikátor služby, napríklad adresu URL, a bezpečnostné informácie, ako je tajný kľúč. Tieto údaje sa odovzdávajú súpravám SDK na pripojenie k službe.

> ⚠️ Pripájacie reťazce treba uchovávať v bezpečí! Bezpečnosti sa podrobnejšie budeme venovať v budúcej lekcii.

### Úloha – registrácia zariadenia IoT

Zariadenie IoT možno zaregistrovať v službe IoT Hub pomocou Azure CLI.

1. Zaregistrujte zariadenie spustením nasledujúceho príkazu:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Keď sa zariadenie IoT pripojí k službe IoT Hub pomocou súpravy SDK, musí použiť pripájací reťazec s adresou URL centra a tajným kľúčom. Pripájací reťazec získate spustením nasledujúceho príkazu:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

1. Uložte si pripájací reťazec zobrazený vo výstupe, pretože ho budete neskôr potrebovať.

### Úloha – pripojenie zariadenia IoT ku cloudu

Podľa príslušnej príručky pripojte svoje zariadenie IoT ku cloudu:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-connect-hub.md)

### Úloha – monitorovanie udalostí

Zatiaľ nebudete aktualizovať kód servera. Namiesto toho môžete pomocou Azure CLI monitorovať udalosti zo svojho zariadenia IoT.

1. Skontrolujte, či je zariadenie IoT spustené a odosiela telemetrické údaje o vlhkosti pôdy

1. Spustením nasledujúceho príkazu v príkazovom riadku alebo termináli monitorujte správy odoslané do služby IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Obsah položky `payload` bude zodpovedať správe odoslanej vaším zariadením IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. K týmto správam sa automaticky pripája viacero vlastností, napríklad časová pečiatka ich odoslania. Označujú sa ako *anotácie*. Ak chcete zobraziť všetky anotácie správy, použite nasledujúci príkaz:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Časové hodnoty v anotáciách sú uvedené vo formáte [čas UNIX](https://wikipedia.org/wiki/Unix_time), ktorý vyjadruje počet sekúnd od polnoci 1.<sup>januára</sup> 1970.

    Exit the event monitor when you are done.

### Úloha – ovládanie zariadenia IoT

Pomocou Azure CLI môžete na zariadení IoT vyvolávať aj priame metódy.

1. Nasledujúci príkaz spustite v príkazovom riadku alebo termináli, aby ste na zariadení IoT vyvolali metódu `relay_on` :

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Zopakujte predchádzajúci krok, ale nastavte hodnotu `--method-name` na `relay_off`. Relé sa vypne a zobrazí sa príslušný výstup zo zariadenia IoT.

---

## 🚀 Výzva

Bezplatná úroveň služby IoT Hub umožňuje 8 000 správ denne. Kód, ktorý ste napísali, odosiela telemetrické správy každých 10 sekúnd. Koľko správ denne predstavuje odosielanie jednej správy každých 10 sekúnd?

Zamyslite sa nad tým, ako často by sa mali odosielať merania vlhkosti pôdy. Ako môžete upraviť kód tak, aby ste zostali v rámci bezplatnej úrovne a kontrolovali vlhkosť podľa potreby, ale nie príliš často? Čo keby ste chceli pridať druhé zariadenie?

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Opakovanie a samoštúdium

Súprava SDK IoT Hub je open source pre Arduino aj Python. V repozitároch kódu na GitHube nájdete viacero ukážok, ktoré znázorňujú prácu s rôznymi funkciami IoT Hub.

* Ak používate Wio Terminal, pozrite si [ukážky pre Arduino na GitHube](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Ak používate Raspberry Pi alebo virtuálne zariadenie, pozrite si [ukážky pre Python na GitHube](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Zadanie

[Zistite viac o cloudových službách](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->