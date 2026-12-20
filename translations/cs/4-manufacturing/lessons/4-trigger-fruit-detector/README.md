# Spuštění detekce kvality ovoce ze senzoru

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote vytvořil [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Úvod

Aplikace IoT není jen jedno zařízení, které zaznamenává data a odesílá je do cloudu. Častěji jde o více zařízení, která spolupracují, aby pomocí senzorů zachycovala data z fyzického světa, rozhodovala se na základě těchto dat a prostřednictvím akčních členů nebo vizualizací působila zpět na fyzický svět.

V této lekci se dozvíte více o navrhování složitých aplikací IoT, které využívají více senzorů a cloudových služeb k analýze a ukládání dat a zobrazují odezvu prostřednictvím akčního členu. Naučíte se navrhnout prototyp systému kontroly kvality ovoce, včetně využití senzorů přiblížení ke spuštění aplikace IoT a toho, jak by měla vypadat architektura tohoto prototypu.

V této lekci se budeme věnovat těmto tématům:

* [Navrhování složitých aplikací IoT](#architect-complex-iot-applications)
* [Návrh systému kontroly kvality ovoce](#design-a-fruit-quality-control-system)
* [Spuštění kontroly kvality ovoce ze senzoru](#trigger-fruit-quality-checking-from-a-sensor)
* [Data používaná detektorem kvality ovoce](#data-used-for-a-fruit-quality-detector)
* [Použití vývojářských zařízení k simulaci více zařízení IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Přechod do produkčního prostředí](#moving-to-production)

> 🗑 Toto je poslední lekce v tomto projektu. Po jejím dokončení a odevzdání úkolu nezapomeňte vyčistit své cloudové služby. K dokončení úkolu je budete potřebovat, takže ho nejprve odevzdejte.
>
> V případě potřeby postupujte podle příručky [Vyčištění projektu](../../../clean-up.md) , která popisuje, jak na to.

## Navrhování složitých aplikací IoT

Aplikace IoT se skládají z mnoha součástí. Patří mezi ně různé věci a různé internetové služby.

Aplikace IoT lze popsat jako *věci* (zařízení) odesílající data, která vytvářejí *poznatky*. Tyto *poznatky* vedou k *akcím* ke zlepšení podnikání nebo procesu. Příkladem je motor ((věc)) odesílající údaje o teplotě. Tyto údaje se používají k vyhodnocení, zda motor pracuje podle očekávání ((poznatek)). Poznatek se používá k proaktivnímu stanovení priorit plánu údržby motoru ((akce).).

* Různé věci shromažďují různé údaje.
* Služby IoT poskytují poznatky založené na těchto datech a někdy je doplňují o data z dalších zdrojů.
* Tyto poznatky vedou k akcím, například k ovládání akčních členů v zařízeních nebo k vizualizaci dat.

### Referenční architektura IoT

![Referenční architektura IoT](../../../../../translated_images/cs/iot-reference-architecture.2278b98b55c6d4e8.webp)

Výše uvedený diagram znázorňuje referenční architekturu IoT.

> 🎓 *Referenční architektura* je ukázková architektura, kterou můžete použít jako vodítko při navrhování nových systémů. Pokud byste v tomto případě vytvářeli nový systém IoT, můžete se řídit referenční architekturou a podle potřeby nahradit zařízení a služby vlastními.

* **Zařízení** jsou zařízení, která shromažďují data ze senzorů a mohou využívat hraniční služby k interpretaci těchto dat, například klasifikátory obrázků pro jejich interpretaci. Data ze zařízení se odesílají do služby IoT.
* **Poznatky** získáváme z bezserverových aplikací nebo z analýz uložených dat.
* **Akce** mohou zahrnovat příkazy odesílané zařízením nebo vizualizaci dat, která lidem umožňuje rozhodovat se.

![Referenční architektura IoT](../../../../../translated_images/cs/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Výše uvedený diagram znázorňuje některé součásti a služby, o kterých jste se dosud v těchto lekcích učili, a jejich propojení v referenční architektuře IoT.

* **Zařízení** – napsali jste kód zařízení, který zachycuje data ze senzorů a analyzuje obrázky pomocí služby Custom Vision spuštěné v cloudu i na hraničním zařízení. Tato data byla odeslána do služby IoT Hub.
* **Poznatky** – pomocí služby Azure Functions jste reagovali na zprávy odeslané do služby IoT Hub a ukládali data pro pozdější analýzu ve službě Azure Storage.
* **Akce** – ovládali jste akční členy na základě rozhodnutí učiněných v cloudu a příkazů odeslaných do zařízení a vizualizovali jste data pomocí služby Azure Maps.


✅ Zamyslete se nad dalšími zařízeními IoT, která jste používali, například nad chytrými domácími spotřebiči. Jaká zařízení, poznatky a akce se podílejí na fungování daného zařízení a jeho softwaru?

Tento vzor lze rozšířit na libovolně velké nebo malé řešení přidáním dalších zařízení a služeb.

### Data a zabezpečení

Při definování architektury systému musíte neustále zvažovat data a zabezpečení.

* Jaká data vaše zařízení odesílá a přijímá?
* Jak by měla být tato data zabezpečena a chráněna?
* Jak by měl být řízen přístup k zařízení a cloudové službě?

✅ Zamyslete se nad zabezpečením dat u všech zařízení IoT, která vlastníte. Kolik těchto dat je osobních a mělo by zůstat soukromých, ať už při přenosu, nebo při ukládání? Která data by se neměla ukládat?

## Návrh systému kontroly kvality ovoce

Nyní uplatníme myšlenku zařízení, poznatků a akcí při návrhu rozsáhlejší koncové aplikace pro náš detektor kvality ovoce.

Představte si, že máte za úkol vytvořit detektor kvality ovoce pro použití v provozu na zpracování ovoce. Ovoce se přepravuje po dopravníkovém pásu a zaměstnanci ho nyní ručně kontrolují a při příjezdu odstraňují nezralé kusy. Majitel provozu chce náklady snížit zavedením automatizovaného systému.

✅ Jedním z trendů souvisejících s rozvojem IoT (a technologií obecně) je nahrazování manuální práce stroji. Proveďte průzkum: Kolik pracovních míst podle odhadů zanikne v důsledku IoT? Kolik nových pracovních míst vznikne při vývoji zařízení IoT?

Je třeba vytvořit systém, který při příjezdu ovoce na dopravníkový pás ovoce detekuje, vyfotografuje a zkontroluje pomocí modelu AI spuštěného na hraničním zařízení. Výsledky se pak odešlou do cloudu k uložení. Pokud je ovoce nezralé, odešle se upozornění, aby bylo možné nezralé ovoce odstranit.

|   |   |
| - | - |
| **Zařízení** | Detektor příjezdu ovoce na dopravníkový pás<br>Kamera k fotografování a klasifikaci ovoce<br>Hraniční zařízení se spuštěným klasifikátorem<br>Zařízení upozorňující na nezralé ovoce |
| **Poznatky** | Rozhodnutí zkontrolovat zralost ovoce<br>Uložení výsledků klasifikace zralosti<br>Určení, zda je třeba upozornit na nezralé ovoce |
| **Akce** | Odeslání příkazu zařízení, aby vyfotografovalo ovoce a zkontrolovalo ho pomocí klasifikátoru obrázků<br>Odeslání příkazu zařízení, aby upozornilo, že ovoce je nezralé |

### Prototypování aplikace

![Referenční architektura IoT pro kontrolu kvality ovoce](../../../../../translated_images/cs/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Výše uvedený diagram znázorňuje referenční architekturu této prototypové aplikace.

* Zařízení IoT se senzorem přiblížení detekuje příjezd ovoce. Odešle do cloudu zprávu, že bylo detekováno ovoce.
* Bezserverová aplikace v cloudu odešle příkaz jinému zařízení, aby pořídilo fotografii a klasifikovalo obrázek.
* Zařízení IoT s kamerou pořídí snímek a odešle ho klasifikátoru obrázků spuštěnému na hraničním zařízení. Výsledky se pak odešlou do cloudu.
* Bezserverová aplikace v cloudu tyto informace uloží pro pozdější analýzu, aby bylo možné zjistit, jaké procento ovoce je nezralé. Pokud je ovoce nezralé, odešle příkaz jinému zařízení IoT, aby pomocí LED upozornilo pracovníky továrny na nezralé ovoce.

> 💁 Celou tuto aplikaci IoT by bylo možné implementovat jako jediné zařízení, které by mělo zabudovanou veškerou logiku pro spuštění klasifikace obrázků a ovládání LED. Službu IoT Hub by mohlo využívat pouze ke sledování počtu zjištěných nezralých kusů ovoce a ke konfiguraci zařízení. V této lekci je aplikace rozšířena, aby předvedla koncepty rozsáhlých aplikací IoT.

V prototypu toto vše implementujete na jediném zařízení. Pokud používáte mikrokontrolér, budete ke spuštění klasifikátoru obrázků potřebovat samostatné hraniční zařízení. Většinu toho, co budete potřebovat k vytvoření systému, už znáte.

## Spuštění kontroly kvality ovoce ze senzoru

Zařízení IoT potřebuje nějaký spouštěč, který signalizuje, že je ovoce připraveno ke klasifikaci. Jednou možností je změřit, kdy se ovoce nachází na správném místě na dopravníkovém pásu, a to měřením vzdálenosti od senzoru.

![Senzory přiblížení vysílají laserové paprsky na objekty, například banány, a měří dobu, za kterou se paprsek odrazí zpět](../../../../../translated_images/cs/proximity-sensor.f5cd752c77fb62fe.webp)

Senzory přiblížení lze použít k měření vzdálenosti od senzoru k objektu. Obvykle vysílají paprsek elektromagnetického záření, například laserový paprsek nebo infračervené světlo, a poté detekují záření odražené od objektu. Z doby mezi vysláním laserového paprsku a návratem odraženého signálu lze vypočítat vzdálenost od senzoru.

> 💁 Senzory přiblížení jste pravděpodobně používali, aniž byste o tom věděli. Většina chytrých telefonů vypne obrazovku, když si je přiložíte k uchu, aby nedošlo k nechtěnému ukončení hovoru ušním lalůčkem. Funguje to díky senzoru přiblížení, který během hovoru detekuje předmět blízko obrazovky a vypne dotykové ovládání, dokud se telefon neocitne v určité vzdálenosti.

### Úkol – spuštění detekce kvality ovoce pomocí senzoru vzdálenosti

Podle příslušné příručky použijte senzor přiblížení k detekci objektu pomocí zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Jednodeskový počítač – Raspberry Pi](pi-proximity.md)
* [Jednodeskový počítač – virtuální zařízení](virtual-device-proximity.md)

## Data používaná detektorem kvality ovoce

Prototyp detektoru ovoce se skládá z několika vzájemně komunikujících součástí.

![Vzájemně komunikující součásti](../../../../../translated_images/cs/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Senzor přiblížení měří vzdálenost ke kusu ovoce a odesílá ji do služby IoT Hub
* Příkaz k ovládání kamery přicházející ze služby IoT Hub do zařízení s kamerou
* Výsledky klasifikace obrázku odesílané do služby IoT Hub
* Příkaz k ovládání LED, která upozorní na nezralé ovoce, odesílaný ze služby IoT Hub do zařízení s LED

Strukturu těchto zpráv je vhodné definovat předem, ještě než začnete aplikaci vytvářet.

> 💁 Téměř každý zkušený vývojář někdy během své kariéry strávil hodiny, dny, nebo dokonce týdny hledáním chyb způsobených rozdíly mezi odesílanými a očekávanými daty.

Například: Pokud odesíláte údaje o teplotě, jak byste definovali JSON? Můžete mít pole s názvem `temperature`, nebo můžete použít běžnou zkratku `temp`.

```json
{
    "temperature": 20.7
}
```

ve srovnání s:

```json
{
    "temp": 20.7
}
```

Musíte také zvážit jednotky – je teplota uvedena ve °C, nebo ve °F? Pokud měříte teplotu pomocí spotřebitelského zařízení a změníte na něm jednotky zobrazování, musíte zajistit, aby jednotky odesílané do cloudu zůstaly stejné.

✅ Proveďte průzkum: Jak problémy s jednotkami způsobily havárii sondy $Mars Climate Orbiter za 125 milionů dolarů?

Zamyslete se nad daty odesílanými detektorem kvality ovoce. Jak byste definovali jednotlivé zprávy? Kde byste data analyzovali a rozhodovali o tom, která data odesílat?

Například spuštění klasifikace obrázků pomocí senzoru přiblížení. Zařízení IoT měří vzdálenost, ale kde se rozhoduje? Rozhodne zařízení, že je ovoce dostatečně blízko, a odešle zprávu službě IoT Hub, aby spustila klasifikaci? Nebo odešle měření vzdálenosti a rozhodnutí nechá na službě IoT Hub?

Odpověď na podobné otázky zní: záleží na okolnostech. Každý případ použití je jiný, a proto musíte jako vývojář IoT rozumět systému, který vytváříte, způsobu jeho používání i zachycovaným datům.

* Pokud rozhodnutí provádí služba IoT Hub, musíte odeslat několik měření vzdálenosti.
* Pokud odesíláte příliš mnoho zpráv, zvýší se náklady na službu IoT Hub i potřebná šířka pásma vašich zařízení IoT (zejména v továrně s miliony zařízení). Může se tím také zpomalit vaše zařízení.
* Pokud rozhodnutí učiníte přímo v zařízení, budete muset zajistit jeho konfigurování, abyste mohli stroj přesně doladit.

## Použití vývojářských zařízení k simulaci více zařízení IoT

K vytvoření prototypu budete potřebovat vývojovou sadu IoT, která bude fungovat jako několik zařízení a odesílat telemetrická data i reagovat na příkazy.

### Simulace více zařízení IoT na Raspberry Pi nebo virtuálním hardwaru IoT

Při použití jednodeskového počítače, jako je Raspberry Pi, můžete současně spouštět více aplikací. Můžete tak simulovat několik zařízení IoT vytvořením několika aplikací, jedné pro každé „zařízení IoT“. Každé zařízení lze například implementovat jako samostatný soubor Pythonu a spouštět v různých relacích terminálu.

> 💁 Uvědomte si, že některý hardware nebude fungovat, pokud k němu současně přistupuje více spuštěných aplikací.

### Simulace více zařízení na mikrokontroléru

Simulace více zařízení pomocí mikrokontrolérů je složitější. Na rozdíl od jednodeskových počítačů na nich nelze spouštět více aplikací současně. Veškerou logiku pro všechna samostatná zařízení IoT je třeba zahrnout do jediné aplikace.

Několik tipů, jak si tento proces usnadnit:

* Vytvořte jednu nebo více tříd pro každé zařízení IoT – například třídy nazvané `DistanceSensor`, `ClassifierCamera`, `LEDController`. Každá může mít vlastní `setup` a `loop` metody volané hlavní funkcí `setup` a `loop` funkce.
* Zpracovávejte příkazy na jednom místě a podle potřeby je směrujte do příslušné třídy zařízení.
* V hlavní `loop` funkci budete muset zohlednit časování pro každé zařízení. Pokud máte například jednu třídu zařízení, která potřebuje zpracování každých 10 sekund, a jinou, která ho potřebuje každou sekundu, pak ve své hlavní `loop` funkci použijte prodlevu 1 sekundu. Každé `loop` volání spustí příslušný kód pro zařízení, které potřebuje zpracování každou sekundu. Pomocí čítače počítejte jednotlivé iterace a druhé zařízení zpracujte, až čítač dosáhne hodnoty 10 (a poté čítač vynulujte).

## Přechod do produkčního prostředí

Prototyp bude základem finálního produkčního systému. Při přechodu do produkčního prostředí se některé věci změní:

* Odolnější součásti – použijte hardware navržený tak, aby odolal rušení, horku, vibracím a zátěži ve výrobním závodě.
* Interní komunikace – některé součásti by spolu komunikovaly přímo a obešly cloud; do cloudu by odesílaly pouze data určená k uložení. Způsob provedení závisí na uspořádání výrobního závodu: komunikace může být přímá, nebo lze část služby IoT provozovat na okraji sítě pomocí zařízení brány.
* Možnosti konfigurace – každý výrobní závod a každý případ použití se liší, proto by hardware měl být konfigurovatelný. Senzor přiblížení může například potřebovat detekovat různé druhy ovoce na různou vzdálenost. Místo pevného zakódování vzdálenosti, při které se spustí klasifikace, byste měli umožnit její konfiguraci přes cloud, například pomocí dvojčete zařízení.
* Automatizované odstraňování ovoce – nezralé ovoce by místo upozornění pomocí LED diody odstraňovala automatická zařízení.

✅ Proveďte průzkum: V čem dalším by se produkční zařízení lišila od vývojových sad?

---

## 🚀 Výzva

V této lekci jste se seznámili s některými pojmy, které potřebujete znát při návrhu architektury systému IoT. Vzpomeňte si na předchozí projekty. Jak by zapadaly do výše uvedené referenční architektury?

Vyberte jeden z dosavadních projektů a zamyslete se nad návrhem složitějšího řešení, které by spojovalo více možností, než jaké byly představeny v projektech. Nakreslete architekturu a promyslete všechna potřebná zařízení a služby.

Například zařízení pro sledování vozidla, které kombinuje GPS se senzory sledujícími například teplotu v chladírenském nákladním vozidle, dobu chodu a odstavení motoru a totožnost řidiče. Jaká zařízení a služby by byla zapojena, jaká data by se přenášela a jaké otázky zabezpečení a ochrany soukromí by bylo třeba zvážit?

## Kvíz po přednášce

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Opakování a samostudium

* Přečtěte si více o architektuře IoT v dokumentaci [Referenční architektura Azure IoT v dokumentaci Microsoftu](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Přečtěte si více o dvojčatech zařízení v dokumentaci [Porozumění dvojčatům zařízení a jejich používání v IoT Hubu v dokumentaci Microsoftu](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Přečtěte si o OPC-UA, komunikačním protokolu mezi stroji používaném v průmyslové automatizaci, na stránce [OPC-UA na Wikipedii](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Zadání

[Vytvořte detektor kvality ovoce](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->