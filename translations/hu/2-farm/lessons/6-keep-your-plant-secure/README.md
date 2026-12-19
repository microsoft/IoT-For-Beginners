# Gondoskodj a növényeid biztonságáról

![Az lecke áttekintése sketchnote formájában](../../../../../translated_images/hu/lesson-10.829c86b80b9403bb.webp)

> Sketchnote készítője: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Bevezetés

Az elmúlt néhány leckében létrehoztál egy talajfigyelő IoT-eszközt, és csatlakoztattad a felhőhöz. De mi történne, ha egy rivális gazdának dolgozó hackerek átvennék az irányítást az IoT-eszközeid felett? Mi lenne, ha magas talajnedvesség-értékeket küldenének, hogy a növényeid soha ne kapjanak vizet, vagy bekapcsolnák az öntözőrendszeredet, amely így folyamatosan működne, megölné a növényeidet a túlöntözés miatt, és egy kisebb vagyonba kerülne a víz?

Ebben a leckében megtanulod, hogyan biztosíthatod az IoT-eszközök biztonságát. Mivel ez a projekt utolsó leckéje, azt is megtanulod, hogyan takaríthatod el a felhő-erőforrásaidat, ezzel csökkentve a lehetséges költségeket.

Ebben a leckében a következőket vesszük át:

* [Miért kell biztosítani az IoT-eszközök biztonságát?](#why-do-you-need-to-secure-iot-devices)
* [Kriptográfia](#cryptography)
* [Biztosítsd az IoT-eszközeid védelmét](#secure-your-iot-devices)
* [X.509-tanúsítvány létrehozása és használata](#generate-and-use-an-x.509-certificates)

> 🗑 Ez a projekt utolsó leckéje, ezért a lecke és a feladat befejezése után ne felejtsd el eltávolítani a felhőszolgáltatásaidat. A feladat elvégzéséhez szükséged lesz a szolgáltatásokra, ezért először azt végezd el.
>
> Szükség esetén tekintsd meg [a projekt eltávolításáról szóló útmutatót](../../../clean-up.md) az erre vonatkozó utasításokért.

## Miért kell biztosítani az IoT-eszközök biztonságát?

Az IoT biztonságának része annak biztosítása, hogy csak az elvárt eszközök csatlakozhassanak a felhőbeli IoT-szolgáltatásodhoz és küldhessenek neki telemetriai adatokat, valamint hogy csak a felhőszolgáltatásod küldhessen parancsokat az eszközeidnek. Az IoT-adatok személyesek is lehetnek, például orvosi vagy intim adatok, ezért az adatszivárgás megakadályozása érdekében a teljes alkalmazásod biztonságát figyelembe kell venned.

Ha az IoT-alkalmazásod nem biztonságos, számos kockázatnak teszed ki magad:

* Egy hamis eszköz hibás adatokat küldhet, aminek következtében az alkalmazásod helytelenül reagálhat. Például folyamatosan magas talajnedvesség-értékeket küldhet, így az öntözőrendszered soha nem kapcsol be, és a növényeid vízhiány miatt elpusztulnak
* Illetéktelen felhasználók hozzáférhetnek az IoT-eszközök adataihoz, beleértve a személyes vagy üzletileg kritikus adatokat is
* A hackerek olyan parancsokat küldhetnek, amelyekkel úgy irányíthatnak egy eszközt, hogy az kárt tegyen magában vagy a csatlakoztatott hardverben
* Az IoT-eszközhöz csatlakozva a hackerek további hálózatokhoz férhetnek hozzá, és így privát rendszereket érhetnek el
* A rosszindulatú felhasználók személyes adatokhoz férhetnek hozzá, és zsarolásra használhatják fel azokat

Ezek valós helyzetek, és folyamatosan előfordulnak. Néhány példát már említettünk a korábbi leckékben, de itt van még néhány:

* 2018-ban hackerek egy akváriumi termosztátor nyitott Wi-Fi-hozzáférési pontját használva jutottak be egy kaszinó hálózatába, hogy adatokat lopjanak. [The Hacker News – Hackerek egy internetre csatlakoztatott akváriumi hőmérőn keresztül törtek be egy kaszinóba](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* 2016-ban a Mirai botnet szolgáltatásmegtagadási támadást indított a Dyn internet-szolgáltató ellen, és ezzel az internet jelentős részét leállította. A botnet kártevő segítségével csatlakozott olyan IoT-eszközökhöz, például DVR-ekhez és kamerákhoz, amelyek alapértelmezett felhasználóneveket és jelszavakat használtak, majd ezekről indította a támadást. [The Guardian – Szakértők szerint a DDoS-támadás, amely megbénította az internetet, a maga nemében a történelem legnagyobbika volt](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* A Spiral Toys nyilvánosan elérhetővé tett az interneten egy adatbázist a CloudPets hálózatra csatlakoztatott játékainak felhasználóiról. [Troy Hunt – Kiszivárogtak és váltságdíjért követelték a csatlakoztatott CloudPets plüssmackók adatait, köztük a gyerekek hangüzeneteit](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* A Strava megjelölte azokat a futókat, akik mellett elfutottál, és megjelenítette az útvonalaikat, így az idegenek gyakorlatilag láthatták, hol laksz. [Kim Komndo – Egy fitneszalkalmazás akár egyenesen az otthonodhoz is vezethet egy idegent – módosítsd ezt a beállítást](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Járj utána: Keress további példákat IoT-eszközök feltörésére és IoT-adatok kiszivárgására, különösen olyan személyes tárgyak esetében, mint az internetre csatlakoztatott fogkefék vagy mérlegek. Gondold át, milyen hatással lehetnek ezek a támadások az áldozatokra vagy az ügyfelekre.

> 💁 A biztonság hatalmas téma, és ez a lecke csak az eszközök felhőhöz csatlakoztatásának néhány alapvető kérdését érinti. Nem foglalkozunk többek között az átvitel közbeni adatváltozások figyelésével, az eszközök közvetlen feltörésével és az eszközkonfigurációk módosításával. Az IoT-eszközök feltörése akkora fenyegetés, hogy olyan eszközöket fejlesztettek ki, mint a [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Ezek az eszközök hasonlóak a számítógépeden használható vírusirtó és biztonsági eszközökhöz, csak kis teljesítményű, alacsony energiafogyasztású IoT-eszközökhöz készültek.

## Kriptográfia

Amikor egy eszköz csatlakozik egy IoT-szolgáltatáshoz, egy azonosítóval azonosítja magát. A probléma az, hogy ezt az azonosítót le lehet másolni – egy hacker beállíthat egy rosszindulatú eszközt, amely ugyanazt az azonosítót használja, mint egy valódi eszköz, de hamis adatokat küld.

![A valódi és a rosszindulatú eszközök ugyanazt az azonosítót használhatják telemetriai adatok küldésére](../../../../../translated_images/hu/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Ezt úgy lehet megakadályozni, hogy az elküldött adatokat összekuszált formátumúvá alakítjuk egy olyan értékkel, amelyet csak az eszköz és a felhő ismer. Ezt a folyamatot úgy nevezik, hogy *titkosítás*, az adat titkosításához használt értéket pedig így nevezik: *titkosítási kulcs*.

![Titkosítás használatakor csak a titkosított üzeneteket fogadják el, a többit elutasítják](../../../../../translated_images/hu/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

A felhőszolgáltatás ezután vissza tudja alakítani az adatokat olvasható formátumúvá egy úgynevezett folyamat segítségével: *visszafejtés*, ehhez vagy ugyanazt a titkosítási kulcsot használja, vagy egy *visszafejtési kulcsot*. Ha az üzenetet nem lehet visszafejteni a kulccsal, akkor feltörték az eszközt, és az üzenetet elutasítják.

A titkosítás és a visszafejtés módszerét így nevezik: *kriptográfia*.

### Korai kriptográfia

A kriptográfia legkorábbi formái a helyettesítéses titkosítások voltak, amelyek 3500 évvel ezelőttre nyúlnak vissza. A helyettesítéses titkosítás során egy betűt egy másikkal helyettesítenek. Például a [Caesar-rejtjel](https://wikipedia.org/wiki/Caesar_cipher) az ábécé meghatározott mértékű eltolásával működik; a titkosított üzenet feladója és címzettje tudja csak, hány betűvel kell eltolni az ábécét.

A [Vigenère-rejtjel](https://wikipedia.org/wiki/Vigenère_cipher) ezt továbbfejlesztve szavakkal titkosítja a szöveget, így az eredeti szöveg minden betűje más mértékben tolódik el, nem pedig mindig ugyanannyi betűvel.

A kriptográfiát sokféle célra használták: például a fazekasmáz receptjének védelmére az ókori Mezopotámiában, titkos szerelmes üzenetek írására Indiában, vagy az ókori egyiptomi varázsigék titokban tartására.

### Modern kriptográfia

A modern kriptográfia sokkal fejlettebb, ezért nehezebb feltörni, mint a korai módszereket. Bonyolult matematikai módszerekkel titkosítja az adatokat, és annyi lehetséges kulcsot használ, hogy a nyers erővel végrehajtott támadások kivitelezhetetlenné válnak.

A kriptográfiát sokféleképpen alkalmazzák a biztonságos kommunikáció érdekében. Ha ezt az oldalt a GitHubon olvasod, észreveheted, hogy a webhely címe így kezdődik: *HTTPS*, ez azt jelenti, hogy titkosított a kommunikáció a böngésződ és a GitHub webszerverei között. Ha valaki képes lenne elolvasni a böngésződ és a GitHub között áramló internetes forgalmat, akkor sem tudná elolvasni az adatokat, mert azok titkosítva vannak. Lehet, hogy a számítógéped még a merevlemezen lévő összes adatot is titkosítja, így ha valaki ellopja, jelszó nélkül nem tudja elolvasni az adataidat.

> 🎓 A HTTPS a HyperText Transfer Protocol **Secure**

Sajnos nem minden biztonságos. Egyes eszközök egyáltalán nem rendelkeznek védelemmel, másokat könnyen feltörhető kulcsokkal védenek, és előfordul, hogy az azonos típusú eszközök mind ugyanazt a kulcsot használják. Beszámoltak olyan, kifejezetten személyes IoT-eszközökről, amelyekhez mind ugyanazzal a jelszóval lehet csatlakozni Wi-Fi-n vagy Bluetoothon keresztül. Ha a saját eszközödhöz csatlakozni tudsz, akkor más eszközéhez is csatlakozhatsz. A csatlakozás után hozzáférhetsz bizalmas adatokhoz, vagy átveheted az irányítást valaki más eszköze felett.

> 💁 A modern kriptográfia összetettsége és az az állítás ellenére, hogy a titkosítás feltörése akár több milliárd évig is tarthat, a kvantumszámítógépek térnyerése felvetette annak lehetőségét, hogy az összes ismert titkosítási módszert nagyon rövid idő alatt feltörjék!

### Szimmetrikus és aszimmetrikus kulcsok

A titkosításnak két típusa van: szimmetrikus és aszimmetrikus.

**Szimmetrikus** titkosítás esetén ugyanazt a kulcsot használják az adatok titkosítására és visszafejtésére. A feladónak és a címzettnek is ismernie kell ugyanazt a kulcsot. Ez a legkevésbé biztonságos típus, mert a kulcsot valahogyan meg kell osztani. Ahhoz, hogy a feladó titkosított üzenetet küldjön a címzettnek, előfordulhat, hogy előbb el kell küldenie neki a kulcsot.

![A szimmetrikus kulcsú titkosítás ugyanazt a kulcsot használja az üzenet titkosítására és visszafejtésére](../../../../../translated_images/hu/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Ha a kulcsot az átvitel során ellopják, vagy feltörik a feladót vagy a címzettet, és megtalálják a kulcsot, akkor a titkosítás feltörhető.

![A szimmetrikus kulcsú titkosítás csak akkor biztonságos, ha a hacker nem jut hozzá a kulcshoz – ellenkező esetben elfoghatja és visszafejtheti az üzenetet](../../../../../translated_images/hu/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Aszimmetrikus** titkosítás esetén két kulcsot használnak: egy titkosítási és egy visszafejtési kulcsot, amelyeket úgynevezett nyilvános//privát kulcspárként emlegetnek. Az üzenet titkosítására a nyilvános kulcs szolgál, de visszafejteni nem lehet vele; a privát kulccsal visszafejthető az üzenet, titkosítani viszont nem lehet vele.

![Az aszimmetrikus titkosítás különböző kulcsot használ az adatok titkosítására és visszafejtésére. A titkosítási kulcsot elküldik az üzenetek feladóinak, akik így titkosíthatják az üzenetet, mielőtt elküldik annak a címzettnek, akinél a kulcsok vannak](../../../../../translated_images/hu/send-message-asymmetric.7abe327c62615b8c.webp)

A címzett megosztja a nyilvános kulcsát, a feladó pedig ezt használja az üzenet titkosítására. Az üzenet elküldése után a címzett a privát kulcsával fejti vissza. Az aszimmetrikus titkosítás biztonságosabb, mert a címzett titokban tartja a privát kulcsot, és soha nem osztja meg. A nyilvános kulcsot bárki megkaphatja, mivel csak üzenetek titkosítására használható.

A szimmetrikus titkosítás gyorsabb az aszimmetrikusnál, az aszimmetrikus viszont biztonságosabb. Egyes rendszerek mindkettőt használják: az aszimmetrikus titkosítással titkosítják és osztják meg a szimmetrikus kulcsot, majd a szimmetrikus kulccsal titkosítják az összes adatot. Így biztonságosabban osztható meg a szimmetrikus kulcs a feladó és a címzett között, az adatok titkosítása és visszafejtése pedig gyorsabb.

## Biztosítsd az IoT-eszközeid védelmét

Az IoT-eszközök szimmetrikus vagy aszimmetrikus titkosítással biztosíthatók. A szimmetrikus titkosítás egyszerűbb, de kevésbé biztonságos.

### Szimmetrikus kulcsok

Amikor beállítottad az IoT-eszközödet az IoT Hubbal való kommunikációra, egy kapcsolati karakterláncot használtál. Íme egy példa kapcsolati karakterláncra:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Ez a kapcsolati karakterlánc három, pontosvesszővel elválasztott részből áll, és minden rész egy kulcsból és egy értékből tevődik össze:

| Kulcs | Érték | Leírás |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | Az IoT Hub URL-címe |
| DeviceId | `soil-moisture-sensor` | Az eszköz egyedi azonosítója |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Az eszköz és az IoT Hub által ismert szimmetrikus kulcs |

A kapcsolati karakterlánc utolsó része, a `SharedAccessKey`, a szimmetrikus kulcs, amelyet az eszköz és az IoT Hub is ismer. Ezt a kulcsot soha nem küldik el az eszközről a felhőbe, illetve a felhőből az eszközre. Ehelyett az elküldött vagy fogadott adatok titkosítására használják.

✅ Kísérletezz: Szerinted mi történik, ha megváltoztatod a `SharedAccessKey` részt a kapcsolati karakterláncban, amikor csatlakoztatod az IoT-eszközödet? Próbáld ki.

Amikor az eszköz először próbál csatlakozni, egy megosztott hozzáférési aláírást küld (SAS) tokent, amely az IoT Hub URL-címéből, az aláírás lejáratának időpontját jelző időbélyegből (ez általában az aktuális időponttól számított 1 nap)és egy aláírásból áll. Ez az aláírás a kapcsolati karakterláncban szereplő megosztott hozzáférési kulccsal titkosított URL-címet és lejárati időt tartalmazza.

Az IoT Hub a megosztott hozzáférési kulccsal visszafejti ezt az aláírást, és ha a visszafejtett érték megegyezik az URL-címmel és a lejárati idővel, engedélyezi az eszköz csatlakozását. Azt is ellenőrzi, hogy az aktuális időpont megelőzi-e a lejárati időt, így megakadályozza, hogy egy rosszindulatú eszköz megszerezze egy valódi eszköz SAS-tokenjét, és felhasználja azt.

Ez elegáns módja annak, hogy ellenőrizzük, valóban a megfelelő eszköz küldte-e az adatokat. Ha ugyanazt az ismert adatot visszafejtett és titkosított formában is elküldjük, a szerver úgy ellenőrizheti az eszközt, hogy megnézi: a titkosított adat visszafejtésekor kapott eredmény megegyezik-e az elküldött visszafejtett változattal. Ha igen, akkor a feladó és a címzett ugyanazzal a szimmetrikus titkosítási kulccsal rendelkezik.

> 💁 A lejárati idő miatt az IoT-eszközödnek ismernie kell a pontos időt, amelyet általában egy [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) szervertől kér le. Ha az idő nem pontos, a kapcsolat meghiúsul.

A csatlakozás után az eszköz és az IoT Hub között mindkét irányban küldött összes adatot a megosztott hozzáférési kulccsal titkosítják.

✅ Szerinted mi történik, ha több eszköz ugyanazt a kapcsolati karakterláncot használja?

> 💁 Rossz biztonsági gyakorlat ezt a kulcsot a kódban tárolni. Ha egy hacker hozzáfér a forráskódodhoz, a kulcsodat is megszerezheti. A kód kiadása is nehezebb így, mivel minden eszközhöz újra kellene fordítanod a kódot a frissített kulccsal. Jobb, ha ezt a kulcsot egy hardveres biztonsági modulból töltöd be – ez egy IoT-eszközben lévő chip, amely titkosított értékeket tárol, és amelyeket a kódod be tud olvasni.
>
> Az IoT tanulásakor gyakran egyszerűbb a kulcsot a kódba tenni, ahogyan egy korábbi leckében tetted, de ügyelj arra, hogy ez a kulcs ne kerüljön be nyilvános forráskód-kezelő rendszerbe.

Az eszközöknek 2 kulcsuk és 2 hozzájuk tartozó kapcsolati karakterláncuk van. Ez lehetővé teszi a kulcsok váltását – vagyis az egyik kulcsról a másikra való átállást, ha az első kompromittálódik, majd az első kulcs újragenerálását.

### X.509-tanúsítványok

Ha aszimmetrikus titkosítást használsz nyilvános/privát kulcspárral, meg kell adnod a nyilvános kulcsodat mindenkinek, aki adatot akar küldeni neked. A probléma az, hogy a címzett honnan tudhatja biztosan, hogy a kulcs valóban a te nyilvános kulcsod, és nem valaki másé, aki téged próbál megszemélyesíteni? Kulcs megadása helyett a nyilvános kulcsodat egy megbízható harmadik fél által ellenőrzött tanúsítványban is megadhatod; ezt X.509-tanúsítványnak nevezik.

Az X.509-tanúsítványok olyan digitális dokumentumok, amelyek a nyilvános/privát kulcspár nyilvános kulcsát tartalmazzák. Ezeket általában a megbízható szervezetek egyikének állítják ki, amelyeket [hitelesítésszolgáltatóknak](https://wikipedia.org/wiki/Certificate_authority) (HSZ-eknek)nevezünk; a hitelesítésszolgáltató digitális aláírással jelzi, hogy a kulcs érvényes, és tőled származik. Megbízol a tanúsítványban, és abban, hogy a nyilvános kulcs attól származik, akit a tanúsítvány megjelöl, mert megbízol a hitelesítésszolgáltatóban – hasonlóan ahhoz, ahogyan az útlevélben vagy a jogosítványban is megbízol, mert megbízol az azt kiállító országban. A tanúsítványok pénzbe kerülnek, ezért saját magad is aláírhatod őket, vagyis tesztelési célból létrehozhatsz egy saját magad által aláírt tanúsítványt.

> 💁 Éles kiadásban soha ne használj önaláírt tanúsítványt.

Ezek a tanúsítványok számos mezőt tartalmaznak, többek között azt, hogy kitől származik a nyilvános kulcs, a kiállító hitelesítésszolgáltató adatait, az érvényességi időt és magát a nyilvános kulcsot. A tanúsítvány használata előtt ajánlott ellenőrizni, hogy az eredeti hitelesítésszolgáltató írta-e alá.

✅ A tanúsítvány mezőinek teljes listáját elolvashatod a következőben: [A Microsoft útmutatója az X.509 nyilvános kulcsú tanúsítványok megértéséhez](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

X.509-tanúsítványok használatakor a feladónak és a címzettnek is saját nyilvános és privát kulcsa van, valamint mindkettőjük rendelkezik a nyilvános kulcsot tartalmazó X.509-tanúsítvánnyal. Ezután valamilyen módon kicserélik az X.509-tanúsítványokat, egymás nyilvános kulcsát használják az általuk küldött adatok titkosítására, a saját privát kulcsukat pedig a kapott adatok visszafejtésére.

![Nyilvános kulcs megosztása helyett tanúsítványt is megoszthatsz. A tanúsítvány használója úgy ellenőrizheti, hogy az tőled származik, hogy egyeztet az azt aláíró hitelesítésszolgáltatóval.](../../../../../translated_images/hu/send-message-certificate.9cc576ac1e46b76e.webp)

Az X.509-tanúsítványok használatának egyik nagy előnye, hogy megoszthatók az eszközök között. Létrehozhatsz egy tanúsítványt, feltöltheted az IoT Hubba, és használhatod az összes eszközödhöz. Ezután minden eszköznek csak a privát kulcsot kell ismernie ahhoz, hogy visszafejtse az IoT Hubble-től kapott üzeneteket.

Az eszköz által az IoT Hubba küldött üzenetek titkosításához használt tanúsítványt a Microsoft teszi közzé. Sok Azure-szolgáltatás ugyanezt a tanúsítványt használja, és olykor az SDK-kba is be van építve.

> 💁 Ne feledd, a nyilvános kulcs valóban nyilvános. Az Azure nyilvános kulcsa csak az Azure-ba küldött adatok titkosítására használható, visszafejtésre nem, ezért bárhol megosztható, akár a forráskódban is. Például itt láthatod: [Azure IoT C SDK forráskódja](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Az X.509-tanúsítványokkal kapcsolatban sok a szakzsargon. Néhány kifejezés magyarázatát, amelyekkel találkozhatsz, itt olvashatod: [Közérthető útmutató az X.509-tanúsítványok szakzsargonjához](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## X.509-tanúsítvány létrehozása és használata

Az X.509-tanúsítvány létrehozásának lépései:

1. Hozz létre egy nyilvános/privát kulcspárt. A nyilvános/privát kulcspár létrehozására használt egyik legelterjedtebb algoritmus neve [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Küldd el a nyilvános kulcsot a hozzá tartozó adatokkal együtt aláírásra egy hitelesítésszolgáltatónak, vagy írd alá saját magad.

Az Azure CLI parancsokkal új eszközidentitást hozhat létre az IoT Hubban, és automatikusan létrehozza a nyilvános/privát kulcspárt, valamint egy önaláírt tanúsítványt.

> 💁 Ha részletesen szeretnéd látni a lépéseket az Azure CLI használata helyett, megtalálod őket a következőben: [Az OpenSSL használata önaláírt tanúsítványok létrehozásához – oktatóanyag a Microsoft IoT Hub dokumentációjában](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Feladat – eszközidentitás létrehozása X.509-tanúsítvánnyal

1. Futtasd a következő parancsot az új eszközidentitás regisztrálásához; a kulcsok és tanúsítványok automatikusan létrejönnek:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Cseréld le a `<hub_name>` részt az IoT Hubodhoz használt névre.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Feladat – az X.509-tanúsítvány használata az eszköz kódjában

Az X.509-tanúsítvánnyal történő felhőkapcsolódáshoz kövesd az eszközödre vonatkozó útmutatót:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-x509.md)

---

## 🚀 Kihívás

Az Azure-szolgáltatások, például az erőforráscsoportok és az IoT Hubok létrehozására, kezelésére és törlésére többféle módszer is létezik. Az egyik ilyen az [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – egy webalapú felület, amely grafikus felhasználói felületet biztosít az Azure-szolgáltatások kezeléséhez.

Nyisd meg a [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) oldalt, és fedezd fel a portált. Próbálj meg létrehozni egy IoT Hubot a portál használatával, majd töröld.

**Tipp** – amikor szolgáltatásokat hozol létre a portálon, nem kell előre létrehoznod egy erőforráscsoportot, mert a szolgáltatás létrehozásakor is létrehozható. Ne felejtsd el törölni, amikor végeztél!!

Az Azure Portalról számos dokumentációt, oktatóanyagot és útmutatót találsz a következőben: [Azure Portal dokumentációja](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Áttekintés és önálló tanulás

* Olvass a kriptográfia történetéről a [kriptográfia történetéről szóló Wikipédia-oldalon](https://wikipedia.org/wiki/History_of_cryptography).
* Olvass az X.509-tanúsítványokról az [X.509-ről szóló Wikipédia-oldalon](https://wikipedia.org/wiki/X.509).

## Feladat

[Építs egy új IoT-eszközt](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->