# Kontrola zásob zo zariadenia IoT

![Prehľad lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-20.0211df9551a8abb3.webp)

> Sketchnot vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Úvod

V predchádzajúcej lekcii ste sa dozvedeli o rôznych spôsoboch využitia detekcie objektov v maloobchode. Naučili ste sa tiež trénovať detektor objektov na rozpoznávanie zásob. V tejto lekcii sa dozviete, ako používať detektor objektov zo zariadenia IoT na počítanie zásob.

V tejto lekcii sa budeme venovať týmto témam:

* [Počítanie zásob](#stock-counting)
* [Volanie detektora objektov zo zariadenia IoT](#call-your-object-detector-from-your-iot-device)
* [Orámovacie rámčeky](#bounding-boxes)
* [Opätovné trénovanie modelu](#retrain-the-model)
* [Počítanie zásob](#count-stock)

> 🗑 Toto je posledná lekcia v tomto projekte, preto po jej dokončení a vypracovaní zadania nezabudnite odstrániť svoje cloudové služby. Na dokončenie zadania ich budete potrebovať, takže ho najprv vypracujte.
>
> V prípade potreby si pozrite [príručku na vyčistenie projektu](../../../clean-up.md) s pokynmi, ako to urobiť.

## Počítanie zásob

Detektory objektov možno použiť na kontrolu zásob – na ich spočítanie alebo overenie, či sa nachádzajú na správnom mieste. Zariadenia IoT s kamerami možno rozmiestniť po celom obchode na monitorovanie zásob, počnúc frekventovanými miestami, kde je dôležité dopĺňať tovar, napríklad v oblastiach s malým množstvom skladovaného tovaru s vysokou hodnotou.

Napríklad ak kamera sníma súpravu regálov, na ktoré sa zmestí 8 plechoviek paradajkového pretlaku, a detektor objektov zaznamená iba 7 plechoviek, jedna chýba a treba ju doplniť.

![7 plechoviek paradajkového pretlaku na polici, 4 v hornom rade, 3 na vrchu](../../../../../translated_images/sk/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Na obrázku vyššie detektor objektov zaznamenal 7 plechoviek paradajkového pretlaku na polici, na ktorú sa ich zmestí 8. Zariadenie IoT môže nielen odoslať upozornenie, že treba doplniť zásoby, ale môže dokonca uviesť aj polohu chýbajúcej položky. Je to dôležitý údaj, ak na dopĺňanie regálov používate roboty.

> 💁 V závislosti od obchodu a obľúbenosti položky by sa zásoby pravdepodobne nedopĺňali, ak by chýbala iba 1 plechovka. Museli by ste vytvoriť algoritmus, ktorý určí, kedy doplniť zásoby, na základe vášho tovaru, zákazníkov a ďalších kritérií.

✅ V akých ďalších situáciách by ste mohli skombinovať detekciu objektov a roboty?

Niekedy sa na regáloch môže nachádzať nesprávny tovar. Môže to byť dôsledok ľudskej chyby pri dopĺňaní alebo toho, že si zákazník nákup rozmyslel a položil tovar na prvé voľné miesto. Pri trvanlivom tovare, napríklad konzervách, je to nepríjemnosť. Ak ide o tovar podliehajúci skaze, napríklad mrazené alebo chladené potraviny, môže to znamenať, že výrobok už nemožno predávať, pretože nemusí byť možné zistiť, ako dlho bol mimo mrazničky.

Detekciu objektov možno použiť na rozpoznanie neočakávaných položiek a upozorniť človeka alebo robota, aby ich po zistení čo najskôr vrátil na správne miesto.

![Zatúlaná plechovka mladej kukurice na polici s paradajkovým pretlakom](../../../../../translated_images/sk/stock-rogue-corn.be1f3ada8c457854.webp)

Na obrázku vyššie je na polici vedľa paradajkového pretlaku položená plechovka mladej kukurice. Detektor objektov ju zaznamenal, takže zariadenie IoT môže upozorniť človeka alebo robota, aby plechovku vrátil na správne miesto.

## Volanie detektora objektov zo zariadenia IoT

Detektor objektov, ktorý ste natrénovali v predchádzajúcej lekcii, možno volať zo zariadenia IoT.

### Úloha – publikovanie iterácie detektora objektov

Iterácie sa publikujú na portáli Custom Vision.

1. Otvorte portál Custom Vision na stránke [CustomVision.ai](https://customvision.ai) a prihláste sa, ak ho ešte nemáte otvorený. Potom otvorte svoj `stock-detector` projekt.

1. Vyberte kartu **Výkon** z možností v hornej časti

1. Vyberte najnovšiu iteráciu zo zoznamu *Iterácie* na bočnom paneli

1. Vyberte tlačidlo **Publikovať** pre danú iteráciu

    ![Tlačidlo Publikovať](../../../../../translated_images/sk/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. V dialógovom okne *Publikovať model* nastavte položku *Prostriedok predikcie* na `stock-detector-prediction` prostriedok, ktorý ste vytvorili v predchádzajúcej lekcii. Ponechajte názov `Iteration2`a vyberte tlačidlo **Publikovať** .

1. Po publikovaní vyberte tlačidlo **Adresa URL predikcie** . Zobrazia sa podrobnosti rozhrania API predikcie, ktoré budete potrebovať na volanie modelu zo zariadenia IoT. Dolná časť je označená názvom *Ak máte súbor obrázka*, a práve tieto podrobnosti potrebujete. Skopírujte zobrazenú adresu URL, ktorá bude vyzerať približne takto:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Kde `<location>` bude umiestnenie, ktoré ste použili pri vytváraní prostriedku Custom Vision, a `<id>` bude dlhé ID zložené z písmen a číslic.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sk/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Pri publikovaní novej iterácie bude mať táto iterácia iný názov. Ako by ste podľa vás zmenili iteráciu, ktorú používa zariadenie IoT?

### Úloha – volanie detektora objektov zo zariadenia IoT

Podľa príslušného návodu nižšie použite detektor objektov zo svojho zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie](single-board-computer-object-detector.md)

## Orámovacie rámčeky

Pri použití detektora objektov získate nielen zistené objekty s ich značkami a pravdepodobnosťami, ale aj ich orámovacie rámčeky. Tie určujú, kde detektor objektov zaznamenal objekt s danou pravdepodobnosťou.

> 💁 Orámovací rámček je obdĺžnik, ktorý vymedzuje oblasť obsahujúcu zistený objekt, teda jeho hranice.

Výsledky predikcie na karte **Predikcie** v aplikácii Custom Vision zobrazujú orámovacie rámčeky vykreslené na obrázku, ktorý bol odoslaný na predikciu.

![4 plechovky paradajkového pretlaku na polici s predikciami 4 zistených objektov: 35,8 %, 33,5 %, 25,7 % a 16,6 %](../../../../../translated_images/sk/custom-vision-stock-prediction.942266ab1bcca341.webp)

Na obrázku vyššie boli zistené 4 plechovky paradajkového pretlaku. Vo výsledkoch je okolo každého zisteného objektu prekreslený červený štvorec, ktorý označuje orámovací rámček objektu na obrázku.

✅ Otvorte predikcie v aplikácii Custom Vision a prezrite si orámovacie rámčeky.

Orámovacie rámčeky sú definované 4 hodnotami – horným okrajom, ľavým okrajom, výškou a šírkou. Tieto hodnoty sú na stupnici od 0 do 1 a predstavujú polohu ako percento veľkosti obrázka. Počiatok (poloha 0,0) sa nachádza v ľavom hornom rohu obrázka, takže hodnota horného okraja udáva vzdialenosť od vrchu a spodný okraj rámčeka sa vypočíta ako horný okraj plus výška.

![Orámovací rámček okolo plechovky paradajkového pretlaku](../../../../../translated_images/sk/bounding-box.1420a7ea0d3d15f7.webp)

Obrázok vyššie má šírku 600 pixelov a výšku 800 pixelov. Orámovací rámček sa začína 320 pixelov od vrchu, takže súradnica horného okraja je 0,4 (800 × 0,4 = 320). Zľava sa orámovací rámček začína vo vzdialenosti 240 pixelov, takže súradnica ľavého okraja je 0,4 (600 × 0,4 = 240). Výška orámovacieho rámčeka je 240 pixelov, takže hodnota výšky je 0,3 (800 × 0,3 = 240). Šírka orámovacieho rámčeka je 120 pixelov, takže hodnota šírky je 0,2 (600 × 0,2 = 120).

| Súradnica | Hodnota |
| ---------- | ----: |
| Horný okraj        | 0.4   |
| Ľavý okraj       | 0.4   |
| Výška     | 0.3   |
| Šírka      | 0.2   |

Použitie percentuálnych hodnôt od 0 do 1 znamená, že bez ohľadu na veľkosť, na ktorú sa obrázok zmení, sa orámovací rámček začína vo vzdialenosti 0,4 od ľavého okraja aj od vrchu a jeho výška predstavuje 0,3 a šírka 0,2 rozmerov obrázka.

Orámovacie rámčeky môžete kombinovať s pravdepodobnosťami a vyhodnotiť tak presnosť detekcie. Detektor objektov môže napríklad zaznamenať viacero prekrývajúcich sa objektov, napríklad jednu plechovku vo vnútri druhej. Váš kód môže skontrolovať orámovacie rámčeky, zistiť, že to nie je možné, a ignorovať objekty, ktoré sa výrazne prekrývajú s inými objektmi.

![Dva prekrývajúce sa orámovacie rámčeky okolo plechovky paradajkového pretlaku](../../../../../translated_images/sk/overlap-object-detection.d431e03cae75072a.webp)

V príklade vyššie jeden orámovací rámček označil predikovanú plechovku paradajkového pretlaku s pravdepodobnosťou 78,3 %. Druhý rámček je o niečo menší a nachádza sa vo vnútri prvého, pričom jeho pravdepodobnosť je 64,3 %. Váš kód môže skontrolovať orámovacie rámčeky, zistiť, že sa úplne prekrývajú, a ignorovať nižšiu pravdepodobnosť, pretože jedna plechovka nemôže byť vo vnútri druhej.

✅ Napadá vám situácia, v ktorej je správne zistiť jeden objekt vo vnútri druhého?

## Opätovné trénovanie modelu

Podobne ako pri klasifikátore obrázkov môžete model znova natrénovať pomocou údajov zachytených zariadením IoT. Použitím týchto údajov z reálneho sveta zaistíte, že model bude pri používaní zo zariadenia IoT fungovať správne.

Na rozdiel od klasifikátora obrázkov nemôžete obrázok jednoducho označiť. Namiesto toho musíte skontrolovať každý orámovací rámček zistený modelom. Ak rámček obklopuje nesprávny objekt, treba ho odstrániť; ak sa nachádza na nesprávnom mieste, treba ho upraviť.

### Úloha – opätovné natrénovanie modelu

1. Uistite sa, že ste pomocou zariadenia IoT zachytili rôzne obrázky.

1. Na karte **Predikcie** vyberte obrázok. Uvidíte červené rámčeky označujúce orámovacie rámčeky zistených objektov.

1. Postupne skontrolujte každý orámovací rámček. Najprv ho vyberte a zobrazí sa kontextové okno so značkou. V prípade potreby upravte veľkosť pomocou úchytov v rohoch rámčeka. Ak je značka nesprávna, odstráňte ju pomocou tlačidla **X** a pridajte správnu značku. Ak orámovací rámček neobsahuje objekt, odstráňte ho tlačidlom koša.

1. Po dokončení zavrite editor a obrázok sa presunie z karty **Predikcie** na kartu **Tréningové obrázky** . Opakujte postup pre všetky predikcie.

1. Pomocou tlačidla **Trénovať** znova natrénujte model. Po dokončení tréningu publikujte iteráciu a aktualizujte zariadenie IoT tak, aby používalo adresu URL novej iterácie.

1. Znova nasaďte svoj kód a otestujte zariadenie IoT.

## Počítanie zásob

Kombináciou počtu zistených objektov a orámovacích rámčekov môžete spočítať zásoby na polici.

### Úloha – počítanie zásob

Podľa príslušného návodu nižšie spočítajte zásoby pomocou výsledkov detektora objektov zo zariadenia IoT:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie](single-board-computer-count-stock.md)

---

## 🚀 Výzva

Dokážete zistiť nesprávne umiestnený tovar? Natrénujte model na viacerých objektoch a potom aktualizujte aplikáciu tak, aby vás upozornila na zistenie nesprávneho tovaru.

Môžete zájsť ešte ďalej a zisťovať vedľa seba uložené zásoby na tej istej polici a pomocou vymedzenia hraníc orámovacích rámčekov zistiť, či niečo nebolo položené na nesprávne miesto.

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Opakovanie a samoštúdium

* Ďalšie informácie o návrhu komplexného systému detekcie zásob nájdete v príručke k vzoru [detekcie vypredaných zásob na okraji siete v dokumentácii Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Ďalšie spôsoby vytvárania komplexných maloobchodných riešení kombinujúcich rôzne služby IoT a cloudu spoznáte vo videu [Zákulisie maloobchodného riešenia – praktická ukážka! na YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Zadanie

[Použite svoj detektor objektov na okraji siete](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->