# Kapcsolódás a fizikai világhoz érzékelőkkel és beavatkozókkal

![Az óra vázlatos áttekintése](../../../../../translated_images/hu/lesson-3.cc3b7b4cd646de59.webp)

> A vázlatot készítette: [Nitya Narasimhan](https://github.com/nitya). Kattints a képre a nagyobb változat megtekintéséhez.

Ezt az órát a [Hello IoT sorozat](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) részeként tartották a [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)keretében. Az óra két videóból állt: egy 1 órás órából, majd egy 1 órás fogadóórából, amely mélyebben foglalkozott az óra egyes részeivel és megválaszolta a kérdéseket.

[![3. óra: Kapcsolódás a fizikai világhoz érzékelőkkel és beavatkozókkal](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![3. óra: Kapcsolódás a fizikai világhoz érzékelőkkel és beavatkozókkal – fogadóóra](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 A videók megtekintéséhez kattints a fenti képekre

## Óra előtti kvíz

[Óra előtti kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Bevezetés

Ez az óra bemutatja az IoT-eszközök két fontos fogalmát: az érzékelőket és a beavatkozókat. Gyakorlatban is kipróbálhatod mindkettőt: fényérzékelőt adsz az IoT-projektedhez, majd egy, a fényerő által vezérelt LED-et is hozzáadsz, így egy éjjeli lámpát építesz.

Ebben az órában a következőkről lesz szó:

* [Mik azok az érzékelők?](#what-are-sensors)
* [Érzékelő használata](#use-a-sensor)
* [Érzékelőtípusok](#sensor-types)
* [Mik azok a beavatkozók?](#what-are-actuators)
* [Beavatkozó használata](#use-an-actuator)
* [Beavatkozótípusok](#actuator-types)

## Mik azok az érzékelők?

Az érzékelők olyan hardvereszközök, amelyek érzékelik a fizikai világot – vagyis a környezetük egy vagy több tulajdonságát mérik, majd elküldik az információt egy IoT-eszköznek. Az érzékelők igen sokfélék lehetnek, mivel rengeteg mindent lehet mérni: a természetes tulajdonságoktól, például a levegő hőmérsékletétől kezdve a fizikai kölcsönhatásokig, például a mozgásig.

Néhány gyakori érzékelő:

* Hőmérséklet-érzékelők – ezek a levegő vagy annak az anyagnak a hőmérsékletét érzékelik, amelybe belemerítik őket. A hobbifelhasználók és fejlesztők gyakran olyan érzékelőt használnak, amely a légnyomást és a páratartalmat is méri.
* Gombok – érzékelik, ha megnyomják őket.
* Fényérzékelők – a fényerősséget érzékelik, lehetnek adott színre, UV-fényre, infravörös fényre vagy általános látható fényre érzékenyek.
* Kamerák – fénykép készítésével vagy videó közvetítésével érzékelik a világ vizuális megjelenését.
* Gyorsulásmérők – több irányban érzékelik a mozgást.
* Mikrofonok – a hangot érzékelik, akár az általános hangerőt, akár az irányított hangot.

✅ Nézz utána! Milyen érzékelők vannak a telefonodban?

Minden érzékelőben közös, hogy az általa érzékelt jelenséget elektromos jellé alakítja, amelyet egy IoT-eszköz értelmezni tud. Az elektromos jel értelmezése az érzékelőtől, valamint az IoT-eszközzel való kommunikációhoz használt protokolltól függ.

## Érzékelő használata

Az alábbi útmutató segítségével adj érzékelőt az IoT-eszközödhöz:

* [Arduino – Wio Terminal](wio-terminal-sensor.md)
* [Egykártyás számítógép – Raspberry Pi](pi-sensor.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-sensor.md)

## Érzékelőtípusok

Az érzékelők lehetnek analógok vagy digitálisak.

### Analóg érzékelők

A legegyszerűbb érzékelők közé tartoznak az analóg érzékelők. Ezek az érzékelők feszültséget kapnak az IoT-eszköztől, az érzékelő alkatrészei módosítják ezt a feszültséget, majd a visszatérő feszültséget megmérve meghatározható az érzékelő értéke.

> 🎓 A feszültség azt méri, mekkora erő mozgatja az elektromosságot egyik helyről a másikra, például egy elem pozitív pólusától a negatív pólusáig. Egy szabványos AA elem például 1,5 V-os (A V a volt jele) és 1,5 V erősségű elektromos áramot képes hajtani a pozitív pólusától a negatív pólusáig. A különböző elektromos eszközök működéséhez eltérő feszültségre van szükség: egy LED például 2–3 V mellett világíthat, míg egy 100 W-os izzószálas izzóhoz 240 V kell. A feszültségről többet olvashatsz a [feszültségről szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Voltage).

Erre példa a potenciométer. Ez egy tekerőgomb, amelyet két állás között lehet elforgatni; az érzékelő pedig méri az elfordulást.

![Egy középállásba tekert potenciométer, amely 5 voltot kap, és 3,8 voltot ad vissza](../../../../../translated_images/hu/potentiometer.35a348b9ce22f6ec.webp)

Az IoT-eszköz adott feszültségű elektromos jelet küld a potenciométernek, például (5 V-ot). A potenciométer beállításával megváltozik a másik oldalán kilépő feszültség. Képzeld el, hogy a potenciométer egy olyan gomb, amelynek skálája 0-tól [11](https://wikipedia.org/wiki/Up_to_eleven)-ig tart, például egy erősítő hangerőszabályzója. Ha a potenciométer teljesen ki van kapcsolva, (0) akkor 0 V (0 volt) jön ki belőle. Ha teljesen be van kapcsolva, (11), 5 V (5 volt) jön ki belőle.

> 🎓 Ez leegyszerűsített magyarázat; a potenciométerekről és a változtatható ellenállásokról többet olvashatsz a [potenciométer Wikipédia-oldalán](https://wikipedia.org/wiki/Potentiometer).

Az érzékelőből kilépő feszültséget ezután az IoT-eszköz olvassa be, és reagálhat rá. Az érzékelőtől függően ez a feszültség lehet tetszőleges érték, vagy megfeleltethető egy szabványos mértékegységnek. Például egy [termisztorra](https://wikipedia.org/wiki/Thermistor) épülő analóg hőmérséklet-érzékelő ellenállása a hőmérséklettől függően változik. A kimeneti feszültség kódban végzett számításokkal kelvinné, majd ennek megfelelően °C-ra vagy °F-ra alakítható.

✅ Szerinted mi történik, ha az érzékelő a bemenetinél nagyobb feszültséget ad vissza, (például egy külső tápegységből érkező feszültség miatt)? ⛔️ NE próbáld ki.

#### Analóg-digitális átalakítás

Az IoT-eszközök digitálisak – nem tudnak analóg értékekkel dolgozni, csak 0-val és 1-gyel. Ez azt jelenti, hogy az analóg érzékelők értékeit feldolgozás előtt digitális jellé kell alakítani. Sok IoT-eszköz rendelkezik analóg-digitális átalakítóval, (ADC-vel,) amely az analóg bemeneteket digitális értékekké alakítja. Az érzékelők csatlakozópanel segítségével is használhatnak ADC-t. A Seeed Grove ökoszisztémában például a Raspberry Pihez csatlakozó analóg érzékelők a Pi GPIO-tüskéihez kapcsolódó „kalap” meghatározott portjaihoz csatlakoznak, és ez a kalap ADC-t tartalmaz, amely a feszültséget digitális jellé alakítja, majd a Pi GPIO-tüskéin keresztül továbbítja.

Képzeld el, hogy egy 3,3 V-ot használó IoT-eszközhöz analóg fényérzékelő csatlakozik, amely 1 V-os értéket ad vissza. Ennek az 1 V-nak nincs jelentése a digitális világban, ezért át kell alakítani. A feszültséget az eszköztől és az érzékelőtől függő skála alapján alakítják át analóg értékké. Erre példa a Seeed Grove fényérzékelő, amely 0 és 1023 közötti értékeket ad ki. A 3,3 V-ról működő érzékelőnél az 1 V-os kimenet 300-as értéknek felel meg. Az IoT-eszköz nem tudja a 300-at analóg értékként kezelni, ezért ezt az értéket átalakítják `0000000100101100`-re, a Grove-kalap pedig a 300 bináris reprezentációját állítja elő. Ezt dolgozza fel az IoT-eszköz.

✅ Ha nem ismered a bináris számrendszert, nézz utána röviden, hogyan ábrázolják a számokat 0-k és 1-esek segítségével. A [BBC Bitesize bináris számrendszert bemutató leckéje](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) remek kiindulópont.

A kódolás szempontjából mindezt általában az érzékelőkhöz mellékelt könyvtárak kezelik, így az átalakítással nem kell foglalkoznod. A Grove fényérzékelőhöz a Python-könyvtárat használnád, és meghívnád a `light` tulajdonságot, vagy az Arduino-könyvtárat használnád, és meghívnád a `analogRead` függvényt, hogy 300-as értéket kapj.

### Digitális érzékelők

A digitális érzékelők az analóg érzékelőkhöz hasonlóan az elektromos feszültség változásait használva érzékelik a körülöttük lévő világot. A különbség az, hogy digitális jelet adnak ki: vagy csak két állapotot mérnek, vagy beépített ADC-t használnak. A digitális érzékelők egyre elterjedtebbek, mert így nincs szükség ADC-re sem a csatlakozópanelen, sem magán az IoT-eszközön.

A legegyszerűbb digitális érzékelő egy gomb vagy kapcsoló. Ennek az érzékelőnek két állapota van: be vagy ki.

![A gomb 5 voltot kap. Felengedett állapotban 0 voltot ad vissza, lenyomva pedig 5 voltot.](../../../../../translated_images/hu/button.eadb560b77ac45e5.webp)

Az IoT-eszközök érintkezői, például a GPIO-tüskék, közvetlenül 0-ként vagy 1-ként tudják mérni ezt a jelet. Ha a küldött feszültség megegyezik a visszakapott feszültséggel, a beolvasott érték 1, ellenkező esetben 0. A jelet nem kell átalakítani: csak 1 vagy 0 lehet.

> 💁 A feszültségek sosem teljesen pontosak, különösen azért, mert az érzékelő alkatrészei némi ellenállást fejtenek ki, ezért általában van egy tűréshatár. A Raspberry Pi GPIO-tüskéi például 3,3 V-on működnek, és az 1,8 V feletti visszatérő jelet 1-ként, az 1,8 V alatti értéket pedig 0-ként olvassák be.

* A gomb 3,3 V-ot kap. A gomb ki van kapcsolva, ezért 0 V jön ki belőle, így az érték 0.
* A gomb 3,3 V-ot kap. A gomb be van kapcsolva, ezért 3,3 V jön ki belőle, így az érték 1.

A fejlettebb digitális érzékelők analóg értékeket olvasnak be, majd a beépített ADC-kkel digitális jelekké alakítják őket. Például egy digitális hőmérséklet-érzékelő ugyanúgy hőelemet használ, mint az analóg érzékelő, és továbbra is a hőelem ellenállásának az aktuális hőmérséklet által okozott változását méri. Ahelyett, hogy analóg értéket adna vissza, és az eszközre vagy a csatlakozópanelre bízná a digitális jellé alakítást, az érzékelőbe épített ADC alakítja át az értéket, majd nullák és egyesek sorozataként küldi el az IoT-eszköznek. Ezeket a nullákat és egyeseket ugyanúgy küldi el, mint a gomb digitális jelét: az 1 a teljes feszültséget, a 0 pedig a 0 V-ot jelenti.

![Digitális hőmérséklet-érzékelő, amely az analóg mérést bináris adatokká alakítja: a 0 érték 0 voltot, az 1 érték 5 voltot jelent, mielőtt az adatot elküldi az IoT-eszköznek](../../../../../translated_images/hu/temperature-as-digital.85004491b977bae1.webp)

A digitális adatok küldésével az érzékelők összetettebbé válhatnak, és részletesebb adatokat küldhetnek, sőt biztonságos érzékelők esetén titkosított adatokat is. Erre példa a kamera. Ez az érzékelő képet rögzít, majd képadatokat tartalmazó digitális adatként küldi el, általában tömörített formátumban, például JPEG-ként, hogy az IoT-eszköz beolvashassa. Akár videót is közvetíthet: képeket rögzít, és vagy képkockánként elküldi a teljes képet, vagy tömörített videófolyamot továbbít.

## Mik azok a beavatkozók?

A beavatkozók az érzékelők ellentétei: az IoT-eszköz elektromos jelét a fizikai világgal való kölcsönhatássá alakítják, például fényt vagy hangot bocsátanak ki, illetve motort mozgatnak.

Néhány gyakori beavatkozó:

* LED – bekapcsoláskor fényt bocsát ki
* Hangszóró – a neki küldött jel alapján hangot bocsát ki: az egyszerű berregőtől a zenét lejátszani képes hangszóróig sokféle lehet
* Léptetőmotor – a jelet meghatározott mértékű elfordulássá alakítja, például 90°-kal elfordít egy gombot
* Relé – elektromos jellel be- vagy kikapcsolható kapcsoló. Lehetővé teszi, hogy az IoT-eszköz kis feszültsége nagyobb feszültséget kapcsoljon be.
* Kijelzők – összetettebb beavatkozók, amelyek több szegmenses kijelzőn jelenítenek meg információkat. Az egyszerű LED-kijelzőktől a nagy felbontású videomonitorokig sokféle kijelző létezik.

✅ Nézz utána! Milyen beavatkozók vannak a telefonodban?

## Beavatkozó használata

Az alábbi útmutató segítségével adj a szenzor által vezérelt beavatkozót az IoT-eszközödhöz, hogy IoT-éjjeli lámpát építs. A fényérzékelővel méri a fényerősséget, majd egy LED-et használó beavatkozóval fényt bocsát ki, ha az érzékelt fényerő túl alacsony.

![A feladat folyamatábrája: a fényerősséget leolvassuk és ellenőrizzük, majd a LED-et vezéreljük](../../../../../translated_images/hu/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino – Wio Terminal](wio-terminal-actuator.md)
* [Egykártyás számítógép – Raspberry Pi](pi-actuator.md)
* [Egykártyás számítógép – virtuális eszköz](virtual-device-actuator.md)

## Beavatkozótípusok

Az érzékelőkhöz hasonlóan a beavatkozók is lehetnek analógok vagy digitálisak.

### Analóg beavatkozók

Az analóg beavatkozók analóg jelet fogadnak, majd valamilyen kölcsönhatássá alakítják; a kölcsönhatás a kapott feszültség függvényében változik.

Példa erre a szabályozható fényerejű lámpa, amilyen talán az otthonodban is van. A lámpának adott feszültség határozza meg, milyen erősen világít.

![Alacsonyabb feszültséggel halványabbra, magasabb feszültséggel fényesebbre állított lámpa](../../../../../translated_images/hu/dimmable-light.9ceffeb195dec1a8.webp)

A szenzorokhoz hasonlóan a tényleges IoT-eszköz digitális jelekkel működik, nem analógokkal. Ez azt jelenti, hogy analóg jel küldéséhez az IoT-eszköznek digitális-analóg átalakítóra van szüksége (DAC), akár közvetlenül az IoT-eszközön, akár egy csatlakozókártyán. Ez alakítja át az IoT-eszköz 0-it és 1-eseit olyan analóg feszültséggé, amelyet a beavatkozó használni tud.

✅ Szerinted mi történik, ha az IoT-eszköz az által elviselhetőnél nagyobb feszültséget küld a beavatkozónak?
⛔️ NE próbáld ki.

#### Impulzusszélesség-moduláció

Az IoT-eszköz digitális jeleinek analóg jellé alakítására egy másik lehetőség az impulzusszélesség-moduláció. Ennek során sok rövid digitális impulzust küldünk, amelyek úgy viselkednek, mintha analóg jelek lennének.

Például a PWM-mel szabályozhatod egy motor sebességét.

Képzeld el, hogy egy 5V-os tápegységgel működő motort vezérlesz. Rövid impulzust küldesz a motornak, és a feszültséget magas szintre kapcsolod (5V) két századmásodpercre (0.02s). Ezalatt a motor egy fordulat tizedét, azaz 36°-ot tud elfordulni. Ezután a jel két századmásodpercre szünetel (0.02s), és alacsony szintű jelet küld (0V). Egy be- és kikapcsolási ciklus 0.04s-ig tart. Ezután a ciklus ismétlődik.

![Egy motor forgása impulzusszélesség-modulációval, 150 RPM fordulatszámon](../../../../../translated_images/hu/pwm-motor-150rpm.83347ac04ca38482.webp)

Ez azt jelenti, hogy egy másodperc alatt 25 darab, 0.02s időtartamú 5V-os impulzust küldesz, amelyek elforgatják a motort; mindegyiket egy 0.02s-os, 0V-os szünet követi, amely alatt a motor nem forog. Minden impulzus a motor egytized fordulatát eredményezi, tehát a motor másodpercenként 2,5 fordulatot tesz meg. Digitális jelet használtál arra, hogy a motort másodpercenként 2,5 fordulattal, azaz 150 [fordulat/perc](https://wikipedia.org/wiki/Revolutions_per_minute) (a forgási sebesség nem szabványos mértékegysége).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Ha a PWM-jel az idő felében bekapcsolt, a másik felében pedig kikapcsolt állapotban van, azt [50%-os kitöltési tényezőnek](https://wikipedia.org/wiki/Duty_cycle)nevezzük. A kitöltési tényezőt annak százalékos arányaként adjuk meg, hogy a jel mennyi időt tölt bekapcsolt állapotban a kikapcsolt állapotban töltött időhöz képest.

![Egy motor forgása impulzusszélesség-modulációval, 75 RPM fordulatszámon](../../../../../translated_images/hu/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Az impulzusok hosszának megváltoztatásával módosíthatod a motor sebességét. Például ugyanazzal a motorral megtarthatod a 0.04s-os ciklusidőt, miközben a bekapcsolt impulzust 0.01s-ra rövidíted, a kikapcsolt impulzust pedig 0.03s-ra növeled. Másodpercenként ugyanannyi impulzusod lesz (25), de mindegyik bekapcsolt impulzus fele olyan hosszú. Egy fele olyan hosszú impulzus csak a fordulat huszadrészével forgatja el a motort, így másodpercenként 25 impulzussal a motor másodpercenként 1,25 fordulatot tesz meg, vagyis 75rpm-es sebességgel forog. A digitális jel impulzusainak sebességét módosítva megfelezted az analóg motor sebességét.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Hogyan tudnád egyenletesen tartani a motor forgását, különösen alacsony sebességnél? Kevés, hosszú impulzust használnál hosszú szünetekkel, vagy sok nagyon rövid impulzust nagyon rövid szünetekkel?

> 💁 Egyes szenzorok szintén PWM-et használnak az analóg jelek digitális jelekké alakításához.

> 🎓 Az impulzusszélesség-modulációról bővebben olvashatsz az [impulzusszélesség-modulációról szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitális beavatkozók

A digitális szenzorokhoz hasonlóan a digitális beavatkozóknak vagy két állapotuk van, amelyeket magas vagy alacsony feszültség vezérel, vagy beépített DAC-tal rendelkeznek, így képesek a digitális jelet analóggá alakítani.

Az egyik egyszerű digitális beavatkozó a LED. Amikor az eszköz 1-es digitális jelet küld, magas feszültség érkezik, amely világítani kezdi a LED-et. Amikor 0-s digitális jelet küld, a feszültség 0V-ra csökken, és a LED kialszik.

![A LED 0 voltnál ki-, 5V-nál pedig bekapcsolt állapotban van](../../../../../translated_images/hu/led.ec6d94f66676a174.webp)

✅ Milyen más egyszerű, kétállapotú beavatkozók jutnak eszedbe? Ilyen például a mágnesszelep, vagyis egy elektromágnes, amely aktiválható például egy ajtóretesz/zárására vagy kinyitására.

A fejlettebb digitális beavatkozók, például a kijelzők esetében az adatokat meghatározott formátumban kell elküldeni. Általában könyvtárak is tartoznak hozzájuk, amelyek megkönnyítik a vezérlésükhöz szükséges megfelelő adatok küldését.

---

## 🚀 Kihívás

Az előző két lecke kihívása az volt, hogy sorolj fel minél több IoT-eszközt, amelyek az otthonodban, az iskoládban vagy a munkahelyeden találhatók, majd döntsd el, hogy mikrokontrollerekre, egylapkás számítógépekre vagy akár ezek keverékére épülnek-e.

Az általad felsorolt eszközök mindegyikéhez milyen szenzorok és beavatkozók csatlakoznak? Mi a hozzájuk csatlakozó egyes szenzorok és beavatkozók rendeltetése?

## Lecke utáni kvíz

[Lecke utáni kvíz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Ismétlés és önálló tanulás

* Olvass az elektromosságról és az áramkörökről a [ThingLearn oldalán](http://thinglearn.jenlooper.com/curriculum/).
* Olvass a különböző hőmérséklet-érzékelőkről a [Seeed Studios hőmérséklet-érzékelőkről szóló útmutatójában](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Olvass a LED-ekről a [LED-ekről szóló Wikipédia-oldalon](https://wikipedia.org/wiki/Light-emitting_diode)

## Feladat

[Kutass a szenzorok és a beavatkozók után](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->