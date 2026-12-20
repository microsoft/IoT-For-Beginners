# Készlet ellenőrzése IoT-eszközről

![Az óra áttekintése vázlatrajzon](../../../../../translated_images/hu/lesson-20.0211df9551a8abb3.webp)

> Vázlatrajz készítője: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb méretű változat megtekintéséhez.

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Bevezetés

Az előző leckében megismerkedtél az objektumészlelés különféle kiskereskedelmi felhasználási módjaival. Azt is megtanultad, hogyan taníts be egy objektumészlelőt a készlet azonosítására. Ebben a leckében megtanulod, hogyan használhatod az objektumészlelőt az IoT-eszközödről a készlet megszámlálásához.

Ebben a leckében a következőket vesszük át:

* [Készletszámlálás](#stock-counting)
* [Az objektumészlelő meghívása az IoT-eszközről](#call-your-object-detector-from-your-iot-device)
* [Határolókeretek](#bounding-boxes)
* [A modell újbóli betanítása](#retrain-the-model)
* [Készlet megszámlálása](#count-stock)

> 🗑 Ez a projekt utolsó leckéje, ezért a lecke és a feladat elvégzése után ne felejtsd el törölni a felhőszolgáltatásaidat. A feladat elvégzéséhez szükséged lesz ezekre a szolgáltatásokra, ezért először mindenképpen végezd el a feladatot.
>
> Szükség esetén olvasd el a [projekt törléséről szóló útmutatót](../../../clean-up.md) a művelet végrehajtására vonatkozó utasításokért.

## Készletszámlálás

Az objektumészlelők készletellenőrzésre használhatók: a készlet megszámlálására vagy annak ellenőrzésére, hogy a készlet a megfelelő helyen van-e. A kamerával felszerelt IoT-eszközök az üzlet különböző pontjain helyezhetők el a készlet figyeléséhez. Kezdésként azokra a kiemelt területekre érdemes összpontosítani, ahol fontos a termékek újratöltése, például ott, ahol kis mennyiségben tárolnak nagy értékű termékeket.

Ha például egy kamera egy olyan polcsorra irányul, amelyen 8 konzerv paradicsompüré fér el, és az objektumészlelő csak 7 konzervet észlel, akkor egy hiányzik, és fel kell tölteni a készletet.

![7 konzerv paradicsompüré egy polcon, 4 a felső sorban, 3 alatta](../../../../../translated_images/hu/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

A fenti képen egy objektumészlelő 7 konzerv paradicsompürét észlelt egy olyan polcon, amelyen 8 konzerv fér el. Az IoT-eszköz nemcsak értesítést küldhet arról, hogy fel kell tölteni a készletet, hanem a hiányzó termék helyéről is tájékoztatást adhat. Ez fontos adat, ha robotokkal töltöd fel a polcokat.

> 💁 Az üzlettől és a termék népszerűségétől függően valószínűleg nem töltenék fel a készletet, ha csak 1 konzerv hiányzik. Olyan algoritmust kell készítened, amely a termékeid, a vásárlók és más szempontok alapján meghatározza, mikor kell újratölteni a készletet.

✅ Milyen más helyzetekben kombinálhatnád az objektumészlelést és a robotokat?

Előfordulhat, hogy nem megfelelő termék kerül a polcra. Ennek oka lehet emberi hiba a készlet feltöltésekor, vagy az, hogy egy vásárló meggondolja magát, és egy terméket az első szabad helyre tesz vissza. Ha nem romlandó termékről, például konzervekről van szó, ez csak kellemetlenséget okoz. Ha viszont romlandó termékről, például fagyasztott vagy hűtött áruról van szó, előfordulhat, hogy a termék már nem értékesíthető, mert nem lehet megállapítani, mennyi ideig volt a fagyasztón kívül.

Az objektumészlelés a nem odaillő termékek felismerésére is használható. Így értesíthető egy ember vagy robot, hogy a terméket észlelés után a lehető leghamarabb tegye vissza a helyére.

![Egy oda nem illő kukoricakonzerv a paradicsompürék polcán](../../../../../translated_images/hu/stock-rogue-corn.be1f3ada8c457854.webp)

A fenti képen egy kukoricakonzervet tettek a paradicsompürék mellé a polcra. Az objektumészlelő ezt észlelte, így az IoT-eszköz értesíthet egy embert vagy robotot, hogy a konzervet tegye vissza a megfelelő helyre.

## Az objektumészlelő meghívása az IoT-eszközről

Az előző leckében betanított objektumészlelő az IoT-eszközödről is meghívható.

### Feladat – az objektumészlelő egy iterációjának közzététele

Az iterációk a Custom Vision portálon tehetők közzé.

1. Nyisd meg a Custom Vision portált itt: [CustomVision.ai](https://customvision.ai) és jelentkezz be, ha még nincs megnyitva. Ezután nyisd meg a `stock-detector` projektedet.

1. Válaszd ki a felül található lehetőségek közül a **Teljesítmény** lapot.

1. Válaszd ki a legújabb iterációt az oldalsó *Iterációk* listából.

1. Válaszd ki az iterációhoz tartozó **Közzététel** gombot.

    ![A Közzététel gomb](../../../../../translated_images/hu/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. A *Modell közzététele* párbeszédpanelen állítsd be az *Előrejelzési erőforrást* az előző leckében létrehozott `stock-detector-prediction` erőforrásra. Hagyd meg a nevet `Iteration2`, majd válaszd a **Közzététel** gombot.

1. A közzététel után válaszd ki az **Előrejelzési URL** gombot. Ekkor megjelennek az előrejelzési API adatai, amelyekre szükséged lesz ahhoz, hogy meghívd a modellt az IoT-eszközödről. Az alsó szakasz felirata: *Ha képfájlod van*, – ezekre az adatokra van szükséged. Másold ki a megjelenő URL-t, amely valahogy így fog kinézni:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Ahol a `<location>` az a hely, amelyet az egyéni látási erőforrás létrehozásakor használtál, a `<id>` pedig egy betűkből és számokból álló hosszú azonosító.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/hu/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Ha közzéteszel egy új iterációt, annak más lesz a neve. Szerinted hogyan módosíthatnád, hogy az IoT-eszköz melyik iterációt használja?

### Feladat – az objektumészlelő meghívása az IoT-eszközről

Az alábbi megfelelő útmutatót követve használd az objektumészlelőt az IoT-eszközödről:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális eszköz](single-board-computer-object-detector.md)

## Határolókeretek

Az objektumészlelő használatakor nemcsak az észlelt objektumokat kapod vissza a címkéikkel és valószínűségeikkel együtt, hanem az objektumok határolókereteit is. Ezek megadják, hogy az objektumészlelő hol észlelte az objektumot az adott valószínűséggel.

> 💁 A határolókeret egy olyan keret, amely kijelöli az észlelt objektumot tartalmazó területet, vagyis az objektum körvonalát.

Az előrejelzés eredményei a Custom Vision **Előrejelzések** lapján jelennek meg; a képen kirajzolódnak az előrejelzéshez beküldött képen található határolókeretek.

![4 konzerv paradicsompüré egy polcon; az észlelt 4 objektum előrejelzési értékei: 35,8%, 33,5%, 25,7% és 16,6%](../../../../../translated_images/hu/custom-vision-stock-prediction.942266ab1bcca341.webp)

A fenti képen 4 konzerv paradicsompürét észlelt a rendszer. Az eredményeken az egyes észlelt objektumok fölött egy-egy piros négyzet látható, amely az objektum határolókeretét jelzi.

✅ Nyisd meg az előrejelzéseket a Custom Visionben, és nézd meg a határolókereteket.

A határolókereteket 4 érték határozza meg: a felső él, a bal él, a magasság és a szélesség. Ezek az értékek 0 és 1 közötti skálán mozognak, és a kép méretéhez viszonyított pozíciókat jelölik százalékban. A koordinátarendszer kezdőpontja (a 0,0 pozíció) a kép bal felső sarka. Így a felső él értéke a kép felső szélétől mért távolságot jelöli, a határolókeret alsó széle pedig a felső él és a magasság összege.

![Határolókeret egy paradicsompürés konzerv körül](../../../../../translated_images/hu/bounding-box.1420a7ea0d3d15f7.webp)

A fenti kép 600 képpont széles és 800 képpont magas. A határolókeret 320 képponttal lejjebb kezdődik, így a felső él koordinátája 0,4 (800 × 0,4 = 320). A bal oldaltól mérve a határolókeret 240 képpontnál kezdődik, így a bal él koordinátája 0,4 (600 × 0,4 = 240). A határolókeret magassága 240 képpont, így a magasság értéke 0,3 (800 × 0,3 = 240). A határolókeret szélessége 120 képpont, így a szélesség értéke 0,2 (600 × 0,2 = 120).

| Koordináta | Érték |
| ---------- | ----: |
| Felső él        | 0.4   |
| Bal él       | 0.4   |
| Magasság     | 0.3   |
| Szélesség      | 0.2   |

A 0 és 1 közötti százalékos értékek használatával a kép méretétől függetlenül a határolókeret mindig a kép hosszának és magasságának 0,4-ed részénél kezdődik, és a kép magasságának 0,3-ed, illetve szélességének 0,2-ed részét teszi ki.

A határolókereteket valószínűségekkel együtt használva kiértékelheted, mennyire pontos az észlelés. Például előfordulhat, hogy az objektumészlelő több egymást átfedő objektumot észlel, például egy konzervet egy másikban. A kódod megvizsgálhatja a határolókereteket, megállapíthatja, hogy ez lehetetlen, és figyelmen kívül hagyhat minden olyan objektumot, amely jelentősen átfed más objektumokkal.

![Két átfedő határolókeret egy paradicsompürés konzerv körül](../../../../../translated_images/hu/overlap-object-detection.d431e03cae75072a.webp)

A fenti példában az egyik határolókeret 78,3%-os valószínűséggel jelzett egy paradicsompürés konzervet. Egy második határolókeret valamivel kisebb, és az elsőn belül helyezkedik el, 64,3%-os valószínűséggel. A kódod ellenőrizheti a határolókereteket, észreveheti, hogy teljesen átfedik egymást, majd figyelmen kívül hagyhatja az alacsonyabb valószínűségű észlelést, hiszen egy konzerv nem lehet egy másik belsejében.

✅ Eszedbe jut olyan helyzet, amikor helyes egy objektumot egy másik objektumon belül észlelni?

## A modell újbóli betanítása

A képosztályozóhoz hasonlóan a modell IoT-eszközöddel rögzített adatokkal is újratanítható. A valós körülmények között gyűjtött adatok biztosítják, hogy a modell megfelelően működjön az IoT-eszközödről használva.

A képosztályozóval ellentétben nem elég egyszerűen címkéket rendelni a képhez. Ehelyett át kell nézned a modell által észlelt összes határolókeretet. Ha a keret rossz objektumot vesz körül, törölni kell; ha pedig rossz helyen van, módosítani kell.

### Feladat – a modell újbóli betanítása

1. Készíts különféle képeket az IoT-eszközöddel.

1. Az **Előrejelzések** lapon válassz ki egy képet. A felismert objektumok határolókereteit piros keretek jelzik.

1. Ellenőrizd az összes határolókeretet. Először válaszd ki a keretet; ekkor megjelenik egy felugró ablak a címkével. Ha szükséges, a határolókeret sarkainál található fogantyúkkal módosítsd a méretét. Ha a címke hibás, távolítsd el az **X** gombbal, és add meg a helyes címkét. Ha a határolókeret nem tartalmaz objektumot, töröld a kuka gombbal.

1. Ha elkészültél, zárd be a szerkesztőt. A kép ekkor átkerül az **Előrejelzések** lapról a **Tanítóképek** lapra. Ismételd meg a folyamatot az összes előrejelzésnél.

1. A modell újbóli betanításához használd a **Betanítás** gombot. A betanítás után tedd közzé az iterációt, és állítsd be az IoT-eszközödön az új iteráció URL-címét.

1. Telepítsd újra a kódodat, és teszteld az IoT-eszközödet.

## Készlet megszámlálása

Az észlelt objektumok száma és a határolókeretek együtt használhatók a polcon lévő készlet megszámlálására.

### Feladat – készlet megszámlálása

Az alábbi megfelelő útmutató követésével számold meg a készletet az IoT-eszközöd objektumészlelőjének eredményei alapján:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális eszköz](single-board-computer-count-stock.md)

---

## 🚀 Kihívás

Fel tudod ismerni a nem megfelelő termékeket? Tanítsd be a modellt többféle objektummal, majd módosítsd az alkalmazásodat úgy, hogy értesítsen, ha nem megfelelő terméket észlel.

Akár tovább is fejlesztheted a megoldást: észlelheted egymás mellett a polcon lévő termékeket, és a határolókeretek határértékeinek megadásával megállapíthatod, ha valamit rossz helyre tettek.

## Óra utáni kvíz

[Óra utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Áttekintés és önálló tanulás

* A teljes körű készletészlelő rendszer felépítéséről többet is megtudhatsz a következő útmutatóból: [Készlethiány észlelése a peremhálózaton – útmutató a Microsoft Docs webhelyén](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Nézd meg ezt a videót, és ismerj meg más módszereket is a különféle IoT- és felhőszolgáltatásokat kombináló, teljes körű kiskereskedelmi megoldások létrehozására: [Egy kiskereskedelmi megoldás kulisszatitkai – gyakorlati bemutató! videó a YouTube-on](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Feladat

[Használd az objektumészlelődet a peremhálózaton](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->