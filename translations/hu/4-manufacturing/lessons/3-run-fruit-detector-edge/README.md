# Futtasd a gyümölcsdetektorodat a peremhálózaton

![Az óra áttekintése vázlatrajz formájában](../../../../../translated_images/hu/lesson-17.bc333c3c35ba8e42.webp)

> Vázlatrajz: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez a videó áttekintést nyújt arról, hogyan futtathatók képosztályozók IoT-eszközökön; ezt a témát dolgozza fel ez a lecke.

[![Custom Vision AI az Azure IoT Edge-en](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Bevezetés

Az előző leckében a képosztályozóddal különböztetted meg az érett és éretlen gyümölcsöket: az IoT-eszközöd kamerájával készített képet az interneten keresztül egy felhőszolgáltatásnak küldted. Ezek a hívások időbe telnek, pénzbe kerülnek, és az általad használt képadatok típusától függően adatvédelmi vonatkozásaik is lehetnek.

Ebben a leckében megtanulod, hogyan futtathatók gépi tanulási (ML) modellek a peremhálózaton – a saját hálózatodon működő IoT-eszközökön, nem pedig a felhőben. Megismered a peremhálózati és a felhőalapú számítástechnika előnyeit és hátrányait, azt, hogyan telepítheted az AI-modelledet a peremhálózatra, valamint azt, hogyan érheted el az IoT-eszközödről.

Ebben a leckében a következőkről lesz szó:

* [Peremhálózati számítástechnika](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge-eszköz regisztrálása](#register-an-iot-edge-device)
* [IoT Edge-eszköz beállítása](#set-up-an-iot-edge-device)
* [A modell exportálása](#export-your-model)
* [A tároló előkészítése a telepítéshez](#prepare-your-container-for-deployment)
* [A tároló telepítése](#deploy-your-container)
* [Az IoT Edge-eszköz használata](#use-your-iot-edge-device)

## Peremhálózati számítástechnika

A peremhálózati számítástechnika azt jelenti, hogy az IoT-adatokat feldolgozó számítógépek a lehető legközelebb vannak az adatkeletkezés helyéhez. A feldolgozás nem a felhőben történik, hanem a felhő peremére, vagyis a belső hálózatodra kerül.

![Architektúraábra, amely a felhő internetes szolgáltatásait és egy helyi hálózat IoT-eszközeit ábrázolja](../../../../../translated_images/hu/cloud-without-edge.b4da641f6022c95e.webp)

Az eddigi leckékben az eszközök adatokat gyűjtöttek, majd elemzés, kiszolgáló nélküli függvények vagy felhőben futó AI-modellek használata céljából elküldték azokat a felhőbe.

![Architektúraábra, amely egy helyi hálózat IoT-eszközeit és a peremeszközökhöz vezető kapcsolataikat ábrázolja; a peremeszközök pedig a felhőhöz csatlakoznak](../../../../../translated_images/hu/cloud-with-edge.1e26462c62c126fe.webp)

A peremhálózati számítástechnika során bizonyos felhőszolgáltatásokat a felhőből az IoT-eszközökkel azonos hálózaton működő számítógépekre helyezünk át, amelyek csak szükség esetén kommunikálnak a felhővel. Például peremeszközökön futtathatsz AI-modelleket, amelyek megvizsgálják a gyümölcsök érettségét, és csak az elemzési eredményeket küldik vissza a felhőbe, például az érett és az éretlen gyümölcsök számát.

✅ Gondold át az eddig elkészített IoT-alkalmazásaidat. Mely részeiket lehetne áthelyezni a peremhálózatra?

### Előnyök

A peremhálózati számítástechnika előnyei:

1. **Sebesség** – a peremhálózati számítástechnika ideális az időérzékeny adatokhoz, mivel a műveletek az eszközzel azonos hálózaton történnek, nem pedig az interneten keresztül. Ez nagyobb sebességet tesz lehetővé, mivel a belső hálózatok jóval gyorsabbak lehetnek az internetkapcsolatoknál, és az adatoknak sokkal rövidebb utat kell megtenniük.

    > 💁 Bár az internetkapcsolatokhoz használt optikai kábeleken az adatok fénysebességgel haladhatnak, a felhőszolgáltatókig hosszú ideig tarthat az út a világ körül. Ha például Európából küldesz adatokat egyesült államokbeli felhőszolgáltatásoknak, az adatoknak legalább 28 ms-ra van szükségük ahhoz, hogy optikai kábelen átszeljék az Atlanti-óceánt. Ez még nem számolja az adatnak az óceán alatti kábelhez vezető útját, az elektromos jelek fényjelekké alakítását, majd visszaalakítását a túloldalon, illetve az optikai kábeltől a felhőszolgáltatóig tartó utat.

    A peremhálózati számítástechnika kevesebb hálózati adatforgalmat is igényel, így kisebb annak a kockázata, hogy az internetkapcsolat korlátozott sávszélességének túlterheltsége lelassítja az adataidat.

1. **Távoli elérhetőség** – a peremhálózati számítástechnika akkor is működik, ha korlátozott vagy egyáltalán nincs kapcsolat, illetve ha a folyamatos kapcsolat túl drága. Ilyen például a munkavégzés olyan humanitárius katasztrófa sújtotta területeken, ahol korlátozott az infrastruktúra, vagy a fejlődő országokban.

1. **Alacsonyabb költségek** – az adatok peremeszközön történő gyűjtése, tárolása és elemzése, valamint a műveletek elindítása csökkenti a felhőszolgáltatások használatát, így az IoT-alkalmazás teljes költsége is kisebb lehet. Egyre több, peremhálózati számítástechnikára tervezett eszköz jelenik meg, például olyan AI-gyorsító kártyák, mint a [az NVIDIA Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)amely GPU-alapú hardverrel AI-feladatokat tud futtatni, kevesebb mint$100.

1. **Adatvédelem és biztonság** – a peremhálózati számítástechnika esetén az adatok a hálózatodon maradnak, és nem kerülnek fel a felhőbe. Ez gyakran előnyös az érzékeny és személyazonosításra alkalmas információk esetén, különösen azért, mert az adatokat az elemzés után nem kell tárolni, így jelentősen csökken az adatszivárgás kockázata. Ilyenek például az egészségügyi adatok és a biztonsági kamerák felvételei.

1. **Nem biztonságos eszközök kezelése** – ha vannak ismert biztonsági hibákkal rendelkező eszközeid, amelyeket nem szeretnél közvetlenül a hálózatodra vagy az internetre csatlakoztatni, külön hálózatra kapcsolhatod őket, amely egy IoT Edge-átjáróeszközhöz csatlakozik. Ez a peremeszköz ezután a tágabb hálózatodhoz vagy az internethez is kapcsolódhat, és kezelheti az adatforgalmat mindkét irányban.

1. **Nem kompatibilis eszközök támogatása** – ha vannak olyan eszközeid, amelyek nem tudnak csatlakozni az IoT Hubhoz – például csak HTTP-kapcsolatot használó vagy kizárólag Bluetooth-kapcsolattal rendelkező eszközök –, egy IoT Edge-eszközt átjáróként használhatsz, amely továbbítja az üzeneteket az IoT Hubnak.

✅ Nézz utána: Milyen további előnyei lehetnek a peremhálózati számítástechnikának?

### Hátrányok

A peremhálózati számítástechnikának vannak hátrányai is, amelyek miatt bizonyos esetekben a felhő lehet a jobb választás:

1. **Méretezhetőség és rugalmasság** – a felhőalapú számítástechnika valós időben igazítható a hálózati és adatigényekhez szerverek és más erőforrások hozzáadásával vagy csökkentésével. Több peremhálózati számítógép üzembe állításához manuálisan kell további eszközöket hozzáadni.

1. **Megbízhatóság és ellenálló képesség** – a felhőalapú számítástechnika több, gyakran több különböző helyszínen működő szervert biztosít a redundancia és a katasztrófa utáni helyreállítás érdekében. Ugyanilyen szintű redundancia kialakítása a peremhálózaton jelentős beruházást és sok konfigurációs munkát igényel.

1. **Karbantartás** – a felhőszolgáltatók gondoskodnak a rendszerek karbantartásáról és frissítéséről.

✅ Nézz utána: Milyen további hátrányai lehetnek a peremhálózati számítástechnikának?

A hátrányok lényegében a felhő használatának előnyeihez képest jelentkeznek: neked kell felépítened és kezelned ezeket az eszközöket, ahelyett hogy a felhőszolgáltatók szakértelmére és méretgazdaságosságára támaszkodnál.

Bizonyos kockázatokat maga a peremhálózati számítástechnika jellege mérsékel. Ha például egy gyárban működő peremeszköz gépekről gyűjt adatokat, nem kell minden katasztrófa utáni helyreállítási forgatókönyvvel számolnod. Ha elmegy az áram a gyárban, nincs szükség tartalék peremeszközre, mivel az adatokat előállító gépek is áram nélkül maradnak.

IoT-rendszerek esetén gyakran a felhőalapú és a peremhálózati számítástechnika kombinációjára van szükség; az egyes szolgáltatásokat a rendszer, az ügyfelek és a karbantartók igényei szerint érdemes használni.

## Azure IoT Edge

![Az Azure IoT Edge emblémája](../../../../../translated_images/hu/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Az Azure IoT Edge egy olyan szolgáltatás, amely segíthet a feladatok felhőből a peremhálózatra történő áthelyezésében. Beállíthatsz egy eszközt peremeszközként, majd a felhőből kódot telepíthetsz rá. Így a felhő és a peremhálózat képességeit vegyesen használhatod.

> 🎓 *A feladat* kifejezés olyan szolgáltatást jelöl, amely valamilyen munkát végez, például AI-modelleket, alkalmazásokat vagy kiszolgáló nélküli függvényeket.

Például betaníthatsz egy képosztályozót a felhőben, majd onnan telepítheted egy peremeszközre. Ezután az IoT-eszközöd a képeket a peremeszköznek küldi osztályozásra, nem pedig az interneten keresztül továbbítja őket. Ha a modell újabb változatát szeretnéd telepíteni, betaníthatod a felhőben, majd az IoT Edge segítségével frissítheted vele a peremeszközön futó modellt.

> 🎓 Az IoT Edge-re telepített szoftverek neve *modul*. Az IoT Edge alapértelmezés szerint olyan modulokat futtat, amelyek az IoT Hubbal kommunikálnak, például a `edgeAgent` és `edgeHub` modulokat. Ha képosztályozót telepítesz, az további modulként kerül üzembe.

Az IoT Edge az IoT Hub része, ezért a peremeszközöket ugyanazzal a szolgáltatással kezelheted, amelyet az IoT-eszközök kezelésére használsz, és ugyanazt a biztonsági szintet élvezheted.

Az IoT Edge a következőkből futtat kódot: *tárolók* – önálló alkalmazások, amelyek a számítógép többi alkalmazásától elszigetelve futnak. Amikor elindítasz egy tárolót, az olyan, mint egy különálló számítógép a saját számítógépeden, amelyen saját szoftverek, szolgáltatások és alkalmazások futnak. A tárolók általában nem férnek hozzá a számítógépeden lévő dolgokhoz, kivéve, ha megosztasz velük például egy mappát. A tároló ezután egy nyitott porton keresztül tesz elérhetővé szolgáltatásokat, amelyekhez csatlakozhatsz, vagy amelyeket elérhetővé tehetsz a hálózatodon.

![Tárolóra átirányított webes kérés](../../../../../translated_images/hu/container-web-browser.4ee81dd4f0d8838c.webp)

Például egy tárolóban futtathatsz egy webhelyet a 80-as porton, amely az alapértelmezett HTTP-port; ezt a számítógépedről szintén a 80-as porton teheted elérhetővé.

✅ Nézz utána: Olvass a tárolókról és az olyan szolgáltatásokról, mint a Docker vagy a Moby.

A Custom Vision segítségével letöltheted a képosztályozókat, és tárolóként telepítheted őket, akár közvetlenül egy eszközre, akár IoT Edge-en keresztül. Ha már futnak egy tárolóban, ugyanazzal a REST API-val érheted el őket, mint a felhőbeli változatot, de a végpontnak a tárolót futtató peremeszközre kell mutatnia.

## IoT Edge-eszköz regisztrálása

Az IoT Edge-eszköz használatához regisztrálni kell az IoT Hubban.

### Feladat – IoT Edge-eszköz regisztrálása

1. Hozz létre egy IoT Hubot a `fruit-quality-detector` erőforráscsoportban. Adj neki egy egyedi nevet, amely a következőre épül: `fruit-quality-detector`.

1. Regisztrálj egy IoT Edge-eszközt ezzel a névvel: `fruit-quality-detector-edge` az IoT Hubban. Az ehhez használt parancs hasonlít a nem peremeszköz regisztrálására szolgáló parancsra, de meg kell adnod a `--edge-enabled` jelzőt.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Cseréld le a `<hub_name>` részt az IoT Hubod nevére.

1. Az alábbi paranccsal kérd le az eszköz kapcsolati karakterláncát:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Cseréld le a `<hub_name>` részt az IoT Hubod nevére.

    Take a copy of the connection string that is shown in the output.

## IoT Edge-eszköz beállítása

Miután létrehoztad a peremeszköz regisztrációját az IoT Hubban, beállíthatod magát az eszközt.

### Feladat – az IoT Edge Runtime telepítése és elindítása

**Az IoT Edge Runtime csak Linux-tárolókat futtat..** Linuxon futtatható, Windows rendszeren pedig Linux rendszerű virtuális gépen.

* Ha Raspberry Pi-t használsz IoT-eszközként, azon a Linux egy támogatott változata fut, és képes az IoT Edge Runtime futtatására. Kövesd az alábbi útmutatót: [Az Azure IoT Edge telepítése Linuxra – útmutató a Microsoft dokumentációjában](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) az IoT Edge telepítéséhez és a kapcsolati karakterlánc beállításához.

    > 💁 Ne feledd, hogy a Raspberry Pi OS a Debian Linux egyik változata.

* Ha nem Raspberry Pi-t használsz, hanem Linux rendszerű számítógéped van, azon is futtathatod az IoT Edge Runtime-ot. Kövesd az alábbi útmutatót: [Az Azure IoT Edge telepítése Linuxra – útmutató a Microsoft dokumentációjában](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) az IoT Edge telepítéséhez és a kapcsolati karakterlánc beállításához.

* Windows használata esetén Linux rendszerű virtuális gépre telepítheted az IoT Edge Runtime-ot. Ehhez kövesd az alábbi útmutató [Telepítsd és indítsd el az IoT Edge Runtime-ot – „Az első IoT Edge-modul telepítése Windows-eszközre” című rövid útmutató a Microsoft dokumentációjában](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). A(z) *Modul telepítése* szakasznál megállhatsz.

* macOS használata esetén létrehozhatsz egy virtuális gépet (VM) a felhőben, amelyet IoT Edge-eszközként használhatsz. Ezek a felhőben létrehozható számítógépek az interneten keresztül érhetők el. Létrehozhatsz egy Linux rendszerű virtuális gépet, amelyre az IoT Edge már telepítve van. Kövesd az alábbi útmutatót: [Útmutató IoT Edge-et futtató virtuális gép létrehozásához](vm-iotedge.md) a teendők leírásáért.

## A modell exportálása

Ahhoz, hogy a képosztályozó a peremhálózaton fusson, exportálni kell a Custom Visionből. A Custom Vision kétféle modellt tud létrehozni: standard és kompakt modelleket. A kompakt modellek különféle módszerekkel csökkentik a modell méretét, így az elég kicsi lesz ahhoz, hogy letölthető és telepíthető legyen IoT-eszközökre.

A képosztályozó létrehozásakor a *Food* domaint használtad; ez a modellváltozat ételképeken való betanításra van optimalizálva. A Custom Visionben a projekt domainjének módosításával a betanítási adataidat felhasználva új modellt taníthatsz be az új domainnel. A Custom Vision által támogatott összes domain standard és kompakt változatban is elérhető.

### Feladat – a modell betanítása a Food (kompakt) domain használatával

1. Nyisd meg a Custom Vision portált itt: [CustomVision.ai](https://customvision.ai) és jelentkezz be, ha még nincs megnyitva. Ezután nyisd meg a `fruit-quality-detector` projektedet.

1. Kattints a **Settings** gombra (a ⚙ ikonra)

1. A *Domains* listában válaszd ki ezt: *Food (kompakt)*

1. Az *Exportálási képességek*, győződj meg arról, hogy *Alapplatformok (Tensorflow, CoreML, ONNX, ...)* van kiválasztva.

1. A Beállítások oldal alján válaszd a **Módosítások mentése**.

1. Tanítsd újra a modellt a **Tanítás** gombbal, a *Gyors tanítás*.

### Feladat – a modell exportálása

A modell betanítása után exportálni kell egy konténerként.

1. Válaszd a **Teljesítmény** lapot, és keresd meg a legutóbbi, kompakt tartománnyal betanított iterációt.

1. Válaszd az **Exportálás** gombot felül.

1. Válaszd a **DockerFile**, lehetőséget, majd válaszd ki az élperifériás eszközödnek megfelelő verziót:

    * Ha az IoT Edge-et Linux- vagy Windows-számítógépen, illetve virtuális gépen futtatod, válaszd a *Linux* verziót.
    * Ha az IoT Edge-et Raspberry Pi eszközön futtatod, válaszd az *ARM (Raspberry Pi 3)* verziót.

    > 🎓 A Docker az egyik legnépszerűbb eszköz a konténerek kezelésére, a DockerFile pedig a konténer beállítására vonatkozó utasítások gyűjteménye.

1. Válaszd az **Exportálás** lehetőséget, hogy a Custom Vision létrehozza a szükséges fájlokat, majd **Letöltés** lehetőséget a fájlok ZIP-fájlba tömörített letöltéséhez.

1. Mentsd a fájlokat a számítógépedre, majd csomagold ki a mappát.

## A konténer előkészítése üzembe helyezésre

![A konténereket létrehozzuk, majd feltöltjük egy konténerregisztrációs adatbázisba, ahonnan az IoT Edge segítségével egy élperifériás eszközre helyezzük üzembe őket](../../../../../translated_images/hu/container-edge-flow.c246050dd60ceefd.webp)

Miután letöltötted a modellt, konténerré kell alakítani, majd fel kell tölteni egy konténerregisztrációs adatbázisba – egy online helyre, ahol tárolhatod a konténereket. Az IoT Edge ezután letöltheti a konténert a regisztrációs adatbázisból, és továbbíthatja az eszközödre.

![Az Azure Container Registry emblémája](../../../../../translated_images/hu/azure-container-registry-logo.09494206991d4b29.webp)

Ebben a leckében az Azure Container Registryt fogod használni. Ez a szolgáltatás nem ingyenes, ezért a költségek megtakarítása érdekében ne felejtsd el [törölni a projektedet](../../../clean-up.md) a munka befejezése után.

> 💁 Az Azure Container Registry használatának költségeit az [Azure Container Registry díjszabási oldalán](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Feladat – a Docker telepítése

A besorolótanító létrehozásához és üzembe helyezéséhez szükség lehet a [Docker](https://www.docker.com/).

telepítésére. Erre csak akkor van szükséged, ha a konténert egy másik eszközön szeretnéd létrehozni, mint amelyiken az IoT Edge-et telepítetted – az IoT Edge telepítésekor a Docker is feltelepül.

1. Ha az IoT Edge-eszköztől eltérő eszközön hozod létre a Docker-konténert, kövesd a Docker telepítési útmutatóját a [Docker telepítési oldalán](https://www.docker.com/products/docker-desktop) a Docker Desktop vagy a Docker Engine telepítéséhez. A telepítés után győződj meg arról, hogy fut.

### Feladat – konténerregisztrációs adatbázis-erőforrás létrehozása

1. Futtasd a következő parancsot a terminálban vagy a parancssorban egy Azure Container Registry-erőforrás létrehozásához:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Cseréld le a `<Container registry name>` szöveget a konténerregisztrációs adatbázisod egyedi nevére; csak betűket és számokat használj. A név alapja legyen `fruitqualitydetector`. Ez a név a konténerregisztrációs adatbázis eléréséhez használt URL része lesz, ezért globálisan egyedinek kell lennie.

1. Jelentkezz be az Azure Container Registrybe a következő paranccsal:

    ```sh
    az acr login --name <Container registry name>
    ```

    Cseréld le a `<Container registry name>` szöveget a konténerregisztrációs adatbázisod nevére.

1. Állítsd a konténerregisztrációs adatbázist rendszergazdai módba, hogy jelszót hozhass létre a következő paranccsal:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Cseréld le a `<Container registry name>` szöveget a konténerregisztrációs adatbázisod nevére.

1. Hozz létre jelszavakat a konténerregisztrációs adatbázishoz a következő paranccsal:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Cseréld le a `<Container registry name>` szöveget a konténerregisztrációs adatbázisod nevére.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Feladat – a konténer létrehozása

A Custom Visionből letöltött fájl egy DockerFile volt, amely utasításokat tartalmaz a konténer létrehozásához, valamint a konténerben futó alkalmazáskódot. Ez az alkalmazás szolgálja ki az egyéni Custom Vision-modellt, és REST API-t biztosít a meghívásához. A Docker segítségével címkézett konténert hozhatsz létre a DockerFile-ból, majd feltöltheted a konténerregisztrációs adatbázisodba.

> 🎓 A konténerek címkéje adja meg a nevüket és verziójukat. Ha frissítened kell egy konténert, ugyanazzal a címkével, de újabb verzióval hozhatod létre.

1. Nyisd meg a terminált vagy a parancssort, és lépj be a Custom Visionből letöltött, kicsomagolt modell mappájába.

1. Futtasd a következő parancsot a rendszerkép létrehozásához és címkézéséhez:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Cseréld le a `<platform>` szöveget annak a platformnak a nevére, amelyen ez a konténer futni fog. Ha az IoT Edge-et Raspberry Pi eszközön futtatod, állítsd ezt erre: `linux/armhf`, máskülönben erre: `linux/amd64`.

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

### Feladat – a konténer feltöltése a konténerregisztrációs adatbázisba

1. Futtasd a következő parancsot a konténerregisztrációs adatbázisba való feltöltéshez:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Cseréld le a `<Container registry name>` szöveget a konténerregisztrációs adatbázisod nevére.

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

1. A feltöltés ellenőrzéséhez a következő paranccsal listázhatod a regisztrációs adatbázisban lévő konténereket:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Cseréld le a `<Container registry name>` szöveget a konténerregisztrációs adatbázisod nevére.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    A kimenetben megjelenik a besorolótanító.

## A konténer üzembe helyezése

A konténer most már üzembe helyezhető az IoT Edge-eszközödön. Ehhez meg kell adnod egy üzembehelyezési jegyzékfájlt – egy JSON-dokumentumot, amely felsorolja az élperifériás eszközre telepítendő modulokat.

### Feladat – az üzembehelyezési jegyzékfájl létrehozása

1. Hozz létre egy új, `deployment.json` nevű fájlt a számítógépeden.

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

    > 💁 Ezt a fájlt a [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) mappában találod.

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Az üzembehelyezési jegyzékfájlt tartalmazó mappából futtasd a következő parancsot:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Cseréld le a `<hub_name>` szöveget az IoT Hubod nevére.

    The image classifier module will be deployed to your edge device.

### Feladat – a besorolótanító működésének ellenőrzése

1. Csatlakozz az IoT Edge-eszközhöz:

    * Ha Raspberry Pi eszközön futtatod az IoT Edge-et, csatlakozz SSH-n keresztül a terminálból vagy egy távoli SSH-munkamenetben a VS Code-ban.
    * Ha az IoT Edge-et Windows rendszeren futó Linux-konténerben használod, kövesd a [sikeres konfiguráció ellenőrzéséről szóló útmutató](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) lépéseit az IoT Edge-eszközhöz való csatlakozáshoz.
    * Ha az IoT Edge-et virtuális gépen futtatod, SSH-n keresztül csatlakozhatsz a géphez a `adminUsername` és a `password` használatával, amelyeket a virtuális gép létrehozásakor adtál meg; használhatod az IP-címet vagy a DNS-nevet is:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Vagy:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Amikor a rendszer kéri, írd be a jelszavadat.

1. A csatlakozás után futtasd a következő parancsot az IoT Edge-modulok listájának lekéréséhez:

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

1. A következő paranccsal ellenőrizd a képosztályozó modul naplóit:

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

### Feladat – a képosztályozó tesztelése

1. A képosztályozót a futtatására szolgáló számítógép IP-címével vagy állomásnevével tesztelheted a CURL használatával. Keresd meg az IP-címet:

    * Ha ugyanazon a gépen vagy, amelyen az IoT Edge fut, használhatod a `localhost` nevet állomásnévként.
    * Virtuális gép használata esetén megadhatod a virtuális gép IP-címét vagy DNS-nevét.
    * Egyébként lekérheted az IoT Edge-et futtató gép IP-címét:
      * Windows 10 esetén kövesd a [IP-cím megkereséséről szóló útmutatót](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS esetén kövesd az [IP-cím megkereséséről szóló útmutatót Macen](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux esetén kövesd a privát IP-cím megkereséséről szóló részt a [Linuxon az IP-cím megkereséséről szóló útmutatóban](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. A konténert egy helyi fájllal tesztelheted a következő curl-parancs futtatásával:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Cseréld le a `<IP address or name>` szöveget az IoT Edge-et futtató számítógép IP-címére vagy állomásnevére. Cseréld le a `<file_Name>` szöveget a tesztelendő fájl nevére.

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

    > 💁 Itt nem kell előrejelzési kulcsot megadni, mivel ez nem Azure-erőforrást használ. Ehelyett a biztonságot a belső hálózaton, a belső biztonsági követelményeknek megfelelően kell beállítani, nem pedig nyilvános végpontra és API-kulcsra támaszkodni.

## Az IoT Edge-eszköz használata

Most, hogy a képosztályozót üzembe helyezted egy IoT Edge-eszközön, használhatod az IoT-eszközödről.

### Feladat – az IoT Edge-eszköz használata

A megfelelő útmutató lépéseit követve osztályozz képeket az IoT Edge-eszközön futó képosztályozóval:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Egykártyás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer.md)

### A modell újratanítása

Az IoT Edge-en futó képosztályozók egyik hátránya, hogy nincsenek összekapcsolva a Custom Vision-projekteddel. Ha megnézed a Custom Vision **Előrejelzések** lapját, nem fogod látni az élperifériás képosztályozóval besorolt képeket.

Ez a várt működés: a képeket nem küldi fel a rendszer a felhőbe osztályozásra, ezért ott nem lesznek elérhetők. Az IoT Edge egyik előnye az adatvédelem: a képek nem hagyják el a hálózatodat. További előnye az offline működés, így nem kell képeket feltölteni, amikor az eszköz nem csatlakozik az internethez. Hátránya viszont, hogy nehezebb továbbfejleszteni a modellt: más módszert kell bevezetned a képek tárolására, hogy manuálisan újraosztályozhasd őket a képosztályozó fejlesztése és újratanítása érdekében.

✅ Gondold át, milyen módokon tölthetnéd fel a képeket a besorolótanító újratanításához.

---

## 🚀 Kihívás

A mesterséges intelligencia modelljei gyorsabban futhatnak az élperifériás eszközökön, mint a felhőben, mivel rövidebb az adatnak a hálózaton keresztül megtett útja. Lassabbak is lehetnek viszont, mert a modellt futtató hardver teljesítménye elmaradhat a felhőben rendelkezésre állóétól.

Mérd meg, és hasonlítsd össze, hogy gyorsabb vagy lassabb-e az élperifériás eszközöd meghívása, mint a felhőé. Gondold át, mi magyarázhatja az eltérést vagy annak hiányát. Nézz utána, hogyan lehet speciális hardverrel gyorsabban futtatni MI-modelleket az élperiférián.

## Előadás utáni kvíz

[Előadás utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Áttekintés és önálló tanulás

* Olvass többet a konténerekről a Wikipédián, az [operációsrendszer-szintű virtualizációról szóló oldalon](https://wikipedia.org/wiki/OS-level_virtualization)
* Olvass többet az élperemhálózati számítástechnikáról, különösen arról, hogyan segítheti az 5G a fejlődését a NetworkWorld [Mi az élperemhálózati számítástechnika, és miért fontos? című cikkében](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Tudj meg többet az MI-szolgáltatások IoT Edge-en való futtatásáról a Microsoft Channel9 Learn Live műsorának [Ismerd meg, hogyan használható az Azure IoT Edge egy előre összeállított, élperemhálózati MI-szolgáltatással nyelvfelismerésre című epizódjából](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Feladat

[Más szolgáltatások futtatása az élperiférián](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->