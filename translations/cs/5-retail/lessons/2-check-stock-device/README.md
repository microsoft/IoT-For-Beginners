# Kontrola zásob ze zařízení IoT

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-20.0211df9551a8abb3.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte jeho větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Úvod

V předchozí lekci jste se seznámili s různými způsoby využití detekce objektů v maloobchodě. Naučili jste se také trénovat detektor objektů k rozpoznávání zásob. V této lekci se dozvíte, jak používat detektor objektů ze zařízení IoT ke sčítání zásob.

V této lekci se budeme věnovat těmto tématům:

* [Počítání zásob](#stock-counting)
* [Volání detektoru objektů ze zařízení IoT](#call-your-object-detector-from-your-iot-device)
* [Ohraničující rámečky](#bounding-boxes)
* [Opětovné trénování modelu](#retrain-the-model)
* [Počítání zásob](#count-stock)

> 🗑 Toto je poslední lekce tohoto projektu, takže po jejím dokončení a odevzdání úkolu nezapomeňte vyčistit své cloudové služby. Tyto služby budete k dokončení úkolu potřebovat, proto jej nejprve dokončete.
>
> V případě potřeby postupujte podle [příručky k vyčištění projektu](../../../clean-up.md) .

## Počítání zásob

Detektory objektů lze použít ke kontrole zásob, ať už k jejich počítání, nebo k ověření, že jsou na správném místě. Zařízení IoT s kamerami lze rozmístit po celé prodejně a sledovat zásoby. Začít můžete na místech, kde je důležité doplňovat zboží, například v odděleních, kde se skladují malé počty drahých položek.

Pokud například kamera snímá sadu polic, na kterou se vejde 8 plechovek rajčatového protlaku, a detektor objektů rozpozná jen 7 plechovek, jedna chybí a je potřeba ji doplnit.

![7 plechovek rajčatového protlaku na polici, 4 v horní řadě, 3 nahoře](../../../../../translated_images/cs/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Na obrázku výše detektor objektů rozpoznal 7 plechovek rajčatového protlaku na polici, na kterou se vejde 8 plechovek. Zařízení IoT může nejen odeslat oznámení o nutnosti doplnit zásoby, ale také určit, kde chybějící položka je. To je důležitá informace, pokud k doplňování polic používáte roboty.

> 💁 V závislosti na prodejně a oblíbenosti dané položky by se zásoby pravděpodobně nedoplňovaly, kdyby chyběla jen 1 plechovka. Budete muset vytvořit algoritmus, který určí, kdy zásoby doplnit, a zohlední přitom vaše zboží, zákazníky i další kritéria.

✅ V jakých dalších situacích byste mohli zkombinovat detekci objektů a roboty?

Někdy se na policích může objevit nesprávné zboží. Může jít o lidskou chybu při doplňování zásob nebo o to, že si zákazník nákup rozmyslel a vrátil zboží na první volné místo. U trvanlivých položek, například konzerv, je to nepříjemnost. Pokud jde o zboží podléhající rychlé zkáze, například zmrazené nebo chlazené potraviny, může to znamenat, že produkt už nelze prodávat, protože nemusí být možné zjistit, jak dlouho byl mimo mrazák.

Detekci objektů lze použít k rozpoznání neočekávaných položek a upozornit člověka nebo robota, aby je po rozpoznání co nejdříve vrátil na správné místo.

![Zatoulaná plechovka baby kukuřice na polici s rajčatovým protlakem](../../../../../translated_images/cs/stock-rogue-corn.be1f3ada8c457854.webp)

Na obrázku výše byla na polici vedle rajčatového protlaku umístěna plechovka baby kukuřice. Detektor objektů ji rozpoznal, takže zařízení IoT může upozornit člověka nebo robota, aby plechovku vrátil na správné místo.

## Volání detektoru objektů ze zařízení IoT

Detektor objektů, který jste natrénovali v předchozí lekci, můžete volat ze svého zařízení IoT.

### Úkol – publikování iterace detektoru objektů

Iterace se publikují na portálu Custom Vision.

1. Otevřete portál Custom Vision na adrese [CustomVision.ai](https://customvision.ai) a přihlaste se, pokud už není otevřený. Poté otevřete svůj `stock-detector` projekt.

1. V možnostech nahoře vyberte kartu **Výkon** .

1. V seznamu na straně vyberte nejnovější položku ze seznamu *iterací* .

1. U příslušné iterace vyberte tlačítko **Publikovat** .

    ![Tlačítko Publikovat](../../../../../translated_images/cs/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. V dialogovém okně *Publikovat model* nastavte *prostředek pro predikci* na `stock-detector-prediction` Prostředek, který jste vytvořili v předchozí lekci. Ponechte název jako `Iteration2`a vyberte tlačítko **Publikovat** .

1. Po publikování vyberte tlačítko **Adresa URL predikce** . Zobrazí se podrobnosti rozhraní API pro predikci, které budete potřebovat k volání modelu ze svého zařízení IoT. Dolní část je označena *Pokud máte soubor obrázku*, a právě tyto podrobnosti potřebujete. Zkopírujte zobrazenou adresu URL, která bude vypadat přibližně takto:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Kde `<location>` bude umístění, které jste použili při vytváření prostředku Custom Vision, a `<id>` bude dlouhé ID složené z písmen a číslic.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/cs/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Když publikujete novou iteraci, bude mít jiný název. Jak byste podle vás změnili iteraci, kterou zařízení IoT používá?

### Úkol – volání detektoru objektů ze zařízení IoT

Podle příslušného návodu níže použijte detektor objektů ze svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení](single-board-computer-object-detector.md)

## Ohraničující rámečky

Při použití detektoru objektů získáte nejen rozpoznané objekty s jejich značkami a pravděpodobnostmi, ale také jejich ohraničující rámečky. Ty určují, kde detektor objektů daný objekt rozpoznal s uvedenou pravděpodobností.

> 💁 Ohraničující rámeček je rámeček vymezující oblast, ve které se nachází rozpoznaný objekt, tedy jeho hranice.

Výsledky predikce na kartě **Predikce** v Custom Vision zobrazují ohraničující rámečky zakreslené do obrázku, který byl předán k predikci.

![4 plechovky rajčatového protlaku na polici s predikcemi čtyř rozpoznaných objektů s pravděpodobnostmi 35,8 %, 33,5 %, 25,7 % a 16,6 %](../../../../../translated_images/cs/custom-vision-stock-prediction.942266ab1bcca341.webp)

Na obrázku výše byly rozpoznány 4 plechovky rajčatového protlaku. Ve výsledcích je kolem každého rozpoznaného objektu v obrázku zakreslen červený čtverec, který označuje jeho ohraničující rámeček.

✅ Otevřete predikce v Custom Vision a prohlédněte si ohraničující rámečky.

Ohraničující rámečky jsou definovány 4 hodnotami – horní okraj, levý okraj, výška a šířka. Tyto hodnoty jsou v rozsahu 0–1 a vyjadřují polohu jako podíl velikosti obrázku. Počátek (poloha 0,0) je v levém horním rohu obrázku, takže hodnota horního okraje udává vzdálenost od horního okraje a spodní okraj rámečku je součtem horního okraje a výšky.

![Ohraničující rámeček kolem plechovky rajčatového protlaku](../../../../../translated_images/cs/bounding-box.1420a7ea0d3d15f7.webp)

Obrázek výše má šířku 600 pixelů a výšku 800 pixelů. Ohraničující rámeček začíná 320 pixelů od horního okraje, takže souřadnice horního okraje je 0,4 (800 × 0,4 = 320). Od levého okraje začíná rámeček 240 pixelů, takže souřadnice levého okraje je 0,4 (600 × 0,4 = 240). Výška ohraničujícího rámečku je 240 pixelů, takže hodnota výšky je 0,3 (800 × 0,3 = 240). Šířka ohraničujícího rámečku je 120 pixelů, takže hodnota šířky je 0,2 (600 × 0,2 = 120).

| Souřadnice | Hodnota |
| ---------- | ----: |
| Horní okraj        | 0.4   |
| Levý okraj       | 0.4   |
| Výška     | 0.3   |
| Šířka      | 0.2   |

Použití hodnot v rozsahu 0–1 znamená, že bez ohledu na měřítko obrázku začíná ohraničující rámeček ve vzdálenosti 0,4 od levého a horního okraje a jeho výška představuje 0,3 a šířka 0,2 velikosti obrázku.

K posouzení přesnosti detekce můžete zkombinovat ohraničující rámečky s pravděpodobnostmi. Detektor objektů může například rozpoznat několik překrývajících se objektů, třeba když detekuje jednu plechovku uvnitř druhé. Váš kód může prohlédnout ohraničující rámečky, zjistit, že to není možné, a ignorovat objekty, které se výrazně překrývají s jinými.

![Dva ohraničující rámečky překrývající plechovku rajčatového protlaku](../../../../../translated_images/cs/overlap-object-detection.d431e03cae75072a.webp)

V příkladu výše jeden ohraničující rámeček označuje předpokládanou plechovku rajčatového protlaku s pravděpodobností 78,3 %. Druhý rámeček je o něco menší a leží uvnitř prvního; jeho pravděpodobnost je 64,3 %. Váš kód může ohraničující rámečky zkontrolovat, zjistit, že se zcela překrývají, a ignorovat nižší pravděpodobnost, protože jedna plechovka nemůže být uvnitř druhé.

✅ Napadá vás situace, kdy je správné rozpoznat jeden objekt uvnitř druhého?

## Opětovné trénování modelu

Stejně jako u klasifikátoru obrázků můžete model znovu natrénovat pomocí dat pořízených zařízením IoT. Díky těmto datům z reálného prostředí bude model při použití ze zařízení IoT fungovat dobře.

Na rozdíl od klasifikátoru obrázků nemůžete obrázek pouze označit. Místo toho je třeba zkontrolovat každý ohraničující rámeček rozpoznaný modelem. Pokud rámeček obklopuje nesprávný objekt, je třeba ho odstranit; pokud je na nesprávném místě, je třeba ho upravit.

### Úkol – opětovné trénování modelu

1. Pořiďte pomocí zařízení IoT různorodou sadu obrázků.

1. Na kartě **Predikce** vyberte obrázek. Zobrazí se červené rámečky označující ohraničující rámečky rozpoznaných objektů.

1. Postupně projděte všechny ohraničující rámečky. Nejprve některý vyberte; zobrazí se místní okno se značkou. V případě potřeby upravte velikost pomocí úchytů v rozích rámečku. Pokud je značka nesprávná, odeberte ji tlačítkem **X** a přidejte správnou značku. Pokud rámeček neobsahuje žádný objekt, odstraňte ho tlačítkem koše.

1. Po dokončení editor zavřete a obrázek se přesune z karty **Predikce** na kartu **Trénovací obrázky** . Tento postup opakujte u všech predikcí.

1. Pomocí tlačítka **Trénovat** model znovu natrénujte. Po dokončení trénování publikujte iteraci a aktualizujte zařízení IoT tak, aby používalo adresu URL nové iterace.

1. Znovu nasaďte kód a otestujte zařízení IoT.

## Počítání zásob

K počítání zásob na polici můžete zkombinovat počet rozpoznaných objektů s jejich ohraničujícími rámečky.

### Úkol – počítání zásob

Podle příslušného návodu níže počítejte zásoby pomocí výsledků detektoru objektů ze svého zařízení IoT:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení](single-board-computer-count-stock.md)

---

## 🚀 Výzva

Dokážete rozpoznat nesprávné zboží? Natrénujte model na více objektech a potom upravte aplikaci tak, aby vás upozornila na rozpoznání nesprávného zboží.

Můžete zajít ještě dál a rozpoznávat vedle sebe umístěné zboží na stejné polici a pomocí stanovení mezí ohraničujících rámečků zjišťovat, zda nebylo něco umístěno na nesprávné místo.

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Opakování a samostudium

* Další informace o návrhu komplexního systému pro detekci zásob najdete v průvodci vzorem [Detekce vyprodání zásob na okraji sítě v Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Další způsoby vytváření komplexních maloobchodních řešení kombinujících různé služby IoT a cloudu poznáte v tomto videu: [Zákulisí maloobchodního řešení – praktická ukázka! na YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Úkol

[Použijte detektor objektů na okraji sítě](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->