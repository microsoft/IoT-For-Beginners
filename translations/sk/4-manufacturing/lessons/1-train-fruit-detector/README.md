# Natrénujte detektor kvality ovocia

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Toto video poskytuje prehľad služby Azure Custom Vision, ktorej sa budeme venovať v tejto lekcii.

[![Custom Vision – strojové učenie jednoducho | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Úvod

Nedávny rozmach umelej inteligencie (AI) a strojového učenia (ML) prináša dnešným vývojárom širokú škálu možností. Modely ML možno natrénovať na rozpoznávanie rôznych objektov na obrázkoch vrátane nezrelého ovocia. Možno ich použiť v zariadeniach IoT na triedenie plodín pri zbere alebo počas spracovania v továrňach či skladoch.

V tejto lekcii sa dozviete o klasifikácii obrázkov – o používaní modelov ML na rozlišovanie obrázkov rôznych objektov. Naučíte sa natrénovať klasifikátor obrázkov, ktorý rozlíši kvalitné ovocie od nekvalitného, či už ide o nedozreté alebo prezreté, otlačené či zhnité ovocie.

V tejto lekcii sa budeme venovať:

* [Používaniu AI a ML na triedenie potravín](#using-ai-and-ml-to-sort-food)
* [Klasifikácii obrázkov pomocou strojového učenia](#image-classification-via-machine-learning)
* [Tréningu klasifikátora obrázkov](#train-an-image-classifier)
* [Testovaniu klasifikátora obrázkov](#test-your-image-classifier)
* [Opätovnému tréningu klasifikátora obrázkov](#retrain-your-image-classifier)

## Používanie AI a ML na triedenie potravín

Nasýtiť obyvateľstvo celého sveta je náročné, najmä za cenu, vďaka ktorej si potraviny môže dovoliť každý. Jedným z najväčších nákladov je pracovná sila, preto poľnohospodári čoraz častejšie využívajú automatizáciu a nástroje ako IoT, aby tieto náklady znížili. Ručný zber je náročný na pracovnú silu (a často aj fyzicky vyčerpávajúca práca), ktorú nahrádzajú stroje, najmä v bohatších krajinách. Hoci stroje znižujú náklady na zber, majú aj nevýhodu – neumožňujú triediť potraviny priamo počas zberu.

Nie všetky plodiny dozrievajú rovnomerne. Napríklad na paradajkovom kre môžu byť niektoré plody ešte zelené, hoci väčšina je už pripravená na zber. Hoci je zber nezrelých plodov plytvaním, pre poľnohospodára je lacnejšie a jednoduchšie pozbierať všetko strojmi a nezrelú úrodu neskôr vytriediť.

✅ Pozrite sa na rôzne druhy ovocia či zeleniny, ktoré rastú na neďalekých farmách alebo vo vašej záhrade, prípadne v obchodoch. Dozrievajú všetky rovnako, alebo vidíte rozdiely?

S nástupom automatizovaného zberu sa triedenie plodín presunulo z poľa do továrne. Potraviny sa prepravovali po dlhých dopravníkových pásoch a tímy pracovníkov ich preberali a odstraňovali všetko, čo nespĺňalo požadovanú normu kvality. Vďaka strojom bol zber lacnejší, no ručné triedenie potravín stále niečo stálo.

![Ak sa rozpozná červená paradajka, pokračuje bez prerušenia ďalej. Ak sa rozpozná zelená paradajka, páka ju odhodí do odpadkového koša](../../../../../translated_images/sk/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Ďalším krokom bolo použitie triediacich strojov, ktoré boli buď zabudované do zberového stroja, alebo umiestnené v spracovateľských závodoch. Prvá generácia týchto strojov využívala optické snímače na rozpoznávanie farieb a ovládala akčné členy, ktoré pákami alebo prúdmi vzduchu odtláčali zelené paradajky do odpadkového koša. Červené paradajky tak mohli pokračovať po sústave dopravníkových pásov.

V tomto videu padajú paradajky z jedného dopravníkového pásu na druhý. Zelené paradajky sa rozpoznajú a pomocou pák odhodia do koša.

✅ Aké podmienky by museli byť v továrni alebo na poli, aby tieto optické snímače fungovali správne?

Najnovšie generácie týchto triediacich strojov využívajú AI a ML. Pomocou natrénovaných modelov rozlišujú kvalitnú úrodu od nekvalitnej nielen na základe zjavného farebného rozdielu, napríklad medzi zelenými a červenými paradajkami, ale aj podľa jemnejších rozdielov vo vzhľade, ktoré môžu naznačovať chorobu alebo otlačenie.

## Klasifikácia obrázkov pomocou strojového učenia

Pri tradičnom programovaní vezmete údaje, použijete na ne algoritmus a získate výstup. V predchádzajúcom projekte ste napríklad použili súradnice GPS a geozónu, aplikovali algoritmus poskytnutý službou Azure Maps a získali výsledok, ktorý určoval, či sa daný bod nachádzal vo vnútri alebo mimo geozóny. Zadáte viac údajov a získate viac výstupov.

![Pri tradičnom vývoji zadáte vstupné údaje a algoritmus a získate výstup. Pri strojovom učení sa vstupné a výstupné údaje používajú na trénovanie modelu, ktorý dokáže spracovať nové vstupné údaje a vytvoriť nový výstup](../../../../../translated_images/sk/traditional-vs-ml.5c20c169621fa539.webp)

Strojové učenie tento postup obracia – začínate s údajmi a známymi výstupmi a algoritmus strojového učenia sa učí z údajov. Potom môžete použiť tento natrénovaný algoritmus, ktorý sa nazýva *model strojového učenia* alebo *model*, a zadať mu nové údaje, z ktorých vytvorí nový výstup.

> 🎓 Proces, pri ktorom sa algoritmus strojového učenia učí z údajov, sa nazýva *trénovanie*. Vstupné údaje a známe výstupy sa nazývajú *tréningové údaje*.

Modelu by ste napríklad mohli poskytnúť milióny obrázkov nezrelých banánov ako vstupné tréningové údaje a nastaviť tréningový výstup na hodnotu `unripe`, a milióny obrázkov zrelých banánov ako tréningové údaje s výstupom nastaveným na hodnotu `ripe`. Algoritmus ML potom na základe týchto údajov vytvorí model. Následne modelu poskytnete nový obrázok banánu a on predpovie, či je banán na obrázku zrelý alebo nezrelý.

> 🎓 Výsledky modelov ML sa nazývajú *predikcie*

![Dva banány: pri jednom je predikcia 99,7 % zrelosti a 0,3 % nezrelosti, pri druhom 1,4 % zrelosti a 98,6 % nezrelosti](../../../../../translated_images/sk/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Modely ML neposkytujú binárnu odpoveď, ale pravdepodobnosti. Modelu možno napríklad poskytnúť obrázok banánu a model predpovie, že je `ripe` zrelý s pravdepodobnosťou 99,7 % a `unripe` nezrelý s pravdepodobnosťou 0,3 %. Váš kód potom vyberie najpravdepodobnejšiu predikciu a usúdi, že banán je zrelý.

Model ML používaný na rozpoznávanie takýchto obrázkov sa nazýva *klasifikátor obrázkov* – dostane obrázky označené štítkami a na základe týchto štítkov klasifikuje nové obrázky.

> 💁 Toto je zjednodušené vysvetlenie. Modely možno trénovať aj mnohými inými spôsobmi, ktoré si nevyžadujú označené výstupy, napríklad pomocou učenia bez učiteľa. Ak sa chcete o ML dozvedieť viac, pozrite si [ML for beginners, 24-lekčný kurz strojového učenia](https://aka.ms/ML-beginners).

## Tréning klasifikátora obrázkov

Na úspešné natrénovanie klasifikátora obrázkov potrebujete milióny obrázkov. Keď už máte klasifikátor natrénovaný na miliónoch alebo miliardách rôznorodých obrázkov, môžete ho znova použiť a dotrénovať pomocou malej skupiny obrázkov, aby ste dosiahli skvelé výsledky. Tento postup sa nazýva *transfer learning*.

> 🎓 Pri transfer learningu prenášate poznatky z existujúceho modelu ML do nového modelu, ktorý sa trénuje na nových údajoch.

Keď je klasifikátor obrázkov natrénovaný na širokú škálu obrázkov, dokáže výborne rozpoznávať tvary, farby a vzory. Transfer learning umožňuje modelu využiť to, čo sa už naučil pri rozpoznávaní častí obrázkov, a použiť tieto poznatky na rozpoznávanie nových obrázkov.

![Keď dokážete rozpoznávať tvary, môžete ich rôzne usporiadať a vytvoriť z nich loď alebo mačku](../../../../../translated_images/sk/shapes-to-images.1a309f0ea88dd66f.webp)

Môžete si to predstaviť ako detské knihy o tvaroch: keď už dokážete rozpoznať polkruh, obdĺžnik a trojuholník, podľa ich usporiadania rozpoznáte plachetnicu alebo mačku. Klasifikátor obrázkov dokáže rozpoznávať tvary a transfer learning ho naučí, aká kombinácia vytvára loď, mačku alebo zrelý banán.

K dispozícii je množstvo nástrojov, ktoré vám s tým pomôžu, vrátane cloudových služieb, pomocou ktorých môžete natrénovať model a potom ho používať prostredníctvom webových rozhraní API.

> 💁 Tréning týchto modelov si vyžaduje veľký výpočtový výkon, ktorý zvyčajne poskytujú grafické procesorové jednotky (GPU). Rovnaký špecializovaný hardvér, vďaka ktorému hry na konzole Xbox vyzerajú úžasne, možno použiť aj na trénovanie modelov strojového učenia. V cloude si môžete prenajať výkonné počítače s GPU a trénovať na nich tieto modely. K potrebnému výpočtovému výkonu tak získate prístup iba na taký čas, aký potrebujete.

## Custom Vision

Custom Vision je cloudový nástroj na trénovanie klasifikátorov obrázkov. Umožňuje natrénovať klasifikátor len pomocou malého počtu obrázkov. Obrázky môžete nahrať prostredníctvom webového portálu, webového rozhrania API alebo súpravy SDK a každému obrázku priradiť *značku* určujúcu jeho klasifikáciu. Potom model natrénujete a otestujete jeho výkonnosť. Keď budete s modelom spokojní, môžete zverejniť jeho verzie, ku ktorým možno pristupovať prostredníctvom webového rozhrania API alebo súpravy SDK.

![Logo Azure Custom Vision](../../../../../translated_images/sk/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Model Custom Vision môžete natrénovať už s 5 obrázkami pre každú klasifikáciu, no viac obrázkov je lepšie. Lepšie výsledky dosiahnete aspoň s 30 obrázkami.

Custom Vision je súčasťou súboru nástrojov AI od spoločnosti Microsoft s názvom Cognitive Services. Ide o nástroje AI, ktoré možno používať bez tréningu alebo po krátkom tréningu. Zahŕňajú rozpoznávanie a preklad reči, porozumenie jazyku a analýzu obrázkov. V Azure sú dostupné ako služby aj v bezplatnej úrovni.

> 💁 Bezplatná úroveň úplne postačuje na vytvorenie a natrénovanie modelu a jeho používanie pri vývoji. O obmedzeniach bezplatnej úrovne sa dočítate na stránke [Custom Vision Limits and quotas v dokumentácii Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Úloha – vytvorenie prostriedku Cognitive Services

Ak chcete používať Custom Vision, najprv musíte v Azure pomocou Azure CLI vytvoriť dva prostriedky Cognitive Services: jeden na trénovanie v Custom Vision a druhý na predpovedanie v Custom Vision.

1. Vytvorte skupinu prostriedkov pre tento projekt s názvom `fruit-quality-detector`

1. Nasledujúcim príkazom vytvorte bezplatný prostriedok na trénovanie v Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umiestnením, ktoré ste použili pri vytváraní skupiny prostriedkov.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Použite `S0` sku, ak už máte bezplatný účet pre niektorú zo služieb Cognitive Services.

1. Nasledujúcim príkazom vytvorte bezplatný prostriedok na predpovedanie v Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Nahraďte `<location>` umiestnením, ktoré ste použili pri vytváraní skupiny prostriedkov.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Úloha – vytvorenie projektu klasifikátora obrázkov

1. Otvorte portál Custom Vision na adrese [CustomVision.ai](https://customvision.ai)a prihláste sa pomocou konta Microsoft, ktoré používate pre svoje konto Azure.

1. Postupujte podľa časti [Vytvorenie nového projektu v sekcii Create a new Project v rýchlom úvode Build a classifier v dokumentácii Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) a vytvorte nový projekt Custom Vision. Používateľské rozhranie sa môže zmeniť; táto dokumentácia je vždy najaktuálnejším zdrojom informácií.

    Projekt pomenujte `fruit-quality-detector`.

    Pri vytváraní projektu nezabudnite použiť `fruit-quality-detector-training` prostriedok, ktorý ste vytvorili predtým. Vyberte typ projektu *Classification* , typ klasifikácie *Multiclass* a doménu *Food* .

    ![Nastavenia projektu Custom Vision s názvom fruit-quality-detector, bez popisu, s prostriedkom fruit-quality-detector-training, typom projektu classification, typom klasifikácie multi class a doménou food](../../../../../translated_images/sk/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Venujte chvíľu preskúmaniu používateľského rozhrania Custom Vision pre váš klasifikátor obrázkov.

### Úloha – natrénovanie projektu klasifikátora obrázkov

Na natrénovanie klasifikátora obrázkov budete potrebovať viacero obrázkov ovocia dobrej aj zlej kvality, ktoré označíte ako dobré a zlé, napríklad zrelý a prezretý banán.

> 💁 Tieto klasifikátory dokážu klasifikovať obrázky čohokoľvek. Ak nemáte poruke ovocie rôznej kvality, môžete použiť dva rôzne druhy ovocia alebo mačky a psy!

V ideálnom prípade by mal byť na každom obrázku iba plod a pozadie by malo byť rovnaké alebo veľmi rôznorodé. Dbajte na to, aby na pozadí nebolo nič, čo by súviselo s tým, či je ovocie zrelé alebo nezrelé.

> 💁 Je dôležité, aby pozadia ani predmety, ktoré nesúvisia s klasifikovaným objektom, neboli pre jednotlivé značky charakteristické. Inak môže klasifikátor rozhodovať len na základe pozadia. Jeden klasifikátor na rozpoznávanie rakoviny kože bol natrénovaný na normálnych aj rakovinových znamienkach, no pri všetkých rakovinových znamienkach boli priložené pravítka na meranie ich veľkosti. Ukázalo sa, že klasifikátor s takmer 100 % presnosťou rozpoznával na obrázkoch pravítka, nie rakovinové znamienka.

Klasifikátory obrázkov pracujú s veľmi nízkym rozlíšením. Napríklad Custom Vision dokáže spracovať tréningové a predikčné obrázky s rozlíšením až 10240x10240, ale model trénuje a spúšťa na obrázkoch s rozlíšením 227x227. Väčšie obrázky sa zmenšia na túto veľkosť, preto dbajte na to, aby klasifikovaný objekt zaberal veľkú časť obrázka. V opačnom prípade môže byť na menšom obrázku používanom klasifikátorom príliš malý.

1. Zhromaždite obrázky pre svoj klasifikátor. Na jeho natrénovanie budete potrebovať aspoň 5 obrázkov pre každú značku, no čím viac, tým lepšie. Budete tiež potrebovať niekoľko ďalších obrázkov na otestovanie klasifikátora. Všetky obrázky by mali zobrazovať tú istú vec, ale mali by byť navzájom odlišné. Napríklad:

    * Odfoťte 2 zrelé banány z niekoľkých rôznych uhlov, pričom každý z nich odfoťte aspoň 7-krát (5 na trénovanie, 2 na testovanie), ideálne však viac.

        ![Fotografie 2 rôznych banánov](../../../../../translated_images/sk/banana-training-images.530eb203346d73bc.webp)

    * Rovnaký postup zopakujte s 2 nezrelými banánmi

    Mali by ste mať aspoň 10 tréningových obrázkov, z toho aspoň 5 zrelých a 5 nezrelých banánov, a 4 testovacie obrázky, z toho 2 zrelé a 2 nezrelé. Obrázky by mali byť vo formáte png alebo jpeg a menšie ako 6 MB. Ak ich vytvoríte napríklad pomocou iPhonu, môžu mať vysoké rozlíšenie a byť vo formáte HEIC, preto ich bude treba skonvertovať a prípadne zmenšiť. Čím viac obrázkov, tým lepšie. Mali by ste mať približne rovnaký počet zrelých a nezrelých banánov.

    Ak nemáte zrelé aj nezrelé ovocie, môžete použiť rôzne druhy ovocia alebo ľubovoľné dva predmety, ktoré máte poruke. Niekoľko ukážkových obrázkov nájdete aj v priečinku [obrázkov](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) so zrelými a nezrelými banánmi, ktoré môžete použiť.

1. Postupujte podľa pokynov v časti [nahranie a označenie obrázkov v stručnom návode na vytvorenie klasifikátora v dokumentácii Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) a nahrajte tréningové obrázky. Zrelé ovocie označte ako `ripe`, nezrelé ovocie označte ako `unripe`.

    ![Dialógové okná nahrávania zobrazujúce nahrávanie fotografií zrelých a nezrelých banánov](../../../../../translated_images/sk/image-upload-bananas.0751639f3815e0ec.webp)

1. Postupujte podľa pokynov v časti [trénovanie klasifikátora v stručnom návode na vytvorenie klasifikátora v dokumentácii Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) a natrénujte klasifikátor obrázkov pomocou nahraných obrázkov.

    Zobrazí sa vám výber typu trénovania. Vyberte možnosť **Rýchle trénovanie**.

Klasifikátor sa potom začne trénovať. Dokončenie trénovania potrvá niekoľko minút.

> 🍌 Ak sa rozhodnete zjesť ovocie, kým sa klasifikátor trénuje, najprv sa uistite, že máte dosť obrázkov na testovanie!

## Otestovanie klasifikátora obrázkov

Po natrénovaní klasifikátora ho môžete otestovať pomocou nového obrázka, ktorý má klasifikovať.

### Úloha – otestujte klasifikátor obrázkov

1. Postupujte podľa pokynov v časti [testovanie modelu v dokumentácii Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) a otestujte klasifikátor obrázkov. Použite testovacie obrázky, ktoré ste vytvorili predtým, nie obrázky použité na trénovanie.

    ![Nezrelý banán klasifikovaný ako nezrelý s pravdepodobnosťou 98,9 % a ako zrelý s pravdepodobnosťou 1,1 %](../../../../../translated_images/sk/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Vyskúšajte všetky testovacie obrázky, ktoré máte k dispozícii, a sledujte pravdepodobnosti.

## Opätovné trénovanie klasifikátora obrázkov

Pri testovaní klasifikátora nemusia byť výsledky také, aké očakávate. Klasifikátory obrázkov využívajú strojové učenie na predpovedanie toho, čo sa na obrázku nachádza. Vychádzajú pritom z pravdepodobnosti, že určité vlastnosti obrázka zodpovedajú konkrétnej značke. Klasifikátor nerozumie tomu, čo je na obrázku – nevie, čo je banán, ani nerozumie tomu, čím sa banán líši od lode. Klasifikátor môžete vylepšiť opätovným natrénovaním pomocou obrázkov, ktoré nesprávne klasifikoval.

Vždy, keď vytvoríte predikciu pomocou možnosti rýchleho testovania, obrázok a výsledky sa uložia. Tieto obrázky môžete použiť na opätovné natrénovanie modelu.

### Úloha – znova natrénujte klasifikátor obrázkov

1. Postupujte podľa pokynov v časti [použitie predikovaného obrázka na trénovanie v dokumentácii Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) a znova natrénujte model, pričom každému obrázku priraďte správnu značku.

1. Po opätovnom natrénovaní model otestujte na nových obrázkoch.

---

## 🚀 Výzva

Čo myslíte, čo by sa stalo, keby ste použili obrázok jahody s modelom natrénovaným na banánoch, obrázok nafukovacieho banánu, človeka v banánovom kostýme alebo dokonca žltú kreslenú postavičku, napríklad niekoho zo Simpsonovcov?

Vyskúšajte to a pozrite sa na predikcie. Obrázky na vyskúšanie môžete nájsť pomocou [vyhľadávania obrázkov Bing](https://www.bing.com/images/trending).

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Zhrnutie a samostatné štúdium

* Pri trénovaní klasifikátora sa zobrazili hodnoty pre metriky *presnosť*, *úplnosť*, a *AP* ktoré hodnotia vytvorený model. Viac o týchto hodnotách sa dočítate v časti [vyhodnotenie klasifikátora v stručnom návode na vytvorenie klasifikátora v dokumentácii Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Prečítajte si, ako vylepšiť klasifikátor, v článku [ako vylepšiť model Custom Vision v dokumentácii Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Zadanie

[Natrénujte klasifikátor na rozpoznávanie viacerých druhov ovocia a zeleniny](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->