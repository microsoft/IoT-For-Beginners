# Porozumění jazyku

![Přehled lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-22.6148ea28500d9e00.webp)

> Sketchnot vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## Úvod

V minulé lekci jste převedli řeč na text. Aby bylo možné tento text použít k naprogramování chytrého časovače, váš kód bude muset rozumět tomu, co bylo řečeno. Mohli byste předpokládat, že uživatel vysloví pevně danou frázi, například „Nastav časovač na 3 minuty“, a tuto frázi zpracovat, abyste zjistili, na jak dlouho má být časovač nastaven. To ale není příliš uživatelsky přívětivé. Kdyby uživatel řekl „Nastav časovač na 3 minuty“, vy nebo já bychom pochopili, co tím myslí, ale váš kód ne. Očekával by totiž pevně danou frázi.

Právě zde přichází na řadu porozumění jazyku: pomocí modelů umělé inteligence interpretuje text a vrací potřebné informace. Dokáže například porozumět tomu, že jak „Nastav časovač na 3 minuty“, tak „Nastav časovač na 3 minuty“ znamenají, že je potřeba nastavit časovač na 3 minuty.

V této lekci se seznámíte s modely pro porozumění jazyku, naučíte se je vytvářet, trénovat a používat ve svém kódu.

V této lekci probereme:

* [Porozumění jazyku](#language-understanding)
* [Vytvoření modelu pro porozumění jazyku](#create-a-language-understanding-model)
* [Záměry a entity](#intents-and-entities)
* [Použití modelu pro porozumění jazyku](#use-the-language-understanding-model)

## Porozumění jazyku

Lidé používají jazyk ke komunikaci už stovky tisíc let. Komunikujeme slovy, zvuky nebo gesty a rozumíme tomu, co bylo řečeno – nejen významu slov, zvuků nebo gest, ale také jejich kontextu. Rozpoznáme upřímnost i sarkasmus, takže stejná slova mohou v závislosti na tónu hlasu znamenat různé věci.

✅ Zamyslete se nad některými rozhovory, které jste v poslední době vedli. Kterým jejich částem by počítač těžko porozuměl, protože potřebují kontext?

Porozumění jazyku, nazývané také porozumění přirozenému jazyku, je součástí oboru umělé inteligence zvaného zpracování přirozeného jazyka (neboli NLP), které se zabývá porozuměním textu a snahou pochopit podrobnosti ve slovech nebo větách. Pokud používáte hlasového asistenta, například Alexu nebo Siri, už jste služby pro porozumění jazyku použili. Jde o služby umělé inteligence pracující na pozadí, které převádějí pokyn „Alexo, přehraj nejnovější album od Taylor Swift“ na tančící dceru v obývacím pokoji, která si užívá své oblíbené písničky.

> 💁 Počítače mají i přes veškerý pokrok stále před sebou dlouhou cestu, než budou skutečně rozumět textu. Když mluvíme o porozumění jazyku počítači, nemáme na mysli nic, co by se byť jen blížilo pokročilosti lidské komunikace. Máme na mysli extrakci klíčových informací z několika slov.

Jako lidé rozumíme jazyku, aniž bychom o tom museli přemýšlet. Kdybych požádal jiného člověka, aby „přehrál nejnovější album od Taylor Swift“, instinktivně by věděl, co tím myslím. Pro počítač je to těžší. Musel by vzít slova převedená z řeči na text a zjistit z nich následující informace:

* Je třeba přehrát hudbu
* Hudbu vytvořila umělkyně Taylor Swift
* Jde o celé album tvořené několika skladbami v určitém pořadí
* Taylor Swift má mnoho alb, takže je třeba je seřadit chronologicky a vybrat to, které vyšlo nejnověji

✅ Vzpomeňte si na další věty, které jste řekli při zadávání požadavků, například při objednávání kávy nebo při prosbě, aby vám někdo z rodiny něco podal. Zkuste je rozdělit na informace, které by počítač musel získat, aby větě porozuměl.

Modely pro porozumění jazyku jsou modely umělé inteligence natrénované k extrakci určitých informací z jazyka. Poté se pomocí transferového učení trénují pro konkrétní úlohy, podobně jako jste natrénovali model Custom Vision pomocí malé sady obrázků. Můžete vzít model a natrénovat ho na textu, kterému chcete, aby rozuměl.

## Vytvoření modelu pro porozumění jazyku

![Logo LUIS](../../../../../translated_images/cs/luis-logo.5cb4f3e88c020ee6.webp)

Modely pro porozumění jazyku můžete vytvořit pomocí služby LUIS od společnosti Microsoft, která je součástí Cognitive Services.

### Úkol – vytvoření prostředku pro tvorbu

Abyste mohli používat LUIS, musíte vytvořit prostředek pro tvorbu.

1. Pomocí následujícího příkazu vytvořte prostředek pro tvorbu ve své `smart-timer` skupině prostředků:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umístěním, které jste použili při vytváření skupiny prostředků.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > vyberte jinou oblast.

    This will create a free-tier LUIS authoring resource.

### Úkol – vytvoření aplikace pro porozumění jazyku

1. Otevřete portál LUIS na adrese [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) v prohlížeči a přihlaste se pomocí stejného účtu, který jste používali pro Azure.

1. Podle pokynů v dialogovém okně vyberte své předplatné Azure a potom vyberte `smart-timer-luis-authoring` prostředek, který jste právě vytvořili.

1. V seznamu *Konverzační aplikace* vyberte **Nová aplikace** a vytvořte novou aplikaci. Novou aplikaci pojmenujte `smart-timer`a jako *jazyk* nastavte svůj jazyk.

    > 💁 K dispozici je pole pro predikční prostředek. Můžete vytvořit druhý prostředek určený pouze pro predikce, ale bezplatný prostředek pro tvorbu umožňuje 1 000 predikcí měsíčně, což by mělo pro vývoj stačit, takže toto pole můžete nechat prázdné.

1. Prostudujte si příručku, která se zobrazí po vytvoření aplikace, abyste se seznámili s kroky potřebnými k natrénování modelu pro porozumění jazyku. Až skončíte, příručku zavřete.

## Záměry a entity

Porozumění jazyku je založeno na *záměrech* a *entitách*. Záměry vyjadřují, čeho se slova týkají, například přehrávání hudby, nastavení časovače nebo objednání jídla. Entity označují, k čemu se záměr vztahuje, například album, délku časovače nebo druh jídla. Každá věta interpretovaná modelem by měla mít alespoň jeden záměr a případně jednu nebo více entit.

Několik příkladů:

| Věta                                            | Záměr           | Entity                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| „Přehraj nejnovější album od Taylor Swift“             | *přehrát hudbu*     | *nejnovější album od Taylor Swift*         |
| „Nastav časovač na 3 minuty“                              | *nastavit časovač*    | *3 minuty*                                |
| „Zruš můj časovač“                                   | *zrušit časovač* | Žádné                                       |
| „Objednej 3 velké pizzy s ananasem a salát Caesar“ | *objednat jídlo*     | *3 velké pizzy s ananasem*, *salát Caesar* |

✅ Jaký by byl záměr vět, na které jste mysleli před chvílí, a jaké entity by v nich byly?

Při trénování LUIS nejprve nastavíte entity. Mohou to být pevně dané seznamy výrazů nebo se mohou naučit z textu. Můžete například zadat pevně daný seznam jídel z nabídky spolu s variantami (nebo synonymy) každého slova, například *lilek* a *baklažán* jako varianty výrazu *baklažán*. LUIS má také předdefinované entity, které lze použít, například čísla a místa.

Pro nastavení časovače můžete použít jednu entitu založenou na předdefinovaných entitách čísel pro čas a další pro jednotky, například minuty a sekundy. Každá jednotka může mít několik variant, které pokrývají jednotné i množné číslo – například minuta a minuty.

Po definování entit vytvoříte záměry. Model se je učí na základě ukázkových vět, které zadáte (známých jako výpovědi). Například pro záměr *nastavit časovač* můžete zadat následující věty:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

Potom LUIS sdělíte, které části těchto vět odpovídají entitám:

![Věta „nastav časovač na 1 minutu a 12 sekund“ rozdělená na entity](../../../../../translated_images/cs/sentence-as-intent-entities.301401696f992259.webp)

Věta `set a timer for 1 minute and 12 seconds` má záměr `set timer`. Obsahuje také 2 entity, z nichž každá má 2 hodnoty:

|            | čas | jednotka   |
| ---------- | ---: | ------ |
| 1 minuta   | 1    | minuta |
| 12 sekund | 12   | sekunda |

Abyste natrénovali kvalitní model, potřebujete různé ukázkové věty, které pokryjí mnoho různých způsobů, jakými mohou lidé požádat o totéž.

> 💁 Stejně jako u každého modelu umělé inteligence platí, že čím více dat použijete k trénování a čím jsou přesnější, tím lepší bude model.

✅ Zamyslete se nad různými způsoby, jakými můžete požádat o totéž a očekávat, že vám člověk porozumí.

### Úkol – přidání entit do modelů pro porozumění jazyku

Pro časovač je třeba přidat 2 entity – jednu pro časovou jednotku (minuty nebo sekundy)a druhou pro počet minut nebo sekund.

Pokyny k používání portálu LUIS najdete v dokumentaci [Rychlý start: Sestavení aplikace na portálu LUIS na webu Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. Na portálu LUIS vyberte kartu *Entity* a přidejte předdefinovanou entitu *číslo* výběrem tlačítka **Přidat předdefinovanou entitu** a následným výběrem položky *číslo* ze seznamu.

1. Pomocí tlačítka **Vytvořit** vytvořte novou entitu pro časovou jednotku. Pojmenujte ji `time unit` a nastavte její typ na *Seznam*. Přidejte hodnoty pro `minute` a `second` do seznamu *normalizovaných hodnot* a do seznamu *synonym* Po přidání každého synonyma stiskněte `return` a přidejte ho do seznamu.

    | Normalizovaná hodnota | Synonyma        |
    | ---------------- | --------------- |
    | minuta           | minuta, minuty |
    | sekunda           | sekunda, sekundy |

### Úkol – přidání záměrů do modelů pro porozumění jazyku

1. Na kartě *Záměry* vyberte tlačítko **Vytvořit** a vytvořte nový záměr. Pojmenujte tento záměr `set timer`.

1. V příkladech zadejte různé způsoby nastavení časovače pomocí minut, sekund i kombinace minut a sekund. Příklady mohou být:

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

    Střídejte číselné zápisy a čísla vyjádřená slovy, aby se model naučil pracovat s oběma variantami.

1. Při zadávání každého příkladu začne LUIS rozpoznávat entity a podtrhne a označí všechny, které najde.

    ![Příklady s čísly a časovými jednotkami podtrženými službou LUIS](../../../../../translated_images/cs/luis-intent-examples.25716580b2d2723c.webp)

### Úkol – trénování a testování modelu

1. Po nastavení entit a záměrů můžete model natrénovat pomocí tlačítka **Trénovat** v horní nabídce. Klikněte na toto tlačítko a model by se měl natrénovat během několika sekund. Během trénování bude tlačítko zašedlé a po dokončení se znovu aktivuje.

1. V horní nabídce vyberte tlačítko **Testovat** a otestujte model pro porozumění jazyku. Zadejte text, například `set a timer for 5 minutes and 4 seconds` a stiskněte Enter. Věta se zobrazí v poli pod textovým polem, do kterého jste ji zadali, a pod ní bude uveden *hlavní záměr*, neboli záměr rozpoznaný s nejvyšší pravděpodobností. Měl by to být záměr `set timer`. Za názvem záměru bude uvedena pravděpodobnost, že rozpoznaný záměr je správný.

1. Výběrem možnosti **Zkontrolovat** zobrazíte podrobné výsledky. Uvidíte záměr s nejvyšším skóre a jeho procentuální pravděpodobnost spolu se seznamy rozpoznaných entit.

1. Po dokončení testování zavřete podokno *Testovat* .

### Úkol – publikování modelu

Chcete-li tento model používat v kódu, musíte ho publikovat. Při publikování z LUIS můžete zvolit testovací prostředí pro ověřování nebo produkční prostředí pro plné nasazení. V této lekci postačí testovací prostředí.

1. Na portálu LUIS vyberte tlačítko **Publikovat** v horní nabídce.

1. Ujistěte se, že je vybraná možnost *testovací slot* a potom vyberte **Hotovo**. Po publikování aplikace se zobrazí oznámení.

1. Můžete ji otestovat pomocí nástroje curl. K sestavení příkazu curl potřebujete tři hodnoty – koncový bod, ID aplikace (ID aplikace) a klíč rozhraní API. Tyto údaje jsou dostupné na kartě **SPRAVOVAT** kterou lze vybrat v horní nabídce.

    1. V části *Nastavení* zkopírujte ID aplikace.

    1. V části *Prostředky Azure* vyberte *Prostředek pro tvorbu*, a zkopírujte *Primární klíč* a *URL koncového bodu*

1. V příkazovém řádku nebo terminálu spusťte následující příkaz curl:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    Nahraďte `<endpoint url>` adresou URL koncového bodu z části *Prostředky Azure* . از

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. Výstupem tohoto volání bude dokument JSON s podrobnostmi o dotazu, hlavním záměru a seznamem entit rozdělených podle typu.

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

    Výše uvedený JSON pochází z dotazu pomocí `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## Použití modelu porozumění jazyku

Po publikování lze model LUIS volat z kódu. V předchozích lekcích jste používali IoT Hub ke komunikaci s cloudovými službami, odesílání telemetrie a naslouchání příkazům. Tento způsob je velmi asynchronní – jakmile odešlete telemetrii, váš kód nečeká na odpověď, a pokud cloudová služba nefunguje, nedozvíte se to.

U chytrého časovače chceme odpověď ihned, abychom mohli uživateli sdělit, že je časovač nastaven, nebo ho upozornit, že cloudové služby nejsou dostupné. Za tímto účelem bude naše zařízení IoT volat přímo webový koncový bod, místo aby se spoléhalo na IoT Hub.

Místo volání LUIS ze zařízení IoT můžete použít bezserverový kód s jiným typem triggeru – HTTP triggerem. Ten umožňuje vaší aplikaci Functions naslouchat požadavkům REST a odpovídat na ně. Tato funkce bude koncovým bodem REST, který může vaše zařízení volat.

> 💁 I když můžete LUIS volat přímo ze zařízení IoT, je lepší použít něco jako bezserverový kód. Když pak budete chtít změnit aplikaci LUIS, kterou voláte – například když natrénujete lepší model nebo model v jiném jazyce –, stačí aktualizovat kód v cloudu, místo abyste museli znovu nasazovat kód do potenciálně tisíců či milionů zařízení IoT.

### Úkol – vytvoření aplikace bezserverových funkcí

1. Vytvořte aplikaci Azure Functions s názvem `smart-timer-trigger`a otevřete ji ve VS Code

1. Přidejte do této aplikace HTTP trigger s názvem `speech-trigger` pomocí následujícího příkazu v terminálu VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    Tím se vytvoří HTTP trigger s názvem `text-to-timer`.

1. Otestujte HTTP trigger spuštěním aplikace Functions. Po jejím spuštění uvidíte ve výstupu uvedený koncový bod:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    Otestujte to načtením [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) adresy URL v prohlížeči.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### Úkol – použití modelu porozumění jazyku

1. Sada SDK pro LUIS je dostupná jako balíček Pip. Přidejte do souboru `requirements.txt` následující řádek, který přidá závislost na tomto balíčku:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. Zkontrolujte, že je v terminálu VS Code aktivní virtuální prostředí, a instalaci balíčků Pip spusťte následujícím příkazem:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Pokud se zobrazí chyby, možná budete muset aktualizovat pip pomocí následujícího příkazu:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Přidejte do souboru `local.settings.json` nové položky pro klíč rozhraní API LUIS, adresu URL koncového bodu a ID aplikace z karty **SPRAVOVAT** na portálu LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    Nahraďte `<endpoint url>` adresou URL koncového bodu z části *Prostředky Azure* na kartě **SPRAVOVAT** . Bude to `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. Do souboru `__init__.py` přidejte následující importy:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    Tím se importují některé systémové knihovny i knihovny pro komunikaci s LUIS.

1. Odstraňte obsah metody `main` a přidejte následující kód:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    Tím se načtou hodnoty, které jste přidali do souboru `local.settings.json` pro svou aplikaci LUIS, vytvoří se objekt přihlašovacích údajů s klíčem rozhraní API a poté objekt klienta LUIS pro komunikaci s vaší aplikací LUIS.

1. Tento HTTP trigger se zavolá s textem, kterému má porozumět, předaným jako JSON. Text bude ve vlastnosti nazvané `text`. Následující kód získá hodnotu z těla požadavku HTTP a zapíše ji do konzole. Přidejte tento kód do funkce `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. O predikce se v LUIS žádá odesláním požadavku na predikci – dokumentu JSON obsahujícího text, pro který se má predikce provést. Vytvořte jej pomocí následujícího kódu:

    ```python
    prediction_request = { 'query' : text }
    ```

1. Tento požadavek lze poté odeslat do LUIS pomocí přípravného prostředí, do kterého byla aplikace publikována:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. Odpověď s predikcí obsahuje hlavní záměr – záměr s nejvyšším skóre predikce – a také entity. Pokud je hlavním záměrem `set timer`, lze z entit zjistit dobu potřebnou pro časovač:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    Entity `number` budou pole čísel. Například pokud řeknete *"Nastav časovač na čtyři minuty a 17 sekund."*, pak pole `number` bude obsahovat dvě celá čísla – 4 a 17.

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

    Tento kód také definuje proměnnou pro celkovou dobu časovače v sekundách. Její hodnota se nastaví podle hodnot z entit.

1. Entity nejsou vzájemně propojené, ale můžeme vycházet z několika předpokladů. Budou uvedeny v pořadí, v jakém byly vysloveny, takže podle pozice v poli lze určit, které číslo odpovídá které časové jednotce. Například:

    * *"Nastav časovač na 30 sekund"* – bude obsahovat jedno číslo, `30`a jednu časovou jednotku, `second` takže jediné číslo bude odpovídat jediné časové jednotce.
    * *"Nastav časovač na 2 minuty a 30 sekund"* – bude obsahovat dvě čísla, `2` a `30`a dvě časové jednotky, `minute` a `second` takže první číslo bude odpovídat první časové jednotce (2 minutám), a druhé číslo druhé časové jednotce (30 sekundám).

    Následující kód zjistí počet položek v entitách čísel a pomocí něj získá první položku z každého pole, potom druhou a tak dále. Přidejte jej dovnitř bloku `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    Pro výrok *"Nastav časovač na čtyři minuty a 17 sekund."*, se smyčka provede dvakrát a vytvoří následující hodnoty:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. Uvnitř této smyčky použijte číslo a časovou jednotku k výpočtu celkové doby časovače: za každou minutu přičtěte 60 sekund a za sekundy přičtěte příslušný počet sekund.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. Mimo tuto smyčku procházející entity zaznamenejte celkovou dobu časovače:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. Počet sekund je třeba vrátit z funkce jako odpověď HTTP. Na konec bloku `if` přidejte následující kód:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    Tento kód vytvoří datovou část obsahující celkový počet sekund časovače, převede ji na řetězec JSON a vrátí ji jako výsledek HTTP se stavovým kódem 200, který znamená, že volání proběhlo úspěšně.

1. Nakonec mimo blok `if` ošetřete situaci, kdy záměr nebyl rozpoznán, a vraťte chybový kód:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    Kód 404 je stavový kód pro *nenalezeno*.

1. Spusťte aplikaci Functions a otestujte ji pomocí curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    Nahraďte `<text>` textem svého požadavku, například `set a 2 minutes 27 second timer`.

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

    Volání curl vrátí následující výstup:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    Počet sekund časovače je uveden v hodnotě `"seconds"` .

> 💁 Tento kód najdete ve složce [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### Úkol – zpřístupnění funkce zařízení IoT

1. Aby vaše zařízení IoT mohlo volat koncový bod REST, musí znát jeho adresu URL. Když jste k němu přistupovali dříve, použili jste `localhost`, což je zkratka pro přístup ke koncovým bodům REST na místním počítači. Aby k němu mělo přístup vaše zařízení IoT, musíte aplikaci buď publikovat do cloudu, nebo zjistit svou IP adresu a zpřístupnit ji místně.

    > ⚠️ Pokud používáte Wio Terminal, je jednodušší spustit aplikaci Functions místně, protože závisí na knihovnách, kvůli kterým ji nelze nasadit stejným způsobem jako dříve. Spusťte aplikaci Functions místně a přistupujte k ní prostřednictvím IP adresy svého počítače. Pokud ji chcete nasadit do cloudu, informace o tom, jak postupovat, najdete v některé z pozdějších lekcí.

    * Publikujte aplikaci Functions – podle pokynů z předchozích lekcí publikujte aplikaci Functions do cloudu. Po publikování bude adresa URL `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, kde `<APP_NAME>` bude název vaší aplikace Functions. Nezapomeňte také publikovat místní nastavení.

      Při práci s HTTP triggery jsou ve výchozím nastavení zabezpečeny klíčem aplikace Functions. Tento klíč získáte spuštěním následujícího příkazu:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      Zkopírujte hodnotu položky `default` ze sekce `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      Tento klíč je třeba přidat do adresy URL jako parametr dotazu, takže výsledná adresa URL bude `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, kde `<APP_NAME>` bude název vaší aplikace Functions a  `<FUNCTION_KEY>` bude váš výchozí klíč funkce.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. Otestujte koncový bod tak, že k němu přistoupíte pomocí curl.

---

## 🚀 Výzva

Stejnou věc lze požadovat mnoha způsoby, například nastavením časovače. Zamyslete se nad různými způsoby, jak toho dosáhnout, a použijte je jako příklady ve své aplikaci LUIS. Vyzkoušejte je a zjistěte, jak dobře si váš model poradí s různými způsoby požadavku na nastavení časovače.

## Kvíz po přednášce

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## Opakování a samostudium

* Více o LUIS a jeho možnostech najdete v dokumentaci [Porozumění jazyku (LUIS) na webu Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* Více o porozumění jazyku se dozvíte na stránce [porozumění přirozenému jazyku na Wikipedii](https://wikipedia.org/wiki/Natural-language_understanding)
* Další informace o HTTP triggerech najdete v [dokumentaci k HTTP triggerům Azure Functions na webu Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## Zadání

[Zrušte časovač](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->