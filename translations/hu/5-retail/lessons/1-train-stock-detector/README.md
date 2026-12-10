# Készletérzékelő betanítása

![Az óra áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-19.cf6973cecadf080c.webp)

> Sketchnote készítője: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez a videó áttekintést nyújt az objektumfelismerésről és az Azure Custom Vision szolgáltatásról, amelyről ebben az órában lesz szó.

[![Custom Vision 2 – Egyszerű objektumfelismerés | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Kattints a fenti képre a videó megtekintéséhez

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Bevezetés

Az előző projektben mesterséges intelligenciával tanítottál be egy képosztályozót – egy olyan modellt, amely meg tudja állapítani, hogy egy képen látható-e valami, például érett vagy éretlen gyümölcs. A képekkel használható MI-modellek egy másik típusa az objektumfelismerő. Ezek a modellek nem címkék alapján osztályozzák a képeket, hanem objektumok felismerésére tanítják be őket, és meg is tudják találni ezeket a képeken. Nemcsak azt állapítják meg, hogy az objektum jelen van-e a képen, hanem azt is, hogy hol található. Így meg lehet számolni a képeken látható objektumokat.

Ebben az órában megismerkedsz az objektumfelismeréssel, többek között azzal, hogyan használható a kiskereskedelemben. Azt is megtanulod, hogyan taníthatsz be objektumfelismerőt a felhőben.

Ebben az órában a következőkről lesz szó:

* [Objektumfelismerés](#object-detection)
* [Objektumfelismerés használata a kiskereskedelemben](#use-object-detection-in-retail)
* [Objektumfelismerő betanítása](#train-an-object-detector)
* [Objektumfelismerő tesztelése](#test-your-object-detector)
* [Objektumfelismerő újratanítása](#retrain-your-object-detector)

## Objektumfelismerés

Az objektumfelismerés során mesterséges intelligenciával ismerünk fel objektumokat a képeken. Az előző projektben betanított képosztályozóval ellentétben az objektumfelismerés nem azt jelenti, hogy előre jelezzük a teljes kép legvalószínűbb címkéjét, hanem azt, hogy megkeresünk egy vagy több objektumot a képen.

### Objektumfelismerés és képosztályozás

A képosztályozás a teljes kép besorolását jelenti – vagyis annak megállapítását, hogy mekkora valószínűséggel illik a teljes kép az egyes címkékhez. A modell betanításához használt összes címkére vonatkozó valószínűségeket kapod meg.

![Kesudió és paradicsompüré képosztályozása](../../../../../translated_images/hu/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

A fenti példában két képet osztályoz egy olyan modell, amelyet kesudiót tartalmazó dobozok és paradicsompürét tartalmazó konzervdobozok felismerésére tanítottak be. Az első képen egy doboz kesudió látható. A képosztályozó két eredménye:

| Címke            | Valószínűség |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

A második képen egy paradicsompüré-konzerv látható. Az eredmények:

| Címke            | Valószínűség |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Ezekkel az értékekkel és egy küszöbszázalékkal megjósolhatnád, mi látható a képen. De mi történik, ha a képen több paradicsompüré-konzerv vagy kesudió és paradicsompüré is van? Az eredmények valószínűleg nem azt adják, amire szükséged van. Ilyenkor jön jól az objektumfelismerés.

Az objektumfelismerés során a modellt objektumok felismerésére tanítjuk be. Ahelyett, hogy olyan képeket adnánk neki, amelyeken szerepel az objektum, és megadnánk, hogy az egyes képek melyik címkéhez tartoznak, kijelöljük a képen az adott objektumot tartalmazó területet, és azt címkézzük meg. Egy képen egy vagy több objektum is megcímkézhető. Így a modell azt tanulja meg, hogyan néz ki maga az objektum, nem csak azt, hogy milyenek azok a képek, amelyeken szerepel.

Amikor később képeket elemzel vele, címkék és százalékértékek listája helyett a felismert objektumok listáját kapod meg. Ez tartalmazza az objektumokat körülvevő határolókeretet, valamint annak valószínűségét, hogy az objektum megfelel a hozzárendelt címkének.

> 🎓 *A határolókeretek* az objektumokat körülvevő keretek.

![Kesudió és paradicsompüré objektumfelismerése](../../../../../translated_images/hu/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

A fenti képen egy doboz kesudió és három paradicsompüré-konzerv látható. Az objektumfelismerő felismerte a kesudiót, és visszaadta a kesudiót tartalmazó határolókeretet, valamint annak valószínűségét, hogy a keret valóban az objektumot tartalmazza – ebben az esetben ez 97,6%. Az objektumfelismerő a három paradicsompüré-konzervet is felismerte, és három külön határolókeretet adott vissza, egyet-egyet mindegyik felismert konzervhez. Mindegyikhez tartozik egy valószínűségi érték, amely azt jelzi, hogy a keret paradicsompüré-konzervet tartalmaz.

✅ Gondolj néhány különböző helyzetre, amelyben képalapú MI-modelleket használnál. Melyekhez lenne szükség osztályozásra, és melyekhez objektumfelismerésre?

### Az objektumfelismerés működése

Az objektumfelismerés összetett gépi tanulási modelleket használ. Ezek a modellek több cellára osztják a képet, majd ellenőrzik, hogy a határolókeret középpontja egy olyan kép középpontja-e, amely megfelel a modell betanításához használt képek valamelyikének. Ezt úgy képzelheted el, mintha egy képosztályozót futtatnál a kép különböző részein, és egyezéseket keresnél.

> 💁 Ez erős leegyszerűsítés. Az objektumfelismerésnek számos módszere van; ezekről bővebben olvashatsz az [Objektumfelismerés Wikipédia-oldalán](https://wikipedia.org/wiki/Object_detection).

Számos különböző modell képes objektumfelismerésre. Az egyik különösen ismert modell a [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), amely rendkívül gyors, és 20 különböző objektumosztályt tud felismerni, például embereket, kutyákat, palackokat és autókat.

✅ Olvass a YOLO-modellről itt: [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Az objektumfelismerő modellek transzfertanulással újrataníthatók egyéni objektumok felismerésére.

## Objektumfelismerés használata a kiskereskedelemben

Az objektumfelismerésnek számos kiskereskedelmi felhasználási módja van. Néhány példa:

* **Készlet ellenőrzése és számlálása** – annak felismerése, ha kevés áru maradt a polcokon. Ha túl alacsony a készlet, értesítést lehet küldeni a dolgozóknak vagy a robotoknak, hogy töltsék fel a polcokat.
* **Maszkviselés felismerése** – olyan üzletekben, ahol a közegészségügyi helyzet miatt maszkviselési szabályok vannak érvényben, az objektumfelismerés meg tudja különböztetni a maszkot viselő és nem viselő embereket.
* **Automatizált fizetés** – az automatizált üzletekben a polcokról levett áruk felismerése, majd a vásárlók megfelelő összegű terhelése.
* **Veszélyek felismerése** – a földön lévő törött tárgyak vagy kiömlött folyadékok felismerése, valamint a takarítószemélyzet értesítése.

✅ Nézz utána: milyen további felhasználási módjai lehetnek az objektumfelismerésnek a kiskereskedelemben?

## Objektumfelismerő betanítása

A Custom Vision segítségével is betaníthatsz objektumfelismerőt, hasonlóan ahhoz, ahogyan a képosztályozót betanítottad.

### Feladat – objektumfelismerő létrehozása

1. Hozz létre egy erőforráscsoportot ehhez a projekthez, a neve legyen `stock-detector`

1. Hozz létre egy ingyenes Custom Vision betanítási erőforrást és egy ingyenes Custom Vision előrejelzési erőforrást a következő `stock-detector` erőforráscsoportban. Az elnevezésük legyen `stock-detector-training` és `stock-detector-prediction`.

    > 💁 Csak egy ingyenes betanítási és előrejelzési erőforrásod lehet, ezért töröld a korábbi leckék projektjének erőforrásait.

    > ⚠️ Szükség esetén megnézheted [a 4. projekt 1. leckéjének útmutatóját a betanítási és előrejelzési erőforrások létrehozásához](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Nyisd meg a Custom Vision portált itt: [CustomVision.ai](https://customvision.ai), és jelentkezz be az Azure-fiókodhoz használt Microsoft-fiókkal.

1. Kövesd a [Create an object detector quickstart útmutató Create a new Project című részét a Microsoft dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) új Custom Vision-projekt létrehozásához. A felhasználói felület változhat, ezért ez a dokumentáció mindig a legfrissebb tájékoztatást nyújtja.

    A projekt neve legyen `stock-detector`.

    A projekt létrehozásakor ügyelj arra, hogy a korábban létrehozott `stock-detector-training` erőforrást használd. Válaszd az *Object Detection* projekttípust és a *Products on Shelves* domaint.

    ![A Custom Vision-projekt beállításai: a projekt neve fruit-quality-detector, nincs leírása, az erőforrás fruit-quality-detector-training, a projekttípus classification, az osztályozás típusa multi class, a domain pedig food](../../../../../translated_images/hu/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ A polcon lévő termékek domain kifejezetten az üzletek polcain található áruk felismerésére készült. A különböző domainekről bővebben a [Select a domain című, Microsoft Docs-dokumentációban olvashatsz](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Szánj egy kis időt az objektumfelismerő Custom Vision-felületének felfedezésére.

### Feladat – objektumfelismerő betanítása

A modell betanításához szükséged lesz egy képkészletre, amely tartalmazza a felismerni kívánt objektumokat.

1. Gyűjts képeket a felismerni kívánt objektumról. Minden objektumról legalább 15 képre lesz szükséged, különböző szögekből és különböző fényviszonyok között; minél több, annál jobb. Ez az objektumfelismerő a *Products on shelves* domaint használja, ezért próbáld úgy elhelyezni az objektumokat, mintha egy üzlet polcán lennének. A modell teszteléséhez is szükséged lesz néhány képre. Ha egynél több objektumot is felismersz, legyen néhány tesztképed, amely az összes objektumot tartalmazza.

    > 💁 A több különböző objektumot tartalmazó képek mindegyik objektum esetében beleszámítanak a 15 képes minimumba.

    A képek legyenek PNG- vagy JPEG-formátumúak, és méretük ne haladja meg a 6 MB-ot. Ha például iPhone-nal készíted őket, nagy felbontású HEIC-képek lehetnek, ezért át kell alakítanod, és esetleg le is kell kicsinyítened őket. Minél több kép, annál jobb, és hasonló számú érett és éretlen gyümölcsöt ábrázoló képed legyen.

    A modell polcon lévő termékekhez készült, ezért próbáld a polcra helyezett objektumokról készíteni a fényképeket.

    Példaképeket találsz a [images](../../../../../5-retail/lessons/1-train-stock-detector/images) mappában, amely kesudiót és paradicsompürét ábrázol; ezeket felhasználhatod.

1. Kövesd a [Create an object detector quickstart útmutató Upload and tag images című részét a Microsoft dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) a betanítóképek feltöltéséhez. Hozz létre megfelelő címkéket a felismerni kívánt objektumtípusok alapján.

    ![A feltöltési párbeszédablakokban érett és éretlen banánt ábrázoló képek feltöltése látható](../../../../../translated_images/hu/image-upload-object-detector.77c7892c3093cb59.webp)

    Az objektumok határolókereteinek megrajzolásakor szorosan kövesd az objektum körvonalát. Az összes kép körberajzolása eltarthat egy ideig, de az eszköz felismeri az általa határolókeretnek vélt területeket, így gyorsabban végezhetsz.

    ![Paradicsompüré címkézése](../../../../../translated_images/hu/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Ha objektumonként több mint 15 képed van, a 15 kép után betaníthatod a modellt, majd használhatod a **Javasolt címkék** funkciót. Ezzel a betanított modell felismeri az objektumokat a még meg nem címkézett képeken. Ezután megerősítheted a felismert objektumokat, vagy elutasíthatod őket, és újrarajzolhatod a határolókereteket. Ezzel sok *időt* takaríthatsz meg.

1. Kövesd a [Create an object detector quickstart útmutató Train the detector című részét a Microsoft dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) az objektumfelismerő megcímkézett képeken történő betanításához.

    A rendszer felajánl néhány betanítási típust. Válaszd a **Quick Training**.

lehetőséget. Ezután megkezdődik az objektumfelismerő betanítása, amely néhány percig tart.

## Objektumfelismerő tesztelése

Miután az objektumfelismerőt betanítottad, új képekkel tesztelheted az objektumok felismerését.

### Feladat – objektumfelismerő tesztelése

1. Használd a **Quick Test** gombot tesztképek feltöltéséhez és az objektumfelismerés ellenőrzéséhez. A korábban készített tesztképeket használd, ne a betanításhoz használt képeket.

    ![3 felismert paradicsompüré-konzerv 38%, 35,5% és 34,6%-os valószínűséggel](../../../../../translated_images/hu/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Próbáld ki az összes elérhető tesztképet, és figyeld meg a valószínűségi értékeket.

## Objektumfelismerő újratanítása

Az objektumfelismerő tesztelésekor előfordulhat, hogy az eredmények nem felelnek meg az elvárásaidnak, ahogy az előző projekt képosztályozóinál is. Az objektumfelismerő javítható azzal, ha újratanítod azokon a képeken, amelyeken hibázik.

A gyors tesztelési lehetőséggel készített minden előrejelzéskor a rendszer elmenti a képet és az eredményeket. Ezeket a képeket felhasználhatod a modell újratanításához.

1. Használd a **Predictions** lapot a teszteléshez használt képek megkereséséhez.

1. Erősítsd meg a helyes felismeréseket, töröld a hibásakat, és add hozzá a hiányzó objektumokat.

1. Tanítsd újra, majd teszteld ismét a modellt.

---

## 🚀 Kihívás

Mi történne, ha hasonló kinézetű termékeken használnád az objektumfelismerőt, például azonos márkájú paradicsompüré- és daraboltparadicsom-konzervdobozokon?

Ha vannak hasonló kinézetű termékeid, próbáld ki az objektumfelismerőt úgy, hogy képeket adsz hozzájuk.

## Óra utáni kvíz

[Óra utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Ismétlés és önálló tanulás

* Az objektumfelismerő betanításakor valószínűleg láttad a *Precision*, *Recall*, és a *mAP* értékeket, amelyek a létrehozott modell teljesítményét mutatják. Olvass ezekről az értékekről a [Create an object detector quickstart útmutató Evaluate the detector című részében a Microsoft dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Az objektumfelismerésről bővebben a következő oldalon olvashatsz: [Objektumfelismerés – Wikipédia](https://wikipedia.org/wiki/Object_detection)

## Feladat

[Domainek összehasonlítása](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->