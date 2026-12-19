# Natrénujte detektor zásob

![Přehled lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-19.cf6973cecadf080c.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte jeho větší verzi.

Toto video přináší přehled detekce objektů pomocí služby Azure Custom Vision, které se budeme věnovat v této lekci.

[![Custom Vision 2 – snadná detekce objektů | Pořad Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Kliknutím na obrázek výše přehrajete video

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Úvod

V předchozím projektu jste pomocí AI natrénovali klasifikátor obrázků – model, který dokáže určit, zda obrázek obsahuje něco, například zralé nebo nezralé ovoce. Dalším typem modelu AI, který lze použít s obrázky, je detektor objektů. Tyto modely neklasifikují obrázek podle značek; místo toho se trénují k rozpoznávání objektů a dokážou je v obrázcích najít. Nejenže zjistí, že se objekt na obrázku nachází, ale také určí, kde přesně je. Díky tomu můžete objekty v obrázcích počítat.

V této lekci se dozvíte o detekci objektů, včetně toho, jak ji lze využít v maloobchodě. Také se naučíte natrénovat detektor objektů v cloudu.

V této lekci se budeme věnovat těmto tématům:

* [Detekce objektů](#object-detection)
* [Využití detekce objektů v maloobchodě](#use-object-detection-in-retail)
* [Natrénování detektoru objektů](#train-an-object-detector)
* [Testování detektoru objektů](#test-your-object-detector)
* [Opětovné natrénování detektoru objektů](#retrain-your-object-detector)

## Detekce objektů

Detekce objektů spočívá v rozpoznávání objektů na obrázcích pomocí AI. Na rozdíl od klasifikátoru obrázků, který jste natrénovali v minulém projektu, nejde při detekci objektů o předpověď nejlepší značky pro celý obrázek, ale o nalezení jednoho nebo více objektů na obrázku.

### Detekce objektů a klasifikace obrázků

Klasifikace obrázků spočívá v klasifikaci celého obrázku – určuje pravděpodobnost, že celý obrázek odpovídá jednotlivým značkám. Získáte pravděpodobnosti pro každou značku použitou k natrénování modelu.

![Klasifikace obrázků kešu ořechů a rajčatového protlaku](../../../../../translated_images/cs/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Ve výše uvedeném příkladu jsou dva obrázky klasifikovány pomocí modelu natrénovaného k rozpoznávání nádob s kešu ořechy nebo plechovek rajčatového protlaku. Na prvním obrázku je nádoba s kešu ořechy a klasifikátor obrázků pro ni vrátil dva výsledky:

| Značka            | Pravděpodobnost |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Na druhém obrázku je plechovka rajčatového protlaku a výsledky jsou následující:

| Značka            | Pravděpodobnost |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Tyto hodnoty byste mohli použít spolu s prahovou hodnotou v procentech k předpovědi toho, co se na obrázku nachází. Co když ale obrázek obsahuje několik plechovek rajčatového protlaku nebo kešu ořechy i rajčatový protlak? Výsledky by pravděpodobně neodpovídaly tomu, co potřebujete. Právě v takovém případě se uplatní detekce objektů.

Detekce objektů spočívá v natrénování modelu k rozpoznávání objektů. Místo toho, abyste mu poskytli obrázky obsahující objekt a řekli mu, že každý obrázek patří k jedné nebo druhé značce, označíte část obrázku, která obsahuje konkrétní objekt, a přiřadíte jí značku. Na obrázku můžete označit jeden objekt nebo více objektů. Model se tak naučí, jak vypadá samotný objekt, nejen jak vypadají obrázky, které jej obsahují.

Když pak model použijete k předpovídání obsahu obrázků, místo seznamu značek a procentních hodnot dostanete seznam rozpoznaných objektů, jejich ohraničující rámečky a pravděpodobnost, že objekt odpovídá přiřazené značce.

> 🎓 *Ohraničující rámečky* jsou rámečky kolem objektu.

![Detekce objektů na kešu ořeších a rajčatovém protlaku](../../../../../translated_images/cs/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Výše uvedený obrázek obsahuje nádobu s kešu ořechy a tři plechovky rajčatového protlaku. Detektor objektů rozpoznal kešu ořechy a vrátil ohraničující rámeček, který je obklopuje, spolu s procentuální pravděpodobností, že rámeček obsahuje daný objekt – v tomto případě 97,6 %. Detektor objektů také rozpoznal tři plechovky rajčatového protlaku a poskytl tři samostatné ohraničující rámečky, jeden pro každou rozpoznanou plechovku. U každého z nich je uvedena procentuální pravděpodobnost, že rámeček obsahuje plechovku rajčatového protlaku.

✅ Zamyslete se nad různými scénáři, ve kterých byste chtěli používat modely AI pracující s obrázky. Které by vyžadovaly klasifikaci a které detekci objektů?

### Jak funguje detekce objektů

Detekce objektů využívá komplexní modely strojového učení. Tyto modely rozdělí obrázek na mnoho buněk a pak kontrolují, zda střed ohraničujícího rámečku odpovídá středu obrázku, který se shoduje s některým z obrázků použitých k natrénování modelu. Můžete si to představit jako spouštění klasifikátoru obrázků na různých částech obrázku a hledání shod.

> 💁 Jde o značné zjednodušení. Existuje mnoho technik detekce objektů a více se o nich dočtete na stránce [Detekce objektů na Wikipedii](https://wikipedia.org/wiki/Object_detection).

Existuje řada různých modelů, které dokážou detekovat objekty. Jedním zvlášť známým modelem je [YOLO (You Only Look Once (Podíváš se jen jednou))](https://pjreddie.com/darknet/yolo/), který je mimořádně rychlý a dokáže rozpoznat 20 různých tříd objektů, například lidi, psy, lahve a auta.

✅ Přečtěte si o modelu YOLO na webu [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Modely pro detekci objektů lze znovu natrénovat pomocí přenosového učení, aby rozpoznávaly vlastní objekty.

## Využití detekce objektů v maloobchodě

Detekce objektů má v maloobchodě řadu využití. Patří mezi ně:

* **Kontrola a počítání zásob** – rozpoznání, když na regálech docházejí zásoby. Pokud je zásob příliš málo, lze odeslat upozornění zaměstnancům nebo robotům, aby regály doplnili.
* **Detekce roušek** – v obchodech, kde se během událostí ohrožujících veřejné zdraví vyžaduje nošení roušek, dokáže detekce objektů rozpoznat lidi s rouškami i bez nich.
* **Automatizované účtování** – rozpoznání zboží odebraného z regálů v automatizovaných obchodech a odpovídající naúčtování zákazníkům.
* **Detekce nebezpečí** – rozpoznání rozbitých předmětů na podlaze nebo rozlitých tekutin a upozornění úklidové služby.

✅ Proveďte průzkum: Jaká další využití může mít detekce objektů v maloobchodě?

## Natrénujte detektor objektů

Detektor objektů můžete natrénovat pomocí Custom Vision podobným způsobem, jakým jste natrénovali klasifikátor obrázků.

### Úkol – vytvořte detektor objektů

1. Vytvořte pro tento projekt skupinu prostředků s názvem `stock-detector`

1. Vytvořte bezplatný prostředek pro trénování Custom Vision a bezplatný prostředek pro predikci Custom Vision ve skupině prostředků. Pojmenujte je `stock-detector` Názvy prostředků: `stock-detector-training` a `stock-detector-prediction`.

    > 💁 Můžete mít pouze jeden bezplatný prostředek pro trénování a jeden pro predikci, takže nezapomeňte odstranit prostředky z dřívějších lekcí.

    > ⚠️ V případě potřeby můžete využít [pokyny k vytvoření prostředků pro trénování a predikci z projektu 4, lekce 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Otevřete portál Custom Vision na adrese [CustomVision.ai](https://customvision.ai)a přihlaste se pomocí účtu Microsoft, který jste použili pro svůj účet Azure.

1. Postupujte podle části [Vytvoření nového projektu v rychlém průvodci Vytvoření detektoru objektů v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) a vytvořte nový projekt Custom Vision. Uživatelské rozhraní se může změnit a tato dokumentace je vždy nejaktuálnějším zdrojem informací.

    Projekt pojmenujte `stock-detector`.

    Při vytváření projektu nezapomeňte použít prostředek `stock-detector-training` vytvořený dříve. Jako typ projektu zvolte *Detekce objektů* a jako doménu vyberte *Produkty na regálech* .

    ![Nastavení projektu Custom Vision s názvem fruit-quality-detector, bez popisu, s prostředkem fruit-quality-detector-training, typem projektu klasifikace, typem klasifikace s více třídami a doménou potravin](../../../../../translated_images/cs/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Doména produktů na regálech je speciálně určena k detekci zásob na obchodních regálech. Více informací o různých doménách najdete v dokumentaci [Výběr domény v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Věnujte nějaký čas prozkoumání uživatelského rozhraní Custom Vision pro svůj detektor objektů.

### Úkol – natrénujte detektor objektů

K natrénování modelu budete potřebovat sadu obrázků obsahujících objekty, které chcete detekovat.

1. Shromážděte obrázky obsahující objekt, který chcete detekovat. Pro každý objekt budete potřebovat alespoň 15 obrázků z různých úhlů a za různých světelných podmínek; čím více, tím lépe. Tento detektor objektů používá doménu *Produkty na regálech* , proto se pokuste objekty naaranžovat, jako by byly na obchodním regálu. Budete také potřebovat několik obrázků k otestování modelu. Pokud detekujete více než jeden objekt, budete potřebovat testovací obrázky, které obsahují všechny objekty.

    > 💁 Obrázky s několika různými objekty se započítávají do minimálního počtu 15 obrázků pro každý objekt, který se na nich nachází.

    Obrázky by měly být ve formátu PNG nebo JPEG a menší než 6 MB. Pokud je například pořídíte iPhonem, mohou mít vysoké rozlišení a formát HEIC, takže je bude třeba převést a případně zmenšit. Čím více obrázků, tím lépe; měli byste mít podobný počet zralých a nezralých plodů.

    Model je určený pro produkty na regálech, proto se pokuste pořídit fotografie objektů na regálech.

    Ukázkové obrázky, které můžete použít, najdete ve složce [images](../../../../../5-retail/lessons/1-train-stock-detector/images) obsahující kešu ořechy a rajčatový protlak.

1. Postupujte podle části [Nahrávání a označování obrázků v rychlém průvodci Vytvoření detektoru objektů v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) a nahrajte trénovací obrázky. Podle typů objektů, které chcete detekovat, vytvořte odpovídající značky.

    ![Dialogová okna pro nahrávání zobrazující nahrávání obrázků zralých a nezralých banánů](../../../../../translated_images/cs/image-upload-object-detector.77c7892c3093cb59.webp)

    Při kreslení ohraničujících rámečků kolem objektů je umístěte těsně kolem objektu. Označení všech obrázků může chvíli trvat, nástroj ale sám rozpozná, kde by podle něj měly ohraničující rámečky být, a celý proces tak urychlí.

    ![Označování rajčatového protlaku](../../../../../translated_images/cs/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Pokud máte pro každý objekt více než 15 obrázků, můžete model natrénovat už po 15 obrázcích a potom použít funkci **Navrhované značky** . Ta použije natrénovaný model k rozpoznání objektů na neoznačeném obrázku. Rozpoznané objekty pak můžete potvrdit, nebo je odmítnout a ohraničující rámečky nakreslit znovu. Může vám to ušetřit *spoustu* času.

1. Postupujte podle části [Trénování detektoru v rychlém průvodci Vytvoření detektoru objektů v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) a natrénujte detektor objektů pomocí označených obrázků.

    Budete si moci vybrat typ trénování. Vyberte možnost **Rychlé trénování**.

Detektor objektů se následně natrénuje. Dokončení trénování potrvá několik minut.

## Otestujte detektor objektů

Po natrénování detektoru objektů ho můžete otestovat pomocí nových obrázků, na kterých má objekty rozpoznat.

### Úkol – otestujte detektor objektů

1. Pomocí tlačítka **Rychlý test** nahrajte testovací obrázky a ověřte, zda jsou objekty rozpoznány. Použijte testovací obrázky, které jste vytvořili dříve, nikoli obrázky použité k trénování.

    ![Rozpoznané 3 plechovky rajčatového protlaku s pravděpodobnostmi 38 %, 35,5 % a 34,6 %](../../../../../translated_images/cs/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Vyzkoušejte všechny testovací obrázky, které máte k dispozici, a sledujte pravděpodobnosti.

## Znovu natrénujte detektor objektů

Při testování detektoru objektů nemusí být výsledky podle vašich očekávání, stejně jako u klasifikátorů obrázků v předchozím projektu. Detektor objektů můžete vylepšit opětovným natrénováním pomocí obrázků, u kterých se spletl.

Pokaždé, když provedete předpověď pomocí možnosti rychlého testu, uloží se obrázek i výsledky. Tyto obrázky můžete použít k opětovnému natrénování modelu.

1. Na kartě **Predikce** vyhledejte obrázky, které jste použili k testování

1. Potvrďte správné detekce, nesprávné odstraňte a přidejte všechny chybějící objekty.

1. Model znovu natrénujte a otestujte.

---

## 🚀 Výzva

Co by se stalo, kdybyste detektor objektů použili na podobně vypadající položky, například na plechovky stejné značky s rajčatovým protlakem a krájenými rajčaty?

Pokud máte nějaké podobně vypadající položky, vyzkoušejte detektor objektů tak, že do něj přidáte jejich obrázky.

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Opakování a samostudium

* Při trénování detektoru objektů jste měli možnost vidět hodnoty *Přesnost*, *Úplnost*, a *mAP* které hodnotí vytvořený model. Přečtěte si o tom, co tyto hodnoty znamenají, v části [Vyhodnocení detektoru v rychlém průvodci Vytvoření detektoru objektů v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Další informace o detekci objektů najdete na stránce [Detekce objektů na Wikipedii](https://wikipedia.org/wiki/Object_detection)

## Zadání

[Porovnání domén](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->