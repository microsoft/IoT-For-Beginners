# Nustatyti laikmatį ir pateikti garsinį atsaką

![Šios pamokos apžvalga sketchnote forma](../../../../../translated_images/lt/lesson-23.f38483e1d4df4828.webp)

> Sketchnote autorė: [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnę versiją.

## Testas prieš paskaitą

[Testas prieš paskaitą](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Įvadas

Išmanieji asistentai nėra vienkrypčio ryšio įrenginiai. Jūs jiems kalbate, o jie atsako:

„Alexa, nustatyk 3 minučių laikmatį“

„Gerai, nustatytas 3 minučių laikmatis“

Per pastarąsias 2 pamokas sužinojote, kaip kalbą paversti tekstu, o tada iš to teksto išskirti užklausą nustatyti laikmatį. Šioje pamokoje sužinosite, kaip nustatyti laikmatį IoT įrenginyje, žodžiu patvirtinti naudotojui, kad laikmatis nustatytas, ir įspėti jį, kai laikas baigsis.

Šioje pamokoje aptarsime:

* [Teksto vertimas į kalbą](#text-to-speech)
* [Laikmačio nustatymas](#set-the-timer)
* [Teksto vertimas į kalbą](#convert-text-to-speech)

## Teksto vertimas į kalbą

Teksto vertimas į kalbą, kaip galima suprasti iš pavadinimo, yra teksto pavertimo garsu, kuriame tekstas ištariamas, procesas. Pagrindinis principas – suskaidyti teksto žodžius į juos sudarančius garsus (vadinamus fonemomis), o tada sujungti šių garsų įrašus, naudojant iš anksto įrašytą arba DI modelių sugeneruotą garsą.

![Trys įprastos teksto vertimo į kalbą sistemos etapai](../../../../../translated_images/lt/tts-overview.193843cf3f5ee09f.webp)

Teksto vertimo į kalbą sistemas paprastai sudaro 3 etapai:

* Teksto analizė
* Lingvistinė analizė
* Bangos formos generavimas

### Teksto analizė

Teksto analizė apima pateikto teksto apdorojimą ir pavertimą žodžiais, kuriuos galima panaudoti kalbai generuoti. Pavyzdžiui, verčiant „Hello world“ teksto analizuoti nereikia – abu žodžius galima tiesiog paversti kalba. Tačiau „1234“ gali reikėti paversti žodžiais „Vienas tūkstantis du šimtai trisdešimt keturi“ arba „Vienas, du, trys, keturi“, atsižvelgiant į kontekstą. Sakinyje „I have 1234 apples“ tai būtų „Vienas tūkstantis du šimtai trisdešimt keturi“, o sakinyje „The child counted 1234“ – „Vienas, du, trys, keturi“.

Žodžiai parenkami atsižvelgiant ne tik į kalbą, bet ir į tos kalbos regioninį variantą. Pavyzdžiui, amerikiečių anglų kalboje 120 tariama „One hundred twenty“, o britų anglų kalboje – „One hundred and twenty“: po šimtų įterpiamas žodis „and“.

✅ Kiti pavyzdžiai, kuriems reikia teksto analizės, yra „in“ – trumpinys, reiškiantis colį, ir „st“ – trumpinys, reiškiantis šventąjį arba gatvę. Ar galite sugalvoti kitų pavyzdžių savo kalboje, kai žodžio reikšmė be konteksto yra dviprasmiška?

Nustačius žodžius, jie perduodami lingvistinei analizei.

### Lingvistinė analizė

Lingvistinės analizės metu žodžiai suskaidomi į fonemas. Fonemas lemia ne tik vartojamos raidės, bet ir kitos žodžio raidės. Pavyzdžiui, anglų kalboje garsas „a“ žodžiuose „car“ ir „care“ skiriasi. Anglų kalboje 26 abėcėlės raidėms tenka 44 skirtingos fonemos; kai kurias fonemas žymi skirtingos raidės, pavyzdžiui, ta pati fonema yra žodžių „circle“ ir „serpent“ pradžioje.

✅ Pasidomėkite: kokios fonemos yra jūsų kalboje?

Pavertus žodžius fonemomis, reikia papildomų duomenų intonacijai nustatyti – tonui ar trukmei koreguoti atsižvelgiant į kontekstą. Pavyzdžiui, anglų kalboje sakinio toną galima pakelti ir taip paversti sakinį klausimu; pakeltas paskutinio žodžio tonas leidžia suprasti, kad tai klausimas.

Pavyzdžiui, sakinys „You have an apple“ yra teiginys, kad turite obuolį. Jei sakinio pabaigoje, tariant žodį „apple“, tonas pakyla, jis tampa klausimu „You have an apple?“ – klausiama, ar turite obuolį. Lingvistinės analizės metu reikia atsižvelgti į klaustuką sakinio pabaigoje ir atitinkamai pakelti toną.

Sugeneravus fonemas, jas galima perduoti bangos formai generuoti ir garsui sukurti.

### Bangos formos generavimas

Pirmosiose elektroninėse teksto vertimo į kalbą sistemose kiekvienai fonemai buvo naudojamas atskiras garso įrašas, todėl balsai skambėjo labai monotoniškai ir robotiškai. Lingvistinės analizės metu buvo sukuriamos fonemos, jos įkeliamos iš garsų duomenų bazės ir sujungiamos į garsą.

✅ Pasidomėkite: raskite ankstyvųjų kalbos sintezės sistemų garso įrašų. Palyginkite juos su šiuolaikine kalbos sinteze, pavyzdžiui, naudojama išmaniuosiuose asistentuose.

Šiuolaikiškesniam bangos formos generavimui naudojami giluminiu mokymusi paremti ML modeliai (labai dideli neuroniniai tinklai, veikiantys panašiai kaip smegenų neuronai) ir kuriantys natūraliau skambančius balsus, kurių neįmanoma atskirti nuo žmogaus balso.

> 💁 Kai kuriuos iš šių ML modelių galima iš naujo apmokyti naudojant perkėlimo mokymąsi, kad jie skambėtų kaip tikri žmonės. Todėl naudoti balsą kaip apsaugos priemonę nebėra gera mintis – bankai tai vis dažniau bando daryti, tačiau užtenka kelių minučių jūsų balso įrašo, kad bet kas galėtų apsimesti jumis.

Šie dideli ML modeliai mokomi sujungti visus tris etapus į visą procesą apimančius kalbos sintezatorius.

## Laikmačio nustatymas

Norint nustatyti laikmatį, IoT įrenginys turi iškviesti REST galinį tašką, kurį sukūrėte naudodami serverless kodą, o tada gautą sekundžių skaičių panaudoti laikmačiui nustatyti.

### Užduotis – iškviesti serverless funkciją ir gauti laikmačio trukmę

Vadovaudamiesi atitinkamu vadovu, iškvieskite REST galinį tašką iš IoT įrenginio ir nustatykite reikiamos trukmės laikmatį:

* [Arduino – Wio Terminal](wio-terminal-set-timer.md)
* [Vieno plokštės kompiuteris – Raspberry Pi/Virtualus IoT įrenginys](single-board-computer-set-timer.md)

## Teksto vertimas į kalbą

Ta pati kalbos paslauga, kurią naudojote kalbai paversti tekstu, gali būti naudojama tekstui vėl paversti kalba; ją galima atkurti per IoT įrenginio garsiakalbį. Verčiamas tekstas siunčiamas kalbos paslaugai kartu su pageidaujamo garso parametrais (pavyzdžiui, diskretizavimo dažniu), o grąžinami dvejetainiai duomenys su garsu.

Siųsdami šią užklausą naudojate *kalbos sintezės žymėjimo kalbą* (SSML)– XML pagrįstą žymėjimo kalbą, skirtą kalbos sintezės programoms. Joje nurodomas ne tik verčiamas tekstas, bet ir jo kalba bei naudojamas balsas; ja taip pat galima nustatyti kai kurių arba visų teksto žodžių greitį, garsumą ir toną.

Pavyzdžiui, šiuo SSML apibrėžiama užklausa tekstui „Your 3 minute 5 second time has been set“ paversti kalba, naudojant britų anglų kalbos balsą, vadinamą `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Dauguma teksto vertimo į kalbą sistemų turi skirtingų kalbų balsų ir atitinkamų akcentų, pavyzdžiui, britų anglų kalbos balsą su anglų akcentu ir Naujosios Zelandijos anglų kalbos balsą su Naujosios Zelandijos akcentu.

### Užduotis – paversti tekstą kalba

Vadovaudamiesi atitinkamu vadovu, IoT įrenginiu paverskite tekstą kalba:

* [Arduino – Wio Terminal](wio-terminal-text-to-speech.md)
* [Vieno plokštės kompiuteris – Raspberry Pi](pi-text-to-speech.md)
* [Vieno plokštės kompiuteris – virtualus įrenginys](virtual-device-text-to-speech.md)

---

## 🚀 Iššūkis

SSML suteikia galimybę keisti žodžių tarimą, pavyzdžiui, pabrėžti tam tikrus žodžius, įterpti pauzes ar keisti toną. Išbandykite šias galimybes: siųskite iš IoT įrenginio skirtingą SSML ir palyginkite rezultatus. Daugiau apie SSML, įskaitant tai, kaip keisti žodžių tarimą, skaitykite [Kalbos sintezės žymėjimo kalbos (SSML) 1.1 versijos specifikacijoje, paskelbtoje World Wide Web konsorciumo](https://www.w3.org/TR/speech-synthesis11/).

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie kalbos sintezę skaitykite [Vikipedijos kalbos sintezės puslapyje](https://wikipedia.org/wiki/Speech_synthesis)
* Daugiau apie tai, kaip nusikaltėliai naudoja kalbos sintezę vagystėms, skaitykite [BBC naujienų straipsnyje „Suklastoti balsai padeda kibernetiniams sukčiams pasisavinti pinigus“](https://www.bbc.com/news/technology-48908736)
* Daugiau apie sintetinių aktorių balsų versijų keliamą pavojų balso aktoriams sužinosite [Vice straipsnyje „Šis TikTok ieškinys atskleidžia, kaip DI kenkia balso aktoriams“](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Užduotis

[Atšaukti laikmatį](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->