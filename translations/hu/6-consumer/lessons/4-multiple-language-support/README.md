# Több nyelv támogatása

![Az lecke áttekintése vázlatrajzon](../../../../../translated_images/hu/lesson-24.4246968ed058510a.webp)

> Vázlatrajz: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ez a videó áttekintést nyújt az Azure beszédszolgáltatásairól. Bemutatja a korábbi leckékben tanult beszéd-szöveggé és szöveg-beszéddé alakítást, valamint a beszéd fordítását, amelyről ebben a leckében lesz szó:

[![Beszédfelismerés néhány sornyi Python-kóddal a Microsoft Build 2020-on](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Kattints a fenti képre a videó megtekintéséhez

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Bevezetés

Az elmúlt 3 leckében megtanultad, hogyan lehet a beszédet szöveggé, a nyelvet jelentéssé, a szöveget pedig beszéddé alakítani – mindezt mesterséges intelligencia segítségével. Az emberi kommunikáció egy másik területe, amelyben az MI segíthet, a nyelvi fordítás: az egyik nyelvről a másikra történő fordítás, például angolról franciára.

Ebben a leckében megtanulod, hogyan használhatsz MI-t szövegek fordítására, így az okos időzítőd több nyelven is kommunikálhat a felhasználókkal.

Ebben a leckében a következőkről lesz szó:

* [Szöveg fordítása](#translate-text)
* [Fordítási szolgáltatások](#translation-services)
* [Fordítóerőforrás létrehozása](#create-a-translator-resource)
* [Több nyelv támogatása az alkalmazásokban fordításokkal](#support-multiple-languages-in-applications-with-translations)
* [Szöveg fordítása MI-szolgáltatással](#translate-text-using-an-ai-service)

> 🗑 Ez a projekt utolsó leckéje, ezért a lecke és a feladat elvégzése után ne felejtsd el eltávolítani a felhőszolgáltatásaidat. A feladat elvégzéséhez szükséged lesz ezekre a szolgáltatásokra, ezért először mindenképpen végezd el a feladatot.
>
> Szükség esetén nézd meg [a projekt megtisztításáról szóló útmutatót](../../../clean-up.md) a művelet végrehajtására vonatkozó utasításokért.

## Szöveg fordítása

A szövegfordítás több mint 70 éve kutatott informatikai probléma, és csak most, az MI és a számítási teljesítmény fejlődésének köszönhetően közelítünk a megoldásához, amely szinte olyan jó lehet, mint az emberi fordítás.

> 💁 Az eredete még régebbre nyúlik vissza: [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), egy 9. századi arab kriptográfus fejlesztett ki nyelvi fordításhoz használható technikákat

### Gépi fordítások

A szövegfordítás kezdetben a gépi fordítás néven ismert technológia volt (MT), amely különböző nyelvpárok között képes fordítani. A gépi fordítás úgy működik, hogy az egyik nyelv szavait a másik nyelv szavaival helyettesíti, és olyan technikákat is alkalmaz, amelyekkel kiválasztja a kifejezések vagy mondatrészek megfelelő fordítását, ha az egyszerű, szóról szóra történő fordítás nem ad értelmes eredményt.

> 🎓 Azokat a nyelvpárokat, amelyek között a fordítók fordítani tudnak, így nevezzük: *nyelvpárok*. A különböző eszközök különböző nyelvpárokat támogatnak, és előfordulhat, hogy nem mindegyik nyelvpár érhető el. Egy fordító például támogathatja az angol–spanyol és a spanyol–olasz nyelvpárt, de az angol–olasz nyelvpárt nem.

Például az angol „Hello world” francia fordításához a szavak helyettesíthetők: a „Hello” helyére „Bonjour”, a „world” helyére pedig „le monde” kerül, így a helyes fordítás „Bonjour le monde” lesz.

A helyettesítés nem működik, ha a különböző nyelvek eltérő módon fejezik ki ugyanazt. Például az angol „My name is Jim” mondat franciául „Je m'appelle Jim”, szó szerint „Jimnek hívom magam”. A „Je” franciául azt jelenti, hogy „én”, a „moi” jelentése „engem”, de magánhangzóval kezdődő ige előtt összevonódik, így „m'” lesz belőle. Az „appelle” jelentése „hív”, a „Jim” pedig név, nem fordítható szó, ezért változatlan marad. A szórend is problémát jelent: a „Je m'appelle Jim” egyszerű behelyettesítése „Én magam hívom Jimet” lenne, az angoltól eltérő szórenddel.

> 💁 Egyes szavakat soha nem fordítunk le – a nevem akkor is Jim, bármilyen nyelven mutatnak be. Ha olyan nyelvekre fordítunk, amelyek más ábécét használnak, vagy ugyanahhoz a hanghoz más betűket társítanak, akkor a szavakat *át lehet írni*, vagyis olyan betűket, illetve karaktereket lehet választani, amelyek kiejtése az eredeti szó hangzását adja vissza.

A szólások is gondot okoznak a fordításnál. Ezek olyan kifejezések, amelyek jelentése eltér a szavak szó szerinti értelmezésétől. Például az angol „I've got ants in my pants” szólás szó szerint nem azt jelenti, hogy hangyák vannak a ruhádban, hanem azt, hogy nyugtalan vagy. Ha ezt németre fordítanád, összezavarnád a hallgatót, mert a német változat jelentése: „poszméhek vannak a fenekemben”.

> 💁 A különböző nyelvi környezetek további bonyodalmakat okoznak. Az „ants in your pants” kifejezésben az amerikai angol „pants” nadrágot, a brit angolban viszont alsóneműt jelent.

✅ Ha több nyelven beszélsz, gondolj néhány olyan kifejezésre, amelyet nem lehet szó szerint lefordítani

A gépi fordítórendszerek szabályok nagy adatbázisaira támaszkodnak, amelyek leírják bizonyos kifejezések és szólások fordítását, valamint statisztikai módszereket használnak a lehetséges változatok közül a megfelelő fordítás kiválasztásához. Ezek a statisztikai módszerek emberek által több nyelvre lefordított művek hatalmas adatbázisait használják a legvalószínűbb fordítás kiválasztására. Ezt a technikát így nevezik: *statisztikai gépi fordítás*. Ezek közül több köztes nyelvi reprezentációt használ: az egyik nyelvet először a köztes reprezentációra, majd onnan egy másik nyelvre fordítja. Így új nyelvek hozzáadásakor csak a köztes reprezentációra és az arról történő fordításra van szükség, nem pedig az összes többi nyelv közötti fordításra.

### Neurális fordítás

A neurális fordítás a mesterséges intelligencia erejét használja, és jellemzően teljes mondatokat fordít le egyetlen modellel. Ezeket a modelleket emberek által lefordított hatalmas adathalmazokon tanítják be, például weboldalakon, könyveken és az Egyesült Nemzetek Szervezetének dokumentumain.

A neurális fordítási modellek általában kisebbek, mint a gépi fordítási modellek, mivel nincs szükségük kifejezések és szólások hatalmas adatbázisaira. A fordítást kínáló modern MI-szolgáltatások gyakran több technikát kombinálnak, például a statisztikai gépi fordítást és a neurális fordítást.

Egyetlen nyelvpár esetén sincs tökéletes, egy az egyben megfeleltethető fordítás. A különböző fordítási modellek kissé eltérő eredményt adnak a betanításukhoz használt adatoktól függően. A fordítások nem mindig szimmetrikusak: ha egy mondatot lefordítasz az egyik nyelvről egy másikra, majd vissza az eredeti nyelvre, az eredményként kapott mondat kissé eltérhet az eredetitől.

✅ Próbálj ki különböző online fordítókat, például a [Bing Fordítót](https://www.bing.com/translator), [Google Fordítót](https://translate.google.com), vagy az Apple Fordító alkalmazását. Hasonlítsd össze néhány mondat fordítását. Próbálj meg egy mondatot először az egyik fordítóval lefordítani, majd egy másikkal visszafordítani.

## Fordítási szolgáltatások

Számos MI-szolgáltatás használható az alkalmazásokból beszéd és szöveg fordítására.

### Cognitive Services Speech szolgáltatás

![A Speech szolgáltatás emblémája](../../../../../translated_images/hu/azure-speech-logo.a1f08c4befb0159f.webp)

Az elmúlt néhány leckében használt Speech szolgáltatás a beszédfelismerés fordítási képességeivel is rendelkezik. Beszédfelismeréskor nemcsak a beszéd szövegét kérheted le az eredeti nyelven, hanem más nyelveken is.

> 💁 Ez csak a Speech SDK-val érhető el; a REST API nem tartalmaz beépített fordítási funkciókat.

### Cognitive Services Translator szolgáltatás

![A Translator szolgáltatás emblémája](../../../../../translated_images/hu/azure-translator-logo.c6ed3a4a433edfd2.webp)

A Translator egy dedikált fordítási szolgáltatás, amely képes szöveget egy vagy több célnyelvre lefordítani. A fordítás mellett számos további funkciót is kínál, többek között a trágár szavak kitakarását. Lehetővé teszi egy adott szóhoz vagy mondathoz tartozó konkrét fordítás megadását is, így kezelhetők azok a kifejezések, amelyeket nem szeretnél lefordítani, vagy amelyekhez egy adott, közismert fordítás tartozik.

Például ha az egykártyás számítógépre utaló „I have a Raspberry Pi” mondatot egy másik nyelvre, például franciára fordítod, a „Raspberry Pi” nevet változatlanul szeretnéd hagyni, nem pedig lefordítani. Így a fordítás „J’ai un Raspberry Pi” lesz a „J’ai une pi aux framboises” helyett.

## Fordítóerőforrás létrehozása

Ehhez a leckéhez szükséged lesz egy Translator-erőforrásra. A REST API-t fogod használni a szöveg fordításához.

### Feladat – fordítóerőforrás létrehozása

1. A terminálban vagy a parancssorban futtasd az alábbi parancsot egy Translator-erőforrás létrehozásához a saját `smart-timer` erőforráscsoportodban.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Cseréld le `<location>` arra a helyre, amelyet az erőforráscsoport létrehozásakor használtál.

1. Szerezd meg a Translator szolgáltatás kulcsát:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Másold ki az egyik kulcsot.

## Több nyelv támogatása az alkalmazásokban fordításokkal

Ideális esetben az alkalmazásodnak a lehető legtöbb különböző nyelvet kellene értenie: a beszéd felismerésétől és a nyelv megértésétől egészen a beszéddel történő válaszadásig. Ez sok munkát igényel, ezért a fordítási szolgáltatások felgyorsíthatják az alkalmazás elkészítését.

![Egy okos időzítő architektúrája, amely japánról angolra fordít, angolul dolgozza fel az információt, majd visszafordítja japánra](../../../../../translated_images/hu/translated-smart-timer.08ac20057fdc5c37.webp)

Képzeld el, hogy egy olyan okos időzítőt készítesz, amely elejétől a végéig angolul működik: megérti a beszélt angolt, szöveggé alakítja, angolul végzi a nyelvi feldolgozást, angolul állítja össze a válaszokat, majd angol beszéddel válaszol. Ha japán nyelvi támogatást szeretnél hozzáadni, kezdheted azzal, hogy a beszélt japánt angol szöveggé fordítod, miközben az alkalmazás többi része változatlan marad. Ezután a válasz szövegét japánra fordíthatod, mielőtt a rendszer kimondja azt. Így gyorsan hozzáadhatod a japán nyelvi támogatást, és később kiterjesztheted az alkalmazást a teljes körű, japán nyelvű működésre.

> 💁 A gépi fordításra hagyatkozás hátránya, hogy a különböző nyelvek és kultúrák eltérő módon fejezik ki ugyanazt, ezért a fordítás nem feltétlenül adja vissza azt a kifejezést, amire számítasz.

A gépi fordítás lehetőséget teremt olyan alkalmazások és eszközök létrehozására is, amelyek a felhasználók által létrehozott tartalmat már annak létrehozásakor lefordítják. A sci-fi történetekben gyakran szerepelnek „univerzális fordítók”, amelyek idegen nyelvekről (általában) amerikai angolra tudnak fordítani. Ha az idegen lényeket nem vesszük figyelembe, ezek az eszközök már kevésbé számítanak tudományos fantasztikumnak, inkább tudományos ténynek. Már most is léteznek alkalmazások és eszközök, amelyek beszéd- és fordítási szolgáltatások kombinációjával valós időben fordítják a beszédet és az írott szöveget.

Erre példa a [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) mobiltelefonos alkalmazás, amelyet ez a videó mutat be:

[![A Microsoft Translator élő fordítási funkciója működés közben](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Kattints a fenti képre a videó megtekintéséhez

Képzeld el, hogy egy ilyen eszköz mindig a rendelkezésedre áll, különösen utazás közben vagy olyan emberekkel beszélgetve, akiknek nem ismered a nyelvét. A repülőtereken vagy kórházakban elérhető automatikus fordítóeszközök jelentősen javítanák a hozzáférhetőséget.

✅ Nézz utána: Kaphatók kereskedelmi forgalomban fordításra alkalmas IoT-eszközök? Mi a helyzet az okoseszközökbe épített fordítási funkciókkal?

> 👽 Bár nincsenek valódi univerzális fordítók, amelyekkel földönkívüliekkel beszélgethetnénk, a [Microsoft Translator a klingont is támogatja](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Szöveg fordítása MI-szolgáltatással

Egy MI-szolgáltatással fordítási képességet adhatsz az okos időzítődhöz.

### Feladat – szöveg fordítása MI-szolgáltatással

Kövesd a megfelelő útmutatót az IoT-eszközödön történő szövegfordítás megvalósításához:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Egykártyás számítógép – Raspberry Pi](pi-translate-speech.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-translate-speech.md)

---

## 🚀 Kihívás

Hogyan segítheti a gépi fordítás az okoseszközökön túl az IoT-alkalmazásokat? Gondolj különböző módokra, ahogyan a fordítás hasznos lehet – nemcsak a kimondott szavak, hanem a szöveg esetében is.

## Óra utáni kvíz

[Óra utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Ismétlés és önálló tanulás

* Olvass többet a gépi fordításról a [gépi fordításról szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Machine_translation)
* Olvass többet a neurális gépi fordításról a [neurális gépi fordításról szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Neural_machine_translation)
* Nézd meg a Microsoft beszédszolgáltatásai által támogatott nyelvek listáját a [Speech szolgáltatás nyelvi és hangbeli támogatásáról szóló Microsoft Docs-dokumentációban](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Feladat

[Készíts univerzális fordítót](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->