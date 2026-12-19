# Gyümölcsminőség-érzékelő betanítása

![Az óra áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-15.843d21afdc6fb2bb.webp)

> A sketchnote készítője: [Nitya Narasimhan](https://github.com/nitya). Kattintson a képre a nagyobb változat megtekintéséhez.

Ez a videó áttekintést nyújt az Azure Custom Vision szolgáltatásról, amelyről ebben az órában lesz szó.

[![Custom Vision – a gépi tanulás egyszerűen | A Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Kattintson a fenti képre a videó megtekintéséhez

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Bevezetés

A mesterséges intelligencia (AI) és a gépi tanulás (ML) közelmúltbeli térnyerése számos lehetőséget kínál a mai fejlesztőknek. Az ML-modellek betaníthatók arra, hogy különféle dolgokat ismerjenek fel a képeken, például az éretlen gyümölcsöket. Ez IoT-eszközökben is felhasználható a termények válogatására a betakarítás vagy a gyárakban, illetve raktárakban történő feldolgozás során.

Ebben az órában a képosztályozásról tanulhatsz: arról, hogyan különböztethetők meg ML-modellek segítségével a különféle dolgokat ábrázoló képek. Megtanulod, hogyan taníthatsz be egy képosztályozót arra, hogy megkülönböztesse a jó minőségű gyümölcsöt a rossz minőségűtől, például az éretlen, túlérett, zúzódott vagy rothadt gyümölcsöt.

Ebben az órában a következőkről lesz szó:

* [Élelmiszerek válogatása AI és ML segítségével](#using-ai-and-ml-to-sort-food)
* [Képosztályozás gépi tanulással](#image-classification-via-machine-learning)
* [Képosztályozó betanítása](#train-an-image-classifier)
* [A képosztályozó tesztelése](#test-your-image-classifier)
* [A képosztályozó újbóli betanítása](#retrain-your-image-classifier)

## Élelmiszerek válogatása AI és ML segítségével

Nehéz feladat a világ népességének élelmezése, különösen olyan áron, amely mindenki számára megfizethetővé teszi az élelmiszereket. Az egyik legnagyobb költség a munkaerő, ezért a gazdák egyre inkább az automatizáláshoz és az olyan eszközökhöz, mint az IoT, fordulnak a munkaerőköltségek csökkentése érdekében. A kézi betakarítás munkaigényes (és gyakran embert próbáló munka), amelyet gépek váltanak fel, különösen a gazdagabb országokban. A gépi betakarítás költségmegtakarítása ellenére van egy hátránya: a termények betakarítás közbeni válogatásának lehetősége.

Nem minden termény érik be egyenletesen. A paradicsom például akkor is teremhet még zöld gyümölcsöket, amikor a többség már készen áll a betakarításra. Bár pazarlás ilyen korán betakarítani őket, a gazdának olcsóbb és egyszerűbb mindent géppel leszednie, majd később kidobnia az éretlen terményeket.

✅ Nézz meg néhány gyümölcsöt vagy zöldséget, akár a közeledben lévő gazdaságokban vagy a kertedben növőket, akár egy üzletben kaphatókat. Mindegyik ugyanolyan érett, vagy látsz különbségeket?

Az automatizált betakarítás térnyerésével a termények válogatása a betakarítás helyéről a gyárba került át. Az élelmiszer hosszú szállítószalagokon haladt, ahol emberek csapatai válogatták át a terményeket, és eltávolítottak mindent, ami nem felelt meg az előírt minőségi követelményeknek. A gépeknek köszönhetően olcsóbb lett a betakarítás, de az élelmiszerek kézi válogatása továbbra is költségekkel járt.

![Ha a rendszer piros paradicsomot észlel, az zavartalanul halad tovább. Ha zöld paradicsomot észlel, egy kar a hulladékgyűjtőbe löki](../../../../../translated_images/hu/optical-tomato-sorting.61aa134bdda4e5b1.webp)

A következő fejlődési lépés a válogatógépek használata volt, amelyeket vagy a betakarítógépbe építettek be, vagy a feldolgozóüzemekben használtak. Ezeknek a gépeknek az első generációja optikai érzékelőkkel észlelte a színeket, és működtetőelemek vezérlésével karokkal vagy légfúvással a hulladékgyűjtőbe tolta a zöld paradicsomokat, a pirosakat pedig továbbengedte a szállítószalagok hálózatán.

Ebben a videóban a paradicsomok egyik szállítószalagról a másikra esnek, a rendszer pedig észleli a zöld paradicsomokat, és karokkal egy gyűjtőbe löki őket.

✅ Milyen körülményekre lenne szükség egy gyárban vagy egy mezőn ahhoz, hogy ezek az optikai érzékelők megfelelően működjenek?

A válogatógépek legújabb változatai kihasználják az AI és az ML előnyeit: olyan modelleket használnak, amelyeket arra tanítottak be, hogy megkülönböztessék a jó minőségű terményeket a rosszaktól. Nem csupán az olyan nyilvánvaló színbeli különbségekre támaszkodnak, mint a zöld és piros paradicsom közötti eltérés, hanem a betegségre vagy zúzódásra utaló, finomabb megjelenésbeli különbségekre is.

## Képosztályozás gépi tanulással

A hagyományos programozás során adatokat veszünk, algoritmust alkalmazunk rájuk, majd eredményt kapunk. Például az előző projektben GPS-koordinátákat és egy geokerítést vettél, alkalmaztad az Azure Maps által biztosított algoritmust, majd eredményül azt kaptad, hogy a pont a geokerítésen belül vagy kívül van-e. Több adatot adsz meg, és több eredményt kapsz.

![A hagyományos fejlesztés bemenetet és egy algoritmust használ, majd kimenetet ad. A gépi tanulás bemeneti és kimeneti adatokat használ egy modell betanításához, ez a modell pedig új bemeneti adatokból új kimeneteket tud előállítani](../../../../../translated_images/hu/traditional-vs-ml.5c20c169621fa539.webp)

A gépi tanulás megfordítja ezt a folyamatot: ismert kimenetekkel rendelkező adatokkal kezdünk, és a gépi tanulási algoritmus tanul az adatokból. Ezután foghatod ezt a betanított algoritmust, amelyet *gépi tanulási modellnek* vagy *modellnek*, nevezünk, megadhatsz neki új adatokat, és új kimenetet kaphatsz.

> 🎓 A gépi tanulási algoritmus adatfeldolgozás közbeni tanulási folyamatát *betanításnak*. nevezzük. A bemeneteket és az ismert kimeneteket *tanítóadatoknak*.

Például bemenetként több millió éretlen banánt ábrázoló képet adhatsz a modellnek tanítóadatként, a betanítási kimenetet pedig erre állíthatod be `unripe`-ra, emellett több millió érett banánról készült képet is megadhatsz tanítóadatként, a kimenetet pedig erre állíthatod be `ripe`-ra. Az ML-algoritmus ezután létrehoz egy modellt ezek alapján az adatok alapján. Ezután adsz a modellnek egy új képet egy banánról, és az megjósolja, hogy az új képen érett vagy éretlen banán látható-e.

> 🎓 Az ML-modellek eredményeit *előrejelzéseknek*

![Két banán: az egyik érett, az előrejelzés szerint 99,7%-ban érett és 0,3%-ban éretlen; a másik éretlen, az előrejelzés szerint 1,4%-ban érett és 98,6%-ban éretlen](../../../../../translated_images/hu/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Az ML-modellek nem bináris választ adnak, hanem valószínűségeket. Például egy modellnek megadhatunk egy banánról készült képet, és azt jelezheti előre, hogy a banán `ripe` 99,7%-os valószínűséggel érett, `unripe` és 0,3%-os valószínűséggel éretlen. A kódod ezután kiválasztja a legvalószínűbb előrejelzést, és úgy dönt, hogy a banán érett.

Az ilyen képek felismerésére használt ML-modellt *képosztályozónak* nevezzük. A modell címkékkel ellátott képeket kap, majd ezek alapján osztályozza az új képeket.

> 💁 Ez leegyszerűsítés; a modellek betanítására számos más módszer is létezik, amelyekhez nem mindig kellenek címkézett kimenetek, ilyen például a felügyelet nélküli tanulás. Ha többet szeretnél megtudni az ML-ről, nézd meg ezt: [ML for beginners – 24 leckéből álló tanterv a gépi tanulásról](https://aka.ms/ML-beginners).

## Képosztályozó betanítása

Egy képosztályozó sikeres betanításához több millió képre van szükség. Kiderült azonban, hogy ha már betanítottál egy képosztályozót több millió vagy milliárd különféle képen, újra felhasználhatod, és kevés képpel is újra betaníthatod, így kiváló eredményeket érhetsz el. Ezt a folyamatot *transzfertanulásnak*.

> 🎓 A transzfertanulás során egy meglévő ML-modell tanulását visszük át egy új, új adatok alapján létrehozott modellbe.

Ha egy képosztályozót sokféle képen betanítottak, a belső működése kiválóan alkalmassá teszi alakzatok, színek és mintázatok felismerésére. A transzfertanulás lehetővé teszi, hogy a modell felhasználja mindazt, amit a képek egyes részeinek felismeréséről már megtanult, és ezt új képek felismerésére alkalmazza.

![Ha már fel tudsz ismerni alakzatokat, különféle elrendezésben hajót vagy macskát alkothatnak](../../../../../translated_images/hu/shapes-to-images.1a309f0ea88dd66f.webp)

Ezt úgy képzelheted el, mint a gyerekeknek szóló alakzatfelismerő könyveket: ha már felismered a félkört, a téglalapot és a háromszöget, ezek elrendezésétől függően felismerhetsz egy vitorlást vagy egy macskát. A képosztályozó felismeri az alakzatokat, a transzfertanulás pedig megtanítja neki, milyen kombinációból lesz hajó, macska vagy érett banán.

Számos eszköz segíthet ebben, köztük olyan felhőalapú szolgáltatások, amelyekkel betaníthatod a modelledet, majd webes API-kon keresztül használhatod.

> 💁 Ezeknek a modelleknek a betanítása rengeteg számítási kapacitást igényel, amelyet általában grafikus feldolgozóegységek, azaz GPU-k biztosítanak. Ugyanaz a speciális hardver, amelynek köszönhetően az Xbox-játékok látványosak, gépi tanulási modellek betanítására is használható. A felhő segítségével GPU-val felszerelt, nagy teljesítményű számítógépeket bérelhetsz a modellek betanításához, így csak arra az időre férhetsz hozzá a szükséges számítási kapacitáshoz, ameddig szükséged van rá.

## Custom Vision

A Custom Vision egy felhőalapú eszköz képosztályozók betanításához. Mindössze néhány kép segítségével is betaníthatsz vele egy osztályozót. A képeket feltöltheted webes portálon, webes API-n vagy SDK-n keresztül, és mindegyikhez hozzárendelhetsz egy *címkét* , amely megadja az adott kép osztályát. Ezután betaníthatod a modellt, majd tesztelheted, hogy milyen jól teljesít. Ha elégedett vagy a modellel, közzéteheted annak olyan verzióit, amelyek webes API-n vagy SDK-n keresztül érhetők el.

![Az Azure Custom Vision emblémája](../../../../../translated_images/hu/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Egy egyéni Custom Vision-modellt akár osztályonként mindössze 5 képpel is betaníthatsz, de több képpel jobb eredményt érhetsz el. Legalább 30 kép használatával még jobb eredményeket kaphatsz.

A Custom Vision a Microsoft Cognitive Services néven ismert AI-eszközeinek része. Ezek az AI-eszközök betanítás nélkül vagy kevés betanítással is használhatók. A szolgáltatások között beszédfelismerés és -fordítás, nyelvi értelmezés és képelemzés is található. Ezek Azure-szolgáltatásként ingyenes csomaggal is elérhetők.

> 💁 Az ingyenes csomag bőven elegendő egy modell létrehozásához és betanításához, majd fejlesztési célú használatához. Az ingyenes csomag korlátairól itt olvashatsz: [Custom Vision-korlátok és kvóták – Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Feladat – Cognitive Services-erőforrás létrehozása

A Custom Vision használatához először két Cognitive Services-erőforrást kell létrehoznod az Azure-ban az Azure CLI segítségével: egyet a Custom Vision betanításához, egyet pedig a Custom Vision-előrejelzéshez.

1. Hozz létre egy erőforráscsoportot ehhez a projekthez a következő néven: `fruit-quality-detector`

1. Az alábbi paranccsal hozz létre egy ingyenes Custom Vision-betanítási erőforrást:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Cseréld le a `<location>` részt arra a régióra, amelyet az erőforráscsoport létrehozásakor használtál.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Használd a `S0` SKU-t, ha már van egy ingyenes fiókod valamelyik Cognitive Services-szolgáltatáshoz.

1. Az alábbi paranccsal hozz létre egy ingyenes Custom Vision-előrejelzési erőforrást:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Cseréld le a `<location>` részt arra a régióra, amelyet az erőforráscsoport létrehozásakor használtál.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Feladat – képosztályozó-projekt létrehozása

1. Nyisd meg a Custom Vision portált ezen a címen: [CustomVision.ai](https://customvision.ai), majd jelentkezz be az Azure-fiókodhoz használt Microsoft-fiókkal.

1. Kövesd az útmutató [új projekt létrehozása című részét a Microsoft Docs osztályozó létrehozásáról szóló rövid útmutatójában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) , és hozz létre egy új Custom Vision-projektet. A felhasználói felület változhat, ezért ez a dokumentáció mindig a legfrissebb tájékoztatás.

    A projekt neve legyen `fruit-quality-detector`.

    A projekt létrehozásakor ügyelj arra, hogy a korábban létrehozott `fruit-quality-detector-training` erőforrást használd. Válaszd a *Classification* projekttípust, a *Multiclass* osztályozási típust, valamint a *Food* domaint.

    ![A Custom Vision-projekt beállításai: a projekt neve fruit-quality-detector, nincs leírás, az erőforrás fruit-quality-detector-training, a projekttípus classification, az osztályozási típus multiclass, a domain pedig food](../../../../../translated_images/hu/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Szánj egy kis időt a képosztályozó Custom Vision-felületének felfedezésére.

### Feladat – képosztályozó-projekt betanítása

Egy képosztályozó betanításához több gyümölcsről készült képre lesz szükséged, jó és rossz minőségűekre egyaránt, amelyeket jóként és rosszként címkézhetsz, például egy érett és egy túlérett banán képére.

> 💁 Ezek az osztályozók bármilyen képet osztályozhatnak, ezért ha nincs kéznél különböző minőségű gyümölcs, használhatsz kétféle gyümölcsöt vagy macskákat és kutyákat!

Ideális esetben minden képen csak a gyümölcs szerepeljen, egységes háttérrel vagy sokféle háttérrel. Ügyelj arra, hogy a háttérben ne legyen semmi, ami kifejezetten az érett vagy éretlen gyümölcsre jellemző.

> 💁 Fontos, hogy ne legyenek olyan meghatározott hátterek vagy tárgyak, amelyek nem kapcsolódnak az adott címke szerinti osztályozáshoz, különben az osztályozó esetleg a háttér alapján végez osztályozást. Egy bőrrákot felismerő osztályozót normál és rákos anyajegyek képein tanítottak be, de a rákosak mindegyike mellett vonalzó volt a méret megmérésére. Kiderült, hogy az osztályozó csaknem 100%-os pontossággal ismerte fel a képeken a vonalzókat, nem pedig a rákos anyajegyeket.

A képosztályozók nagyon alacsony felbontású képeken működnek. A Custom Vision például legfeljebb 10240x10240 képpontos tanító- és előrejelzési képeket tud fogadni, de a modellt 227x227 képpontos képeken tanítja és futtatja. A nagyobb képeket erre a méretre kicsinyíti, ezért ügyelj arra, hogy az osztályozni kívánt dolog a kép nagy részét elfoglalja, különben túl kicsi lehet az osztályozó által használt kisebb képen.

1. Gyűjts képeket az osztályozódhoz. Az osztályozó betanításához címkénként legalább 5 képre lesz szükséged, de minél több van, annál jobb. Az osztályozó teszteléséhez néhány további képre is szükséged lesz. Ezek mind ugyanarról a dologról készült, különböző képek legyenek. Például:

    * Készíts legalább 7 képet 2 érett banánról, mindkettőről néhány különböző szögből (5-öt a tanításhoz, 2-t a teszteléshez), de ideális esetben ennél többet.

        ![Képek 2 különböző banánról](../../../../../translated_images/hu/banana-training-images.530eb203346d73bc.webp)

    * Ismételd meg ugyanezt a folyamatot 2 éretlen banánnal

    Legalább 10 tanítóképnek kell lennie, legalább 5 érett és 5 éretlen banánnal, továbbá 4 tesztképnek, 2 érett és 2 éretlen banánról. A képek PNG vagy JPEG formátumúak legyenek, és méretük ne haladja meg a 6 MB-ot. Ha például iPhone-nal készíted őket, nagy felbontású HEIC-képek lehetnek, ezért át kell alakítanod, és esetleg le is kell kicsinyítened őket. Minél több kép van, annál jobb, és az érett, illetve éretlen banánokról készült képek száma legyen nagyjából azonos.

    Ha nincs érett és éretlen gyümölcsöd is, használhatsz különböző gyümölcsöket vagy bármilyen két elérhető tárgyat. Példaképeket is találhatsz az [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) mappában, ahol érett és éretlen banánokról készült képek vannak, amelyeket felhasználhatsz.

1. Kövesd a [képek feltöltése és címkézése című részt a Microsoft dokumentációjának osztályozó létrehozásáról szóló rövid útmutatójában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) a tanítóképek feltöltéséhez. Az érett gyümölcsöket címkézd így: `ripe`, az éretlen gyümölcsöket pedig így: `unripe`.

    ![Az érett és éretlen banánokról készült képek feltöltését bemutató párbeszédpanelek](../../../../../translated_images/hu/image-upload-bananas.0751639f3815e0ec.webp)

1. Kövesd a [az osztályozó betanítása című részt a Microsoft dokumentációjának osztályozó létrehozásáról szóló rövid útmutatójában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) az osztályozó feltöltött képekkel való betanításához.

    A rendszer felkínálja a tanítás típusának kiválasztását. Válaszd a **Quick Training**.

Ezután az osztályozó betanítása elindul. A folyamat befejezése néhány percet vesz igénybe.

> 🍌 Ha úgy döntesz, hogy megeszed a gyümölcseidet, miközben az osztályozó betanítása folyik, előbb győződj meg róla, hogy elegendő tesztképed van!

## A képosztályozó tesztelése

Miután az osztályozó betanítása befejeződött, tesztelheted úgy, hogy egy új képet adsz meg neki osztályozásra.

### Feladat – teszteld a képosztályozódat

1. Kövesd a [a modell teszteléséről szóló dokumentációt a Microsoft dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) a képosztályozó teszteléséhez. A korábban létrehozott tesztképeket használd, ne azokat, amelyeket a betanításhoz használtál.

    ![Egy éretlen banánt éretlenként jósolt meg, 98,9%-os valószínűséggel; az érettként való besorolás valószínűsége 1,1%](../../../../../translated_images/hu/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Próbáld ki az összes rendelkezésedre álló tesztképet, és figyeld meg a valószínűségeket.

## A képosztályozó újbóli betanítása

Az osztályozó tesztelésekor előfordulhat, hogy nem a várt eredményeket kapod. A képosztályozók gépi tanulással jósolják meg, mi látható egy képen. Ehhez annak valószínűségeit veszik alapul, hogy a kép bizonyos jellemzői megfelelnek-e egy adott címkének. Nem értik, mi látható a képen – nem tudják, mi az a banán, és azt sem értik, mitől banán egy banán, nem pedig csónak. Az osztályozó teljesítményét javíthatod azzal, ha újra betanítod azokon a képeken, amelyeket rosszul osztályozott.

Valahányszor előrejelzést készítesz a gyors tesztelési lehetőséggel, a rendszer eltárolja a képet és az eredményeket. Ezeket a képeket felhasználhatod a modell újbóli betanításához.

### Feladat – tanítsd be újra a képosztályozódat

1. Kövesd a [az előrejelzett kép felhasználása a betanításhoz című dokumentációt a Microsoft dokumentációjában](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) a modell újbóli betanításához, minden képhez a megfelelő címkét használva.

1. A modell újbóli betanítása után teszteld új képekkel.

---

## 🚀 Kihívás

Szerinted mi történne, ha banánokon betanított modellt használnál egy eperről, egy felfújható banánról, egy banánjelmezbe öltözött emberről vagy akár egy sárga rajzfilmfiguráról, például a Simpson család egyik szereplőjéről készült képpel?

Próbáld ki, és nézd meg, milyen előrejelzéseket ad. Kipróbálható képeket a [Bing képkeresővel](https://www.bing.com/images/trending).

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Áttekintés és önálló tanulás

* Az osztályozó betanításakor a következő értékeket láthattad: *Precizitás*, *Visszahívás*, és *AP* amelyek a létrehozott modellt jellemzik. Olvass utána ezeknek az értékeknek a Microsoft dokumentációjának osztályozó létrehozásáról szóló rövid útmutatójában, az [az osztályozó értékelése című részben](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Olvass utána, hogyan javíthatod az osztályozódat a Microsoft dokumentációjának [a Custom Vision-modell javításáról szóló részében](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Feladat

[Tanítsd be az osztályozódat többféle gyümölcs és zöldség felismerésére](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->