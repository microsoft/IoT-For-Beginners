# Költöztesd a növényedet a felhőbe

![Az óra vázlatos áttekintése](../../../../../translated_images/hu/lesson-8.3f21f3c11159e6a0.webp)

> A vázlatot készítette: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ezt az órát a következő program részeként tartottuk: [IoT for Beginners Project 2 - Digital Agriculture sorozat](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) a [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Csatlakoztasd az eszközödet a felhőhöz az Azure IoT Hub segítségével](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Bevezetés

Az előző órán megtanultad, hogyan csatlakoztasd a növényedet egy MQTT-brókerhez, és hogyan vezérelj egy relét helyben futó szerverkódból. Ez alkotja az otthoni egyedi növényektől a kereskedelmi farmokig használt, internethez csatlakozó automatikus öntözőrendszerek alapját.

Az IoT-eszköz egy nyilvános MQTT-brókerrel kommunikált az alapelvek bemutatására, de ez nem a legmegbízhatóbb vagy legbiztonságosabb megoldás. Ebben az órában megismerkedsz a felhővel és a nyilvános felhőszolgáltatások által nyújtott IoT-képességekkel. Azt is megtanulod, hogyan helyezd át a növényedet a nyilvános MQTT-brókerről ezek egyikére a felhőszolgáltatások közül.

Ebben az órában a következőkről lesz szó:

* [Mi a felhő?](#what-is-the-cloud)
* [Felhő-előfizetés létrehozása](#create-a-cloud-subscription)
* [Felhőalapú IoT-szolgáltatások](#cloud-iot-services)
* [IoT-szolgáltatás létrehozása a felhőben](#create-an-iot-service-in-the-cloud)
* [Kommunikáció az IoT Hubbal](#communicate-with-iot-hub)
* [Az eszköz csatlakoztatása az IoT-szolgáltatáshoz](#connect-your-device-to-the-iot-service)

## Mi a felhő?

A felhő megjelenése előtt, amikor egy vállalat szolgáltatásokat akart nyújtani alkalmazottainak (például adatbázisokat vagy fájltárolást), vagy a nyilvánosságnak (például webhelyeket), saját adatközpontot épített és üzemeltetett. Ez a néhány számítógépet tartalmazó helyiségtől a sok számítógépet befogadó épületekig terjedhetett. A vállalat mindent maga kezelt, többek között a következőket:

* Számítógépek beszerzése
* Hardverkarbantartás
* Áramellátás és hűtés
* Hálózatépítés
* Biztonság, beleértve az épület és a számítógépeken futó szoftverek védelmét
* Szoftverek telepítése és frissítése

Ez nagyon drága lehetett, sokféle képzett alkalmazottat igényelt, és szükség esetén nagyon lassan lehetett változtatni rajta. Például ha egy webáruháznak fel kellett készülnie a mozgalmas ünnepi időszakra, hónapokkal előre kellett terveznie, hogy további hardvert vásároljon, konfigurálja, telepítse, majd telepítse az értékesítési folyamatait működtető szoftvert. Amikor az ünnepi időszak véget ért, és az eladások visszaestek, a már kifizetett számítógépek kihasználatlanul álltak a következő mozgalmas időszakig.

✅ Szerinted ez lehetővé tenné a vállalatok számára, hogy gyorsan reagáljanak? Ha egy online ruházati üzlet hirtelen népszerűvé válna, mert egy hírességet az ő ruháikban láttak, elég gyorsan tudnák növelni a számítási kapacitásukat ahhoz, hogy kezeljék a megrendelések hirtelen megugró számát?

### Valaki más számítógépe

A felhőt gyakran tréfásan úgy emlegetik, hogy „valaki más számítógépe”. A kezdeti ötlet egyszerű volt: számítógépek vásárlása helyett bérelj valaki mástól egyet. Valaki más, egy felhőszolgáltató, hatalmas adatközpontokat üzemeltetne. Ők felelnének a hardver beszerzéséért és telepítéséért, az áramellátásért és a hűtésért, a hálózatépítésért, az épület biztonságáért, a hardver- és szoftverfrissítésekért, vagyis mindenért. Ügyfélként kibérelnéd a szükséges számítógépeket, a kereslet növekedésekor többet bérelnél, majd a kereslet csökkenésekor kevesebbet. Ezek a felhőalapú adatközpontok a világ minden táján megtalálhatók.

![Egy Microsoft-felhőadatközpont](../../../../../translated_images/hu/azure-region-existing.73f704604f2aa6cb.webp)
![Egy Microsoft-felhőadatközpont tervezett bővítése](../../../../../translated_images/hu/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Ezek az adatközpontok több négyzetkilométeresek is lehetnek. A fenti képek néhány éve készültek egy Microsoft-felhőadatközpontban, és a kezdeti méretet, valamint a tervezett bővítést mutatják. A bővítéshez megtisztított terület több mint 5 négyzetkilométer.

> 💁 Ezek az adatközpontok annyi energiát igényelnek, hogy némelyiküknek saját erőműve van. Méretük és a felhőszolgáltatók által eszközölt beruházások miatt általában nagyon környezetbarátak. Hatékonyabbak sok kis adatközpontnál, többnyire megújuló energiával működnek, a felhőszolgáltatók pedig keményen dolgoznak a hulladék csökkentésén, a vízfelhasználás mérséklésén és az adatközpontok építéséhez kivágott erdők pótlásán. További információt arról, hogyan dolgozik egy felhőszolgáltató a fenntarthatóságért, az [Azure fenntarthatósági webhelyén](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Nézz utána: Olvass a legnagyobb felhőszolgáltatókról, például az [Microsoft Azure-ról](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) vagy a [Google GCP-jéről](https://cloud.google.com). Hány adatközpontjuk van, és hol találhatók a világban?

A felhő használata csökkenti a vállalatok költségeit, és lehetővé teszi számukra, hogy arra összpontosítsanak, amiben a legjobbak, miközben a felhőalapú számítástechnikai szaktudást a szolgáltatóra bízzák. A vállalatoknak többé nem kell adatközponti helyiséget bérelniük vagy vásárolniuk, különböző szolgáltatóknak fizetniük a hálózati kapcsolatért és az áramért, vagy szakértőket alkalmazniuk. Ehelyett egyetlen havi számlát fizethetnek a felhőszolgáltatónak, amely mindenről gondoskodik.

A felhőszolgáltató ezután méretgazdaságossággal csökkentheti a költségeket: olcsóbban vásárolhat számítógépeket nagy tételben, eszközökbe fektethet a karbantartási feladatok csökkentéséért, sőt akár saját hardvert is tervezhet és építhet a felhőszolgáltatás továbbfejlesztéséhez.

### Microsoft Azure

Az Azure a Microsoft fejlesztőknek szánt felhőplatformja, és ezt fogod használni ezekben az órákban. Az alábbi videó rövid áttekintést ad az Azure-ról:

[![Az Azure áttekintése – videó](../../../../../translated_images/hu/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Felhő-előfizetés létrehozása

A felhőben elérhető szolgáltatások használatához elő kell fizetned egy felhőszolgáltatónál. Ebben az órában Microsoft Azure-előfizetést fogsz regisztrálni. Ha már van Azure-előfizetésed, kihagyhatod ezt a feladatot. Az itt ismertetett előfizetési részletek a cikk írásakor érvényesek, de változhatnak.

> 💁 Ha az órákat az iskoládon keresztül éred el, lehet, hogy már van Azure-előfizetésed. Érdeklődj a tanárodnál.

Kétféle ingyenes Azure-előfizetésre regisztrálhatsz:

* **Azure for Students** – Ez egy 18 éven felüli diákoknak szánt előfizetés. A regisztrációhoz nincs szükség bankkártyára, és az iskolai e-mail-címeddel igazolhatod, hogy diák vagy. A regisztráció után US$100 dollárt költhetsz felhő-erőforrásokra, emellett ingyenes szolgáltatásokat is kapsz, többek között egy IoT-szolgáltatás ingyenes változatát. Az előfizetés 12 hónapig érvényes, és minden évben megújíthatod, amíg diák vagy.

* **Azure ingyenes előfizetés** – Ez egy nem diákoknak szóló előfizetés. A regisztrációhoz bankkártyára van szükség, de nem terhelik meg a kártyádat; csak annak ellenőrzésére használják, hogy valódi ember vagy, nem pedig robot. Kapsz $200 dollárnyi kreditet, amelyet az első 30 napban bármely szolgáltatásra felhasználhatsz, valamint hozzáférést az Azure-szolgáltatások ingyenes szintjeihez. Ha elfogyott a kredited, nem terhelik meg a kártyádat, kivéve, ha használatalapú fizetésre váltasz.

> 💁 A Microsoft az Azure for Students Starter előfizetést is kínálja 18 év alatti diákoknak, de a cikk írásakor ez nem támogatott IoT-szolgáltatásokat.

### Feladat – regisztrálj egy ingyenes felhő-előfizetésre

Ha 18 éves vagy idősebb diák vagy, regisztrálhatsz Azure for Students-előfizetésre. Ehhez igazolnod kell magad egy iskolai e-mail-címmel. Ezt kétféleképpen teheted meg:

* Regisztrálj a GitHub diákfejlesztői csomagjára itt: [education.github.com/pack](https://education.github.com/pack). Így számos eszközhöz és ajánlathoz férhetsz hozzá, többek között a GitHubhoz és a Microsoft Azure-hoz. Miután regisztráltál a fejlesztői csomagra, aktiválhatod az Azure for Students ajánlatot.

* Regisztrálj közvetlenül Azure for Students-fiókra itt: [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Ha a rendszer nem ismeri fel az iskolai e-mail-címedet, nyiss egy [hibajegyet ebben a repóban](https://github.com/Microsoft/IoT-For-Beginners/issues) és megpróbáljuk felvetetni az Azure for Students engedélyezési listájára.

Ha nem vagy diák, vagy nincs érvényes iskolai e-mail-címed, regisztrálhatsz egy ingyenes Azure-előfizetésre.

* Regisztrálj egy ingyenes Azure-előfizetésre itt: [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Felhőalapú IoT-szolgáltatások

A nyilvános tesztelési MQTT-bróker, amelyet eddig használtál, kiváló tanulási eszköz, de kereskedelmi környezetben számos hátránya van:

* Megbízhatóság – ingyenes szolgáltatás, amelyre nincs garancia, és bármikor leállítható
* Biztonság – nyilvános, így bárki lehallgathatja a telemetriádat vagy parancsokat küldhet a hardvered vezérlésére
* Teljesítmény – csupán néhány tesztüzenet kezelésére tervezték, ezért nem tudna megbirkózni nagy mennyiségű üzenet küldésével
* Eszközfelderítés – nem lehet tudni, milyen eszközök csatlakoznak

A felhőalapú IoT-szolgáltatások megoldják ezeket a problémákat. Nagy felhőszolgáltatók tartják karban őket, amelyek sokat fektetnek a megbízhatóságba, és készen állnak a felmerülő problémák elhárítására. Beépített biztonsági funkcióik megakadályozzák, hogy a hackerek elolvassák az adataidat vagy illetéktelen parancsokat küldjenek. Emellett nagy teljesítményűek, naponta sok millió üzenet kezelésére képesek, és a felhőt kihasználva szükség szerint méretezhetők.

> 💁 Bár ezekért az előnyökért havi díjat kell fizetned, a legtöbb felhőszolgáltató korlátozott napi üzenetszámot vagy csatlakoztatható eszközszámot biztosító, ingyenes IoT-szolgáltatást is kínál. Ez az ingyenes változat általában bőven elegendő ahhoz, hogy egy fejlesztő megismerkedjen a szolgáltatással. Ebben az órában egy ingyenes változatot fogsz használni.

Az IoT-eszközök egy eszköz-SDK használatával csatlakoznak egy felhőszolgáltatáshoz (a szolgáltatás funkcióinak használatához szükséges kódot biztosító könyvtárral), vagy közvetlenül egy kommunikációs protokoll, például az MQTT vagy a HTTP segítségével. Az eszköz-SDK használata általában a legegyszerűbb megoldás, mert mindenről gondoskodik, például arról, hogy milyen témakörökre kell közzétenni vagy feliratkozni, illetve hogyan kell kezelni a biztonságot.

![Az eszközök egy eszköz-SDK segítségével csatlakoznak a szolgáltatáshoz. A szerverkód szintén egy SDK-n keresztül kapcsolódik a szolgáltatáshoz](../../../../../translated_images/hu/iot-service-connectivity.7e873847921a5d6f.webp)

Az eszközöd ezután ezen a szolgáltatáson keresztül kommunikál az alkalmazásod más részeivel – hasonlóan ahhoz, ahogy MQTT-n keresztül telemetriát küldtél és parancsokat fogadtál. Ehhez általában egy szolgáltatás-SDK-t vagy hasonló könyvtárat használnak. Az üzenetek az eszközödről érkeznek a szolgáltatáshoz, ahol az alkalmazásod más összetevői elolvashatják őket, majd üzeneteket küldhetnek vissza az eszközödre.

![Érvényes titkos kulcs nélkül az eszközök nem tudnak csatlakozni az IoT-szolgáltatáshoz](../../../../../translated_images/hu/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Ezek a szolgáltatások úgy valósítják meg a biztonságot, hogy nyilvántartják az összes csatlakozni és adatot küldeni képes eszközt. Ehhez előzetesen regisztrálják az eszközöket a szolgáltatásban, vagy titkos kulcsokat, illetve tanúsítványokat adnak nekik, amelyekkel első csatlakozásukkor regisztrálhatják magukat. Az ismeretlen eszközök nem tudnak csatlakozni: ha megpróbálják, a szolgáltatás elutasítja a kapcsolatot, és figyelmen kívül hagyja az általuk küldött üzeneteket.

✅ Nézz utána: Mi a hátránya egy nyílt IoT-szolgáltatásnak, amelyhez bármilyen eszköz vagy kód csatlakozhat? Találsz konkrét példákat arra, hogy hackerek kihasználták ezt?

Az alkalmazásod más összetevői csatlakozhatnak az IoT-szolgáltatáshoz, tájékozódhatnak az összes csatlakoztatott vagy regisztrált eszközről, és közvetlenül, egyenként vagy csoportosan kommunikálhatnak velük.

> 💁 Az IoT-szolgáltatások további képességeket is kínálnak, a felhőszolgáltatóknak pedig vannak olyan további szolgáltatásaik és alkalmazásaik, amelyek összekapcsolhatók velük. Ha például az összes eszköz által küldött telemetriai üzenetet adatbázisban szeretnéd tárolni, általában csak néhány kattintásra van szükség a felhőszolgáltató konfigurációs eszközében ahhoz, hogy összekapcsold a szolgáltatást egy adatbázissal, és továbbítsd az adatokat.

## IoT-szolgáltatás létrehozása a felhőben

Most, hogy már van Azure-előfizetésed, regisztrálhatsz egy IoT-szolgáltatásra. A Microsoft IoT-szolgáltatását Azure IoT Hubnak hívják.

![Az Azure IoT Hub logója](../../../../../translated_images/hu/azure-iot-hub-logo.28a19de76d0a1932.webp)

Az alábbi videó rövid áttekintést ad az Azure IoT Hubról:

[![Az Azure IoT Hub áttekintése – videó](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Kattints a fenti képre a videó megtekintéséhez

✅ Szánj egy kis időt a tájékozódásra, és olvasd el az IoT Hub áttekintését a [Microsoft IoT Hub dokumentációjában](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Az Azure-ban elérhető felhőszolgáltatások egy webes portálon vagy parancssori felületen keresztül konfigurálhatók (CLI). Ehhez a feladathoz a CLI-t fogod használni.

### Feladat – az Azure CLI telepítése

Az Azure CLI használatához először telepíteni kell a PC-dre vagy Mac gépedre.

1. Kövesd az [Azure CLI dokumentációjában](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) található utasításokat a CLI telepítéséhez.

1. Az Azure CLI számos bővítményt támogat, amelyek további lehetőségeket biztosítanak az Azure-szolgáltatások széles körének kezeléséhez. Telepítsd az IoT-bővítményt az alábbi parancs parancssorból vagy terminálból történő futtatásával:

    ```sh
    az extension add --name azure-iot
    ```

1. Futtasd a következő parancsot a parancssorban vagy a terminálban, hogy bejelentkezz az Azure CLI-ből az Azure-előfizetésedbe.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Ha több Azure-előfizetése van, például egy iskola által biztosított és a saját Azure for Students-előfizetése, ki kell választania, melyiket szeretné használni. Az alábbi paranccsal listázhatja az összes előfizetést, amelyhez hozzáférése van:

    ```sh
    az account list --output table
    ```

    A kimenetben minden előfizetés nevét is látni fogja, valamint a hozzá tartozó `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    A használni kívánt előfizetés kiválasztásához futtassa a következő parancsot:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Cserélje le a `<SubscriptionId>` értéket a használni kívánt előfizetés azonosítójára. A parancs futtatása után futtassa újra a fiókok listázására szolgáló parancsot. Látni fogja, hogy az `IsDefault` oszlop értéke `True` lesz az imént beállított előfizetésnél.

### Feladat – erőforráscsoport létrehozása

Az Azure-szolgáltatásokat, például az IoT Hub-példányokat, virtuális gépeket, adatbázisokat vagy AI-szolgáltatásokat **erőforrásoknak nevezik**. Minden erőforrásnak egy **erőforráscsoportban**, kell lennie, amely egy vagy több erőforrás logikai csoportosítása.

> 💁 Az erőforráscsoportok használatával egyszerre több szolgáltatást is kezelhet. Ha például befejezte a projekt összes leckéjét, törölheti az erőforráscsoportot, és a benne lévő összes erőforrás automatikusan törlődik.

1. Világszerte több Azure-adatközpont is található, régiókra osztva. Azure-erőforrás vagy -erőforráscsoport létrehozásakor meg kell adnia, hogy hol jöjjön létre. A helyek listájának lekéréséhez futtassa a következő parancsot:

    ```sh
    az account list-locations --output table
    ```

    Megjelenik a helyek listája. Ez a lista hosszú lesz.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Jegyezze fel a legközelebbi régió `Name` oszlopában szereplő értéket. A régiókat térképen is megtekintheti az [Azure földrajzi régiói oldalon](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Futtassa a következő parancsot a következő nevű erőforráscsoport létrehozásához: `soil-moisture-sensor`. Az erőforráscsoportok nevének egyedinek kell lennie az előfizetésén belül.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Cserélje le a `<location>` értéket az előző lépésben kiválasztott helyre.

### Feladat – IoT Hub létrehozása

Most már létrehozhat egy IoT Hub-erőforrást az erőforráscsoportjában.

1. Az IoT Hub-erőforrás létrehozásához használja a következő parancsot:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Cserélje le a `<hub_name>` értéket az IoT Hub nevére. Ennek a névnek globálisan egyedinek kell lennie, vagyis senki más által létrehozott IoT Hub sem viselheti ugyanezt a nevet. A nevet a Hubra mutató URL-cím is tartalmazza, ezért egyedinek kell lennie. Használjon például egy ilyesmit: `soil-moisture-sensor-` és fűzzön hozzá egy egyedi azonosítót, például néhány véletlenszerű szót vagy a nevét.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Létrejön az IoT Hub. Ez körülbelül egy percet is igénybe vehet.

## Kommunikáció az IoT Hubbal

Az előző leckében MQTT-t használt, és különböző témakörökben küldött üzeneteket oda-vissza; az egyes témaköröknek eltérő rendeltetésük volt. Ahelyett, hogy különböző témakörökön keresztül küldené az üzeneteket, az IoT Hub számos előre meghatározott kommunikációs módot biztosít az eszköz és a Hub, illetve a Hub és az eszköz között.

> 💁 A háttérben az IoT Hub és az eszköz közötti kommunikáció MQTT-t, HTTPS-t vagy AMQP-t használhat.

* Eszközről a felhőbe (D2C) üzenetek – ezek az eszközről az IoT Hubba küldött üzenetek, például a telemetriai adatok. Az alkalmazáskód ezután kiolvashatja őket az IoT Hubból.

    > 🎓 A háttérben az IoT Hub egy [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn)nevű Azure-szolgáltatást használ. Amikor kódot ír a Hubnak küldött üzenetek olvasásához, ezeket gyakran eseményeknek nevezik.

* Felhőből az eszközre (C2D) üzenetek – ezeket az alkalmazáskód küldi egy IoT Hubon keresztül egy IoT-eszköznek.

* Közvetlen metódushívások – az alkalmazáskód ezeket egy IoT Hubon keresztül küldi egy IoT-eszköznek, hogy az eszköz végrehajtson valamilyen műveletet, például vezéreljen egy beavatkozót. Ezekre az üzenetekre válasz szükséges, hogy az alkalmazáskód megállapíthassa, sikeresen feldolgozták-e őket.

* Eszközikerrekordok – ezek olyan JSON-dokumentumok, amelyeket az eszköz és az IoT Hub szinkronban tart; beállítások vagy egyéb tulajdonságok tárolására szolgálnak, amelyeket az eszköz jelent, vagy amelyeket az IoT Hub (kívántként) határoz meg az eszközön.

Az IoT Hub beállítható ideig tárolhatja az üzeneteket és a közvetlen metódushívásokat (alapértelmezés szerint egy napig), így ha egy eszköz vagy alkalmazáskód elveszíti a kapcsolatot, a visszakapcsolódás után akkor is lekérheti az offline állapotban küldött üzeneteket. Az eszközikerrekordokat az IoT Hub állandóan megőrzi, ezért az eszköz bármikor újracsatlakozhat, és lekérheti a legfrissebb eszközikerrekordot.

✅ Nézzen utána: Olvasson többet ezekről az üzenettípusokról az IoT Hub dokumentációjának [az eszközről a felhőbe irányuló kommunikációról szóló útmutatójában](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)és a [felhőből az eszközre irányuló kommunikációról szóló útmutatójában](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) .

## Eszköz csatlakoztatása az IoT-szolgáltatáshoz

A Hub létrehozása után az IoT-eszköz csatlakozhat hozzá. Csak regisztrált eszközök csatlakozhatnak a szolgáltatáshoz, ezért először regisztrálnia kell az eszközt. A regisztráció során egy kapcsolati karakterláncot kap, amellyel az eszköz csatlakozhat. Ez a karakterlánc az adott eszközre vonatkozik, és információkat tartalmaz az IoT Hubról, az eszközről, valamint egy titkos kulcsot, amely lehetővé teszi az eszköz csatlakozását.

> 🎓 A kapcsolati karakterlánc olyan szövegrész általános elnevezése, amely kapcsolódási adatokat tartalmaz. Ilyet IoT Hubokhoz, adatbázisokhoz és sok más szolgáltatáshoz való csatlakozáskor használnak. Általában a szolgáltatás azonosítójából, például egy URL-címből, valamint biztonsági információból, például egy titkos kulcsból áll. Ezeket az SDK-knak adják át a szolgáltatáshoz való csatlakozáshoz.

> ⚠️ A kapcsolati karakterláncokat biztonságosan kell kezelni! A biztonsággal egy későbbi leckében részletesebben foglalkozunk.

### Feladat – IoT-eszköz regisztrálása

Az IoT-eszköz az Azure CLI használatával regisztrálható az IoT Hubban.

1. Eszköz regisztrálásához futtassa a következő parancsot:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Cserélje le a `<hub_name>` értéket az IoT Hubhoz használt névre.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Amikor az IoT-eszköz az SDK használatával csatlakozik az IoT Hubhoz, olyan kapcsolati karakterláncot kell használnia, amely tartalmazza a Hub URL-címét és egy titkos kulcsot. A kapcsolati karakterlánc lekéréséhez futtassa a következő parancsot:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Cserélje le a `<hub_name>` értéket az IoT Hubhoz használt névre.

1. Mentse el a kimenetben megjelenő kapcsolati karakterláncot, mert később szüksége lesz rá.

### Feladat – IoT-eszköz csatlakoztatása a felhőhöz

Kövesse a megfelelő útmutatót az IoT-eszköz felhőhöz csatlakoztatásához:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-connect-hub.md)

### Feladat – események figyelése

Egyelőre nem módosítja a kiszolgáló kódját. Ehelyett az Azure CLI használatával figyelheti az IoT-eszközről érkező eseményeket.

1. Győződjön meg arról, hogy az IoT-eszköz működik, és talajnedvesség-telemetriai értékeket küld.

1. Az IoT Hubnak küldött üzenetek figyeléséhez futtassa a következő parancsot a parancssorban vagy a terminálban:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Cserélje le a `<hub_name>` értéket az IoT Hubhoz használt névre.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    A `payload` tartalma megegyezik az IoT-eszköz által küldött üzenettel.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Ezekhez az üzenetekhez automatikusan több tulajdonság is társul, például a küldésük időbélyege. Ezeket *annotációknak*. nevezik. Az összes üzenetannotáció megtekintéséhez használja a következő parancsot:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Cserélje le a `<hub_name>` értéket az IoT Hubhoz használt névre.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Az annotációk időértékei [UNIX-időben](https://wikipedia.org/wiki/Unix_time)vannak megadva, és az 1970. január 1-jei éjfél óta eltelt másodpercek számát jelentik.<sup>-jén</sup> 1970. január 1-jén.

    Exit the event monitor when you are done.

### Feladat – IoT-eszköz vezérlése

Az Azure CLI használatával közvetlen metódushívásokat is kezdeményezhet az IoT-eszközön.

1. A parancssorban vagy a terminálban futtassa a következő parancsot az IoT-eszközön lévő `relay_on` metódus meghívásához:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Cserélje le a `<hub_name>` értéket az IoT Hubhoz használt névre.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Ismételje meg az előző lépést, de állítsa a `--method-name` értékét erre: `relay_off`. Ekkor a relé kikapcsol, és megjelenik az IoT-eszköz megfelelő kimenete.

---

## 🚀 Kihívás

Az IoT Hub ingyenes csomagja napi 8000 üzenetet engedélyez. Az Ön által írt kód 10 másodpercenként küld telemetriai üzenetet. Hány üzenet érkezik egy nap alatt, ha 10 másodpercenként küld egyet?

Gondolja át, milyen gyakran kell talajnedvesség-méréseket küldeni. Hogyan módosíthatja a kódot, hogy az ingyenes csomag korlátain belül maradjon, és a szükséges gyakorisággal, de ne túl gyakran ellenőrizzen? Mi lenne, ha egy második eszközt is hozzáadna?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Áttekintés és önálló tanulás

Az IoT Hub SDK Arduino és Python esetén is nyílt forráskódú. A GitHubon található kódtárakban számos példa mutatja be, hogyan használhatók az IoT Hub különböző funkciói.

* Ha Wio Terminalt használ, tekintse meg az [Arduino-példákat a GitHubon](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Ha Raspberry Pi-t vagy virtuális eszközt használ, tekintse meg a [Python-példákat a GitHubon](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Feladat

[Ismerje meg a felhőszolgáltatásokat](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->