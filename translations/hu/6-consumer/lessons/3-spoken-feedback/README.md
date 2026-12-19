# Időzítő beállítása és hangos visszajelzés

![A lecke áttekintése sketchnote formában](../../../../../translated_images/hu/lesson-23.f38483e1d4df4828.webp)

> Sketchnote készítette: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

## Lecke előtti kvíz

[Lecke előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Bevezetés

Az intelligens asszisztensek nem egyirányú kommunikációs eszközök. Beszélsz hozzájuk, ők pedig válaszolnak:

„Alexa, állíts be egy 3 perces időzítőt”

„Rendben, az időzítő 3 percre van beállítva”

Az előző 2 leckében megtanultad, hogyan alakítsd a beszédet szöveggé, majd hogyan nyerj ki ebből a szövegből egy időzítő-beállítási kérést. Ebben a leckében megtanulod, hogyan állítsd be az időzítőt az IoT-eszközön, hogyan válaszolj a felhasználónak szóban, megerősítve az időzítő beállítását, és hogyan jelezd, amikor lejárt az idő.

Ebben a leckében a következőket vesszük át:

* [Szövegfelolvasás](#text-to-speech)
* [Az időzítő beállítása](#set-the-timer)
* [Szöveg felolvastatása](#convert-text-to-speech)

## Szövegfelolvasás

A szövegfelolvasás – ahogy a neve is mutatja – az a folyamat, amelynek során a szöveget beszédként hallható hanggá alakítjuk. Az alapelv az, hogy a szöveg szavait alkotó hangokra bontjuk (ezeket fonémáknak nevezzük), majd az ezekhez tartozó hanganyagokat összefűzzük, akár előre rögzített hangfelvételek, akár MI-modellek által generált hangok felhasználásával.

![A tipikus szövegfelolvasó rendszerek három szakasza](../../../../../translated_images/hu/tts-overview.193843cf3f5ee09f.webp)

A szövegfelolvasó rendszerek jellemzően 3 szakaszból állnak:

* Szövegelemzés
* Nyelvi elemzés
* Hullámforma-generálás

### Szövegelemzés

A szövegelemzés során a megadott szöveget olyan szavakká alakítjuk, amelyekből beszéd generálható. Például a „Hello world” átalakításához nincs szükség szövegelemzésre, a két szó közvetlenül beszéddé alakítható. Ha viszont a szöveg „1234”, akkor ezt a környezettől függően vagy „ezerkétszázharmincnégyként”, vagy „egy, kettő, három, négyként” kell felolvasni. Az „I have 1234 apples” esetén az „ezerkétszázharmincnégy” lenne a megfelelő, míg „The child counted 1234” esetén az „egy, kettő, három, négy”.

A létrehozott szavak nemcsak a nyelvtől, hanem annak területi változatától is függenek. Például az amerikai angolban a 120 „One hundred twenty”, míg a brit angolban „One hundred and twenty”; az utóbbiban az „and” szót a százasok után illesztik be.

✅ Néhány további példa, amely szövegelemzést igényel: az „in” a hüvelyk rövidítéseként, illetve az „st” a szent és az utca rövidítéseként. Tudsz olyan szavakat mondani a saját nyelvedben, amelyek jelentése a szövegkörnyezet nélkül nem egyértelmű?

A szavak meghatározása után nyelvi elemzés következik.

### Nyelvi elemzés

A nyelvi elemzés a szavakat fonémákra bontja. A fonémák nem csupán a használt betűktől, hanem a szó többi betűjétől is függnek. Például az angolban a „car” és a „care” „a” hangja különbözik. Az angol nyelvben a 26 betűhöz 44 különböző fonéma tartozik; egyes fonémákat több betű is jelölhet, például a „circle” és a „serpent” elején ugyanaz a fonéma hallható.

✅ Nézz utána: Melyek a nyelved fonémái?

Miután a szavakat fonémákra bontottuk, ezekhez további adatokat kell rendelni a hanglejtés megadásához, vagyis a hangmagasság, illetve az időtartam környezetfüggő módosításához. Az angolban például a hangmagasság emelésével kérdéssé alakítható egy mondat: az utolsó szó megemelt hangmagassága kérdésre utal.

Például a „You have an apple” mondat kijelentés, amely azt jelenti, hogy van egy almád. Ha a mondat végén, az „apple” szó kiejtésekor megemeljük a hangmagasságot, a „You have an apple?” kérdést kapjuk, amely azt kérdezi, hogy van-e almád. A nyelvi elemzésnek a végén álló kérdőjel alapján kell döntenie a hangmagasság emeléséről.

A fonémák előállítása után hullámforma-generálás következik, amely létrehozza a hangkimenetet.

### Hullámforma-generálás

Az első elektronikus szövegfelolvasó rendszerek minden fonémához külön hangfelvételt használtak, ezért a hangjuk nagyon monoton és robotikus volt. A nyelvi elemzés előállította a fonémákat, ezeket egy hangadatbázisból töltötték be, majd összefűzték a hang létrehozásához.

✅ Nézz utána: Keress hangfelvételeket a korai beszédszintetizáló rendszerekből. Hasonlítsd össze őket a modern beszédszintézissel, például az intelligens asszisztensek által használt megoldással.

A korszerűbb hullámforma-generálás mélytanulással létrehozott ML-modelleket használ (nagyon nagy neurális hálózatokat, amelyek az agy neuronjaihoz hasonlóan működnek) hogy természetesebb hangzású, az emberi hangtól megkülönböztethetetlen hangokat állítsanak elő.

> 💁 Néhány ilyen ML-modell transzfertanulással újratanítható, hogy valódi emberek hangján szólaljon meg. Ez azt jelenti, hogy a hangalapú biztonsági rendszerek használata – amivel egyre több bank próbálkozik – már nem jó ötlet, hiszen bárki, akinek van néhány percnyi felvétele a hangodról, megszemélyesíthet téged.

Ezeket a nagy ML-modelleket arra tanítják, hogy mindhárom lépést egyetlen, végpontok közötti beszédszintetizáló rendszerbe egyesítsék.

## Az időzítő beállítása

Az időzítő beállításához az IoT-eszközödnek meg kell hívnia a kiszolgáló nélküli kóddal létrehozott REST-végpontot, majd a visszakapott másodpercek számát felhasználva be kell állítania egy időzítőt.

### Feladat – hívd meg a kiszolgáló nélküli függvényt az időtartam lekéréséhez

Kövesd a megfelelő útmutatót a REST-végpont IoT-eszközről történő meghívásához és az időzítő szükséges időtartamra való beállításához:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Egylapkás számítógép – Raspberry Pi/Virtuális IoT-eszköz](single-board-computer-set-timer.md)

## Szöveg felolvastatása

Azt a beszédszolgáltatást, amellyel a beszédet szöveggé alakítottad, a szöveg beszéddé alakítására is használhatod, a kapott hangot pedig lejátszhatod az IoT-eszközöd hangszóróján. Az átalakítandó szöveget a szükséges hangformátum típusával együtt küldöd el a beszédszolgáltatásnak (például a mintavételezési frekvenciával), amely válaszként az audioadatokat tartalmazó bináris adatot küldi vissza.

A kérés elküldésekor az alábbi nyelvet használod: *Beszédszintézis-jelölőnyelv* (SSML), egy XML-alapú jelölőnyelv beszédszintézis-alkalmazásokhoz. Ezzel nemcsak az átalakítandó szöveg, hanem annak nyelve és a használandó hang is megadható, továbbá a szöveg egyes vagy összes szavának sebessége, hangereje és hangmagassága is szabályozható.

Például ez az SSML egy kérésben a „Your 3 minute 5 second time has been set” szöveg brit angol hangon történő felolvasását határozza meg, amelynek neve `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 A legtöbb szövegfelolvasó rendszer több hangot kínál különböző nyelvekhez, a nyelvre jellemző akcentusokkal; például brit angol akcentusú brit angol hanggal és új-zélandi akcentusú új-zélandi angol hanggal.

### Feladat – szöveg felolvastatása

A megfelelő útmutató segítségével alakítsd a szöveget beszéddé az IoT-eszközödön:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Egylapkás számítógép – Raspberry Pi](pi-text-to-speech.md)
* [Egylapkás számítógép – virtuális eszköz](virtual-device-text-to-speech.md)

---

## 🚀 Kihívás

Az SSML-lel módosíthatod a szavak kiejtését, például kiemelhetsz bizonyos szavakat, szüneteket szúrhatsz be, vagy megváltoztathatod a hangmagasságot. Próbálj ki néhány ilyen lehetőséget: küldj különböző SSML-t az IoT-eszközödről, és hasonlítsd össze a kimenetet. Az SSML-ről – többek között a szavak kiejtésének módosításáról – bővebben olvashatsz a következő dokumentumban: [Beszédszintézis-jelölőnyelv (SSML) a World Wide Web Consortium 1.1-es verziójú specifikációja](https://www.w3.org/TR/speech-synthesis11/).

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Ismétlés és önálló tanulás

* Olvass többet a beszédszintézisről a következő oldalon: [a beszédszintézisről szóló Wikipédia-oldal](https://wikipedia.org/wiki/Speech_synthesis)
* Olvass többet arról, hogyan használják a bűnözők a beszédszintézist lopásra, ebben a cikkben: [„A hamis hangok segítenek a kiberbűnözőknek pénzt lopni” – a BBC News cikke](https://www.bbc.com/news/technology-48908736)
* Tudj meg többet a hangszínészeket érő kockázatokról, amelyeket a hangjukról készített szintetizált változatok jelentenek, ebben a cikkben: [„Ez a TikTok-per rávilágít arra, hogyan teszi tönkre a mesterséges intelligencia a hangszínészek életét” – a Vice cikke](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Feladat

[Az időzítő leállítása](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->