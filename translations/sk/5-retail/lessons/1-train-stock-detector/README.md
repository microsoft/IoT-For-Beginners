# Natrénujte detektor objektov

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-19.cf6973cecadf080c.webp)

> Sketchnot vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

Toto video poskytuje prehľad detekcie objektov pomocou služby Azure Custom Vision, ktorej sa budeme venovať v tejto lekcii.

[![Custom Vision 2 – Jednoduchá detekcia objektov | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Úvod

V predchádzajúcom projekte ste pomocou umelej inteligencie natrénovali klasifikátor obrázkov – model, ktorý dokáže určiť, či obrázok obsahuje niečo, napríklad zrelé alebo nezrelé ovocie. Ďalším typom modelu umelej inteligencie, ktorý možno použiť s obrázkami, je detektor objektov. Tieto modely neklasifikujú obrázok podľa značiek. Namiesto toho sa trénujú na rozpoznávanie objektov a dokážu ich nájsť na obrázkoch. Nielenže zistia, že sa objekt na obrázku nachádza, ale určia aj jeho polohu. Vďaka tomu môžete počítať objekty na obrázkoch.

V tejto lekcii sa dozviete o detekcii objektov vrátane toho, ako ju možno využiť v maloobchode. Naučíte sa tiež natrénovať detektor objektov v cloude.

V tejto lekcii sa budeme venovať týmto témam:

* [Detekcia objektov](#object-detection)
* [Využitie detekcie objektov v maloobchode](#use-object-detection-in-retail)
* [Trénovanie detektora objektov](#train-an-object-detector)
* [Testovanie detektora objektov](#test-your-object-detector)
* [Opätovné trénovanie detektora objektov](#retrain-your-object-detector)

## Detekcia objektov

Detekcia objektov zahŕňa vyhľadávanie objektov na obrázkoch pomocou umelej inteligencie. Na rozdiel od klasifikátora obrázkov, ktorý ste natrénovali v predchádzajúcom projekte, detekcia objektov nepredpovedá najvhodnejšiu značku pre celý obrázok, ale hľadá na ňom jeden alebo viac objektov.

### Detekcia objektov a klasifikácia obrázkov

Klasifikácia obrázkov spočíva v klasifikovaní obrázka ako celku – určuje, s akou pravdepodobnosťou celý obrázok zodpovedá jednotlivým značkám. Získate pravdepodobnosti pre každú značku použitú pri trénovaní modelu.

![Klasifikácia obrázkov kešu orieškov a paradajkového pretlaku](../../../../../translated_images/sk/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Vo vyššie uvedenom príklade sú dva obrázky klasifikované pomocou modelu natrénovaného na rozlišovanie balení kešu orieškov a konzerv paradajkového pretlaku. Na prvom obrázku je balenie kešu orieškov a klasifikátor obrázkov preň vrátil dva výsledky:

| Značka            | Pravdepodobnosť |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Na druhom obrázku je konzerva paradajkového pretlaku a výsledky sú:

| Značka            | Pravdepodobnosť |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Tieto hodnoty by ste mohli použiť spolu s prahovou hodnotou v percentách na určenie toho, čo sa nachádza na obrázku. Čo ak by však obrázok obsahoval viacero konzerv paradajkového pretlaku alebo kešu oriešky aj paradajkový pretlak? Výsledky by vám pravdepodobne neposkytli to, čo potrebujete. V takom prípade prichádza na rad detekcia objektov.

Detekcia objektov spočíva v trénovaní modelu na rozpoznávanie objektov. Namiesto toho, aby ste mu poskytli obrázky obsahujúce objekt a každému priradili jednu alebo druhú značku, vyznačíte časť obrázka, ktorá obsahuje konkrétny objekt, a priradíte jej značku. Na jednom obrázku môžete označiť jeden alebo viacero objektov. Model sa tak naučí, ako vyzerá samotný objekt, a nielen to, ako vyzerajú obrázky, na ktorých sa tento objekt nachádza.

Keď potom pomocou modelu predpovedáte obsah obrázkov, namiesto zoznamu značiek a percent získate zoznam detegovaných objektov s ich ohraničujúcimi rámčekmi a pravdepodobnosťou, že objekt zodpovedá priradenej značke.

> 🎓 *Ohraničujúce rámčeky* sú rámčeky okolo objektu.

![Detekcia objektov – kešu oriešky a paradajkový pretlak](../../../../../translated_images/sk/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Na obrázku vyššie je balenie kešu orieškov a tri konzervy paradajkového pretlaku. Detektor objektov rozpoznal kešu oriešky a vrátil ohraničujúci rámček, ktorý ich obsahuje, spolu s percentuálnou pravdepodobnosťou, že rámček obsahuje daný objekt – v tomto prípade 97,6 %. Detektor objektov rozpoznal aj tri konzervy paradajkového pretlaku a poskytol tri samostatné ohraničujúce rámčeky, po jednom pre každú detegovanú konzervu. Pri každom z nich uviedol percentuálnu pravdepodobnosť, že rámček obsahuje konzervu paradajkového pretlaku.

✅ Zamyslite sa nad rôznymi situáciami, v ktorých by ste chceli použiť modely umelej inteligencie pracujúce s obrázkami. Ktoré by vyžadovali klasifikáciu a ktoré detekciu objektov?

### Ako funguje detekcia objektov

Detekcia objektov využíva zložité modely strojového učenia. Tieto modely rozdelia obrázok na viacero buniek a potom kontrolujú, či sa stred ohraničujúceho rámčeka zhoduje so stredom obrázka zodpovedajúceho niektorému z obrázkov použitých na trénovanie modelu. Môžete si to predstaviť ako spúšťanie klasifikátora obrázkov na rôznych častiach obrázka s cieľom nájsť zhody.

> 💁 Ide o výrazné zjednodušenie. Existuje mnoho techník detekcie objektov a viac sa o nich dočítate na stránke [Detekcia objektov na Wikipédii](https://wikipedia.org/wiki/Object_detection).

Existuje viacero rôznych modelov, ktoré dokážu detegovať objekty. Jedným z mimoriadne známych modelov je [YOLO (You Only Look Once)](https://pjreddie.com/darknet/yolo/), ktorý je neuveriteľne rýchly a dokáže detegovať 20 rôznych tried objektov, napríklad ľudí, psov, fliaš a áut.

✅ Prečítajte si o modeli YOLO na stránke [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Modely na detekciu objektov možno opätovne natrénovať pomocou prenosového učenia na detekciu vlastných objektov.

## Využitie detekcie objektov v maloobchode

Detekcia objektov má v maloobchode mnoho využití. Medzi ne patria:

* **Kontrola a počítanie zásob** – rozpoznávanie nízkeho stavu zásob na regáloch. Ak sú zásoby príliš nízke, možno upozorniť zamestnancov alebo roboty, aby regály doplnili.
* **detekcia rúšok** – v obchodoch, kde sa počas udalostí ohrozujúcich verejné zdravie vyžaduje nosenie rúšok, dokáže detekcia objektov rozpoznávať ľudí s rúškami aj bez nich.
* **Automatizované účtovanie** – detekcia položiek odoberaných z regálov v automatizovaných obchodoch a správne účtovanie zákazníkom.
* **Detekcia nebezpečenstiev** – rozpoznávanie rozbitých predmetov na podlahe alebo rozliatych tekutín a upozorňovanie upratovacích tímov.

✅ Preskúmajte túto tému: Aké ďalšie možnosti využitia detekcie objektov existujú v maloobchode?

## Trénovanie detektora objektov

Detektor objektov môžete natrénovať pomocou služby Custom Vision podobným spôsobom, ako ste trénovali klasifikátor obrázkov.

### Úloha – vytvorte detektor objektov

1. Vytvorte pre tento projekt skupinu prostriedkov s názvom `stock-detector`

1. Vytvorte bezplatný tréningový prostriedok Custom Vision a bezplatný predikčný prostriedok Custom Vision v skupine prostriedkov `stock-detector` Pomenujte ich `stock-detector-training` a `stock-detector-prediction`.

    > 💁 Môžete mať iba jeden bezplatný tréningový a predikčný prostriedok, preto nezabudnite odstrániť prostriedky z predchádzajúcich lekcií.

    > ⚠️ V prípade potreby si môžete pozrieť [pokyny na vytvorenie tréningových a predikčných prostriedkov z projektu 4, lekcie 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Otvorte portál Custom Vision na stránke [CustomVision.ai](https://customvision.ai)a prihláste sa pomocou konta Microsoft, ktoré ste použili pre svoje konto Azure.

1. Postupujte podľa časti [Vytvorenie nového projektu v stručnom návode na vytvorenie detektora objektov v dokumentácii Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) a vytvorte nový projekt Custom Vision. Používateľské rozhranie sa môže zmeniť a táto dokumentácia je vždy najaktuálnejším zdrojom informácií.

    Projekt pomenujte `stock-detector`.

    Pri vytváraní projektu nezabudnite použiť prostriedok `stock-detector-training` ktorý ste vytvorili predtým. Vyberte typ projektu *Detekcia objektov* a doménu *Produkty na regáloch* .

    ![Nastavenia projektu Custom Vision s názvom fruit-quality-detector, bez popisu, s prostriedkom fruit-quality-detector-training, s typom projektu klasifikácia, typom klasifikácie multi class a doménou food](../../../../../translated_images/sk/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Doména produktov na regáloch je určená špeciálne na detekciu zásob na predajných regáloch. Viac o rôznych doménach sa dočítate v dokumentácii [Výber domény v dokumentácii Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Nájdite si chvíľu na preskúmanie používateľského rozhrania Custom Vision pre svoj detektor objektov.

### Úloha – natrénujte detektor objektov

Na natrénovanie modelu budete potrebovať súbor obrázkov obsahujúcich objekty, ktoré chcete detegovať.

1. Zhromaždite obrázky obsahujúce objekt, ktorý chcete detegovať. Pre každý objekt budete potrebovať aspoň 15 obrázkov z rôznych uhlov a pri rôznych svetelných podmienkach, no čím viac, tým lepšie. Tento detektor objektov používa doménu *Produkty na regáloch* preto objekty skúste naaranžovať tak, akoby boli na regáli v obchode. Budete potrebovať aj niekoľko obrázkov na testovanie modelu. Ak detegujete viac než jeden objekt, niektoré testovacie obrázky by mali obsahovať všetky objekty.

    > 💁 Obrázky s viacerými rôznymi objektmi sa započítavajú do minimálneho počtu 15 obrázkov pre každý objekt na obrázku.

    Obrázky musia byť vo formáte png alebo jpeg a menšie ako 6 MB. Ak ich napríklad vytvoríte pomocou iPhonu, môžu to byť obrázky HEIC s vysokým rozlíšením, ktoré bude potrebné previesť a prípadne zmenšiť. Čím viac obrázkov, tým lepšie. Mali by ste mať podobný počet zrelých a nezrelých plodov.

    Model je určený pre produkty na regáloch, preto sa pokúste odfotiť objekty na regáloch.

    Niekoľko ukážkových obrázkov môžete nájsť v priečinku [images](../../../../../5-retail/lessons/1-train-stock-detector/images) s kešu orieškami a paradajkovým pretlakom, ktoré môžete použiť.

1. Postupujte podľa časti [Nahrávanie a označovanie obrázkov v stručnom návode na vytvorenie detektora objektov v dokumentácii Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) a nahrajte tréningové obrázky. Vytvorte vhodné značky podľa typov objektov, ktoré chcete detegovať.

    ![Dialógové okná nahrávania zobrazujúce nahrávanie obrázkov zrelých a nezrelých banánov](../../../../../translated_images/sk/image-upload-object-detector.77c7892c3093cb59.webp)

    Pri kreslení ohraničujúcich rámčekov okolo objektov ich umiestnite tesne okolo objektu. Obkreslenie všetkých obrázkov môže chvíľu trvať, no nástroj dokáže navrhnúť ohraničujúce rámčeky, čím prácu urýchli.

    ![Označovanie paradajkového pretlaku](../../../../../translated_images/sk/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Ak máte pre každý objekt viac než 15 obrázkov, môžete model natrénovať po nahratí 15 obrázkov a potom použiť funkciu **Navrhované značky** Táto funkcia použije natrénovaný model na detekciu objektov na neoznačenom obrázku. Potom môžete detegované objekty potvrdiť alebo zamietnuť a ohraničujúce rámčeky nakresliť znova. Ušetrí vám to *veľa* času.

1. Postupujte podľa časti [Trénovanie detektora v stručnom návode na vytvorenie detektora objektov v dokumentácii Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) a natrénujte detektor objektov pomocou označených obrázkov.

    Zobrazí sa vám výber typu trénovania. Vyberte možnosť **Rýchle trénovanie**.

Detektor objektov sa následne začne trénovať. Dokončenie trénovania potrvá niekoľko minút.

## Testovanie detektora objektov

Po natrénovaní detektora objektov ho môžete otestovať tak, že mu poskytnete nové obrázky, na ktorých má detegovať objekty.

### Úloha – otestujte detektor objektov

1. Pomocou tlačidla **Rýchly test** nahrajte testovacie obrázky a overte, či sa objekty detegujú. Použite testovacie obrázky, ktoré ste vytvorili predtým, nie obrázky použité na trénovanie.

    ![Detegované 3 konzervy paradajkového pretlaku s pravdepodobnosťami 38 %, 35,5 % a 34,6 %](../../../../../translated_images/sk/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Vyskúšajte všetky testovacie obrázky, ku ktorým máte prístup, a sledujte pravdepodobnosti.

## Opätovné trénovanie detektora objektov

Pri testovaní detektora objektov nemusia byť výsledky také, aké očakávate, podobne ako pri klasifikátoroch obrázkov v predchádzajúcom projekte. Detektor objektov môžete zlepšiť opätovným trénovaním pomocou obrázkov, ktoré nesprávne vyhodnotil.

Pri každej predikcii pomocou možnosti rýchleho testu sa obrázok aj výsledky uložia. Tieto obrázky môžete použiť na opätovné trénovanie modelu.

1. Použite kartu **Predikcie** a nájdite obrázky, ktoré ste použili na testovanie

1. Potvrďte správne detekcie, odstráňte nesprávne a pridajte všetky chýbajúce objekty.

1. Znova natrénujte a otestujte model.

---

## 🚀 Výzva

Čo by sa stalo, keby ste použili detektor objektov na podobne vyzerajúce položky, napríklad konzervy paradajkového pretlaku a krájaných paradajok tej istej značky?

Ak máte podobne vyzerajúce položky, vyskúšajte to tak, že do detektora objektov pridáte ich obrázky.

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Opakovanie a samoštúdium

* Pri trénovaní detektora objektov ste videli hodnoty *Presnosť*, *Úplnosť*, a *mAP* ktoré hodnotia vytvorený model. Prečítajte si o význame týchto hodnôt v časti [Vyhodnotenie detektora v stručnom návode na vytvorenie detektora objektov v dokumentácii Microsoftu](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Viac o detekcii objektov sa dočítate na stránke [Detekcia objektov na Wikipédii](https://wikipedia.org/wiki/Object_detection)

## Zadanie

[Porovnanie domén](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->