# Bevezetés az IoT-be

![A lecke áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-1.2606670fa61ee904.webp)

> Sketchnote készítette: [Nitya Narasimhan](https://github.com/nitya). A nagyobb változatért kattints a képre.

Ezt a leckét a [Hello IoT sorozat](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) a [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)keretében tartották. A lecke két videóból állt: egy 1 órás leckéből, majd egy 1 órás konzultációból, amely mélyebben foglalkozott a lecke egyes részeivel és megválaszolta a kérdéseket.

[![1. lecke: Bevezetés az IoT-be](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![1. lecke: Bevezetés az IoT-be – konzultáció](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Kattints a fenti képekre a videók megtekintéséhez

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Bevezetés

Ez a lecke bemutat néhány bevezető témát a dolgok internetével kapcsolatban, és segít beállítani a hardveredet.

Ebben a leckében a következőkről lesz szó:

* [Mi a „dolgok internete”?](#what-is-the-internet-of-things)
* [IoT-eszközök](#iot-devices)
* [Az eszköz beállítása](#set-up-your-device)
* [Az IoT alkalmazásai](#applications-of-iot)
* [Példák a környezetedben található IoT-eszközökre](#examples-of-iot-devices-you-may-have-around-you)

## Mi a „dolgok internete”?

Az „Internet of Things” kifejezést [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) alkotta meg 1999-ben arra, hogy az érzékelők segítségével összekapcsolják az internetet a fizikai világgal. Azóta ezt a kifejezést minden olyan eszközre használják, amely kölcsönhatásba lép a körülötte lévő fizikai világgal: vagy érzékelőkkel gyűjt adatokat, vagy beavatkozókkal valós interakciókat tesz lehetővé (olyan eszközök, amelyek például bekapcsolnak egy kapcsolót vagy felgyújtanak egy LED-et), és általában más eszközökhöz vagy az internethez kapcsolódnak.

> **Az érzékelők** információkat gyűjtenek a világról, például sebességet, hőmérsékletet vagy helyzetet mérnek.
>
> **A beavatkozók** az elektromos jeleket valós interakciókká alakítják, például kapcsolót működtetnek, felkapcsolják a lámpákat, hangokat adnak ki, vagy vezérlőjeleket küldenek más hardvereknek, például egy konnektor bekapcsolásához.

Az IoT technológiai területe nem csupán eszközökről szól: felhőalapú szolgáltatásokat is magában foglal, amelyek feldolgozhatják az érzékelők adatait, vagy kéréseket küldhetnek az IoT-eszközökhöz kapcsolódó beavatkozóknak. Olyan eszközöket is magában foglal, amelyek nem rendelkeznek internetkapcsolattal, vagy nincs rá szükségük; ezeket gyakran peremeszközöknek nevezik. Ezek az eszközök maguk is képesek feldolgozni az érzékelőadatokat és reagálni rájuk, általában a felhőben betanított MI-modellek segítségével.

Az IoT gyorsan növekvő technológiai terület. A becslések szerint 2020 végére 30 milliárd IoT-eszközt telepítettek és kapcsoltak az internethez. A jövőre tekintve a becslések szerint 2025-re az IoT-eszközök közel 80 zettabájtnyi, azaz 80 billió gigabájtnyi adatot fognak gyűjteni. Ez rengeteg adat!

![Grafikon az aktív IoT-eszközök számáról az idő függvényében: a 2015-ös kevesebb mint 5 milliárdról 2025-re több mint 30 milliárdra emelkedik](../../../../../images/connected-iot-devices.svg)

✅ Nézz utána: Az IoT-eszközök által létrehozott adatok mekkora részét használják fel ténylegesen, és mennyi megy veszendőbe? Miért hagynak figyelmen kívül ennyi adatot?

Ez az adat az IoT sikerének kulcsa. Ahhoz, hogy sikeres IoT-fejlesztő legyél, meg kell értened, milyen adatokat kell gyűjtened, hogyan gyűjtsd össze őket, hogyan hozz döntéseket ezek alapján, és szükség esetén hogyan használd fel ezeket a döntéseket a fizikai világgal való kölcsönhatásra.

## IoT-eszközök

A **T** az IoT-ben a **dolgok** szó rövidítése – olyan eszközökre utal, amelyek érzékelőkkel adatokat gyűjtve vagy beavatkozókkal valós interakciókat lehetővé téve lépnek kölcsönhatásba a körülöttük lévő fizikai világgal.

A gyártási vagy kereskedelmi célú eszközök, például a fogyasztói fitneszkövetők vagy az ipari gépek vezérlői, általában egyedi tervezésűek. Egyedi áramköri lapokat, sőt akár egyedi processzorokat használnak, amelyeket egy adott feladat igényeihez igazítanak, legyen szó arról, hogy elég kicsik legyenek a csuklón való viseléshez, vagy elég strapabíróak ahhoz, hogy magas hőmérsékletű, nagy igénybevételű vagy erős rezgésű gyári környezetben működjenek.

Ha IoT-t tanulsz, vagy egy eszköz prototípusát készíted, fejlesztői készlettel kell kezdened. Ezek általános célú, fejlesztők számára tervezett IoT-eszközök, amelyek gyakran olyan funkciókkal rendelkeznek, amelyek egy gyártási eszközön nem lennének elérhetők: például külső érintkezőkészlettel érzékelők vagy beavatkozók csatlakoztatásához, hibakeresést segítő hardverrel, illetve olyan további erőforrásokkal, amelyek szükségtelen költséget jelentenének egy nagyobb gyártási sorozatban.

Ezek a fejlesztői készletek általában két kategóriába sorolhatók: mikrokontrollerek és egylapkás számítógépek. Itt bemutatjuk őket, a következő leckében pedig részletesebben is foglalkozunk velük.

> 💁 A telefonod is tekinthető általános célú IoT-eszköznek, beépített érzékelőkkel és beavatkozókkal, amelyeket különböző alkalmazások eltérő módokon, különböző felhőszolgáltatásokkal használnak. Olyan IoT-oktatóanyagokat is találhatsz, amelyekben egy telefonos alkalmazás szolgál IoT-eszközként.

### Mikrokontrollerek

A mikrokontroller (más néven MCU, a microcontroller unit rövidítése) egy kis számítógép, amely a következőkből áll:

🧠 Egy vagy több központi feldolgozóegység (CPU) – a mikrokontroller „agya”, amely futtatja a programodat

💾 Memória (RAM és programmemória) – itt tárolódik a programod, az adataid és a változóid

🔌 Programozható bemeneti/kimeneti (I/O) csatlakozások – a külső perifériákkal való kommunikációhoz (csatlakoztatott eszközökkel) például érzékelőkkel és beavatkozókkal

A mikrokontrollerek jellemzően olcsó számítástechnikai eszközök; az egyedi hardverekben használt változatok átlagára körülbelül US$0.50, egyes eszközök pedig akár US$0.03 is lehetnek. A fejlesztői készletek ára akár US$4-től is indulhat, és a költség a további funkciókkal együtt nő. A [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), a Seeed studios által készített mikrokontroller-fejlesztői készlet [Seeed studios](https://www.seeedstudio.com) érzékelőkkel, beavatkozókkal, Wi-Fi-vel és képernyővel, körülbelül ennyibe kerül: US$30.

![Egy Wio Terminal](../../../../../translated_images/hu/wio-terminal.b8299ee16587db9a.webp)

> 💁 Ha mikrokontrollerekre keresel az interneten, ügyelj arra, hogy ne az **MCU** kifejezésre keress, mert így sok találatot kapsz a Marvel Cinematic Universe-ről, nem pedig mikrokontrollerekről.

A mikrokontrollereket arra tervezték, hogy korlátozott számú, nagyon konkrét feladatot végezzenek, nem pedig általános célú számítógépek legyenek, mint a PC-k vagy a Mac-ek. Néhány nagyon speciális helyzetet kivéve nem csatlakoztathatsz hozzájuk monitort, billentyűzetet és egeret, hogy általános feladatokra használd őket.

A mikrokontroller-fejlesztői készletekhez általában további, beépített érzékelők és beavatkozók tartoznak. A legtöbb lapon egy vagy több programozható LED található, valamint más eszközök, például szabványos csatlakozók további érzékelők vagy beavatkozók hozzáadásához a különböző gyártók ökoszisztémáin keresztül, illetve beépített érzékelők (általában a legnépszerűbbek, például a hőmérséklet-érzékelők). Egyes mikrokontrollerek beépített vezeték nélküli kapcsolattal, például Bluetooth- vagy Wi-Fi-kapcsolattal rendelkeznek, másokon pedig további mikrokontrollerek biztosítják ezt a kapcsolatot.

> 💁 A mikrokontrollereket általában C/C++ nyelven programozzák.

### Egylapkás számítógépek

Az egylapkás számítógép egy kisméretű számítástechnikai eszköz, amely egy teljes számítógép minden elemét egyetlen kis lapon egyesíti. Ezek az eszközök egy asztali vagy hordozható PC, illetve Mac számítógépéhez hasonló műszaki jellemzőkkel rendelkeznek, teljes operációs rendszert futtatnak, de kicsik, kevesebb energiát fogyasztanak és jóval olcsóbbak.

![Egy Raspberry Pi 4](../../../../../translated_images/hu/raspberry-pi-4.fd4590d308c3d456.webp)

A Raspberry Pi az egyik legnépszerűbb egylapkás számítógép.

A mikrokontrollerekhez hasonlóan az egylapkás számítógépek is rendelkeznek CPU-val, memóriával és bemeneti/kimeneti érintkezőkkel, de további funkcióik is vannak: például grafikus chipjük lehetővé teszi monitorok csatlakoztatását, továbbá hangkimenettel és USB-portokkal is rendelkeznek billentyűzetek, egerek és más szabványos USB-eszközök, például webkamerák vagy külső tárolók csatlakoztatásához. A programokat memóriakártyán vagy merevlemezen, az operációs rendszerrel együtt tárolják, nem pedig a lapra épített memóriachipen.

> 🎓 Az egylapkás számítógépet úgy képzelheted el, mint annak a PC-nek vagy Macnek egy kisebb, olcsóbb változatát, amelyen ezt olvasod, kiegészítve GPIO (általános célú bemeneti/kimeneti) érintkezőkkel az érzékelőkkel és beavatkozókkal való kommunikációhoz.

Az egylapkás számítógépek teljes értékű számítógépek, ezért bármilyen nyelven programozhatók. Az IoT-eszközöket jellemzően Python nyelven programozzák.

### Hardverválasztás a további leckékhez

Az összes további lecke olyan feladatokat tartalmaz, amelyekben egy IoT-eszközzel lépünk kölcsönhatásba a fizikai világgal, és kommunikálunk a felhővel. Minden lecke háromféle eszközválasztást kínál: Arduino (egy Seeed Studios Wio Terminal használatával), vagy egylapkás számítógép, akár fizikai eszköz (egy Raspberry Pi 4) formájában, akár a PC-den vagy Maceden futó virtuális egylapkás számítógépként.

A feladatok elvégzéséhez szükséges hardverről a következő útmutatóban olvashatsz: [hardverútmutató](../../../hardware.md).

> 💁 A feladatok elvégzéséhez nem kell IoT-hardvert vásárolnod: mindent megtehetsz virtuális egylapkás számítógép használatával.

A választott hardver rajtad múlik: attól függ, hogy mi áll rendelkezésedre otthon vagy az iskolában, és milyen programozási nyelvet ismersz, vagy melyiket szeretnéd megtanulni. Mindkét hardverváltozat ugyanazt az érzékelő-ökoszisztémát használja, ezért ha az egyik úton indulsz el, később áttérhetsz a másikra anélkül, hogy a készleted nagy részét le kellene cserélned. A virtuális egylapkás számítógéppel úgy tanulhatsz, mintha Raspberry Pi-t használnál; a kód nagy része átvihető a Pi-re, ha később beszerzel egy eszközt és érzékelőket.

### Arduino fejlesztői készlet

Ha szeretnéd megtanulni a mikrokontroller-fejlesztést, a feladatokat Arduino-eszközön is elvégezheted. Alapszintű C/C++ programozási ismeretekre lesz szükséged, mivel a leckék csak az Arduino-keretrendszerhez, a használt érzékelőkhöz és beavatkozókhoz, valamint a felhővel kommunikáló könyvtárakhoz kapcsolódó kódot tanítják meg.

A feladatokhoz a következőt használjuk: [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) a [PlatformIO bővítménnyel mikrokontroller-fejlesztéshez](https://platformio.org). Ha már jártas vagy benne, az Arduino IDE-t is használhatod, de ahhoz nem adunk útmutatást.

### Egylapkás számítógéphez készült fejlesztői készlet

Ha egylapkás számítógépek használatával szeretnél IoT-fejlesztést tanulni, a feladatokat Raspberry Pi-en vagy a PC-den, illetve Maceden futó virtuális eszközön is elvégezheted.

Alapszintű Python programozási ismeretekre lesz szükséged, mivel a leckék csak a használt érzékelőkhöz és beavatkozókhoz, valamint a felhővel kommunikáló könyvtárakhoz kapcsolódó kódot tanítják meg.

> 💁 Ha Python programozást szeretnél tanulni, nézd meg a következő két videósorozatot:
>
> * [Python kezdőknek](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Még több Python kezdőknek](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

A feladatokhoz a következőt használjuk: [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Ha Raspberry Pi-t használsz, a Pi-t a Raspberry Pi OS teljes, asztali változatával is futtathatod, és minden programozást közvetlenül a Pi-en végezhetsz a következővel: [a VS Code Raspberry Pi OS-verziója](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), vagy futtathatod a Pi-t képernyő nélküli eszközként, és a PC-dről vagy Mac-edről programozhatsz VS Code-dal, a következő bővítmény használatával: [Remote SSH bővítmény](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) , amellyel csatlakozhatsz a Pi-hez, és úgy szerkeszthetsz, hibakereshetsz és futtathatsz kódot, mintha közvetlenül azon dolgoznál.

Ha a virtuális eszközt választod, közvetlenül a számítógépeden programozol. Az érzékelők és beavatkozók elérése helyett egy eszköz segítségével szimulálod ezt a hardvert: megadhatod az érzékelők által szolgáltatott értékeket, a beavatkozók eredményeit pedig a képernyőn láthatod.

## Az eszköz beállítása

Mielőtt elkezdenéd programozni az IoT-eszközödet, el kell végezned néhány beállítást. Az alábbi, eszközödnek megfelelő útmutatót követve végezd el őket.

> 💁 Ha még nincs eszközöd, olvasd el a [hardverútmutatót](../../../hardware.md) hogy segítsen eldönteni, melyik eszközt fogod használni, és milyen további hardvert kell beszerezned. Nem szükséges hardvert vásárolnod, mivel minden projekt virtuális hardveren is futtatható.

Ezek az útmutatók külső webhelyekre mutató hivatkozásokat tartalmaznak; ezek az általad használt hardverek vagy eszközök készítőinek oldalaira vezetnek. Így biztosítható, hogy mindig a legfrissebb útmutatásokat használd az egyes eszközökhöz és hardverekhez.

Kövesd a megfelelő útmutatót az eszközöd beállításához, és készítsd el az „Hello World” projektet. Ez lesz az első lépés az IoT-éjjeli lámpa elkészítéséhez az első lépésekre szánt rész négy leckéje során.

* [Arduino – Wio Terminal](wio-terminal.md)
* [Egylapkás számítógép – Raspberry Pi](pi.md)
* [Egylapkás számítógép – virtuális eszköz](virtual-device.md)

✅ Az Arduino és az egylapkás számítógépek használatához is VS Code-ot fogsz használni. Ha még nem használtad, olvass róla többet a [VS Code webhelyén](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Az IoT alkalmazásai

Az IoT számos felhasználási területet lefed, néhány tágabb csoportba sorolva:

* Fogyasztói IoT
* Kereskedelmi IoT
* Ipari IoT
* Infrastrukturális IoT

✅ Végezz egy kis kutatást: Az alább ismertetett területek mindegyikéhez keress egy konkrét példát, amely nem szerepel a szövegben.

### Fogyasztói IoT

A fogyasztói IoT azokat az IoT-eszközöket jelenti, amelyeket a fogyasztók megvásárolnak és otthonukban használnak. Ezek közül némelyik rendkívül hasznos, például az okoshangszórók, az intelligens fűtési rendszerek és a robotporszívók. Más eszközök hasznossága megkérdőjelezhető, például a hangvezérelt csapok, amelyeket aztán nem lehet elzárni, mert a folyó víz hangja mellett nem hallják a hangvezérlést.

A fogyasztói IoT-eszközök segítenek az embereknek többet elérni a környezetükben, különösen annak az 1 milliárd embernek, aki valamilyen fogyatékossággal él. A robotporszívók tiszta padlót biztosíthatnak azoknak, akik mozgásukban korlátozottak, és nem tudnak maguk porszívózni; a hangvezérelt sütők lehetővé teszik a korlátozott látással vagy mozgáskoordinációval élőknek, hogy pusztán a hangjukkal fűtsék fel a sütőt; az egészségügyi monitorok pedig lehetővé teszik a betegeknek, hogy krónikus betegségeiket rendszeresebb és részletesebb frissítések segítségével maguk kövessék nyomon. Ezek az eszközök annyira elterjedtek, hogy már a kisgyerekek is használják őket a mindennapjaik részeként. Például a COVID-járvány alatti online oktatás során a diákok okosotthon-eszközökön állítottak be időzítőket az iskolai feladataik nyomon követésére, vagy ébresztéseket a közelgő tanórákra való emlékeztetéshez.

✅ Milyen fogyasztói IoT-eszközök vannak nálad vagy az otthonodban?

### Kereskedelmi IoT

A kereskedelmi IoT az IoT munkahelyi használatát foglalja magában. Irodai környezetben jelenlétérzékelők és mozgásérzékelők szabályozhatják a világítást és a fűtést, hogy azok csak akkor működjenek, amikor szükség van rájuk; ez csökkenti a költségeket és a szén-dioxid-kibocsátást. Egy gyárban az IoT-eszközök figyelmeztethetnek a biztonsági kockázatokra, például arra, ha a dolgozók nem viselnek védősisakot, vagy ha a zajszint veszélyesen magas. A kiskereskedelemben az IoT-eszközök mérhetik a hűtőtárolók hőmérsékletét, és értesíthetik az üzlet tulajdonosát, ha egy hűtő vagy fagyasztó hőmérséklete kívül esik az előírt tartományon. A polcokon lévő termékeket is figyelhetik, és jelezhetik a dolgozóknak, ha pótolni kell az eladott árut. A közlekedési ágazat egyre inkább az IoT-re támaszkodik a járművek helyzetének követésében, a közúthasználati díjak kiszámításához szükséges kilométeradatok rögzítésében, a vezetési idő és a pihenőidők betartásának nyomon követésében, illetve annak jelzésében, ha egy jármű a telephelyhez közeledik, hogy elő lehessen készülni a rakodásra vagy a kirakodásra.

✅ Milyen kereskedelmi IoT-eszközök vannak az iskoládban vagy a munkahelyeden?

### Ipari IoT (IIoT)

Az ipari IoT, vagyis az IIoT, IoT-eszközök használata gépek nagyléptékű vezérlésére és irányítására. Az alkalmazási területek széles skáláját öleli fel, a gyáraktól a digitális mezőgazdaságig.

A gyárak sokféleképpen használnak IoT-eszközöket. A gépeket több érzékelővel is meg lehet figyelni, hogy olyan adatokat kövessünk nyomon, mint a hőmérséklet, a rezgés és a forgási sebesség. Ezeket az adatokat folyamatosan ellenőrizve le lehet állítani a gépet, ha az túllép bizonyos határértékeket – például ha túlságosan felforrósodik. Az adatokat idővel össze is lehet gyűjteni és elemezni a prediktív karbantartás érdekében: a mesterséges intelligencián alapuló modellek megvizsgálják a meghibásodást megelőző adatokat, és ezek alapján előre jelezhetik a további meghibásodásokat, még mielőtt bekövetkeznének.

A digitális mezőgazdaság fontos szerepet játszik abban, hogy a bolygó el tudja látni növekvő népességét, különösen annak a 2 milliárd embernek az esetében, akik 500 millió háztartásban élnek, és akik [önellátó gazdálkodásból élnek](https://wikipedia.org/wiki/Subsistence_agriculture). A digitális mezőgazdaság néhány dollárba kerülő, egyszerű érzékelőktől a hatalmas, kereskedelmi rendszerekig terjedhet. A gazdálkodó kezdheti a hőmérséklet figyelésével, és a [hőösszeg](https://wikipedia.org/wiki/Growing_degree-day) segítségével megjósolhatja, mikor lesz betakarítható a termény. A talajnedvesség mérését automatizált öntözőrendszerekhez kapcsolhatja, hogy a növények pontosan annyi vizet kapjanak, amennyire szükségük van: ne száradjanak ki, de vízpazarlás se történjen. A gazdálkodók ennél is tovább mennek: drónok, műholdas adatok és mesterséges intelligencia segítségével hatalmas földterületeken követik nyomon a termények növekedését, a betegségeket és a talaj minőségét.

✅ Milyen más IoT-eszközök segíthetnék a gazdálkodókat?

### Infrastrukturális IoT

Az infrastrukturális IoT az emberek által mindennap használt helyi és globális infrastruktúra megfigyelését és vezérlését jelenti.

[Okosvárosok](https://wikipedia.org/wiki/Smart_city) olyan városi területek, amelyek IoT-eszközökkel gyűjtenek adatokat a városról, majd ezeket felhasználják a város működésének javítására. Ezeket a városokat általában a helyi önkormányzatok, az akadémiai szféra és a helyi vállalkozások együttműködésével irányítják; a közlekedéstől a parkoláson át a légszennyezésig számos területet követnek nyomon és kezelnek. Koppenhágában, Dániában például fontos kérdés a helyi lakosok számára a légszennyezés, ezért mérik, és az adatokat a legtisztább kerékpáros és kocogóútvonalak megadására használják.

[Intelligens villamosenergia-hálózatok](https://wikipedia.org/wiki/Smart_grid) lehetővé teszik a villamosenergia-igény jobb elemzését azáltal, hogy az egyes háztartások szintjén gyűjtenek adatokat a fogyasztásról. Ezek az adatok országos szintű döntéseket is segíthetnek, például azt, hogy hol épüljenek új erőművek. Egyéni szinten pedig betekintést nyújtanak a felhasználóknak abba, hogy mennyi áramot fogyasztanak, mikor használják, sőt arra is javaslatot tehetnek, hogyan csökkentsék a költségeiket, például az elektromos autók éjszakai töltésével.

✅ Ha IoT-eszközökkel bármit megmérhetnél ott, ahol élsz, mi lenne az?

## Példák a környezetedben található IoT-eszközökre

Meglepődnél, mennyi IoT-eszköz vesz körül. Most otthonról írok, és az alábbi eszközök csatlakoznak az internethez olyan okosfunkciókkal, mint az alkalmazásból vagy hanggal történő vezérlés, illetve az, hogy adatokat küldhetnek nekem a telefonomra:

* Több okoshangszóró
* Hűtőszekrény, mosogatógép, sütő és mikrohullámú sütő
* Napelemes rendszerhez csatlakozó áramfogyasztás-mérő
* Okoskonnektorok
* Videós kapucsengő és biztonsági kamerák
* Okostermosztát több okos szobai érzékelővel
* Garázskapu-nyitó
* Otthoni szórakoztatóelektronikai rendszerek és hangvezérelt tévék
* Világítás
* Fitnesz- és egészségkövetők

Az ilyen típusú eszközök mindegyike érzékelőkkel és/vagy működtetőelemekkel rendelkezik, és kommunikál az internettel. A telefonomról ellenőrizhetem, hogy nyitva van-e a garázskapu, és megkérhetem az okoshangszórómat, hogy csukja be. Időzítőt is beállíthatok rajta, hogy éjszaka automatikusan bezáródjon, ha még nyitva van. Amikor megszólal a kapucsengőm, bárhol is legyek a világon, megnézhetem a telefonomon, ki áll az ajtó előtt, és a csengőbe épített hangszóró és mikrofon segítségével beszélhetek is vele. Nyomon követhetem a vércukorszintemet, a pulzusomat és az alvási szokásaimat, az adatok mintázatait keresve, hogy javítsak az egészségemen. A felhőn keresztül vezérelhetem a világítást, és sötétben ülhetek, ha megszakad az internetkapcsolatom.

---

## 🚀 Kihívás

Sorolj fel minél több IoT-eszközt, amely az otthonodban, az iskoládban vagy a munkahelyeden található – lehet, hogy több van, mint gondolnád!!

## Óra utáni kvíz

[Óra utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Ismétlés és önálló tanulás

Olvass a fogyasztói IoT-projektek előnyeiről és kudarcairól. Nézz utána a híroldalakon, mi történik, amikor valami balul sül el, például adatvédelmi problémák, hardverhibák vagy a kapcsolat hiányából adódó gondok esetén.

Néhány példa:

* Nézd meg a Twitter-fiókot: **[Internet of Sh*t](https://twitter.com/internetofshit)** *(figyelem: trágár nyelvezet)* jó példákat találsz benne a fogyasztói IoT kudarcaira.
* [C|NET – Az Apple Watchom megmentette az életemet: 5 ember osztja meg a történetét](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [C|NET – Az ADT technikusa bűnösnek vallja magát, amiért éveken át kémkedett az ügyfelek kameraképein](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(figyelmeztetés: beleegyezés nélküli kukkolás)*

## Feladat

[Vizsgálj meg egy IoT-projektet](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->