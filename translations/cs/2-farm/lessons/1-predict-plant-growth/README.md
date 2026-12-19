# Předpovídejte růst rostlin pomocí IoT

![Přehled lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-5.42b234299279d263.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Úvod

Rostliny potřebují k růstu určité podmínky – vodu, oxid uhličitý, živiny, světlo a teplo. V této lekci se naučíte vypočítat rychlost růstu a dozrávání rostlin měřením teploty vzduchu.

V této lekci se budeme věnovat těmto tématům:

* [Digitální zemědělství](#digital-agriculture)
* [Proč je při zemědělství důležitá teplota?](#why-is-temperature-important-when-farming)
* [Měření okolní teploty](#measure-ambient-temperature)
* [Stupně růstu za den (GDD)](#growing-degree-days)
* [Výpočet GDD pomocí údajů z teplotního senzoru](#calculate-gdd-using-temperature-sensor-data)

## Digitální zemědělství

Digitální zemědělství mění způsob hospodaření pomocí nástrojů ke shromažďování, ukládání a analýze údajů ze zemědělství. Právě procházíme obdobím, které Světové ekonomické fórum označuje jako „čtvrtou průmyslovou revoluci“. Nástup digitálního zemědělství je označován jako „čtvrtá zemědělská revoluce“ neboli „Zemědělství 4.0“.

> 🎓 Pojem digitální zemědělství zahrnuje také celý „zemědělský hodnotový řetězec“, tedy celou cestu z farmy až na stůl. Patří sem sledování kvality produktů během přepravy a zpracování potravin, skladové a e-commerce systémy, a dokonce i aplikace pro půjčování traktorů!

Tyto změny umožňují zemědělcům zvyšovat výnosy, používat méně hnojiv a pesticidů a účinněji hospodařit s vodou. Ačkoli se tyto technologie používají především v bohatších zemích, senzory a další zařízení postupně zlevňují, a stávají se tak dostupnějšími i v rozvojových zemích.

Mezi postupy, které umožňuje digitální zemědělství, patří:

* Měření teploty – měření teploty umožňuje zemědělcům předpovídat růst a dozrávání rostlin.
* Automatické zavlažování – měření vlhkosti půdy a zapnutí zavlažovacích systémů, když je půda příliš suchá, namísto zavlažování podle časového rozvrhu. Při zavlažování podle rozvrhu nemusí plodiny během horkého a suchého období dostat dostatek vody, případně jí během deště dostanou příliš mnoho. Když se zavlažuje jen tehdy, když to půda potřebuje, mohou zemědělci optimalizovat spotřebu vody.
* Ochrana proti škůdcům – zemědělci mohou pomocí kamer na automatizovaných robotech nebo dronech vyhledávat škůdce a poté aplikovat pesticidy pouze tam, kde je to potřeba. Tím se sníží množství použitých pesticidů i jejich splachování do místních vodních zdrojů.

✅ Udělejte si průzkum. Jaké další postupy se používají ke zvýšení zemědělských výnosů?

> 🎓 Pojem „precizní zemědělství“ označuje pozorování, měření a péči o plodiny na úrovni jednotlivých polí, nebo dokonce jejich částí. Patří sem měření množství vody, živin a škůdců a přesná reakce na zjištěné hodnoty, například zavlažování pouze malé části pole.

## Proč je při zemědělství důležitá teplota?

Při výuce o rostlinách se většina studentů dozvídá o tom, jak důležité jsou voda, světlo, oxid uhličitý (CO<sub>2</sub>) a živiny. Rostliny ke svému růstu potřebují také teplo – proto na jaře s rostoucí teplotou kvetou, proč mohou sněženky a narcisy vyrašit po krátkém teplém období a proč se v pařeništích a sklenících rostlinám tak dobře daří.

> 🎓 Pařeniště a skleníky mají podobný účel, ale je mezi nimi důležitý rozdíl. Pařeniště se uměle vytápějí, a zemědělci tak mohou teplotu přesněji řídit. Skleníky se spoléhají na teplo ze slunce a obvykle se v nich teplota reguluje pouze okny nebo jinými otvory, jimiž může teplo unikat.

Rostliny mají základní neboli minimální teplotu, optimální teplotu a maximální teplotu. Všechny tyto hodnoty vycházejí z denních průměrných teplot.

* Základní teplota – minimální denní průměrná teplota potřebná k růstu rostliny.
* Optimální teplota – nejlepší denní průměrná teplota pro dosažení co největšího růstu.
* Maximální teplota – nejvyšší teplota, kterou rostlina snese. Při jejím překročení rostlina zastaví růst, aby se pokusila ušetřit vodu a přežít.

> 💁 Jde o průměrné teploty vypočítané z denních a nočních teplot. Rostliny také potřebují různé teploty ve dne a v noci, aby mohly účinněji fotosyntetizovat a v noci šetřit energii.

Každý druh rostliny má jiné hodnoty základní, optimální a maximální teploty. Proto se některým rostlinám daří v horkých zemích a jiným v chladnějších.

✅ Udělejte si průzkum. Zjistěte, zda dokážete najít základní teplotu některé z rostlin na své zahradě, ve škole nebo v místním parku.

![Graf znázorňující růstovou rychlost, která se zvyšuje s rostoucí teplotou a poté při příliš vysoké teplotě klesá](../../../../../translated_images/cs/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Výše uvedený graf znázorňuje příklad závislosti růstové rychlosti na teplotě. Do dosažení základní teploty k růstu nedochází. Růstová rychlost se zvyšuje až k optimální teplotě a po dosažení tohoto maxima klesá. Při maximální teplotě se růst zastaví.

Tvar grafu se u jednotlivých druhů rostlin liší. U některých růst po překročení optimální teploty prudce klesá, u jiných se od základní k optimální teplotě zvyšuje pozvolněji.

> 💁 Aby zemědělec dosáhl co nejlepšího růstu, musí znát tři hodnoty teploty a rozumět tvaru grafů pro rostliny, které pěstuje.

Pokud může zemědělec teplotu ovlivňovat, například v komerčním vytápěném skleníku, může podmínky přizpůsobit pěstovaným rostlinám. V komerčním skleníku, kde se například pěstují rajčata, se teplota nastavuje přibližně na 25 °C během dne a 20 °C v noci, aby rostla co nejrychleji.

> 🍅 Díky kombinaci těchto teplot s umělým osvětlením, hnojivy a řízeným množstvím CO<sub>2</sub> mohou komerční pěstitelé pěstovat a sklízet po celý rok.

## Měření okolní teploty

Teplotní senzory lze používat se zařízeními IoT k měření okolní teploty.

### Úkol – měření teploty

Podle příslušného návodu nastavte měření teploty pomocí svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Jednodeskový počítač – Raspberry Pi](pi-temp.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-temp.md)

## Stupně růstu za den

Stupně růstu za den (označované také jako jednotky růstu) jsou způsobem měření růstu rostlin na základě teploty. Předpokládáme-li, že má rostlina dostatek vody, živin a CO<sub>2</sub>, určuje rychlost růstu teplota.

Stupně růstu za den neboli GDD se počítají pro každý den jako průměrná teplota za den ve stupních Celsia nad základní teplotou rostliny. Každá rostlina potřebuje určitý počet GDD, aby vyrostla, vykvetla nebo vytvořila a dozrála úroda. Čím více GDD za den, tím rychleji rostlina poroste.

> 🇺🇸 Američané mohou stupně růstu za den počítat také ve stupních Fahrenheita. Hodnota 5 GDD<sup>C</sup> (stupňů růstu za den ve stupních Celsia) odpovídá hodnotě 9 GDD<sup>F</sup> (stupňů růstu za den ve stupních Fahrenheita).

Úplný vzorec pro výpočet GDD je poněkud složitý, ale jako dobrý odhad se často používá zjednodušená rovnice:

![GDD = T max + T min děleno 2, a od výsledku se odečte T base](../../../../../translated_images/cs/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – počet stupňů růstu za den
* **T<sub>max</sub>** – maximální denní teplota ve stupních Celsia
* **T<sub>min</sub>** – minimální denní teplota ve stupních Celsia
* **T<sub>base</sub>** – základní teplota rostliny ve stupních Celsia

> 💁 Existují různé varianty vzorce, které zohledňují hodnoty T<sub>max</sub> nad 30 °C nebo T<sub>min</sub> pod hodnotou T<sub>base</sub>, těmi se ale nyní zabývat nebudeme.

### Příklad – kukuřice/Kukuřice 🌽

V závislosti na odrůdě potřebuje kukuřice (neboli maize) k dozrání 800 až 2 700 GDD a její základní teplota je 10 °C.

První den, kdy teplota překročila základní hodnotu, byly naměřeny následující teploty:

| Měření | Teplota °C |
| :---------- | :-----: |
| Maximální     | 16      |
| Minimální     | 12      |

Dosazením těchto hodnot do výpočtu:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

dostaneme:

![GDD = 16 + 12 děleno 2, a od výsledku se odečte 10; výsledek je 4](../../../../../translated_images/cs/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Kukuřice za tento den získala 4 GDD. Pokud předpokládáme odrůdu kukuřice, která potřebuje k dozrání 800 GDD, bude k dozrání potřebovat ještě 796 GDD.

✅ Udělejte si průzkum. Zjistěte, zda dokážete najít počet GDD potřebný k dozrání nebo vytvoření úrody u některé z rostlin na své zahradě, ve škole nebo v místním parku.

## Výpočet GDD pomocí údajů z teplotního senzoru

Rostliny nerostou podle pevně stanovených termínů – například nemůžete zasadit semínko a vědět, že rostlina přinese plody přesně za 100 dní. Zemědělec může místo toho přibližně odhadnout, jak dlouho rostlině růst potrvá, a potom každý den kontrolovat, zda je úroda připravená.

Na velké farmě to představuje značnou pracovní zátěž a hrozí, že zemědělec přehlédne plodiny, které nečekaně dozrají brzy. Měřením teplot může vypočítat, kolik GDD rostlina získala, a kontrolovat ji až v době, kdy se blíží předpokládané dozrání.

Díky shromažďování údajů o teplotě pomocí zařízení IoT může být zemědělec automaticky upozorněn, když se rostliny blíží dozrání. Typické řešení využívá zařízení IoT k měření teploty a následnému odesílání těchto telemetrických údajů přes internet, například pomocí MQTT. Kód na serveru pak tyto údaje přijímá a ukládá je někam, například do databáze. Údaje lze následně analyzovat, například pomocí noční úlohy, která vypočítá GDD za daný den, sečte dosavadní GDD pro každou plodinu a upozorní, pokud se rostlina blíží dozrání.

![Telemetrické údaje se odesílají na server a následně ukládají do databáze](../../../../../translated_images/cs/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Kód na serveru může údaje také doplnit o další informace. Zařízení IoT může například odeslat identifikátor, který určuje, o které zařízení se jedná. Kód na serveru pak může podle něj zjistit umístění zařízení a plodiny, které sleduje. Může také přidat základní údaje, například aktuální čas, protože některá zařízení IoT nemají potřebný hardware k přesnému měření času nebo vyžadují další kód pro načtení aktuálního času z internetu.

✅ Proč se podle vás mohou teploty na různých polích lišit?

### Úkol – odesílání informací o teplotě

Podle příslušného návodu nastavte pomocí svého zařízení IoT odesílání údajů o teplotě přes MQTT, aby je bylo možné později analyzovat:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-temp-publish.md)

### Úkol – zachycení a ukládání informací o teplotě

Jakmile zařízení IoT začne odesílat telemetrické údaje, lze napsat kód na serveru, který se k odběru těchto údajů přihlásí a uloží je. Kód na serveru je nebude ukládat do databáze, ale do souboru s hodnotami oddělenými čárkami (CSV) . Soubory CSV ukládají data jako řádky textových hodnot, přičemž jednotlivé hodnoty jsou odděleny čárkou a každý záznam je na novém řádku. Jde o praktický, snadno čitelný a dobře podporovaný způsob ukládání dat do souboru.

Soubor CSV bude mít dva sloupce – *datum* a *teplota*. Sloupec *datum* bude obsahovat aktuální datum a čas přijetí zprávy serverem, zatímco hodnota ve sloupci *teplota* bude pocházet z telemetrické zprávy.

1. Opakujte kroky z lekce 4 a vytvořte kód na serveru, který bude odebírat telemetrické údaje. Není třeba přidávat kód pro odesílání příkazů.

    Postupujte takto:

    * Nakonfigurujte a aktivujte virtuální prostředí Pythonu

    * Nainstalujte balíček paho-mqtt pomocí pip

    * Napište kód, který bude naslouchat zprávám MQTT publikovaným v tématu telemetrie

      > ⚠️ V případě potřeby se můžete podívat na [pokyny v lekci 4, kde se dozvíte, jak vytvořit aplikaci Python pro příjem telemetrických údajů](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Pojmenujte složku tohoto projektu `temperature-sensor-server`.

1. Zajistěte, aby `client_name` odpovídal tomuto projektu:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Přidejte následující importy na začátek souboru pod stávající importy:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Tím se importuje knihovna pro čtení souborů, knihovna pro práci se soubory CSV a knihovna pro práci s daty a časy.

1. Přidejte následující kód před `handle_telemetry` funkci:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Tento kód definuje konstanty určující název zapisovaného souboru a názvy záhlaví sloupců souboru CSV. První řádek souboru CSV tradičně obsahuje názvy sloupců oddělené čárkami.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Na konec `handle_telemetry` funkce přidejte následující kód:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Tento kód otevře soubor CSV a na jeho konec přidá nový řádek. Řádek obsahuje aktuální datum a čas ve snadno čitelném formátu a za nimi teplotu přijatou ze zařízení IoT. Data se ukládají ve formátu [ISO 8601](https://wikipedia.org/wiki/ISO_8601) s časovým pásmem, ale bez mikrosekund.

1. Spusťte tento kód stejně jako předtím a ujistěte se, že vaše zařízení IoT odesílá data. Ve stejné složce se vytvoří soubor CSV s názvem `temperature.csv` Po jeho otevření uvidíte datum/a časy a naměřené teploty:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Spusťte tento kód na nějakou dobu, abyste zachytili data. Ideálně by měl běžet celý den, abyste získali dostatek dat pro výpočty GDD.

    > 💁 Pokud používáte virtuální zařízení IoT, zaškrtněte políčko náhodné hodnoty a nastavte rozsah, aby se při každém vrácení hodnoty teploty neopakovala stejná teplota.
    ![Zaškrtněte políčko náhodné hodnoty a nastavte rozsah](../../../../../translated_images/cs/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Pokud chcete nechat kód běžet celý den, musíte zajistit, aby počítač, na kterém běží váš serverový kód, nepřešel do režimu spánku. Můžete změnit nastavení napájení nebo spustit například [tento skript Pythonu, který udržuje systém aktivní](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Tento kód najdete ve složce [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Úkol – výpočet GDD z uložených dat

Jakmile server zachytí údaje o teplotě, lze vypočítat GDD pro danou rostlinu.

Ruční postup je následující:

1. Zjistěte základní teplotu pro danou rostlinu. Například u jahod je základní teplota 10 °C.

1. V `temperature.csv`najděte nejvyšší a nejnižší teplotu daného dne

1. Pomocí výše uvedeného výpočtu vypočítejte GDD

Například pokud je nejvyšší teplota daného dne 25 °C a nejnižší 12 °C:

![GDD = 25 + 12 děleno 2, od výsledku odečtěte 10, čímž získáte 8,5](../../../../../translated_images/cs/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jahody tedy získaly **8.5** GDD. Jahody potřebují k tomu, aby plodily, přibližně 250 GDD, takže si ještě chvíli počkáme.

---

## 🚀 Výzva

Rostliny potřebují k růstu víc než jen teplo. Co dalšího potřebují?

Zjistěte, zda existují senzory, které tyto věci dokážou měřit. A co akční členy, které by tyto hodnoty regulovaly? Jak byste sestavili jedno nebo více zařízení IoT k optimalizaci růstu rostlin?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Opakování a samostudium

* Přečtěte si více o digitálním zemědělství na stránce [Digitální zemědělství na Wikipedii](https://wikipedia.org/wiki/Digital_agriculture). Více o precizním zemědělství se dočtete také na stránce [Precizní zemědělství na Wikipedii](https://wikipedia.org/wiki/Precision_agriculture).
* Úplný výpočet GDD je složitější než zde uvedený zjednodušený výpočet. Více o složitějším vzorci a o tom, jak pracovat s teplotami pod základní hodnotou, se dočtete na stránce [Growing Degree Day na Wikipedii](https://wikipedia.org/wiki/Growing_degree-day).
* V budoucnu může být potravin nedostatek, i když budeme nadále používat stejné zemědělské postupy. Více o hi-tech zemědělských technikách se dozvíte v tomto [videu Hi-Tech Farms of Future na YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Zadání

[Vizualizujte data GDD pomocí Jupyter Notebooku](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->