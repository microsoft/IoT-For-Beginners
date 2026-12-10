# Předpovídejte růst rostlin pomocí IoT

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-5.42b234299279d263.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Úvod

Rostliny potřebují k růstu určité věci – vodu, oxid uhličitý, živiny, světlo a teplo. V této lekci se naučíte vypočítat rychlost růstu a dozrávání rostlin měřením teploty vzduchu.

V této lekci se budeme věnovat těmto tématům:

* [Digitální zemědělství](#digital-agriculture)
* [Proč je při zemědělství důležitá teplota?](#why-is-temperature-important-when-farming)
* [Měření okolní teploty](#measure-ambient-temperature)
* [Stupně růstu (GDD)](#growing-degree-days)
* [Výpočet GDD pomocí dat z teplotního senzoru](#calculate-gdd-using-temperature-sensor-data)

## Digitální zemědělství

Digitální zemědělství mění způsob, jakým hospodaříme. Využívá nástroje ke sběru, ukládání a analýze dat ze zemědělství. Právě procházíme obdobím, které Světové ekonomické fórum označuje jako „čtvrtou průmyslovou revoluci“, a nástup digitálního zemědělství se označuje jako „čtvrtá zemědělská revoluce“ neboli „Zemědělství 4.0“.

> 🎓 Pojem digitální zemědělství zahrnuje také celý „zemědělský hodnotový řetězec“, tedy celou cestu od farmy až na stůl. Patří sem sledování kvality produktů během přepravy a zpracování potravin, skladové a e-commerce systémy, a dokonce i aplikace pro pronájem traktorů!

Tyto změny umožňují zemědělcům zvyšovat výnosy, používat méně hnojiv a pesticidů a efektivněji hospodařit s vodou. Senzory a další zařízení se sice používají především v bohatších zemích, ale jejich cena postupně klesá, takže jsou dostupnější i v rozvojových zemích.

Mezi postupy, které umožňuje digitální zemědělství, patří:

* Měření teploty – měřením teploty mohou zemědělci předpovídat růst a dozrávání rostlin.
* Automatické zavlažování – měření vlhkosti půdy a zapínání zavlažovacích systémů, když je půda příliš suchá, místo zavlažování podle časového rozvrhu. Časované zavlažování může vést k nedostatečnému zavlažování plodin během horkého a suchého období nebo k nadměrnému zavlažování za deště. Když se zavlažuje jen tehdy, když to půda potřebuje, mohou zemědělci optimalizovat spotřebu vody.
* Hubení škůdců – zemědělci mohou pomocí kamer na automatizovaných robotech nebo dronech hledat škůdce a poté aplikovat pesticidy pouze tam, kde je to potřeba. Tím se snižuje množství použitých pesticidů i jejich splachování do místních vodních zdrojů.

✅ Udělejte si průzkum. Jaké další postupy se používají ke zvyšování výnosů v zemědělství?

> 🎓 Pojem „precizní zemědělství“ označuje pozorování, měření a péči o plodiny na úrovni jednotlivých polí, případně i jejich částí. Patří sem měření množství vody, živin a škůdců a přesně cílené reakce, například zavlažování jen malé části pole.

## Proč je při zemědělství důležitá teplota?

Při výuce o rostlinách se většina studentů dozvídá o nezbytnosti vody, světla, oxidu uhličitého (CO<sub>2</sub>) a živin. Rostliny potřebují k růstu také teplo – proto na jaře s rostoucí teplotou kvetou, proto mohou sněženky nebo narcisy vyrašit brzy po krátkém období teplého počasí a proto se rostlinám tak dobře daří ve vytápěných sklenících a pařeništích.

> 🎓 Pařeniště a skleníky mají podobnou funkci, ale liší se v jednom důležitém ohledu. Pařeniště se uměle vytápějí a umožňují zemědělcům přesněji regulovat teplotu. Skleníky se zahřívají sluncem a teplotu lze obvykle regulovat pouze okny nebo jinými otvory, kterými se vypouští teplo.

Rostliny mají základní neboli minimální teplotu, optimální teplotu a maximální teplotu. Všechny tyto hodnoty vycházejí z průměrných denních teplot.

* Základní teplota – minimální průměrná denní teplota potřebná k růstu rostliny.
* Optimální teplota – nejvhodnější průměrná denní teplota pro dosažení co největšího růstu.
* Maximální teplota – nejvyšší teplota, kterou rostlina snese. Při jejím překročení rostlina zastaví svůj růst, aby se pokusila uchovat vodu a přežít.

> 💁 Jde o průměrné teploty vypočítané z denních a nočních teplot. Rostliny také potřebují různé teploty ve dne a v noci, aby mohly účinněji fotosyntetizovat a v noci šetřit energii.

Každý druh rostlin má jiné základní, optimální a maximální teploty. Proto se některým rostlinám daří v horkých zemích a jiným v chladnějších.

✅ Udělejte si průzkum. Zjistěte, zda dokážete najít základní teplotu některé rostliny, kterou máte na zahradě, ve škole nebo v místním parku.

![Graf znázorňující růstovou rychlost, která se zvyšuje s rostoucí teplotou a poté klesá, když je teplota příliš vysoká](../../../../../translated_images/cs/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Výše uvedený graf znázorňuje příklad závislosti růstové rychlosti na teplotě. Do dosažení základní teploty k růstu nedochází. Rychlost růstu se zvyšuje až k optimální teplotě a po dosažení maxima klesá. Při maximální teplotě se růst zastaví.

Tvar tohoto grafu se u jednotlivých druhů rostlin liší. U některých růst po překročení optimální teploty prudce klesá, u jiných se zvyšuje pomaleji od základní k optimální teplotě.

> 💁 Aby zemědělec dosáhl co nejlepšího růstu, musí znát všechny tři teplotní hodnoty a porozumět tvaru grafů pro rostliny, které pěstuje.

Pokud může zemědělec regulovat teplotu, například v komerčním vytápěném skleníku, může podmínky přizpůsobit pěstovaným rostlinám. V komerčním skleníku, kde se pěstují rajčata, se například teplota nastaví přibližně na 25 °C přes den a 20 °C v noci, aby rostliny rostly co nejrychleji.

> 🍅 Kombinace těchto teplot s umělým osvětlením, hnojivy a regulovaným množstvím CO<sub>2</sub> umožňuje komerčním pěstitelům pěstovat a sklízet úrodu po celý rok.

## Měření okolní teploty

Teplotní senzory lze používat se zařízeními IoT k měření okolní teploty.

### Úkol – měření teploty

Podle příslušného návodu sledujte teplotu pomocí svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Jednodeskový počítač – Raspberry Pi](pi-temp.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-temp.md)

## Stupně růstu

Stupně růstu (známé také jako jednotky růstu) jsou způsobem měření růstu rostlin na základě teploty. Za předpokladu, že má rostlina dostatek vody, živin a CO<sub>2</sub>, určuje rychlost růstu teplota.

Stupně růstu neboli GDD se počítají pro každý den jako průměrná teplota ve stupních Celsia za den, která převyšuje základní teplotu rostliny. Každá rostlina potřebuje určitý počet GDD, aby vyrostla, vykvetla nebo vytvořila a dozrála v plodinu. Čím více GDD za den, tím rychleji rostlina poroste.

> 🇺🇸 Američané mohou stupně růstu počítat také ve stupních Fahrenheita. 5 GDD<sup>C</sup> (stupňů růstu ve stupních Celsia) odpovídá 9 GDD<sup>F</sup> (stupňům růstu ve stupních Fahrenheita).

Úplný vzorec pro výpočet GDD je trochu složitý, ale jako dobrý přibližný odhad se často používá zjednodušená rovnice:

![GDD = součet T max a T min dělený 2, od nějž se odečte T base](../../../../../translated_images/cs/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – počet stupňů růstu
* **T<sub>max</sub>** – maximální denní teplota ve stupních Celsia
* **T<sub>min</sub>** – minimální denní teplota ve stupních Celsia
* **T<sub>base</sub>** – základní teplota rostliny ve stupních Celsia

> 💁 Existují varianty, které zohledňují T<sub>max</sub> nad 30 °C nebo T<sub>min</sub> pod T<sub>base</sub>, ale prozatím je budeme ignorovat.

### Příklad – kukuřice/Kukuřice 🌽

Kukuřice (neboli maize) potřebuje podle odrůdy 800 až 2 700 GDD, aby dozrála. Její základní teplota je 10 °C.

První den, kdy teplota překročila základní teplotu, byly naměřeny následující hodnoty:

| Měření | Teplota °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

Dosadíme-li tato čísla do výpočtu:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Výpočet pak vypadá takto:

![GDD = součet 16 a 12 dělený 2, od nějž se odečte 10; výsledek je 4](../../../../../translated_images/cs/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Kukuřice za daný den získala 4 GDD. Předpokládejme, že daná odrůda kukuřice potřebuje k dozrání 800 GDD. K dosažení zralosti jí tedy zbývá 796 GDD.

✅ Udělejte si průzkum. Zjistěte, zda dokážete najít počet GDD potřebný k dozrání nebo vytvoření úrody u některé rostliny, kterou máte na zahradě, ve škole nebo v místním parku.

## Výpočet GDD pomocí dat z teplotního senzoru

Rostliny nerostou podle pevně stanovených termínů – například nemůžete zasadit semínko a vědět, že rostlina přesně za 100 dní ponese plody. Jako zemědělec můžete pouze přibližně odhadnout, jak dlouho rostlina poroste, a potom každý den kontrolovat, zda je úroda připravena ke sklizni.

Na velké farmě to znamená značné množství práce a hrozí, že zemědělec přehlédne úrodu, která dozraje nečekaně brzy. Měřením teplot může vypočítat, kolik GDD rostlina získala, a kontrolovat ji až v době, kdy se blíží očekávané dozrání.

Pomocí zařízení IoT může zemědělec shromažďovat údaje o teplotě a nechat si automaticky oznámit, že se rostliny blíží dozrání. Typická architektura spočívá v tom, že zařízení IoT měří teplotu a přes internet odesílají telemetrická data pomocí něčeho, jako je MQTT. Kód na serveru pak tato data přijímá a ukládá je například do databáze. Data lze později analyzovat, například pomocí noční úlohy, která vypočítá GDD za daný den, sečte dosavadní GDD pro každou plodinu a upozorní, pokud se rostlina blíží dozrání.

![Telemetrická data se odešlou na server a poté uloží do databáze](../../../../../translated_images/cs/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Kód na serveru může data také doplnit o další informace. Zařízení IoT může například odeslat identifikátor, který určuje, o jaké zařízení jde. Kód na serveru pak může podle něj zjistit polohu zařízení a plodiny, které sleduje. Může také přidat základní údaje, například aktuální čas, protože některá zařízení IoT nemají potřebný hardware pro přesné měření času nebo vyžadují další kód, který aktuální čas načte z internetu.

✅ Proč si myslíte, že se teploty na různých polích mohou lišit?

### Úkol – odesílání informací o teplotě

Podle příslušného návodu odesílejte pomocí svého zařízení IoT údaje o teplotě přes MQTT, aby je bylo možné později analyzovat:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-temp-publish.md)

### Úkol – zachycení a ukládání informací o teplotě

Jakmile zařízení IoT začne odesílat telemetrická data, lze napsat kód serveru, který se k těmto datům přihlásí k odběru a uloží je. Namísto databáze bude kód serveru ukládat data do souboru s hodnotami oddělenými čárkami (CSV) . Soubory CSV ukládají data jako řádky textových hodnot, přičemž jednotlivé hodnoty jsou odděleny čárkou a každý záznam je na novém řádku. Jde o pohodlný, snadno čitelný a široce podporovaný způsob ukládání dat do souboru.

Soubor CSV bude mít dva sloupce – *datum* a *teplota*. Sloupec *datum* bude obsahovat aktuální datum a čas, kdy server zprávu přijal, a sloupec *teplota* bude obsahovat hodnotu z telemetrické zprávy.

1. Zopakujte kroky z lekce 4 a vytvořte kód serveru, který se přihlásí k odběru telemetrických dat. Kód pro odesílání příkazů přidávat nemusíte.

    Postup je následující:

    * Nastavte a aktivujte virtuální prostředí Pythonu

    * Nainstalujte balíček paho-mqtt pomocí pip

    * Napište kód, který bude naslouchat zprávám MQTT odesílaným na telemetrické téma

      > ⚠️ V případě potřeby se můžete řídit [pokyny z lekce 4, kde se vytváří aplikace Pythonu pro příjem telemetrických dat](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Složku tohoto projektu pojmenujte `temperature-sensor-server`.

1. Zkontrolujte, že `client_name` odpovídá tomuto projektu:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Na začátek souboru, pod stávající importy, přidejte následující importy:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Tím se importuje knihovna pro čtení souborů, knihovna pro práci se soubory CSV a knihovna pro práci s daty a časy.

1. Před funkci `handle_telemetry` přidejte následující kód:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Tento kód deklaruje konstanty určující název souboru, do kterého se bude zapisovat, a názvy záhlaví sloupců souboru CSV. První řádek souboru CSV obvykle obsahuje názvy sloupců oddělené čárkami.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Na konec funkce přidejte následující kód `handle_telemetry` funkce:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Tento kód otevře soubor CSV a na jeho konec připojí nový řádek. Řádek obsahuje aktuální datum a čas ve formátu čitelném pro člověka a poté teplotu přijatou ze zařízení IoT. Data se ukládají ve [formátu ISO 8601](https://wikipedia.org/wiki/ISO_8601) s časovým pásmem, ale bez mikrosekund.

1. Spusťte tento kód stejně jako předtím a ujistěte se, že vaše zařízení IoT odesílá data. Ve stejné složce se vytvoří soubor CSV s názvem `temperature.csv` Po jeho otevření uvidíte data/a časy spolu s naměřenými teplotami:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Spusťte tento kód na chvíli, abyste zachytili data. V ideálním případě byste ho měli spustit na celý den, abyste získali dostatek dat pro výpočty GDD.

    > 💁 Pokud používáte Virtual IoT Device, zaškrtněte políčko náhodné hodnoty a nastavte rozsah, abyste při každém načtení hodnoty teploty nedostávali stejnou teplotu.
    ![Zaškrtněte políčko náhodné hodnoty a nastavte rozsah](../../../../../translated_images/cs/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Pokud chcete kód spustit na celý den, musíte zajistit, aby počítač, na kterém běží kód serveru, nepřešel do režimu spánku. Můžete změnit nastavení napájení nebo spustit například [tento skript Pythonu, který udržuje systém aktivní](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Tento kód najdete ve složce [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Úkol – výpočet GDD pomocí uložených dat

Jakmile server zachytí údaje o teplotě, lze vypočítat GDD pro danou rostlinu.

Postup ručního výpočtu je následující:

1. Zjistěte základní teplotu dané rostliny. Například u jahod je základní teplota 10 °C.

1. Z `temperature.csv`, zjistěte nejvyšší a nejnižší teplotu za daný den

1. Pomocí výpočtu GDD uvedeného výše vypočítejte GDD

Například pokud je nejvyšší teplota za daný den 25 °C a nejnižší 12 °C:

![GDD = 25 + 12 děleno 2, od výsledku pak odečteme 10, což dává 8,5](../../../../../translated_images/cs/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jahody tedy získaly **8.5** GDD. Jahody potřebují k tvorbě plodů přibližně 250 GDD, takže si ještě chvíli počkají.

---

## 🚀 Výzva

Rostliny potřebují k růstu víc než jen teplo. Co dalšího je potřeba?

Zjistěte, zda existují senzory, které tyto podmínky dokážou měřit. A co akční členy, které by tyto hodnoty regulovaly? Jak byste sestavili jedno nebo více zařízení IoT pro optimalizaci růstu rostlin?

## Kvíz po přednášce

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Opakování a samostudium

* Více informací o digitálním zemědělství najdete na stránce [Digitální zemědělství na Wikipedii](https://wikipedia.org/wiki/Digital_agriculture). Více informací o precizním zemědělství najdete také na stránce [Precizní zemědělství na Wikipedii](https://wikipedia.org/wiki/Precision_agriculture).
* Úplný výpočet sumy efektivních teplot je složitější než zde uvedený zjednodušený postup. Více informací o složitější rovnici a o tom, jak pracovat s teplotami pod základní hodnotou, najdete na stránce [Suma efektivních teplot na Wikipedii](https://wikipedia.org/wiki/Growing_degree-day).
* V budoucnu může být potravin nedostatek, i když při zemědělství stále používáme stejné metody. Více se o špičkových zemědělských technikách dozvíte v tomto [Videa o farmách budoucnosti využívajících špičkové technologie na YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Zadání

[Vizualizace dat GDD pomocí Jupyter Notebooku](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->