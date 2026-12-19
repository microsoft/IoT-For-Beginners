# Gyümölcsminőség ellenőrzése IoT-eszközről

![Az óra vázlatos áttekintése](../../../../../translated_images/hu/lesson-16.215daf18b00631fb.webp)

> Vázlatábra: [Nitya Narasimhan](https://github.com/nitya). Kattintson a képre a nagyobb változat megtekintéséhez.

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Bevezetés

Az előző leckében megismerkedtél a képosztályozókkal, és azzal, hogyan taníthatod be őket a jó és a rossz gyümölcs felismerésére. Ahhoz, hogy ezt a képosztályozót IoT-alkalmazásban használd, képesnek kell lenned képet készíteni valamilyen kamerával, majd a felhőbe küldeni, ahol sor kerül az osztályozására.

Ebben a leckében megismerkedsz a kameraszenzorokkal, valamint azzal, hogyan használhatod őket IoT-eszközzel képek készítésére. Azt is megtanulod, hogyan hívhatod meg a képosztályozót az IoT-eszközödről.

Ebben a leckében a következőkről lesz szó:

* [Kameraszenzorok](#camera-sensors)
* [Kép készítése IoT-eszközzel](#capture-an-image-using-an-iot-device)
* [A képosztályozó közzététele](#publish-your-image-classifier)
* [Képek osztályozása IoT-eszközről](#classify-images-from-your-iot-device)
* [A modell továbbfejlesztése](#Improve-the-model)

## Kameraszenzorok

Ahogy a nevük is mutatja, a kameraszenzorok olyan kamerák, amelyeket IoT-eszközhöz lehet csatlakoztatni. Állóképeket készíthetnek, vagy folyamatos videót rögzíthetnek. Némelyikük nyers képadatokat továbbít, mások pedig JPEG- vagy PNG-fájlba tömörítik azokat. Az IoT-eszközökkel használható kamerák általában jóval kisebbek és alacsonyabb felbontásúak, mint amilyenekhez valószínűleg hozzászoktál, de olyan nagy felbontású kamerák is kaphatók, amelyek felveszik a versenyt a csúcskategóriás telefonokkal. Cserélhető objektívek, többkamerás rendszerek, infravörös hőkamerák és UV-kamerák széles választéka áll rendelkezésre.

![A jelenetből érkező fény áthalad egy objektíven, és egy CMOS-érzékelőre fókuszálódik](../../../../../translated_images/hu/cmos-sensor.75f9cd74decb1371.webp)

A legtöbb kameraszenzor olyan képérzékelőt használ, amelynek minden képpontja egy fotodióda. Az objektív a képérzékelőre fókuszálja a képet, a több ezer vagy millió fotodióda pedig érzékeli az egyes pontokra eső fényt, és képpontadatként rögzíti azt.

> 💁 Az objektívek megfordítják a képet, a kameraszenzor pedig a megfelelő irányba fordítja vissza. A szemünk is így működik: amit látunk, az a szemünk hátsó részén fejjel lefelé jelenik meg, az agyunk pedig korrigálja.

> 🎓 A képérzékelőt aktív képpontos érzékelőnek, vagyis (APS-nek)nevezik, az APS-ek legnépszerűbb típusa pedig a komplementer fém-oxid-félvezető érzékelő, vagyis a CMOS. A kameraszenzorok kapcsán talán már hallottad a CMOS-érzékelő kifejezést.

A kameraszenzorok digitális érzékelők, amelyek a képadatokat digitális formában továbbítják, általában egy kommunikációt biztosító könyvtár segítségével. A kamerák olyan protokollokkal csatlakoznak, mint az SPI, amelyek lehetővé teszik nagy mennyiségű adat – képek, amelyek jóval nagyobbak egy hőmérséklet-érzékelőhöz hasonló szenzor által mért egyetlen számnál – továbbítását.

✅ Milyen korlátok vonatkoznak a képméretre IoT-eszközök esetén? Gondolj különösen a mikrokontrolleres hardverek korlátaira.

## Kép készítése IoT-eszközzel

IoT-eszközöddel képet készíthetsz, amelyet aztán osztályozhatsz.

### Feladat – kép készítése IoT-eszközzel

A megfelelő útmutató segítségével készíts képet az IoT-eszközöddel:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Egylapkás számítógép – Raspberry Pi](pi-camera.md)
* [Egylapkás számítógép – virtuális eszköz](virtual-device-camera.md)

## A képosztályozó közzététele

Az előző leckében betanítottad a képosztályozót. Mielőtt használhatnád az IoT-eszközödről, közzé kell tenned a modellt.

### Modellverziók

Amikor az előző leckében betanítottad a modellt, észrevehetted, hogy a **Teljesítmény** lapon oldalt a modellverziók láthatók. Amikor először tanítottad be a modellt, ezt láthattad: *1. iteráció* a betanítás alatt. Amikor az előrejelzési képek használatával továbbfejlesztetted a modellt, ezt láthattad: *2. iteráció* a betanítás alatt.

Minden alkalommal, amikor betanítod a modellt, létrejön egy új iteráció. Így nyomon követheted a különböző adatkészleteken betanított modellverziókat. Amikor **gyors tesztet**, végzel, egy legördülő listából kiválaszthatod a verziót, így több iteráció eredményeit is összehasonlíthatod.

Ha elégedett vagy egy iterációval, közzéteheted, hogy külső alkalmazásokból is használható legyen. Így az eszközeid egy közzétett verziót használhatnak, miközben több iteráción keresztül dolgozol egy új verzión, majd azt is közzéteheted, ha elégedett vagy vele.

### Feladat – egy iteráció közzététele

Az iterációk a Custom Vision portálon tehetők közzé.

1. Nyisd meg a Custom Vision portált itt: [CustomVision.ai](https://customvision.ai) és jelentkezz be, ha még nincs megnyitva. Ezután nyisd meg a `fruit-quality-detector` projektedet.

1. Válaszd ki a felül található lehetőségek közül a **Teljesítmény** lapot

1. Válaszd ki a legújabb iterációt az oldalsó *Iterációk* listából

1. Válaszd ki az iterációhoz tartozó **Közzététel** gombot

    ![A Közzététel gomb](../../../../../translated_images/hu/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. A *Modell közzététele* párbeszédpanelen állítsd be a *Előrejelzési erőforrás* értékét az előző leckében létrehozott `fruit-quality-detector-prediction` erőforrásra. Hagyd meg a nevet `Iteration2`formában, majd válaszd a **Közzététel** gombot.

1. A közzététel után válaszd ki az **Előrejelzési URL** gombot. Itt megjelennek az előrejelzési API adatai, amelyekre szükséged lesz ahhoz, hogy az IoT-eszközödről meghívd a modellt. Az alsó szakasz neve: *Ha képfájlod van*, – erre az adatra lesz szükséged. Másold ki a megjelenő URL-t, amely például így nézhet ki:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Ahol `<location>` az a hely lesz, amelyet az egyéni Vision-erőforrás létrehozásakor használtál, a `<id>` pedig egy betűkből és számokból álló hosszú azonosító lesz.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/hu/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Az újonnan közzétett iteráció neve eltérő lesz. Szerinted hogyan módosíthatnád, hogy melyik iterációt használja az IoT-eszköz?

## Képek osztályozása IoT-eszközről

Most már használhatod ezeket a kapcsolati adatokat, hogy meghívd a képosztályozót az IoT-eszközödről.

### Feladat – képek osztályozása IoT-eszközről

A megfelelő útmutató segítségével osztályozz képeket az IoT-eszközöddel:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-classify-image.md)

## A modell továbbfejlesztése

Előfordulhat, hogy az IoT-eszközödhöz csatlakoztatott kamerával kapott eredmények nem egyeznek az elvárásaiddal. Az előrejelzések nem mindig olyan pontosak, mint a számítógépről feltöltött képek esetén. Ennek oka, hogy a modellt a jelenleg előrejelzéshez használtaktól eltérő adatokon tanították be.

A képosztályozó legjobb eredményeihez olyan képeken kell betanítanod a modellt, amelyek a lehető legjobban hasonlítanak az előrejelzéshez használt képekre. Ha például a telefonod kamerájával készítettél képeket a betanításhoz, a képminőség, az élesség és a színek eltérhetnek az IoT-eszközhöz csatlakoztatott kamerával készített képekétől.

![Két banánfotó: egy IoT-eszközzel, gyenge fényviszonyok között készült, alacsony felbontású kép, valamint egy telefonnal, jó fényviszonyok között készült, nagy felbontású kép](../../../../../translated_images/hu/banana-picture-compare.174df164dc326a42.webp)

A fenti képen a bal oldali banánfotó Raspberry Pi Camerával készült, a jobb oldali pedig ugyanarról a banánról, ugyanazon a helyen, iPhone-nal. Jól látható a minőségbeli különbség: az iPhone-nal készült kép élesebb, élénkebb színekkel és nagyobb kontraszttal.

✅ Mi más okozhatja, hogy az IoT-eszközöddel rögzített képek alapján téves előrejelzések születnek? Gondolj arra, milyen környezetben használhatnak egy IoT-eszközt, és milyen tényezők befolyásolhatják a rögzített képet.

A modell továbbfejlesztéséhez újra betaníthatod az IoT-eszközzel rögzített képeken.

### Feladat – a modell továbbfejlesztése

1. Az IoT-eszközöddel osztályozz több képet érett és éretlen gyümölcsökről.

1. A Custom Vision portálon tanítsd be újra a modellt a *Előrejelzések* lapon található képekkel.

    > ⚠️ Szükség esetén olvasd el [az osztályozó újratanítására vonatkozó, az 1. leckében található útmutatót](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Ha a képeid nagyon eltérnek az eredeti betanítási képektől, törölheted az összes eredeti képet: jelöld ki őket a *Betanítási képek* lapon, majd válaszd a **Törlés** gombot. Egy kép kijelöléséhez vidd fölé a kurzort, ekkor megjelenik egy pipa; a képet a pipára kattintva jelölheted ki vagy szüntetheted meg a kijelölését.

1. Tanítsd be a modell új iterációját, és tedd közzé a fenti lépésekkel.

1. Frissítsd a kódban a végpont URL-jét, majd futtasd újra az alkalmazást.

1. Ismételd ezeket a lépéseket, amíg elégedett nem leszel az előrejelzések eredményével.

---

## 🚀 Kihívás

Mennyire befolyásolja az előrejelzést a kép felbontása és a megvilágítás?

Próbáld meg módosítani az eszköz kódjában a képek felbontását, és nézd meg, változik-e a képek minősége. A megvilágítást is próbáld meg megváltoztatni.

Ha olyan készüléket fejlesztenél, amelyet mezőgazdasági üzemeknek vagy gyáraknak értékesítenél, hogyan biztosítanád, hogy mindig következetes eredményeket adjon?

## Óra utáni kvíz

[Óra utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Áttekintés és önálló tanulás

Az egyéni Vision-modellt a portálon tanítottad be. Ehhez képekre van szükség, a valóságban azonban előfordulhat, hogy nem tudsz olyan betanítási adatokat szerezni, amelyek megfelelnek az eszközöd kamerájával rögzített képeknek. Ezt úgy kerülheted meg, hogy közvetlenül az eszközödről, a betanítási API használatával tanítod be a modellt az IoT-eszközzel rögzített képeken.

* Olvass a betanítási API-ról itt: [a Custom Vision SDK gyors üzembe helyezési útmutatójának használata](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Feladat

[Válaszadás az osztályozási eredményekre](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->