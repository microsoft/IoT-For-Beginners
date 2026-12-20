# Pochopenie jazyka

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-22.6148ea28500d9e00.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Úvod

V predchádzajúcej lekcii ste previedli reč na text. Aby sa to dalo použiť na naprogramovanie inteligentného časovača, váš kód bude musieť rozumieť tomu, čo bolo povedané. Mohli by ste predpokladať, že používateľ vysloví pevnú frázu, napríklad „Nastav časovač na 3 minúty“, a túto frázu analyzovať, aby ste zistili, ako dlho má časovač bežať, ale nebolo by to veľmi používateľsky prívetivé. Ak by používateľ povedal „Nastav časovač na 3 minúty“, vy alebo ja by sme pochopili, čo tým myslí, váš kód by to však nepochopil, pretože by očakával pevnú frázu.

Tu prichádza na rad porozumenie jazyku, ktoré pomocou modelov AI interpretuje text a vracia potrebné údaje. Dokáže napríklad spracovať frázy „Nastav časovač na 3 minúty“ aj „Nastav časovač na 3 minúty“ a pochopiť, že je potrebný časovač nastavený na 3 minúty.

V tejto lekcii sa dozviete o modeloch na porozumenie jazyku, o tom, ako ich vytvárať, trénovať a používať vo svojom kóde.

V tejto lekcii sa budeme venovať týmto témam:

* [Porozumenie jazyku](#language-understanding)
* [Vytvorenie modelu na porozumenie jazyku](#create-a-language-understanding-model)
* [Zámery a entity](#intents-and-entities)
* [Použitie modelu na porozumenie jazyku](#use-the-language-understanding-model)

## Porozumenie jazyku

Ľudia používajú jazyk na komunikáciu už státisíce rokov. Komunikujeme slovami, zvukmi alebo činmi a rozumieme tomu, čo sa hovorí, a to nielen významu slov, zvukov či činov, ale aj ich kontextu. Rozumieme úprimnosti aj sarkazmu, takže tie isté slová môžu mať rôzny význam podľa tónu nášho hlasu.

✅ Zamyslite sa nad niektorými rozhovormi, ktoré ste nedávno viedli. Ktorým častiam rozhovoru by počítač ťažko porozumel, pretože potrebuje poznať kontext?

Porozumenie jazyku, nazývané aj porozumenie prirodzenému jazyku, je súčasťou oblasti umelej inteligencie zvanej spracovanie prirodzeného jazyka (alebo NLP), ktorá sa zaoberá porozumením textu a snahou pochopiť podrobnosti slov alebo viet. Ak používate hlasového asistenta, ako je Alexa alebo Siri, využili ste služby na porozumenie jazyku. Ide o služby AI, ktoré na pozadí prevádzajú príkaz „Alexa, prehraj najnovší album Taylor Swift“ na moju dcéru tancujúcu po obývačke na svoje obľúbené pesničky.

> 💁 Počítače majú napriek všetkému pokroku stále pred sebou dlhú cestu, kým budú skutočne rozumieť textu. Keď hovoríme o porozumení jazyku počítačmi, nemyslíme tým nič také pokročilé ako ľudskú komunikáciu. Máme na mysli extrakciu kľúčových údajov z niekoľkých slov.

Ako ľudia rozumieme jazyku bez toho, aby sme nad tým museli premýšľať. Ak by som iného človeka požiadal, aby „prehral najnovší album Taylor Swift“, intuitívne by vedel, čo myslím. Pre počítač je to ťažšie. Musel by spracovať slová prevedené z reči na text a zistiť tieto informácie:

* Treba prehrať hudbu
* Hudbu hrá umelkyňa Taylor Swift
* Ide o celý album pozostávajúci z viacerých skladieb v určitom poradí
* Taylor Swift má veľa albumov, preto ich treba zoradiť chronologicky a vybrať ten, ktorý vyšiel najnovšie

✅ Zamyslite sa nad ďalšími vetami, ktoré ste povedali pri zadávaní požiadaviek, napríklad pri objednávaní kávy alebo pri prosbe, aby vám člen rodiny niečo podal. Skúste ich rozložiť na informácie, ktoré by počítač musel extrahovať, aby vete porozumel.

Modely na porozumenie jazyku sú modely AI trénované na extrakciu určitých údajov z jazyka. Následne sa pomocou transferového učenia trénujú na konkrétne úlohy, rovnako ako ste pomocou malej množiny obrázkov trénovali model Custom Vision. Môžete použiť model a potom ho trénovať pomocou textu, ktorému má porozumieť.

## Vytvorenie modelu na porozumenie jazyku

![Logo LUIS](../../../../../translated_images/sk/luis-logo.5cb4f3e88c020ee6.webp)

Modely na porozumenie jazyku môžete vytvárať pomocou služby LUIS od spoločnosti Microsoft, ktorá je súčasťou Cognitive Services.

### Úloha – vytvorenie prostriedku na tvorbu

Ak chcete používať LUIS, musíte vytvoriť prostriedok na tvorbu.

1. Pomocou nasledujúceho príkazu vytvorte prostriedok na tvorbu vo svojej `smart-timer` skupine prostriedkov:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umiestnením, ktoré ste použili pri vytváraní skupiny prostriedkov.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > vyberte inú oblasť.

    This will create a free-tier LUIS authoring resource.

### Úloha – vytvorenie aplikácie na porozumenie jazyku

1. Vo webovom prehliadači otvorte portál LUIS na adrese [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) a prihláste sa pomocou toho istého konta, ktoré ste používali v Azure.

1. Postupujte podľa pokynov v dialógovom okne, vyberte svoje predplatné Azure a potom vyberte `smart-timer-luis-authoring` práve vytvorený prostriedok.

1. V zozname *Konverzačné aplikácie* vyberte tlačidlo **Nová aplikácia** a vytvorte novú aplikáciu. Pomenujte ju `smart-timer`, a nastavte *jazyk* na svoj jazyk.

    > 💁 K dispozícii je pole pre prostriedok predikcie. Môžete vytvoriť druhý prostriedok určený iba na predikciu, ale bezplatný prostriedok na tvorbu umožňuje 1 000 predikcií mesačne, čo by malo na vývoj stačiť, takže toto pole môžete nechať prázdne.

1. Prečítajte si sprievodcu, ktorý sa zobrazí po vytvorení aplikácie, aby ste pochopili kroky potrebné na trénovanie modelu na porozumenie jazyku. Po dokončení sprievodcu zatvorte.

## Zámery a entity

Porozumenie jazyku sa zakladá na *zámeroch* a *entitách*. Zámery vyjadrujú, čo chcú slová dosiahnuť, napríklad prehrať hudbu, nastaviť časovač alebo objednať jedlo. Entity predstavujú to, na čo sa zámer vzťahuje, napríklad album, dĺžku časovača alebo druh jedla. Každá veta, ktorú model interpretuje, by mala obsahovať aspoň jeden zámer a prípadne aj jednu alebo viac entít.

Niekoľko príkladov:

| Veta                                            | Zámer           | Entity                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Prehraj najnovší album Taylor Swift“             | *prehrávanie hudby*     | *najnovší album Taylor Swift*         |
| „Nastav časovač na 3 minúty“                              | *nastavenie časovača*    | *3 minúty*                                |
| „Zruš môj časovač“                                   | *zrušenie časovača* | Žiadne                                       |
| „Objednaj 3 veľké pizze s ananásom a šalát Caesar“ | *objednávka jedla*     | *3 veľké pizze s ananásom*, *šalát Caesar* |

✅ Aký zámer a aké entity by ste určili vo vetách, nad ktorými ste sa zamysleli predtým?

Ak chcete natrénovať LUIS, najprv nastavíte entity. Môže ísť o pevný zoznam výrazov alebo o entity naučené z textu. Môžete napríklad zadať pevný zoznam jedál, ktoré ponúkate, spolu s obmenami (alebo synonymami) jednotlivých slov, napríklad *baklažán* a *baklažán* ako obmeny výrazu *baklažán*. LUIS obsahuje aj preddefinované entity, ktoré možno použiť, napríklad čísla a miesta.

Pri nastavovaní časovača môžete použiť jednu entitu založenú na preddefinovaných číselných entitách pre čas a druhú pre jednotky, napríklad minúty a sekundy. Pre každú jednotku bude potrebných viacero obmien, aby boli pokryté jednotné aj množné čísla, napríklad „minúta“ a „minúty“.

Po definovaní entít vytvoríte zámery. Model sa ich naučí na základe vzorových viet, ktoré zadáte (známych ako výpovede). Napríklad pre zámer *nastavenie časovača* môžete zadať tieto vety:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Potom poviete LUIS, ktoré časti týchto viet zodpovedajú entitám:

![Veta „nastav časovač na 1 minútu a 12 sekúnd“ rozdelená na entity](../../../../../translated_images/sk/sentence-as-intent-entities.301401696f992259.webp)

Veta `set a timer for 1 minute and 12 seconds` má zámer `set timer`. Obsahuje aj 2 entity, každú s 2 hodnotami:

|            | čas | jednotka   |
| ---------- | ---: | ------ |
| 1 minúta   | 1    | minúta |
| 12 sekúnd | 12   | sekunda |

Ak chcete natrénovať kvalitný model, potrebujete rôzne vzorové vety, ktoré pokryjú mnoho spôsobov, akými môže niekto požiadať o to isté.

> 💁 Rovnako ako pri každom modeli AI platí, že čím viac údajov na trénovanie použijete a čím sú presnejšie, tým lepší bude model.

✅ Zamyslite sa nad rôznymi spôsobmi, akými by ste mohli požiadať o to isté a očakávať, že vám človek porozumie.

### Úloha – pridanie entít do modelov na porozumenie jazyku

Pre časovač musíte pridať 2 entity – jednu pre časovú jednotku (minúty alebo sekundy)a druhú pre počet minút alebo sekúnd.

Pokyny na používanie portálu LUIS nájdete v dokumentácii [Rýchly štart: Vytvorenie aplikácie na portáli LUIS na lokalite Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Na portáli LUIS vyberte kartu *Entity* a pridajte *číselnú* preddefinovanú entitu kliknutím na tlačidlo **Pridať preddefinovanú entitu** a následným výberom položky *číslo* zo zoznamu.

1. Pomocou tlačidla **Vytvoriť** vytvorte novú entitu pre časovú jednotku. Pomenujte ju `time unit` a nastavte jej typ na *Zoznam*. Pridajte hodnoty pre `minute` a `second` do zoznamu *Normalizované hodnoty* a do zoznamu *synoným* pridajte jednotné aj množné tvary. Po pridaní každého synonyma stlačte `return` a pridajte ho do zoznamu.

    | Normalizovaná hodnota | Synonymá        |
    | ---------------- | --------------- |
    | minúta           | minúta, minúty |
    | sekunda           | sekunda, sekundy |

### Úloha – pridanie zámerov do modelov na porozumenie jazyku

1. Na karte *Zámery* kliknite na tlačidlo **Vytvoriť** a vytvorte nový zámer. Pomenujte ho `set timer`.

1. Do príkladov zadajte rôzne spôsoby nastavenia časovača v minútach, sekundách aj v kombinácii minút a sekúnd. Príklady môžu byť:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    Striedajte čísla zapísané slovom a číslicami, aby sa model naučil pracovať s oboma spôsobmi.

1. Pri zadávaní každého príkladu začne LUIS rozpoznávať entity a podčiarkne a označí všetky, ktoré nájde.

    ![Príklady s číslami a časovými jednotkami podčiarknutými službou LUIS](../../../../../translated_images/sk/luis-intent-examples.25716580b2d2723c.webp)

### Úloha – trénovanie a testovanie modelu

1. Po nakonfigurovaní entít a zámerov môžete model natrénovať pomocou tlačidla **Trénovať** v hornej ponuke. Kliknite naň a model by sa mal natrénovať v priebehu niekoľkých sekúnd. Počas trénovania bude tlačidlo sivé a po dokončení sa znova aktivuje.

1. V hornej ponuke kliknite na tlačidlo **Testovať** a otestujte model na porozumenie jazyku. Zadajte text, napríklad `set a timer for 5 minutes and 4 seconds` a stlačte kláves Enter. Veta sa zobrazí v poli pod textovým poľom, do ktorého ste ju zadali, a pod ňou bude uvedený *hlavný zámer*, alebo zámer rozpoznaný s najvyššou pravdepodobnosťou. Mal by to byť zámer `set timer`. Za názvom zámeru bude nasledovať pravdepodobnosť, že rozpoznaný zámer je správny.

1. Vyberte možnosť **Skontrolovať** a zobrazte podrobné výsledky. Uvidíte zámer s najvyšším skóre a jeho percentuálnu pravdepodobnosť spolu so zoznamami rozpoznaných entít.

1. Po dokončení testovania zatvorte panel *Testovať* .

### Úloha – publikovanie modelu

Ak chcete tento model používať v kóde, musíte ho publikovať. Pri publikovaní z LUIS môžete vybrať prípravné prostredie na testovanie alebo produkčné prostredie na úplné nasadenie. V tejto lekcii postačí prípravné prostredie.

1. Na portáli LUIS kliknite na tlačidlo **Publikovať** v hornej ponuke.

1. Skontrolujte, či je vybraté prostredie *Staging* a potom kliknite na tlačidlo **Hotovo**. Po publikovaní aplikácie sa zobrazí oznámenie.

1. Môžete to otestovať pomocou curl. Na zostavenie príkazu curl potrebujete tri hodnoty – koncový bod, ID aplikácie (ID aplikácie) a kľúč API. Nájdete ich na karte **SPRAVOVAŤ** ktorú môžete vybrať v hornej ponuke.

    1. V časti *Nastavenia* skopírujte ID aplikácie

    1. V časti *Prostriedky Azure* vyberte položku *Prostriedok na tvorbu*, a skopírujte *Primárny kľúč* a *URL adresa koncového bodu*

1. V príkazovom riadku alebo termináli spustite nasledujúci príkaz curl:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Nahraďte `<endpoint url>` URL adresou koncového bodu z časti *Prostriedky Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Výstupom tohto volania bude dokument JSON s podrobnosťami o dopyte, najlepšom zámere a zoznamom entít rozdelených podľa typu.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    Vyššie uvedený JSON vznikol na základe dopytu s textom `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Použitie modelu na porozumenie jazyku

Po publikovaní možno model LUIS volať z kódu. V predchádzajúcich lekciách ste na komunikáciu s cloudovými službami používali centrum IoT Hub, odosielali ste telemetriu a počúvali príkazy. Tento spôsob je veľmi asynchrónny – po odoslaní telemetrie váš kód nečaká na odpoveď, a ak cloudová služba nefunguje, nedozviete sa to.

Pri inteligentnom časovači chceme dostať odpoveď okamžite, aby sme používateľovi mohli oznámiť, že časovač je nastavený, alebo ho upozorniť, že cloudové služby nie sú dostupné. Na tento účel bude naše zariadenie IoT volať priamo webový koncový bod namiesto toho, aby sa spoliehalo na centrum IoT Hub.

Namiesto priameho volania služby LUIS zo zariadenia IoT môžete použiť bezserverový kód s iným typom spúšťača – HTTP spúšťačom. Vďaka nemu môže vaša aplikácia funkcií počúvať požiadavky REST a odpovedať na ne. Táto funkcia bude koncovým bodom REST, ktorý môže volať vaše zariadenie.

> 💁 Hoci môžete službu LUIS volať priamo zo zariadenia IoT, lepšie je použiť niečo ako bezserverový kód. Keď budete chcieť zmeniť aplikáciu LUIS, ktorú voláte, napríklad keď natrénujete lepší model alebo model v inom jazyku, stačí aktualizovať kód v cloude a nemusíte znova nasadzovať kód do potenciálne tisícov alebo miliónov zariadení IoT.

### Úloha – vytvorenie aplikácie bezserverových funkcií

1. Vytvorte aplikáciu Azure Functions s názvom `smart-timer-trigger`a otvorte ju vo VS Code

1. Pridajte do tejto aplikácie HTTP spúšťač s názvom `speech-trigger` pomocou nasledujúceho príkazu v termináli VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Tým sa vytvorí HTTP spúšťač s názvom `text-to-timer`.

1. Otestujte HTTP spúšťač spustením aplikácie funkcií. Po jej spustení sa vo výstupe zobrazí uvedený koncový bod:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Otestujte ho otvorením [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) adresy URL v prehliadači.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Úloha – použitie modelu na porozumenie jazyku

1. Súprava SDK pre LUIS je dostupná ako balík Pip. Pridajte nasledujúci riadok do súboru `requirements.txt` a pridajte tak závislosť od tohto balíka:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Uistite sa, že je v termináli VS Code aktivované virtuálne prostredie, a nainštalujte balíky Pip spustením nasledujúceho príkazu:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Ak sa vyskytnú chyby, možno bude potrebné aktualizovať pip nasledujúcim príkazom:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Pridajte nové položky do súboru `local.settings.json` pre kľúč rozhrania API LUIS, URL koncového bodu a ID aplikácie z karty **MANAGE** portálu LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Nahraďte `<endpoint url>` URL koncového bodu zo sekcie *Azure Resources* na karte **MANAGE** portálu. Bude to `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Pridajte do súboru nasledujúce importy `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Tým sa importujú niektoré systémové knižnice aj knižnice na interakciu so službou LUIS.

1. Odstráňte obsah metódy `main` a pridajte nasledujúci kód:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Tým sa načítajú hodnoty, ktoré ste pridali do súboru `local.settings.json` pre vašu aplikáciu LUIS, vytvorí sa objekt poverení s vaším kľúčom rozhrania API a potom objekt klienta LUIS na interakciu s aplikáciou LUIS.

1. Tento HTTP spúšťač sa zavolá s textom, ktorému treba porozumieť, odovzdaným vo formáte JSON vo vlastnosti s názvom `text`. Nasledujúci kód extrahuje hodnotu z tela požiadavky HTTP a zaznamená ju do konzoly. Pridajte tento kód do funkcie `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. Predikcie sa od služby LUIS vyžadujú odoslaním požiadavky na predikciu – dokumentu JSON obsahujúceho text, pre ktorý sa má vytvoriť predikcia. Vytvorte ju pomocou nasledujúceho kódu:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Túto požiadavku potom možno odoslať službe LUIS pomocou testovacieho prostredia, do ktorého bola publikovaná vaša aplikácia:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Odpoveď s predikciou obsahuje najlepší zámer – zámer s najvyšším skóre predikcie – spolu s entitami. Ak je najlepším zámerom `set timer`, potom možno z entít získať čas potrebný pre časovač:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entity `number` budú pole čísel. Napríklad, ak poviete *"Nastav časovač na štyri minúty a 17 sekúnd."*, potom bude pole `number` obsahovať 2 celé čísla – 4 a 17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    Tento kód tiež definuje premennú pre celkový čas časovača v sekundách. Jej hodnota sa nastaví podľa hodnôt z entít.

1. Entity spolu nesúvisia, ale môžeme o nich urobiť niekoľko predpokladov. Budú v poradí, v akom boli vyslovené, takže podľa pozície v poli možno určiť, ktoré číslo zodpovedá ktorej časovej jednotke. Napríklad:

    * *"Nastav časovač na 30 sekúnd"* – bude obsahovať jedno číslo, `30`a jednu časovú jednotku, `second` takže jediné číslo bude zodpovedať jedinej časovej jednotke.
    * *"Nastav časovač na 2 minúty a 30 sekúnd"* – bude obsahovať dve čísla, `2` a `30`a dve časové jednotky, `minute` a `second` takže prvé číslo bude zodpovedať prvej časovej jednotke (2 minúty), a druhé číslo druhej časovej jednotke (30 sekúnd).

    Nasledujúci kód zistí počet položiek v entitách čísel a použije ho na extrahovanie prvej položky z každého poľa, potom druhej a tak ďalej. Pridajte ho do bloku `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Pri texte *"Nastav časovač na štyri minúty a 17 sekúnd."*, sa táto slučka vykoná dvakrát a poskytne nasledujúce hodnoty:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. V tejto slučke použite číslo a časovú jednotku na výpočet celkového času časovača: za každú minútu pripočítajte 60 sekúnd a za sekundy príslušný počet sekúnd.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Mimo tejto slučky prechádzajúcej entity zaznamenajte celkový čas časovača:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Počet sekúnd sa musí z funkcie vrátiť ako odpoveď HTTP. Na koniec bloku `if` pridajte nasledujúci kód:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Tento kód vytvorí dátový obsah s celkovým počtom sekúnd časovača, prevedie ho na reťazec JSON a vráti ho ako výsledok HTTP so stavovým kódom 200, čo znamená, že volanie bolo úspešné.

1. Nakoniec mimo bloku `if` ošetrite prípad, keď sa zámer nerozpoznal, a vráťte chybový kód:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    Kód 404 znamená *nenájdené*.

1. Spustite aplikáciu funkcií a otestujte ju pomocou curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Nahraďte `<text>` textom vašej požiadavky, napríklad `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    Volanie curl vráti nasledujúci výsledok:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Počet sekúnd časovača sa nachádza v hodnote `"seconds"` .

> 💁 Tento kód nájdete v priečinku [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Úloha – sprístupnenie funkcie zariadeniu IoT

1. Aby vaše zariadenie IoT mohlo volať koncový bod REST, musí poznať jeho URL. Keď ste k nemu predtým pristupovali, použili ste `localhost`, čo je skratka na prístup ku koncovým bodom REST na vašom lokálnom počítači. Ak chcete zariadeniu IoT umožniť prístup, musíte aplikáciu buď publikovať do cloudu, alebo zistiť svoju IP adresu, aby ste k nej mohli pristupovať lokálne.

    > ⚠️ Ak používate zariadenie Wio Terminal, jednoduchšie je spustiť aplikáciu funkcií lokálne, pretože závisí od knižníc, ktoré znemožňujú nasadenie aplikácie funkcií rovnakým spôsobom ako predtým. Spustite aplikáciu funkcií lokálne a pristupujte k nej pomocou IP adresy svojho počítača. Ak ju chcete nasadiť do cloudu, v neskoršej lekcii nájdete pokyny, ako na to.

    * Publikujte aplikáciu Functions – podľa pokynov z predchádzajúcich lekcií publikujte aplikáciu funkcií do cloudu. Po publikovaní bude URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, kde `<APP_NAME>` bude názov vašej aplikácie funkcií. Nezabudnite publikovať aj lokálne nastavenia.

      HTTP spúšťače sú predvolene zabezpečené kľúčom aplikácie funkcií. Tento kľúč získate spustením nasledujúceho príkazu:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Skopírujte hodnotu položky `default` zo sekcie `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Tento kľúč bude potrebné pridať do URL ako parameter dopytu, takže výsledná URL bude `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, kde `<APP_NAME>` bude názov vašej aplikácie funkcií a  `<FUNCTION_KEY>` bude váš predvolený kľúč funkcie.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Otestujte koncový bod tak, že k nemu pristúpite pomocou curl.

---

## 🚀 Výzva

Existuje mnoho spôsobov, ako požiadať o to isté, napríklad nastaviť časovač. Zamyslite sa nad rôznymi spôsobmi, ako to urobiť, a použite ich ako príklady vo svojej aplikácii LUIS. Vyskúšajte ich a zistite, ako dobre si váš model poradí s rôznymi spôsobmi požiadania o nastavenie časovača.

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Opakovanie a samoštúdium

* Viac informácií o službe LUIS a jej možnostiach nájdete na stránke [Porozumenie jazyku (LUIS) dokumentácie na Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Viac informácií o porozumení jazyku nájdete na [stránke o porozumení prirodzenému jazyku na Wikipédii](https://wikipedia.org/wiki/Natural-language_understanding)
* Viac informácií o spúšťačoch HTTP nájdete v [dokumentácii k spúšťačom HTTP v Azure Functions na Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Úloha

[Zrušte časovač](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->