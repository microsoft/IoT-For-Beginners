# Gyümölcsminőség-észlelés indítása érzékelővel

![Az óra áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote készítője: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Bevezetés

Egy IoT-alkalmazás nem csupán egyetlen eszközből áll, amely adatokat rögzít és elküldi őket a felhőbe. Leggyakrabban több eszköz működik együtt: érzékelők segítségével adatokat gyűjtenek a fizikai világból, ezek alapján döntéseket hoznak, majd beavatkozókkal vagy vizualizációkkal hatnak vissza a fizikai világra.

Ebben az órában többet tudhatsz meg az összetett IoT-alkalmazások megtervezéséről, több érzékelő és több felhőszolgáltatás használatáról az adatok elemzésére és tárolására, valamint arról, hogyan lehet beavatkozóval válaszreakciót megjeleníteni. Megtanulod egy gyümölcsminőség-ellenőrző rendszer prototípusának megtervezését, többek között azt, hogyan indíthatja el az IoT-alkalmazást egy közelségérzékelő, és hogyan épülhet fel ennek a prototípusnak az architektúrája.

Ebben az órában a következőket vesszük át:

* [Összetett IoT-alkalmazások megtervezése](#architect-complex-iot-applications)
* [Gyümölcsminőség-ellenőrző rendszer tervezése](#design-a-fruit-quality-control-system)
* [Gyümölcsminőség-ellenőrzés indítása érzékelővel](#trigger-fruit-quality-checking-from-a-sensor)
* [A gyümölcsminőség-érzékelő által használt adatok](#data-used-for-a-fruit-quality-detector)
* [Fejlesztői eszközök használata több IoT-eszköz szimulálására](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Áttérés az éles üzemre](#moving-to-production)

> 🗑 Ez a projekt utolsó leckéje, ezért az óra és a feladat elvégzése után ne felejtsd el törölni a felhőszolgáltatásaidat. A feladat teljesítéséhez szükséged lesz ezekre a szolgáltatásokra, ezért előbb mindenképpen végezd el a feladatot.
>
> Szükség esetén olvasd el a következőt: [a projekt törléséről szóló útmutató](../../../clean-up.md) az ehhez szükséges útmutatásért.

## Összetett IoT-alkalmazások megtervezése

Az IoT-alkalmazások számos összetevőből állnak. Ezek között sokféle eszköz és számos internetes szolgáltatás található.

Az IoT-alkalmazások leírhatók úgy, mint *dolgok* (eszközök) adatokat küldenek, amelyek *betekintést*. Ezek a *betekintések* hoznak létre *műveleteket* egy vállalkozás vagy folyamat fejlesztése érdekében. Például egy motor (a dolog) hőmérsékleti adatokat küld. Ezekből az adatokból megállapítható, hogy a motor az elvárások szerint működik-e (a betekintés). A betekintés alapján proaktívan előtérbe lehet helyezni a motor karbantartását (a művelet).

* A különböző dolgok különféle adatokat gyűjtenek.
* Az IoT-szolgáltatások betekintést nyújtanak ezekbe az adatokba, olykor kiegészítve őket más forrásokból származó adatokkal.
* Ezek a betekintések műveleteket tesznek lehetővé, például az eszközök beavatkozóinak vezérlését vagy az adatok megjelenítését.

### Referencia IoT-architektúra

![Referencia IoT-architektúra](../../../../../translated_images/hu/iot-reference-architecture.2278b98b55c6d4e8.webp)

A fenti ábra egy referencia IoT-architektúrát mutat be.

> 🎓 A *referencia-architektúra* egy példaként szolgáló architektúra, amely referenciaként használható új rendszerek tervezésekor. Ebben az esetben, ha új IoT-rendszert építenél, követheted a referencia-architektúrát, és ahol szükséges, behelyettesítheted a saját eszközeidet és szolgáltatásaidat.

* **Dolgok** azok az eszközök, amelyek érzékelőkkel adatokat gyűjtenek, és esetleg peremhálózati szolgáltatásokkal működnek együtt az adatok értelmezésében, például képosztályozókkal a képadatok értelmezéséhez. Az eszközökről származó adatokat egy IoT-szolgáltatásnak küldik el.
* **Betekintések** szerver nélküli alkalmazásokból vagy a tárolt adatokon végzett elemzésekből származnak.
* **Műveletek** lehetnek eszközöknek küldött parancsok vagy az adatok vizualizációi, amelyek segítik az embereket a döntéshozatalban.

![Referencia IoT-architektúra](../../../../../translated_images/hu/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

A fenti ábra bemutatja az eddigi leckékben tárgyalt összetevőket és szolgáltatásokat, valamint azt, hogyan kapcsolódnak össze egy referencia IoT-architektúrában.

* **Dolgok** – írtál eszközkódot érzékelőkből származó adatok rögzítésére, valamint képek elemzésére a felhőben és egy peremeszközön is futó Custom Vision használatával. Ezeket az adatokat az IoT Hubnak küldted el.
* **Betekintések** – Azure Functions használatával reagáltál az IoT Hubnak küldött üzenetekre, és az adatokat későbbi elemzés céljából az Azure Storage-ban tároltad.
* **Műveletek** – a felhőben hozott döntések és az eszközöknek küldött parancsok alapján vezérelted a beavatkozókat, az adatokat pedig az Azure Maps segítségével jelenítetted meg.


✅ Gondolj más IoT-eszközökre, amelyeket használtál, például okosotthoni készülékekre. Milyen dolgok, betekintések és műveletek kapcsolódnak az adott eszközhöz és annak szoftveréhez?

Ez a minta szükség szerint nagyra vagy kicsire méretezhető, további eszközök és szolgáltatások hozzáadásával.

### Adatok és biztonság

A rendszer architektúrájának meghatározásakor folyamatosan figyelembe kell venned az adatokat és a biztonságot.

* Milyen adatokat küld és fogad az eszközöd?
* Hogyan kell védeni és biztonságossá tenni ezeket az adatokat?
* Hogyan kell szabályozni az eszközhöz és a felhőszolgáltatáshoz való hozzáférést?

✅ Gondolj a saját IoT-eszközeid adatainak biztonságára. Mennyire személyesek ezek az adatok, és melyeket kell bizalmasan kezelni, akár továbbítás közben, akár tároláskor? Milyen adatokat nem szabad tárolni?

## Gyümölcsminőség-ellenőrző rendszer tervezése

Most alkalmazzuk a dolgok, betekintések és műveletek ötletét a gyümölcsminőség-érzékelőnkre, és tervezzünk meg egy nagyobb, teljes folyamatot lefedő alkalmazást.

Képzeld el, hogy azzal bíztak meg, hogy egy feldolgozóüzemben használható gyümölcsminőség-érzékelőt építs. A gyümölcs szállítószalagon halad, és jelenleg az alkalmazottak kézzel ellenőrzik, majd érkezéskor eltávolítják az éretlen gyümölcsöt. A költségek csökkentése érdekében az üzem tulajdonosa automatizált rendszert szeretne.

✅ Az IoT és a technológia térnyerésével kapcsolatos egyik tendencia (és általában a technológia területén) az, hogy a gépek átveszik a kézi munkát. Nézz utána: Hány munkahely megszűnését becsülik az IoT miatt? Hány új munkahely jön létre IoT-eszközök építésével?

Olyan rendszert kell építened, amely észleli a gyümölcsöt, amikor az megérkezik a szállítószalagon, majd lefényképezi, és egy peremeszközön futó MI-modell segítségével ellenőrzi. Az eredményeket ezután elküldi a felhőbe tárolásra, és ha a gyümölcs éretlen, értesítést küld, hogy el lehessen távolítani.

|   |   |
| - | - |
| **Dolgok** | Érzékelő a szállítószalagon érkező gyümölcs észlelésére<br>Kamera a gyümölcs lefényképezésére és osztályozására<br>Az osztályozót futtató peremeszköz<br>Eszköz az éretlen gyümölcs jelzésére |
| **Betekintések** | Döntés arról, hogy ellenőrizzük-e a gyümölcs érettségét<br>Az érettségi osztályozás eredményeinek tárolása<br>Annak meghatározása, hogy kell-e figyelmeztetést küldeni az éretlen gyümölcsről |
| **Műveletek** | Parancs küldése egy eszköznek a gyümölcs lefényképezésére és képosztályozóval való ellenőrzésére<br>Parancs küldése egy eszköznek az éretlen gyümölcs jelzésére |

### Az alkalmazás prototípusának elkészítése

![Referencia IoT-architektúra a gyümölcsminőség ellenőrzéséhez](../../../../../translated_images/hu/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

A fenti ábra egy referencia-architektúrát mutat be ehhez a prototípus-alkalmazáshoz.

* Egy közelségérzékelővel felszerelt IoT-eszköz észleli a gyümölcs érkezését. Üzenetet küld a felhőbe, hogy jelezze: gyümölcsöt észlelt.
* Egy felhőben futó szerver nélküli alkalmazás parancsot küld egy másik eszköznek, hogy készítsen fényképet, és osztályozza a képet.
* Egy kamerával felszerelt IoT-eszköz képet készít, majd elküldi a peremeszközön futó képosztályozónak. Az eredményeket ezután elküldi a felhőbe.
* Egy felhőben futó szerver nélküli alkalmazás eltárolja ezeket az adatokat, hogy később elemezni lehessen, a gyümölcs mekkora hányada éretlen. Ha a gyümölcs éretlen, parancsot küld egy másik IoT-eszköznek, hogy LED-del figyelmeztesse az üzemi dolgozókat az éretlen gyümölcsre.

> 💁 Ezt a teljes IoT-alkalmazást egyetlen eszközön is meg lehetne valósítani, beépítve a képosztályozás elindításához és a LED vezérléséhez szükséges összes logikát. Az IoT Hubot csak az észlelt éretlen gyümölcsök számának követésére és az eszköz konfigurálására lehetne használni. Ebben az órában az alkalmazást kibővítjük, hogy bemutassuk a nagy léptékű IoT-alkalmazások fogalmait.

A prototípusban mindezt egyetlen eszközön valósítod meg. Ha mikrokontrollert használsz, egy külön peremeszközön futtatod majd a képosztályozót. Már megtanultad a legtöbb dolgot, amelyre ennek megépítéséhez szükséged lesz.

## Gyümölcsminőség-ellenőrzés indítása érzékelővel

Az IoT-eszköznek szüksége van valamilyen indítójelre, amely jelzi, hogy a gyümölcs készen áll az osztályozásra. Ennek egyik módja annak megmérése, hogy a gyümölcs a megfelelő helyre ért-e a szállítószalagon, a szenzortól mért távolság alapján.

![A közelségérzékelők lézersugarat bocsátanak ki olyan tárgyakra, mint a banán, és mérik, mennyi idő alatt verődik vissza a sugár](../../../../../translated_images/hu/proximity-sensor.f5cd752c77fb62fe.webp)

A közelségérzékelők segítségével megmérhető az érzékelő és egy tárgy közötti távolság. Általában elektromágneses sugárnyalábot, például lézersugarat vagy infravörös fényt bocsátanak ki, majd érzékelik a tárgyról visszaverődő sugárzást. A lézersugár kibocsátása és a visszaverődő jel érzékelése között eltelt időből kiszámítható az érzékelőig mért távolság.

> 💁 Valószínűleg már használtál közelségérzékelőt anélkül, hogy tudtál volna róla. A legtöbb okostelefon kikapcsolja a képernyőt, amikor a füledhez tartod, nehogy véletlenül a fülcimpáddal bontsd a hívást. Ez közelségérzékelővel működik: hívás közben érzékeli a képernyőhöz közeli tárgyat, és letiltja az érintéses vezérlést, amíg a telefon bizonyos távolságra nem kerül.

### Feladat – gyümölcsminőség-észlelés indítása távolságérzékelővel

A megfelelő útmutató lépéseit követve használd a közelségérzékelőt egy tárgy észlelésére az IoT-eszközöddel:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Egykártyás számítógép – Raspberry Pi](pi-proximity.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-proximity.md)

## A gyümölcsminőség-érzékelő által használt adatok

A gyümölcsérzékelő prototípusának több, egymással kommunikáló összetevője van.

![Az egymással kommunikáló összetevők](../../../../../translated_images/hu/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Közelségérzékelő, amely megméri egy gyümölcsdarab távolságát, és elküldi az adatot az IoT Hubnak
* Az IoT Hubtól a kamerás eszköznek érkező, kameravezérlő parancs
* A képosztályozás eredményeinek elküldése az IoT Hubnak
* Az IoT Hubtól a LED-es eszköznek érkező, a LED vezérlésére szolgáló parancs, amely az éretlen gyümölcsöt jelzi

Érdemes előre meghatározni ezeknek az üzeneteknek a szerkezetét, még mielőtt megépíted az alkalmazást.

> 💁 Szinte minden tapasztalt fejlesztő töltött már órákat, napokat vagy akár heteket olyan hibák felkutatásával, amelyeket az elküldött és az elvárt adatok közötti eltérések okoztak.

Például ha hőmérsékleti adatokat küldesz, hogyan határoznád meg a JSON-formátumot? Lehetne egy `temperature`, vagy használhatnád a közismert rövidítést `temp`.

```json
{
    "temperature": 20.7
}
```

ehhez képest:

```json
{
    "temp": 20.7
}
```

A mértékegységeket is figyelembe kell venned – a hőmérséklet °C-ban vagy °F-ban van megadva? Ha egy fogyasztói eszközzel méred a hőmérsékletet, és a kijelzési mértékegység megváltozik, gondoskodnod kell arról, hogy a felhőbe küldött mértékegység változatlan maradjon.

✅ Nézz utána: Hogyan okozták a mértékegységekkel kapcsolatos problémák a $125 millió dolláros Mars Climate Orbiter lezuhanását?

Gondold át, milyen adatokat küld a gyümölcsminőség-érzékelő. Hogyan határoznád meg az egyes üzeneteket? Hol elemeznéd az adatokat, és hol döntenéd el, milyen adatokat küldj el?

Például: a közelségérzékelővel indított képosztályozás. Az IoT-eszköz megméri a távolságot, de hol születik meg a döntés? Az eszköz dönti el, hogy a gyümölcs elég közel van-e, és üzenetet küld az IoT Hubnak az osztályozás elindításáról? Vagy elküldi a távolságméréseket, és az IoT Hubra bízza a döntést?

Az ilyen kérdésekre a válasz az, hogy „attól függ”. Minden felhasználási eset más, ezért IoT-fejlesztőként meg kell értened az épülő rendszert, annak használatát és az észlelt adatokat.

* Ha a döntést az IoT Hub hozza meg, több távolságmérést kell elküldened.
* Ha túl sok üzenetet küldesz, az növeli az IoT Hub költségét és az IoT-eszközök által igényelt sávszélességet (különösen egy több millió eszközzel működő üzemben). Ez az eszközöd működését is lelassíthatja.
* Ha az eszközön hozod meg a döntést, lehetővé kell tenned az eszköz konfigurálását, hogy finomhangolhasd a gépet.

## Fejlesztői eszközök használata több IoT-eszköz szimulálására

A prototípus megépítéséhez az IoT-fejlesztőkészletednek több eszközként kell működnie: telemetriai adatokat kell küldenie, és parancsokra kell reagálnia.

### Több IoT-eszköz szimulálása Raspberry Pi vagy virtuális IoT-hardver használatával

Ha olyan egykártyás számítógépet használsz, mint a Raspberry Pi, egyszerre több alkalmazást is futtathatsz. Ez lehetővé teszi több IoT-eszköz szimulálását több alkalmazás létrehozásával, eszközönként egyet. Például minden eszközt külön Python-fájlként valósíthatsz meg, és külön terminál-munkamenetekben futtathatod őket.

> 💁 Ne feledd, hogy egyes hardverek nem működnek, ha egyszerre több alkalmazás használja őket.

### Több eszköz szimulálása mikrokontrolleren

Mikrokontrolleren bonyolultabb több eszközt szimulálni. Az egykártyás számítógépekkel ellentétben egyszerre nem futtathatsz több alkalmazást: az egyetlen alkalmazásba kell belefoglalnod az összes különálló IoT-eszköz összes logikáját.

Az alábbi javaslatok megkönnyíthetik ezt a folyamatot:

* Hozz létre egy vagy több osztályt minden IoT-eszközhöz – például ilyen nevű osztályokat `DistanceSensor`, `ClassifierCamera`, `LEDController`. Mindegyiknek lehet saját `setup` és `loop` metódusa, amelyeket a fő `setup` és `loop` függvényei hívnak meg.
* Kezeld a parancsokat egyetlen helyen, és szükség szerint irányítsd őket a megfelelő eszközosztályhoz.
* A fő `loop` függvényben figyelembe kell venned az egyes eszközök eltérő időzítését. Ha például van egy eszközosztályod, amelynek 10 másodpercenként kell feldolgoznia, és egy másik, amelynek másodpercenként, akkor a fő `loop` függvényben használj 1 másodperces késleltetést. Minden `loop` hívás elindítja a megfelelő kódot annál az eszköznél, amelynek másodpercenként kell feldolgoznia az adatokat. Számold a ciklusokat egy számlálóval, és a másik eszközt akkor dolgozd fel, amikor a számláló eléri a 10-et (majd ezután állítsd vissza a számlálót).

## Áttérés az éles rendszerre

A prototípus lesz a végleges éles rendszer alapja. Az éles rendszerre való áttéréskor többek között az alábbiak változhatnak:

* Robusztus alkatrészek használata – olyan hardver alkalmazása, amelyet úgy terveztek, hogy ellenálljon a gyári zajnak, hőnek, rezgésnek és terhelésnek.
* Belső kommunikáció használata – egyes komponensek közvetlenül kommunikálnának, így elkerülhető lenne a felhőn keresztüli továbbítás; csak a tárolandó adatokat küldenék a felhőbe. Ennek módja a gyár kialakításától függ: történhet közvetlen kommunikációval, vagy az IoT-szolgáltatás egy részének a peremhálózaton, egy átjáróeszközön való futtatásával.
* Konfigurációs lehetőségek – minden gyár és felhasználási eset más, ezért a hardvernek konfigurálhatónak kell lennie. A közelségérzékelőnek például különböző távolságokban kellhet érzékelnie a különféle gyümölcsöket. Ahelyett, hogy kódba rögzítenéd azt a távolságot, amelynél elindul az osztályozás, konfigurálhatóvá tehetnéd azt a felhőn keresztül, például egy eszközikerpár használatával.
* Automatizált gyümölcseltávolítás – az éretlen gyümölcsöt jelző LED helyett automatizált eszközök távolítanák el azt.

✅ Nézz utána: Milyen más szempontokban különböznek az éles rendszer eszközei a fejlesztői készletektől?

---

## 🚀 Kihívás

Ebben a leckében megismerkedtél néhány fogalommal, amelyekre szükséged van egy IoT-rendszer architektúrájának megtervezéséhez. Gondolj vissza az előző projektekre. Hogyan illeszkednek a fent bemutatott referencia-architektúrába?

Válassz ki egyet az eddigi projektek közül, és gondold át egy összetettebb megoldás megtervezését, amely a projektekben tárgyaltakon túl több képességet is egyesít. Rajzold meg az architektúrát, és gondold végig, milyen eszközökre és szolgáltatásokra lenne szükséged.

Például egy járműkövető eszközre, amely a GPS-t olyan érzékelőkkel kombinálja, amelyek például egy hűtőkamion hőmérsékletét, a motor be- és kikapcsolásának időpontját, valamint a sofőr személyazonosságát figyelik. Milyen eszközök és szolgáltatások vesznek részt benne, milyen adatokat továbbítanak, és milyen biztonsági, illetve adatvédelmi szempontokat kell figyelembe venni?

## Lecke utáni teszt

[Lecke utáni teszt](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Áttekintés és önálló tanulás

* Tudj meg többet az IoT-architektúráról a [Microsoft Docs Azure IoT referencia-architektúrájának dokumentációjában](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Tudj meg többet az eszközikerekről a következőben: [Az eszközikerekek megértése és használata az IoT Hubban – dokumentáció a Microsoft Docs webhelyén](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Olvass az OPC-UA-ról, az ipari automatizálásban használt gépek közötti kommunikációs protokollról a következő oldalon: [OPC-UA-oldal a Wikipédián](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Feladat

[Készíts gyümölcsminőség-érzékelőt](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->