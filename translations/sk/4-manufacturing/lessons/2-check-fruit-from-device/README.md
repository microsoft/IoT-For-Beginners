# Kontrola kvality ovocia zo zariadenia IoT

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-16.215daf18b00631fb.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Úvod

V predchádzajúcej lekcii ste sa naučili o klasifikátoroch obrázkov a o tom, ako ich trénovať na rozpoznávanie dobrého a pokazeného ovocia. Ak chcete tento klasifikátor obrázkov použiť v aplikácii IoT, musíte vedieť nasnímať obrázok pomocou nejakého fotoaparátu a odoslať ho do cloudu na klasifikáciu.

V tejto lekcii sa dozviete o snímačoch kamery a o tom, ako ich používať so zariadením IoT na snímanie obrázkov. Naučíte sa tiež, ako zo zariadenia IoT zavolať klasifikátor obrázkov.

V tejto lekcii sa budeme venovať týmto témam:

* [Snímače kamery](#camera-sensors)
* [Snímanie obrázka pomocou zariadenia IoT](#capture-an-image-using-an-iot-device)
* [Publikovanie klasifikátora obrázkov](#publish-your-image-classifier)
* [Klasifikácia obrázkov zo zariadenia IoT](#classify-images-from-your-iot-device)
* [Vylepšenie modelu](#Improve-the-model)

## Snímače kamery

Snímače kamery sú, ako už názov napovedá, kamery, ktoré môžete pripojiť k zariadeniu IoT. Dokážu snímať statické obrázky alebo zaznamenávať streamované video. Niektoré vracajú nespracované obrazové údaje, iné ich komprimujú do obrazového súboru, napríklad JPEG alebo PNG. Kamery, ktoré fungujú so zariadeniami IoT, sú zvyčajne oveľa menšie a majú nižšie rozlíšenie, než na aké ste zvyknutí, môžete však získať aj kamery s vysokým rozlíšením, ktoré sa vyrovnajú špičkovým telefónom. K dispozícii sú rôzne vymeniteľné objektívy, zostavy s viacerými kamerami, infračervené termokamery aj UV kamery.

![Svetlo zo scény prechádza objektívom a zaostruje sa na snímač CMOS](../../../../../translated_images/sk/cmos-sensor.75f9cd74decb1371.webp)

Väčšina snímačov kamery používa obrazové snímače, v ktorých je každý pixel fotodiódou. Objektív zaostruje obraz na obrazový snímač a tisíce alebo milióny fotodiód zisťujú svetlo dopadajúce na každú z nich a zaznamenávajú ho ako pixelové údaje.

> 💁 Objektívy prevracajú obraz a snímač kamery ho potom otočí späť do správnej polohy. Rovnako je to aj s vašimi očami – obraz sa na zadnej strane oka zaznamenáva hore nohami a mozog ho upraví.

> 🎓 Obrazový snímač sa nazýva snímač s aktívnymi pixelmi (APS), pričom najobľúbenejším typom APS je snímač CMOS, teda polovodičový snímač s komplementárnou štruktúrou kov-oxid. Možno ste už počuli, že sa snímače kamier označujú ako snímače CMOS.

Snímače kamery sú digitálne snímače, ktoré odosielajú obrazové údaje v digitálnej podobe, zvyčajne pomocou knižnice zabezpečujúcej komunikáciu. Kamery sa pripájajú pomocou protokolov, ako je SPI, aby mohli odosielať veľké množstvá údajov – obrázky sú podstatne väčšie než jednotlivé číselné hodnoty zo snímača, napríklad teplotného snímača.

✅ Aké obmedzenia týkajúce sa veľkosti obrázkov platia pre zariadenia IoT? Zamyslite sa najmä nad obmedzeniami hardvéru mikrokontroléra.

## Snímanie obrázka pomocou zariadenia IoT

Zariadenie IoT môžete použiť na nasnímanie obrázka, ktorý sa následne klasifikuje.

### Úloha – nasnímajte obrázok pomocou zariadenia IoT

Podľa príslušného návodu nasnímajte obrázok pomocou zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Jednodoskový počítač – Raspberry Pi](pi-camera.md)
* [Jednodoskový počítač – virtuálne zariadenie](virtual-device-camera.md)

## Publikovanie klasifikátora obrázkov

V predchádzajúcej lekcii ste natrénovali klasifikátor obrázkov. Skôr než ho budete môcť použiť zo zariadenia IoT, musíte model publikovať.

### Iterácie modelu

Keď ste v predchádzajúcej lekcii trénovali model, možno ste si všimli, že na karte **Výkon** sa na bočnej strane zobrazujú iterácie. Pri prvom trénovaní modelu ste videli *Iteráciu 1* v tréningových údajoch. Keď ste model vylepšili pomocou obrázkov predikcií, videli ste *Iteráciu 2* v tréningových údajoch.

Pri každom natrénovaní modelu získate novú iteráciu. Takto môžete sledovať rôzne verzie modelu natrénované na rôznych množinách údajov. Keď použijete funkciu **Rýchly test**, , môžete v rozbaľovacom zozname vybrať iteráciu a porovnať výsledky viacerých iterácií.

Keď ste s iteráciou spokojní, môžete ju publikovať, aby ju mohli používať externé aplikácie. Takto môžete mať publikovanú verziu, ktorú používajú vaše zariadenia, a zároveň pracovať na novej verzii prostredníctvom viacerých iterácií. Keď budete s novou verziou spokojní, môžete ju publikovať.

### Úloha – publikujte iteráciu

Iterácie sa publikujú na portáli Custom Vision.

1. Otvorte portál Custom Vision na stránke [CustomVision.ai](https://customvision.ai) a prihláste sa, ak ešte nie ste prihlásení. Potom otvorte svoj `fruit-quality-detector` projekt.

1. V možnostiach v hornej časti vyberte kartu **Výkon** v hornej časti

1. V zozname na bočnej strane vyberte najnovšiu iteráciu *Iterácie* na bočnej strane

1. Pri danej iterácii vyberte tlačidlo **Publikovať** pre iteráciu

    ![Tlačidlo Publikovať](../../../../../translated_images/sk/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. V dialógovom okne *Publikovanie modelu* nastavte položku *Prostriedok predikcie* na `fruit-quality-detector-prediction` prostriedok, ktorý ste vytvorili v predchádzajúcej lekcii. Názov ponechajte nezmenený `Iteration2`a vyberte tlačidlo **Publikovať** .

1. Po publikovaní vyberte tlačidlo **Adresa URL predikcie** . Zobrazia sa podrobnosti o rozhraní API predikcie, ktoré budete potrebovať na volanie modelu zo zariadenia IoT. Spodná časť je označená *Ak máte obrazový súbor*, a obsahuje práve tie podrobnosti, ktoré potrebujete. Skopírujte zobrazenú adresu URL, ktorá bude vyzerať približne takto:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Kde `<location>` bude umiestnenie, ktoré ste použili pri vytváraní prostriedku Custom Vision, a `<id>` bude dlhé ID zložené z písmen a číslic.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sk/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Po publikovaní novej iterácie bude mať iný názov. Ako by ste podľa vás zmenili iteráciu používanú zariadením IoT?

## Klasifikácia obrázkov zo zariadenia IoT

Tieto podrobnosti pripojenia teraz môžete použiť na volanie klasifikátora obrázkov zo zariadenia IoT.

### Úloha – klasifikujte obrázky zo zariadenia IoT

Podľa príslušného návodu klasifikujte obrázky pomocou zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-classify-image.md)

## Vylepšenie modelu

Možno zistíte, že výsledky získané pomocou kamery pripojenej k zariadeniu IoT nezodpovedajú vašim očakávaniam. Predikcie nie sú vždy také presné ako pri obrázkoch nahraných z počítača. Dôvodom je, že model bol natrénovaný na iných údajoch, než aké sa používajú pri predikciách.

Ak chcete dosiahnuť čo najlepšie výsledky klasifikátora obrázkov, mali by ste model trénovať na obrázkoch, ktoré sa čo najviac podobajú tým, ktoré sa používajú pri predikciách. Ak ste na snímanie tréningových obrázkov použili napríklad fotoaparát v telefóne, kvalita, ostrosť a farby obrázkov sa budú líšiť od záberov kamery pripojenej k zariadeniu IoT.

![Dve fotografie banánu: jedna s nízkym rozlíšením a slabým osvetlením zo zariadenia IoT a druhá s vysokým rozlíšením a dobrým osvetlením z telefónu](../../../../../translated_images/sk/banana-picture-compare.174df164dc326a42.webp)

Na obrázku vyššie bola fotografia banánu vľavo nasnímaná kamerou Raspberry Pi Camera a fotografia vpravo zachytáva ten istý banán na tom istom mieste, ale bola nasnímaná telefónom iPhone. Rozdiel v kvalite je výrazný – fotografia z iPhonu je ostrejšia, má jasnejšie farby a vyšší kontrast.

✅ Čo iné môže spôsobiť nesprávne predikcie pri obrázkoch nasnímaných zariadením IoT? Zamyslite sa nad prostredím, v ktorom sa zariadenie IoT môže používať, a nad faktormi, ktoré môžu ovplyvniť snímaný obrázok.

Model môžete vylepšiť opätovným natrénovaním pomocou obrázkov nasnímaných zariadením IoT.

### Úloha – vylepšite model

1. Pomocou zariadenia IoT klasifikujte viacero obrázkov zrelého aj nezrelého ovocia.

1. Na portáli Custom Vision natrénujte model znova pomocou obrázkov na karte *Predikcie* .

    > ⚠️ V prípade potreby si pozrite [pokyny na opätovné natrénovanie klasifikátora v lekcii 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Ak sa vaše obrázky výrazne líšia od pôvodných tréningových obrázkov, môžete ich všetky odstrániť tak, že ich vyberiete na karte *Tréningové obrázky* a kliknete na tlačidlo **Odstrániť** . Ak chcete vybrať obrázok, presuňte naň kurzor a zobrazí sa značka začiarknutia. Kliknutím na túto značku obrázok vyberiete alebo zrušíte jeho výber.

1. Pomocou vyššie uvedených krokov natrénujte novú iteráciu modelu a publikujte ju.

1. Aktualizujte adresu URL koncového bodu vo svojom kóde a aplikáciu spustite znova.

1. Tieto kroky opakujte, kým nebudete s výsledkami predikcií spokojní.

---

## 🚀 Výzva

Ako veľmi ovplyvňuje predikcie rozlíšenie obrázka alebo osvetlenie?

Skúste v kóde zariadenia zmeniť rozlíšenie obrázkov a zistite, či sa zmení ich kvalita. Skúste tiež zmeniť osvetlenie.

Ak by ste vytvárali zariadenie určené na predaj farmám alebo továrňam, ako by ste zabezpečili, aby vždy poskytovalo konzistentné výsledky?

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Opakovanie a samoštúdium

Vlastný model Custom Vision ste natrénovali pomocou portálu. To si vyžaduje dostupné obrázky – v reálnom svete však možno nebudete mať k dispozícii tréningové údaje, ktoré zodpovedajú záberom kamery vo vašom zariadení. Tento problém môžete obísť tak, že budete model trénovať priamo zo zariadenia pomocou tréningového rozhrania API a použijete obrázky nasnímané zariadením IoT.

* Prečítajte si o tréningovom rozhraní API v príručke [stručný úvod do používania súpravy SDK Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Zadanie

[Reagovanie na výsledky klasifikácie](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->