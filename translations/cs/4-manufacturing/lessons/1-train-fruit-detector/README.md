# Natrénujte detektor kvality ovoce

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte jeho větší verzi.

Toto video poskytuje přehled služby Azure Custom Vision, které se budeme věnovat v této lekci.

[![Custom Vision – strojové učení snadno | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Kliknutím na obrázek výše přehrajete video

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Úvod

Nedávný vzestup umělé inteligence (AI) a strojového učení (ML) přináší dnešním vývojářům širokou škálu možností. Modely ML lze trénovat k rozpoznávání různých věcí na obrázcích, včetně nezralého ovoce. Toho lze využít v zařízeních IoT k třídění plodin při sklizni nebo při zpracování v továrnách či skladech.

V této lekci se seznámíte s klasifikací obrázků – využitím modelů ML k rozlišování obrázků různých věcí. Naučíte se trénovat klasifikátor obrázků tak, aby rozlišoval mezi kvalitním a nekvalitním ovocem, ať už nedozrálým, přezrálým, otlučeným nebo shnilým.

V této lekci se budeme věnovat těmto tématům:

* [Použití AI a ML k třídění potravin](#using-ai-and-ml-to-sort-food)
* [Klasifikace obrázků pomocí strojového učení](#image-classification-via-machine-learning)
* [Natrénování klasifikátoru obrázků](#train-an-image-classifier)
* [Otestování klasifikátoru obrázků](#test-your-image-classifier)
* [Opětovné natrénování klasifikátoru obrázků](#retrain-your-image-classifier)

## Použití AI a ML k třídění potravin

Uživit světovou populaci je obtížné, zvlášť za cenu, díky níž jsou potraviny dostupné všem. Jednou z největších nákladových položek je práce, a proto se zemědělci stále častěji obracejí k automatizaci a nástrojům, jako je IoT, aby snížili náklady na pracovní sílu. Ruční sklizeň je náročná na pracovní sílu (a často velmi namáhavá práce), kterou nahrazují stroje, zejména v bohatších zemích. Používání strojů ke sklizni sice šetří náklady, má však i nevýhodu – potraviny nelze snadno třídit přímo při sklizni.

Ne všechny plodiny dozrávají rovnoměrně. Například na keřích rajčat mohou být stále zelené plody, i když je většina připravena ke sklizni. Sklidit je předčasně je sice plýtvání, pro zemědělce je však levnější a snazší sklidit vše pomocí strojů a nezralé plody později vyřadit.

✅ Prohlédněte si různé druhy ovoce nebo zeleniny, které rostou poblíž vás na farmách či na zahradě, nebo v obchodech. Jsou všechny stejně zralé, nebo vidíte rozdíly?

S rozvojem automatizované sklizně se třídění plodin přesunulo ze sklizně do továren. Potraviny putovaly po dlouhých dopravníkových pásech a týmy lidí je přebíraly a odstraňovaly vše, co nesplňovalo požadované normy kvality. Díky strojům byla sklizeň levnější, ruční třídění potravin však stále něco stálo.

![Pokud je rozpoznáno červené rajče, pokračuje bez přerušení dál. Pokud je rozpoznáno zelené rajče, páka ho odkloní do odpadního koše](../../../../../translated_images/cs/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Dalším krokem bylo použití třídicích strojů, které byly buď zabudovány do sklízecího stroje, nebo umístěny v závodech na zpracování plodin. První generace těchto strojů používala optické senzory k rozpoznávání barev a ovládala mechanismy, které pomocí pák nebo proudů vzduchu odkláněly zelená rajčata do odpadního koše, zatímco červená pokračovala po síti dopravníkových pásů.

V tomto videu padají rajčata z jednoho dopravníkového pásu na druhý. Zelená rajčata se rozpoznají a pomocí pák se odkloní do koše.

✅ Jaké podmínky by musely být v továrně nebo na poli, aby tyto optické senzory fungovaly správně?

Nejnovější generace těchto třídicích strojů využívají AI a ML a modely natrénované k rozlišování kvalitních a nekvalitních plodin nejen podle zjevných barevných rozdílů, například mezi zelenými a červenými rajčaty, ale také podle jemnějších rozdílů ve vzhledu, které mohou ukazovat na chorobu nebo otlučení.

## Klasifikace obrázků pomocí strojového učení

Při tradičním programování vezmete data, použijete na ně algoritmus a získáte výstup. V předchozím projektu jste například vzali souřadnice GPS a geozónu, použili algoritmus poskytovaný službou Azure Maps a získali výsledek, který určoval, zda se bod nachází uvnitř geozóny, nebo mimo ni. Zadáte více dat a získáte více výstupů.

![Tradiční vývoj zpracovává vstupní data pomocí algoritmu a vytváří výstup. Strojové učení používá vstupní a výstupní data k natrénování modelu, který pak může z nových vstupních dat vytvářet nové výstupy](../../../../../translated_images/cs/traditional-vs-ml.5c20c169621fa539.webp)

Strojové učení tento postup obrací – začínáte s daty a známými výstupy a algoritmus strojového učení se z dat učí. Poté můžete vzít tento natrénovaný algoritmus, který se nazývá *model strojového učení* nebo *model*, a zadávat mu nová data, ze kterých získáte nové výstupy.

> 🎓 Proces, při kterém se algoritmus strojového učení učí z dat, se nazývá *trénování*. Vstupy a známé výstupy se nazývají *trénovací data*.

Například můžete modelu jako vstupní trénovací data zadat miliony obrázků nezralých banánů a výstup trénování nastavit na `unripe`, a miliony obrázků zralých banánů jako trénovací data s výstupem nastaveným na `ripe`. Algoritmus ML pak na základě těchto dat vytvoří model. Poté mu zadáte nový obrázek banánu a model předpoví, zda je na obrázku zralý, nebo nezralý banán.

> 🎓 Výsledky modelů ML se nazývají *predikce*

![2 banány: jeden zralý s predikcí 99,7 % zralý a 0,3 % nezralý, druhý nezralý s predikcí 1,4 % zralý a 98,6 % nezralý](../../../../../translated_images/cs/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Modely ML neposkytují binární odpověď, ale pravděpodobnosti. Model může například dostat obrázek banánu a předpovědět `ripe` s pravděpodobností 99,7 % a `unripe` s pravděpodobností 0,3 %. Váš kód pak vybere nejpravděpodobnější predikci a určí, že je banán zralý.

Model ML používaný k rozpoznávání takových obrázků se nazývá *klasifikátor obrázků* – dostane označené obrázky a podle těchto štítků pak klasifikuje nové obrázky.

> 💁 Jde o zjednodušené vysvětlení. Existuje mnoho dalších způsobů trénování modelů, které nevyžadují označené výstupy, například učení bez učitele. Pokud se chcete o ML dozvědět více, podívejte se na kurz [ML pro začátečníky, který zahrnuje 24 lekcí o strojovém učení](https://aka.ms/ML-beginners).

## Natrénování klasifikátoru obrázků

K úspěšnému natrénování klasifikátoru obrázků potřebujete miliony obrázků. Jakmile však máte klasifikátor obrázků natrénovaný na milionech nebo miliardách různorodých obrázků, můžete ho znovu použít a dotrénovat pomocí malé sady obrázků s dobrými výsledky. Tento postup se nazývá *transfer learning*.

> 🎓 Při transfer learningu přenesete poznatky z existujícího modelu ML do nového modelu natrénovaného na nových datech.

Jakmile je klasifikátor obrázků natrénován na široké škále obrázků, dokáže skvěle rozpoznávat tvary, barvy a vzory. Transfer learning umožňuje využít to, co se model už naučil při rozpoznávání částí obrázků, k rozpoznávání nových obrázků.

![Jakmile dokážete rozpoznávat tvary, můžete je skládat do různých uspořádání a vytvořit z nich loď nebo kočku](../../../../../translated_images/cs/shapes-to-images.1a309f0ea88dd66f.webp)

Můžete si to představit jako dětské knížky s tvary: jakmile rozpoznáte půlkruh, obdélník a trojúhelník, dokážete podle jejich uspořádání poznat plachetnici nebo kočku. Klasifikátor obrázků rozpoznává tvary a transfer learning ho naučí, jaká kombinace tvoří loď, kočku nebo zralý banán.

Existuje celá řada nástrojů, které vám s tím pomohou, včetně cloudových služeb, jež vám umožní model natrénovat a poté ho používat prostřednictvím webových rozhraní API.

> 💁 Trénování těchto modelů vyžaduje velký výpočetní výkon, obvykle zajišťovaný grafickými procesorovými jednotkami (GPU). Stejný specializovaný hardware, díky kterému vypadají hry na konzoli Xbox úžasně, lze využít i k trénování modelů strojového učení. Díky cloudu si můžete pronajmout výkonné počítače s GPU a trénovat na nich tyto modely. K potřebnému výpočetnímu výkonu tak získáte přístup jen na dobu, po kterou ho potřebujete.

## Custom Vision

Custom Vision je cloudový nástroj pro trénování klasifikátorů obrázků. Umožňuje natrénovat klasifikátor s využitím pouhého malého počtu obrázků. Obrázky můžete nahrávat prostřednictvím webového portálu, webového rozhraní API nebo sady SDK a každému obrázku přiřadit *štítek* určující jeho klasifikaci. Model pak natrénujete a otestujete, abyste zjistili, jak dobře funguje. Jakmile budete s modelem spokojeni, můžete publikovat jeho verze, ke kterým lze přistupovat prostřednictvím webového rozhraní API nebo sady SDK.

![Logo Azure Custom Vision](../../../../../translated_images/cs/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Model Custom Vision lze natrénovat už s pouhými 5 obrázky na každou klasifikaci, ale více obrázků je lepší. Lepších výsledků dosáhnete alespoň s 30 obrázky.

Custom Vision je součástí sady nástrojů AI od společnosti Microsoft s názvem Cognitive Services. Tyto nástroje AI lze používat bez jakéhokoli trénování nebo po krátkém natrénování. Patří mezi ně rozpoznávání a překlad řeči, porozumění jazyku a analýza obrázků. V Azure jsou dostupné jako služby s bezplatnou úrovní.

> 💁 Bezplatná úroveň je více než dostačující k vytvoření a natrénování modelu a jeho následnému použití při vývoji. Omezení bezplatné úrovně najdete na stránce [Omezení a kvóty služby Custom Vision v dokumentaci Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Úloha – vytvoření prostředku Cognitive Services

Abyste mohli používat Custom Vision, musíte nejprve v Azure vytvořit dva prostředky Cognitive Services pomocí Azure CLI: jeden pro trénování Custom Vision a druhý pro jeho predikce.

1. Vytvořte pro tento projekt skupinu prostředků s názvem `fruit-quality-detector`

1. Pomocí následujícího příkazu vytvořte bezplatný prostředek pro trénování Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umístěním, které jste použili při vytváření skupiny prostředků.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Použijte `S0` sku, pokud už máte bezplatný účet využívající některou ze služeb Cognitive Services.

1. Pomocí následujícího příkazu vytvořte bezplatný prostředek pro predikce Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umístěním, které jste použili při vytváření skupiny prostředků.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Úloha – vytvoření projektu klasifikátoru obrázků

1. Otevřete portál Custom Vision na adrese [CustomVision.ai](https://customvision.ai)a přihlaste se pomocí účtu Microsoft, který jste použili pro svůj účet Azure.

1. Postupujte podle části [Vytvoření nového projektu v části rychlý start pro tvorbu klasifikátoru v dokumentaci Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) a vytvořte nový projekt Custom Vision. Uživatelské rozhraní se může změnit; tato dokumentace je vždy nejaktuálnější referencí.

    Pojmenujte projekt `fruit-quality-detector`.

    Při vytváření projektu nezapomeňte použít `fruit-quality-detector-training` který jste vytvořili dříve. Použijte typ projektu *Klasifikace* , typ klasifikace *Více tříd* a klasifikaci *Potraviny* .

    ![Nastavení projektu Custom Vision s názvem fruit-quality-detector, bez popisu, s prostředkem fruit-quality-detector-training, typem projektu Klasifikace, typem klasifikace Více tříd a doménou Potraviny](../../../../../translated_images/cs/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Věnujte chvíli prozkoumání uživatelského rozhraní Custom Vision pro svůj klasifikátor obrázků.

### Úloha – natrénování projektu klasifikátoru obrázků

K natrénování klasifikátoru obrázků budete potřebovat několik obrázků ovoce dobré i špatné kvality, které označíte jako dobré a špatné, například obrázek zralého a přezrálého banánu.

> 💁 Tyto klasifikátory dokážou klasifikovat obrázky čehokoli. Pokud zrovna nemáte po ruce ovoce různé kvality, můžete použít dva různé druhy ovoce nebo kočky a psy!

V ideálním případě by měl být na každém obrázku pouze daný druh ovoce, a to buď na jednotném pozadí, nebo na široké škále různých pozadí. Zajistěte, aby na pozadí nebylo nic, co by se vztahovalo pouze ke zralému nebo nezralému ovoci.

> 💁 Je důležité, aby pozadí ani konkrétní předměty na obrázcích nebyly specifické pro daný štítek a nesouvisely s klasifikovanou věcí. Jinak může klasifikátor rozhodovat pouze podle pozadí. Jeden klasifikátor rakoviny kůže byl natrénován na běžných i rakovinných mateřských znaménkách, přičemž u všech rakovinných znamének bylo pravítko pro měření jejich velikosti. Ukázalo se, že klasifikátor s téměř stoprocentní přesností rozpoznával na obrázcích pravítka, nikoli rakovinná znaménka.

Klasifikátory obrázků pracují s velmi nízkým rozlišením. Například Custom Vision dokáže přijímat trénovací a predikční obrázky o velikosti až 10240x10240, ale model trénuje a spouští na obrázcích o velikosti 227x227. Větší obrázky se zmenší na tuto velikost, proto zajistěte, aby klasifikovaná věc zabírala velkou část obrázku; jinak může být na menším obrázku používaném klasifikátorem příliš malá.

1. Shromážděte obrázky pro svůj klasifikátor. K jeho natrénování budete potřebovat alespoň 5 obrázků pro každý štítek, ale čím více, tím lépe. Budete také potřebovat několik dalších obrázků pro otestování klasifikátoru. Všechny tyto obrázky by měly zobrazovat různé snímky stejné věci. Například:

    * Pořiďte několik snímků každého ze 2 zralých banánů z různých úhlů, alespoň 7 snímků (5 pro trénování, 2 pro testování), ideálně ale více.

        ![Fotografie 2 různých banánů](../../../../../translated_images/cs/banana-training-images.530eb203346d73bc.webp)

    * Stejný postup zopakujte se 2 nezralými banány

    Měli byste mít alespoň 10 trénovacích obrázků, nejméně 5 zralých a 5 nezralých, a 4 testovací obrázky, 2 zralé a 2 nezralé. Obrázky by měly být ve formátu png nebo jpeg a menší než 6 MB. Pokud je například pořídíte iPhonem, mohou mít vysoké rozlišení a formát HEIC, takže je bude třeba převést a případně zmenšit. Čím více obrázků, tím lépe, a měli byste mít podobný počet zralých a nezralých.

    Pokud nemáte zralé i nezralé ovoce, můžete použít různé druhy ovoce nebo jakékoli dva předměty, které máte k dispozici. Několik ukázkových obrázků najdete také ve složce [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) obsahující zralé a nezralé banány, které můžete použít.

1. Postupujte podle pokynů v části [nahrání a označení obrázků v rychlém úvodu k vytvoření klasifikátoru v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) a nahrajte své trénovací obrázky. Zralé ovoce označte jako `ripe`, a nezralé ovoce označte jako `unripe`.

    ![Dialogová okna nahrávání zobrazující nahrávání obrázků zralých a nezralých banánů](../../../../../translated_images/cs/image-upload-bananas.0751639f3815e0ec.webp)

1. Postupujte podle pokynů v části [trénování klasifikátoru v rychlém úvodu k vytvoření klasifikátoru v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) a natrénujte klasifikátor obrázků na nahraných obrázcích.

    Zobrazí se nabídka typu trénování. Vyberte možnost **Rychlé trénování**.

Klasifikátor se poté začne trénovat. Dokončení trénování potrvá několik minut.

> 🍌 Pokud se rozhodnete sníst ovoce během trénování klasifikátoru, nejprve se ujistěte, že máte dostatek obrázků pro testování!

## Otestování klasifikátoru obrázků

Jakmile bude klasifikátor natrénován, můžete ho otestovat zadáním nového obrázku ke klasifikaci.

### Úkol – otestujte klasifikátor obrázků

1. Postupujte podle pokynů v části [testování modelu v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) a otestujte svůj klasifikátor obrázků. Použijte testovací obrázky, které jste vytvořili dříve, nikoli obrázky použité k trénování.

    ![Nezralý banán byl vyhodnocen jako nezralý s pravděpodobností 98,9 % a jako zralý s pravděpodobností 1,1 %](../../../../../translated_images/cs/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Vyzkoušejte všechny testovací obrázky, které máte k dispozici, a sledujte pravděpodobnosti.

## Přetrénování klasifikátoru obrázků

Při testování nemusí klasifikátor poskytovat očekávané výsledky. Klasifikátory obrázků používají strojové učení k předpovídání toho, co je na obrázku, a to na základě pravděpodobnosti, že určité vlastnosti obrázku odpovídají konkrétnímu štítku. Klasifikátor nerozumí tomu, co je na obrázku – neví, co je banán, ani nechápe, čím se banán liší od lodi. Klasifikátor můžete vylepšit tím, že ho znovu natrénujete na obrázcích, které klasifikoval nesprávně.

Pokaždé, když vytvoříte predikci pomocí možnosti rychlého testu, uloží se obrázek i výsledky. Tyto obrázky můžete použít k přetrénování modelu.

### Úkol – přetrénujte klasifikátor obrázků

1. Postupujte podle pokynů v části [použití predikovaného obrázku k trénování v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) a přetrénujte model se správným štítkem pro každý obrázek.

1. Po přetrénování modelu ho otestujte na nových obrázcích.

---

## 🚀 Výzva

Co myslíte, že by se stalo, kdybyste použili obrázek jahody s modelem natrénovaným na banánech, obrázek nafukovacího banánu, člověka v banánovém kostýmu, nebo dokonce žlutou kreslenou postavičku, například některou z postav ze Simpsonových?

Vyzkoušejte to a podívejte se na predikce. Obrázky k vyzkoušení najdete pomocí [Vyhledávání obrázků Bing](https://www.bing.com/images/trending).

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Opakování a samostudium

* Při trénování klasifikátoru jste pravděpodobně viděli hodnoty pro *přesnost*, *úplnost*, a *AP* které hodnotí vytvořený model. Přečtěte si, co tyto hodnoty znamenají, v části [vyhodnocení klasifikátoru v rychlém úvodu k vytvoření klasifikátoru v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Přečtěte si, jak vylepšit klasifikátor, v části [jak vylepšit model Custom Vision v dokumentaci Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Zadání

[Natrénujte klasifikátor pro více druhů ovoce a zeleniny](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->