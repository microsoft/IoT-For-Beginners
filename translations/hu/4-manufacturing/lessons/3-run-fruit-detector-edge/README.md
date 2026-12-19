# Futtasd a gyümölcsdetektort a peremhálózaton

![Az óra áttekintése sketchnote formában](../../../../../translated_images/hu/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez a videó áttekintést nyújt a képosztályozók IoT-eszközökön való futtatásáról; ezzel foglalkozik ez a lecke.

[![Custom Vision AI az Azure IoT Edge-en](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Bevezetés

Az előző leckében a képosztályozóddal érett és éretlen gyümölcsöket osztályoztál, ehhez pedig az IoT-eszközöd kamerájával készített képet az interneten keresztül egy felhőszolgáltatásnak küldted. Ezek a hívások időigényesek és pénzbe kerülnek, valamint az általad használt képadatok típusától függően adatvédelmi következményekkel is járhatnak.

Ebben a leckében megtudhatod, hogyan futtathatók gépi tanulási (ML) modellek a peremhálózaton – a saját hálózatodon működő IoT-eszközökön, nem pedig a felhőben. Megismered a peremhálózati számítástechnika előnyeit és hátrányait a felhőalapú számítástechnikával szemben, azt, hogyan helyezheted üzembe az AI-modellt a peremhálózaton, és hogyan érheted el azt az IoT-eszközödről.

Ebben a leckében a következőkről lesz szó:

* [Peremhálózati számítástechnika](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge-eszköz regisztrálása](#register-an-iot-edge-device)
* [IoT Edge-eszköz beállítása](#set-up-an-iot-edge-device)
* [Modell exportálása](#export-your-model)
* [Konténer előkészítése üzembe helyezéshez](#prepare-your-container-for-deployment)
* [Konténer üzembe helyezése](#deploy-your-container)
* [IoT Edge-eszköz használata](#use-your-iot-edge-device)

## Peremhálózati számítástechnika

A peremhálózati számítástechnika lényege, hogy az IoT-adatokat feldolgozó számítógépek a lehető legközelebb legyenek az adatok keletkezési helyéhez. Ahelyett, hogy ez a feldolgozás a felhőben történne, a felhő peremére – a belső hálózatodra – kerül.

![Architektúra-ábra, amely a felhő internetes szolgáltatásait és a helyi hálózaton lévő IoT-eszközöket mutatja](../../../../../translated_images/hu/cloud-without-edge.b4da641f6022c95e.webp)

Az eddigi leckékben az eszközök adatokat gyűjtöttek és küldtek a felhőbe elemzésre, szerver nélküli függvények futtatására vagy felhőbeli AI-modellek használatára.

![Architektúra-ábra, amely a helyi hálózaton lévő IoT-eszközöket és az azokhoz csatlakozó peremhálózati eszközöket mutatja; ezek a peremhálózati eszközök pedig a felhőhöz csatlakoznak](../../../../../translated_images/hu/cloud-with-edge.1e26462c62c126fe.webp)

A peremhálózati számítástechnika során a felhőszolgáltatások egy részét a felhőből az IoT-eszközökkel azonos hálózaton működő számítógépekre helyezzük át, és csak szükség esetén kommunikálunk a felhővel. Például futtathatsz AI-modelleket peremhálózati eszközökön, hogy megállapítsák a gyümölcsök érettségét, és csak az elemzés eredményét küldd vissza a felhőbe, például az érett és éretlen gyümölcsök számát.

✅ Gondold végig az eddig elkészített IoT-alkalmazásaidat. Mely részeiket lehetne a peremhálózatra áthelyezni?

### Előnyök

A peremhálózati számítástechnika előnyei:

1. **Sebesség** – a peremhálózati számítástechnika ideális az időérzékeny adatok kezelésére, mivel a műveletek az eszközzel azonos hálózaton történnek, nem pedig az interneten keresztül. Ez nagyobb sebességet tesz lehetővé, mivel a belső hálózatok lényegesen gyorsabbak lehetnek az internetkapcsolatoknál, és az adatoknak sokkal rövidebb utat kell megtenniük.

    > 💁 Bár az internetkapcsolatokhoz használt optikai kábeleken az adatok fénysebességgel haladhatnak, az adatoknak időbe telhet, mire eljutnak a világ másik felén lévő felhőszolgáltatókhoz. Ha például Európából küldesz adatokat az Egyesült Államok felhőszolgáltatásaiba, az adatoknak legalább 28 ms-ra van szükségük ahhoz, hogy az Atlanti-óceánt optikai kábelen átszeljék. Ez még nem veszi figyelembe az adatok transzatlanti kábelhez juttatásához, elektromos jelekről fényjelekké alakításához, majd a túloldalon történő visszaalakításához, illetve az optikai kábeltől a felhőszolgáltatóhoz való eljuttatásához szükséges időt.

    A peremhálózati számítástechnika kevesebb hálózati forgalmat is igényel, csökkentve annak kockázatát, hogy az internetkapcsolat korlátozott sávszélességének túlterheltsége lelassítsa az adataidat.

1. **Távoli elérhetőség** – a peremhálózati számítástechnika akkor is működik, ha a kapcsolat korlátozott vagy nincs, illetve ha a folyamatos kapcsolódás túl költséges. Ilyen például a munkavégzés olyan humanitárius katasztrófa sújtotta területeken, ahol korlátozott az infrastruktúra, vagy a fejlődő országokban.

1. **Alacsonyabb költségek** – az adatgyűjtés, -tárolás és -elemzés, valamint a műveletek elindítása a peremhálózati eszközön csökkenti a felhőszolgáltatások használatát, ami mérsékelheti az IoT-alkalmazás összköltségét. Az utóbbi időben egyre több, peremhálózati számítástechnikára tervezett eszköz jelent meg, például olyan AI-gyorsító kártyák, mint a [az NVIDIA Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), amely GPU-alapú hardverrel képes AI-feladatokat futtatni olyan eszközökön, amelyek kevesebbe kerülnek, mint$100.

1. **Adatvédelem és biztonság** – a peremhálózati számítástechnika esetén az adatok a hálózatodon maradnak, és nem kerülnek fel a felhőbe. Ez gyakran előnyös az érzékeny és személyazonosításra alkalmas adatoknál, különösen azért, mert az adatokat nem kell tárolni az elemzésük után, ami jelentősen csökkenti az adatszivárgás kockázatát. Ilyen adat például az egészségügyi adat és a biztonsági kamerák felvétele.

1. **Nem biztonságos eszközök kezelése** – ha ismert biztonsági hiányosságokkal rendelkező eszközeid vannak, amelyeket nem szeretnél közvetlenül a hálózatodhoz vagy az internethez csatlakoztatni, külön hálózatra kapcsolhatod őket egy IoT Edge átjáróeszközön keresztül. Ez a peremhálózati eszköz ezután a tágabb hálózatodhoz vagy az internethez is csatlakozhat, és kezelheti az adatforgalmat mindkét irányban.

1. **Nem kompatibilis eszközök támogatása** – ha vannak olyan eszközeid, amelyek nem tudnak csatlakozni az IoT Hubhoz – például csak HTTP-kapcsolaton keresztül csatlakoznak, vagy csak Bluetooth-kapcsolattal rendelkeznek –, használhatsz IoT Edge-eszközt átjáróként, amely továbbítja az üzeneteket az IoT Hubnak.

✅ Nézz utána: Milyen további előnyei lehetnek a peremhálózati számítástechnikának?

### Hátrányok

A peremhálózati számítástechnikának hátrányai is vannak; bizonyos esetekben a felhő lehet a jobb választás:

1. **Skálázhatóság és rugalmasság** – a felhőalapú számítástechnika valós időben képes alkalmazkodni a hálózati és adatigényekhez a kiszolgálók és más erőforrások hozzáadásával vagy számának csökkentésével. További peremhálózati számítógépek hozzáadásához manuálisan kell új eszközöket telepíteni.

1. **Megbízhatóság és hibatűrés** – a felhőalapú számítástechnika több, gyakran több helyszínen elhelyezkedő kiszolgálót biztosít a redundancia és a katasztrófa utáni helyreállítás érdekében. Ugyanilyen szintű redundancia biztosítása a peremhálózaton jelentős beruházást és sok konfigurációs munkát igényel.

1. **Karbantartás** – a felhőszolgáltatók gondoskodnak a rendszerek karbantartásáról és frissítéséről.

✅ Nézz utána: Milyen további hátrányai lehetnek a peremhálózati számítástechnikának?

A hátrányok tulajdonképpen a felhő használatának előnyeivel ellentétesek – ezeket az eszközöket neked kell megépítened és kezelned, ahelyett, hogy a felhőszolgáltatók szakértelmére és méretgazdaságosságára támaszkodnál.

A kockázatok egy részét a peremhálózati számítástechnika sajátosságai enyhítik. Ha például egy gyárban adatokat gyűjtesz a gépekről egy peremhálózati eszközzel, nem kell bizonyos katasztrófa-helyreállítási esetekkel foglalkoznod. Ha megszűnik az áramellátás a gyárban, nincs szükséged tartalék peremhálózati eszközre, mivel az adatokat előállító gépek is áram nélkül maradnak, így a feldolgozásuk is leáll.

Az IoT-rendszerek esetében gyakran a felhőalapú és a peremhálózati számítástechnika kombinációjára van szükség, és az egyes szolgáltatásokat a rendszer, az ügyfelek és a karbantartók igényei szerint érdemes használni.

## Azure IoT Edge

![Az Azure IoT Edge emblémája](../../../../../translated_images/hu/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Az Azure IoT Edge egy olyan szolgáltatás, amely segít a számítási feladatok felhőből a peremhálózatra helyezésében. Beállíthatsz egy eszközt peremhálózati eszközként, majd a felhőből kódot helyezhetsz üzembe rajta. Így kombinálhatod a felhő és a peremhálózat képességeit.

> 🎓 *A számítási feladat* kifejezés bármilyen munkát végző szolgáltatást jelöl, például AI-modelleket, alkalmazásokat vagy szerver nélküli függvényeket.

Például betaníthatsz egy képosztályozót a felhőben, majd onnan üzembe helyezheted egy peremhálózati eszközön. Ezután az IoT-eszközöd a képeket osztályozásra a peremhálózati eszköznek küldi el, ahelyett, hogy az interneten keresztül továbbítaná őket. Ha a modell új változatát szeretnéd üzembe helyezni, betaníthatod a felhőben, majd az IoT Edge segítségével frissítheted a peremhálózati eszközön futó modellt az új változatra.

> 🎓 Az IoT Edge-en üzembe helyezett szoftvereket *moduloknak*. nevezzük. Alapértelmezés szerint az IoT Edge olyan modulokat futtat, amelyek kommunikálnak az IoT Hubbal, például a `edgeAgent` és `edgeHub` modulokat. A képosztályozó üzembe helyezésekor az egy további modulként kerül telepítésre.

Az IoT Edge az IoT Hubba van beépítve, ezért a peremhálózati eszközöket ugyanazzal a szolgáltatással kezelheted, mint az IoT-eszközöket, azonos biztonsági szint mellett.

Az IoT Edge a kódot *konténerekből* futtatja – ezek olyan önálló alkalmazások, amelyek a számítógép többi alkalmazásától elkülönítve működnek. A konténer úgy viselkedik, mint egy különálló számítógép a számítógépeden belül, saját szoftverekkel, szolgáltatásokkal és alkalmazásokkal. A konténerek általában nem férnek hozzá semmihez a számítógépeden, hacsak nem osztasz meg velük például egy mappát. A konténer ezután egy nyitott porton keresztül teszi elérhetővé a szolgáltatásait, amelyhez csatlakozhatsz, vagy amelyet elérhetővé tehetsz a hálózatodon.

![Konténerhez irányított webes kérés](../../../../../translated_images/hu/container-web-browser.4ee81dd4f0d8838c.webp)

Például futtathatsz egy webhelyet tartalmazó konténert a 80-as porton, amely az alapértelmezett HTTP-port, majd a számítógépeden is elérhetővé teheted a 80-as porton.

✅ Nézz utána: Olvass a konténerekről és az olyan szolgáltatásokról, mint a Docker vagy a Moby.

A Custom Vision segítségével letölthetsz képosztályozókat, és konténerekként helyezheted üzembe őket, akár közvetlenül egy eszközön futtatva, akár az IoT Edge-en keresztül. A konténerben futó osztályozók a felhőbeli változattal megegyező REST API-n keresztül érhetők el, azzal a különbséggel, hogy a végpont a konténert futtató peremhálózati eszközre mutat.

## IoT Edge-eszköz regisztrálása

Az IoT Edge-eszköz használatához regisztrálni kell azt az IoT Hubban.

### Feladat – IoT Edge-eszköz regisztrálása

1. Hozz létre egy IoT Hubot a következőben: `fruit-quality-detector` erőforráscsoport. Adj neki egy egyedi, ezen alapuló nevet: `fruit-quality-detector`.

1. Regisztrálj egy ilyen nevű IoT Edge-eszközt: `fruit-quality-detector-edge` az IoT Hubodban. A parancs hasonló a nem peremhálózati eszközök regisztrálására használthoz, azzal a különbséggel, hogy meg kell adnod a `--edge-enabled` jelzőt.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Cseréld le a következőt: `<hub_name>` az IoT Hubod nevére.

1. Az alábbi paranccsal kérd le az eszköz kapcsolati karakterláncát:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Cseréld le a következőt: `<hub_name>` az IoT Hubod nevére.

    Take a copy of the connection string that is shown in the output.

## IoT Edge-eszköz beállítása

Miután létrehoztad a peremhálózati eszköz regisztrációját az IoT Hubban, beállíthatod magát az eszközt.

### Feladat – az IoT Edge-futtatókörnyezet telepítése és elindítása

**Az IoT Edge-futtatókörnyezet csak Linux-konténereket futtat.** Linuxon futtatható, Windowson pedig Linux rendszerű virtuális gépen.

* Ha Raspberry Pi-t használsz IoT-eszközként, azon a Linux egy támogatott verziója fut, így az IoT Edge-futtatókörnyezet is működtethető rajta. Kövesd ezt az útmutatót: [Az Azure IoT Edge telepítése Linuxra – útmutató a Microsoft dokumentációjában](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) az IoT Edge telepítéséhez és a kapcsolati karakterlánc beállításához.

    > 💁 Ne feledd, a Raspberry Pi OS a Debian Linux egyik változata.

* Ha nem Raspberry Pi-t használsz, hanem Linuxot futtató számítógéped van, azon is futtathatod az IoT Edge-futtatókörnyezetet. Kövesd ezt az útmutatót: [Az Azure IoT Edge telepítése Linuxra – útmutató a Microsoft dokumentációjában](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) az IoT Edge telepítéséhez és a kapcsolati karakterlánc beállításához.

* Ha Windowst használsz, Linux rendszerű virtuális gépre telepítheted az IoT Edge-futtatókörnyezetet. Ehhez kövesd az alábbi útmutató [„Az IoT Edge-futtatókörnyezet telepítése és elindítása” című részét a Microsoft dokumentációjában található „Az első IoT Edge-modul üzembe helyezése Windows-eszközön” rövid útmutatóból](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). A *Modul üzembe helyezése* című résznél megállhatsz.

* Ha macOS-t használsz, létrehozhatsz egy (VM-et) a felhőben, és azt használhatod IoT Edge-eszközként. Ezek olyan számítógépek, amelyeket a felhőben hozhatsz létre, és az interneten keresztül érhetsz el. Létrehozhatsz egy Linux rendszerű virtuális gépet, amelyen telepítve van az IoT Edge. Kövesd ezt az útmutatót: [IoT Edge-et futtató virtuális gép létrehozása](vm-iotedge.md) az ehhez szükséges útmutatásért.

## Modell exportálása

Ahhoz, hogy az osztályozó a peremhálózaton fusson, exportálni kell a Custom Visionből. A Custom Vision kétféle modellt tud létrehozni: standard és kompakt modelleket. A kompakt modellek különböző technikákkal csökkentik a modell méretét, így az elég kicsi lesz ahhoz, hogy letöltsék és IoT-eszközökön üzembe helyezzék.

A képosztályozó létrehozásakor a *Food* tartományt használtad; ez a modellváltozat élelmiszerekről készült képeken való betanításra van optimalizálva. A Custom Visionben módosíthatod a projekted tartományát, és a betanítási adataidat használva új modellt taníthatsz be az új tartománnyal. A Custom Vision által támogatott összes tartomány standard és kompakt változatban is elérhető.

### Feladat – a modell betanítása a Food (kompakt) tartomány használatával

1. Nyisd meg a Custom Vision portált itt: [CustomVision.ai](https://customvision.ai) és jelentkezz be, ha még nem tetted meg. Ezután nyisd meg a `fruit-quality-detector` projektedet.

1. Válaszd a **Beállítások** gombot ((a ⚙ ikont).)

1. A *Tartományok* listából válaszd ki a *Food (kompakt változatát)*

1. Az *Exportálási képességek*, győződj meg róla, hogy *Alapplatformok (Tensorflow, CoreML, ONNX, ...)* van kiválasztva.

1. A Beállítások oldal alján válaszd a **Módosítások mentése**.

1. Tanítsd újra a modellt a **Tanítás** gombbal, és válaszd a *Gyors betanítás*.

### Feladat – a modell exportálása

A modell betanítása után konténerként kell exportálni.

1. Válaszd a **Teljesítmény** lapot, és keresd meg a kompakt tartománnyal betanított legújabb iterációdat.

1. Válaszd az **Exportálás** gombot felül.

1. Válaszd a **DockerFile**, lehetőséget, majd válassz az edge-eszközödnek megfelelő verziót:

    * Ha az IoT Edge-et Linuxot vagy Windowst futtató számítógépen, illetve virtuális gépen használod, válaszd a *Linux* verziót.
    * Ha az IoT Edge-et Raspberry Pi eszközön használod, válaszd az *ARM (Raspberry Pi 3)* verziót.

    > 🎓 A Docker a konténerek kezelésének egyik legnépszerűbb eszköze, a DockerFile pedig a konténer beállítására vonatkozó utasítások gyűjteménye.

1. Válaszd az **Exportálás** lehetőséget, hogy a Custom Vision létrehozza a megfelelő fájlokat, majd **Töltse le** azokat egy zipfájlban.

1. Mentsd a fájlokat a számítógépedre, majd csomagold ki a mappát.

## A konténer előkészítése az üzembe helyezéshez

![A konténereket egy konténerregisztrációs tárba építik és töltik fel, majd onnan helyezik üzembe egy edge-eszközön az IoT Edge használatával](../../../../../translated_images/hu/container-edge-flow.c246050dd60ceefd.webp)

Miután letöltötted a modellt, konténerré kell építeni, majd fel kell tölteni egy konténerregisztrációs tárba – egy online helyre, ahol konténereket tárolhatsz. Az IoT Edge ezután letöltheti a konténert a regisztrációs tárból, és feltöltheti az eszközödre.

![Az Azure Container Registry emblémája](../../../../../translated_images/hu/azure-container-registry-logo.09494206991d4b29.webp)

Ebben a leckében az Azure Container Registryt fogod használni konténerregisztrációs tárként. Ez a szolgáltatás nem ingyenes, ezért a költségek csökkentése érdekében ne felejtsd el [törölni a projektedet](../../../clean-up.md) miután végeztél.

> 💁 Az Azure Container Registry használatának költségeit az [Azure Container Registry díjszabási oldalán](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Feladat – a Docker telepítése

Az osztályozó felépítéséhez és üzembe helyezéséhez szükség lehet a [Docker](https://www.docker.com/).

telepítésére. Ezt csak akkor kell megtenned, ha a konténert egy másik eszközön tervezed felépíteni, mint amelyre az IoT Edge-et telepítetted – az IoT Edge telepítése során a Docker is települ.

1. Ha az IoT Edge-eszköztől eltérő eszközön építed fel a Docker-konténert, kövesd a Docker telepítési útmutatóját a [Docker telepítési oldalán](https://www.docker.com/products/docker-desktop) a Docker Desktop vagy a Docker Engine telepítéséhez. Telepítés után ellenőrizd, hogy fut-e.

### Feladat – konténerregisztrációs tár létrehozása

1. Futtasd a következő parancsot a terminálban vagy a parancssorban egy Azure Container Registry-erőforrás létrehozásához:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Cseréld le `<Container registry name>` a konténerregisztrációs tár egyedi nevére; csak betűket és számokat használj. A nevet a következő köré építsd: `fruitqualitydetector`. Ez a név a konténerregisztrációs tár elérésére szolgáló URL része lesz, ezért globálisan egyedinek kell lennie.

1. Jelentkezz be az Azure Container Registrybe a következő paranccsal:

    ```sh
    az acr login --name <Container registry name>
    ```

    Cseréld le `<Container registry name>` a konténerregisztrációs tárhoz használt névre.

1. Állítsd a konténerregisztrációs tárat rendszergazdai módba, hogy jelszót generálhass a következő paranccsal:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Cseréld le `<Container registry name>` a konténerregisztrációs tárhoz használt névre.

1. Generálj jelszavakat a konténerregisztrációs tárhoz a következő paranccsal:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Cseréld le `<Container registry name>` a konténerregisztrációs tárhoz használt névre.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Feladat – a konténer felépítése

A Custom Visionből letöltött fájl egy DockerFile volt, amely a konténer felépítésére vonatkozó utasításokat, valamint a konténerben futó alkalmazáskódot tartalmazza. Az alkalmazáskód a saját Vision-modellt szolgálja ki, és egy REST API-t biztosít a meghívásához. A Docker segítségével címkézett konténert építhetsz a DockerFile-ból, majd feltöltheted a konténerregisztrációs tárba.

> 🎓 A konténerek címkéje határozza meg a nevüket és a verziójukat. Ha frissíteni kell egy konténert, felépítheted ugyanazzal a címkével, de újabb verzióval.

1. Nyisd meg a terminált vagy a parancssort, és lépj abba a mappába, ahová kicsomagoltad a Custom Visionből letöltött modellt.

1. Futtasd a következő parancsot a rendszerkép felépítéséhez és címkézéséhez:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Cseréld le `<platform>` annak a platformnak a nevére, amelyen ez a konténer futni fog. Ha az IoT Edge-et Raspberry Pi eszközön futtatod, állítsd ezt erre: `linux/armhf`, egyébként pedig állítsd erre: `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Feladat – a konténer feltöltése a konténerregisztrációs tárba

1. A konténerregisztrációs tárba való feltöltéshez használd a következő parancsot:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Cseréld le `<Container registry name>` a konténerregisztrációs tárhoz használt névre.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. A feltöltés ellenőrzéséhez a következő paranccsal listázhatod a regisztrációs tárban található konténereket:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Cseréld le `<Container registry name>` a konténerregisztrációs tárhoz használt névre.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    A kimenetben megjelenik az osztályozód.

## A konténer üzembe helyezése

A konténer most már üzembe helyezhető az IoT Edge-eszközödön. Ehhez meg kell adnod egy üzembehelyezési jegyzéket – egy JSON-dokumentumot, amely felsorolja az edge-eszközön üzembe helyezendő modulokat.

### Feladat – az üzembehelyezési jegyzék létrehozása

1. Hozz létre egy új fájlt ezzel a névvel: `deployment.json` valahol a számítógépeden.

1. Add hozzá a következőket a fájlhoz:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Ezt a fájlt a következő mappában találod: [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Az üzembehelyezési jegyzéket tartalmazó mappából futtasd a következő parancsot:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Cseréld le `<hub_name>` az IoT Hub nevére.

    The image classifier module will be deployed to your edge device.

### Feladat – az osztályozó futásának ellenőrzése

1. Csatlakozz az IoT Edge-eszközhöz:

    * Ha Raspberry Pi eszközt használsz az IoT Edge futtatására, csatlakozz SSH-val a terminálból vagy a VS Code távoli SSH-munkamenetén keresztül.
    * Ha az IoT Edge-et Windowson futó Linux-konténerben használod, kövesd az útmutató lépéseit: [a sikeres konfiguráció ellenőrzése](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) az IoT Edge-eszközhöz való csatlakozáshoz.
    * Ha virtuális gépen futtatod az IoT Edge-et, SSH-val csatlakozhatsz a géphez a következővel: `adminUsername` és `password` amelyet a virtuális gép létrehozásakor állítottál be; használd az IP-címet vagy a DNS-nevet:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Vagy:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Amikor a rendszer kéri, írd be a jelszavadat.

1. A csatlakozás után futtasd a következő parancsot az IoT Edge-modulok listájának megjelenítéséhez:

    ```sh
    iotedge list
    ```

    > 💁 Előfordulhat, hogy ezt a parancsot a következővel kell futtatnod: `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Ellenőrizd az Image classifier modul naplóit a következő paranccsal:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Előfordulhat, hogy ezt a parancsot a következővel kell futtatnod: `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Feladat – a kép osztályozójának tesztelése

1. A CURL segítségével tesztelheted a kép osztályozóját az IoT Edge-ügynököt futtató számítógép IP-címével vagy állomásnevével. Keresd meg az IP-címet:

    * Ha ugyanazt a gépet használod, amelyen az IoT Edge fut, állomásnévként használhatod ezt: `localhost` hostnévként.
    * Virtuális gép használatakor a virtuális gép IP-címét vagy DNS-nevét is használhatod.
    * Egyébként az IoT Edge-et futtató gép IP-címét így szerezheted meg:
      * Windows 10 esetén kövesd az útmutatót: [az IP-cím megkeresése](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS esetén kövesd az útmutatót: [hogyan keresd meg az IP-címedet Macen](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux esetén olvasd el a saját IP-cím megkereséséről szóló részt ebben az útmutatóban: [hogyan keresd meg az IP-címedet Linuxon](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. A konténert egy helyi fájllal tesztelheted a következő curl parancs futtatásával:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Cseréld le `<IP address or name>` az IoT Edge-et futtató számítógép IP-címére vagy állomásnevére. Cseréld le `<file_Name>` a tesztelendő fájl nevére.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Itt nem kell előrejelzési kulcsot megadni, mivel ez nem használ Azure-erőforrást. Ehelyett a biztonságot a belső hálózaton, a belső biztonsági igények alapján kell beállítani, nem pedig egy nyilvános végpontra és API-kulcsra támaszkodva.

## Az IoT Edge-eszköz használata

Most, hogy az osztályozó üzembe került egy IoT Edge-eszközön, használhatod az IoT-eszközödről.

### Feladat – az IoT Edge-eszköz használata

A megfelelő útmutatót követve osztályozz képeket az IoT Edge-eszközön futó osztályozóval:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Egykártyás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer.md)

### A modell újratanítása

Az IoT Edge-en futó kép osztályozók egyik hátránya, hogy nincsenek összekapcsolva a Custom Vision-projekttel. Ha megnézed a Custom Vision **Előrejelzések** lapját, nem látod az Edge-alapú osztályozóval osztályozott képeket.

Ez a várt működés: a képek nem kerülnek a felhőbe osztályozásra, ezért ott nem lesznek elérhetők. Az IoT Edge használatának egyik előnye az adatvédelem, mivel a képek nem hagyják el a hálózatodat; egy másik előnye pedig az offline működés, így nem kell képeket feltölteni, amikor az eszköz nem csatlakozik az internethez. Hátránya a modell továbbfejlesztése: más módot kell kialakítanod a képek tárolására, hogy azokat manuálisan újra lehessen osztályozni, és így javítani, illetve újratanítani lehessen a kép osztályozóját.

✅ Gondold át, hogyan lehetne képeket feltölteni az osztályozó újratanításához.

---

## 🚀 Kihívás

A mesterségesintelligencia-modellek edge-eszközökön való futtatása gyorsabb lehet, mint a felhőben, mivel rövidebb a hálózati út. Lassabb is lehet azonban, mert a modellt futtató hardver nem feltétlenül olyan nagy teljesítményű, mint a felhő.

Végezz időméréseket, és hasonlítsd össze, hogy az edge-eszközöd meghívása gyorsabb vagy lassabb-e, mint a felhő meghívása. Gondold át, mi magyarázhatja az eltérést vagy annak hiányát. Nézz utána, hogyan futtathatók gyorsabban a mesterségesintelligencia-modellek edge-eszközökön speciális hardver használatával.

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Áttekintés és önálló tanulás

* Olvass többet a konténerekről a Wikipédián, a [operációsrendszer-szintű virtualizációról szóló oldalon](https://wikipedia.org/wiki/OS-level_virtualization)
* Olvass többet az edge computingról, különös tekintettel arra, hogyan segítheti az 5G az edge computing terjedését ebben a [NetworkWorld-cikkben: mi az edge computing, és miért fontos?](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Tudj meg többet az IoT Edge-en futó mesterségesintelligencia-szolgáltatásokról a [Learn Live Microsoft Channel9-epizódjából, amely bemutatja, hogyan használható az Azure IoT Edge egy előre elkészített, edge-en futó mesterségesintelligencia-szolgáltatással nyelvfelismerésre](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Feladat

[Más szolgáltatások futtatása az edge-en](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->