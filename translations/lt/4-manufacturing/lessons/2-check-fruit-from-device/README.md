# Patikrinkite vaisių kokybę naudodami IoT įrenginį

![Šios pamokos apžvalga sketchnote formatu](../../../../../translated_images/lt/lesson-16.215daf18b00631fb.webp)

> Sketchnote sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę versiją.

## Prieš paskaitą atliekama viktorina

[Prieš paskaitą atliekama viktorina](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Įvadas

Praėjusioje pamokoje sužinojote apie vaizdų klasifikatorius ir kaip juos mokyti atpažinti gerus ir blogus vaisius. Norėdami naudoti šį vaizdų klasifikatorių IoT programoje, turite galėti nufotografuoti vaizdą kokia nors kamera ir nusiųsti jį į debesiją, kad būtų klasifikuotas.

Šioje pamokoje sužinosite apie kameros jutiklius ir kaip juos naudoti su IoT įrenginiu vaizdui užfiksuoti. Taip pat sužinosite, kaip iškviesti vaizdų klasifikatorių iš savo IoT įrenginio.

Šioje pamokoje aptarsime:

* [Kameros jutikliai](#camera-sensors)
* [Vaizdo fiksavimas naudojant IoT įrenginį](#capture-an-image-using-an-iot-device)
* [Vaizdų klasifikatoriaus publikavimas](#publish-your-image-classifier)
* [Vaizdų klasifikavimas iš IoT įrenginio](#classify-images-from-your-iot-device)
* [Modelio tobulinimas](#Improve-the-model)

## Kameros jutikliai

Kaip sufleruoja pavadinimas, kameros jutikliai yra kameros, kurias galite prijungti prie savo IoT įrenginio. Jos gali fotografuoti arba fiksuoti vaizdo srautą. Kai kurios pateikia neapdorotus vaizdo duomenis, o kitos juos suglaudina į vaizdo failą, pavyzdžiui, JPEG arba PNG. Paprastai su IoT įrenginiais naudojamos kameros yra gerokai mažesnės ir jų raiška mažesnė, nei galbūt esate įpratę, tačiau galima įsigyti ir didelės raiškos kamerų, prilygstančių geriausiems telefonams. Galima įsigyti įvairiausių keičiamų objektyvų, kelių kamerų sistemų, infraraudonųjų spindulių termovizorių ar UV kamerų.

![Scenos šviesa praeina pro objektyvą ir sufokusuojama CMOS jutiklyje](../../../../../translated_images/lt/cmos-sensor.75f9cd74decb1371.webp)

Daugumoje kameros jutiklių naudojami vaizdo jutikliai, kuriuose kiekvienas pikselis yra fotodiodas. Objektyvas sufokusuoja vaizdą vaizdo jutiklyje, o tūkstančiai ar milijonai fotodiodų aptinka į kiekvieną jų krintančią šviesą ir įrašo ją kaip pikselių duomenis.

> 💁 Objektyvai apverčia vaizdus, o kameros jutiklis vėl apverčia juos į tinkamą padėtį. Taip veikia ir jūsų akys – tai, ką matote, užfiksuojama apversta akies dugne, o smegenys vaizdą pataiso.

> 🎓 Vaizdo jutiklis vadinamas aktyviųjų pikselių jutikliu (APS), o populiariausias APS tipas yra papildomojo metalo oksido ir puslaidininkio jutiklis, arba CMOS. Galbūt esate girdėję kameros jutikliams vartojamą terminą CMOS jutiklis.

Kamerų jutikliai yra skaitmeniniai jutikliai, kurie siunčia vaizdo duomenis skaitmeniniu formatu, paprastai naudodami biblioteką, užtikrinančią ryšį. Kameros prisijungia naudodamos tokius protokolus kaip SPI, kad galėtų siųsti didelius duomenų kiekius – vaizdai yra gerokai didesni už pavienes reikšmes iš jutiklio, pavyzdžiui, temperatūros jutiklio.

✅ Kokie vaizdo dydžio apribojimai taikomi IoT įrenginiams? Ypač atsižvelkite į mikrovaldiklių aparatinės įrangos apribojimus.

## Vaizdo fiksavimas naudojant IoT įrenginį

Galite naudoti IoT įrenginį vaizdui užfiksuoti ir klasifikuoti.

### Užduotis – užfiksuokite vaizdą naudodami IoT įrenginį

Vadovaudamiesi atitinkamu vadovu, užfiksuokite vaizdą naudodami savo IoT įrenginį:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Vienos plokštės kompiuteris – Raspberry Pi](pi-camera.md)
* [Vienos plokštės kompiuteris – virtualusis įrenginys](virtual-device-camera.md)

## Vaizdų klasifikatoriaus publikavimas

Praėjusioje pamokoje išmokėte savo vaizdų klasifikatorių. Prieš naudodami jį iš IoT įrenginio, turite publikuoti modelį.

### Modelio iteracijos

Kai praėjusioje pamokoje mokėte modelį, galbūt pastebėjote, kad **Našumo** skirtuke šone rodomos iteracijos. Kai pirmą kartą mokėte modelį, mokymo metu turėjote matyti *„1-oji iteracija“* . Kai tobulinote modelį naudodami prognozavimo vaizdus, mokymo metu turėjote matyti *„2-oji iteracija“* .

Kiekvieną kartą mokant modelį sukuriama nauja iteracija. Taip galima sekti skirtingas modelio versijas, išmokytas naudojant skirtingus duomenų rinkinius. Kai atliekate **greitąjį testą**, , galite išskleidžiamajame sąraše pasirinkti iteraciją ir palyginti kelių iteracijų rezultatus.

Kai būsite patenkinti iteracija, galite ją publikuoti, kad ją galėtų naudoti išorinės programos. Taip galite turėti publikuotą versiją, kurią naudoja jūsų įrenginiai, tada kurti naują versiją per kelias iteracijas ir publikuoti ją, kai būsite ja patenkinti.

### Užduotis – publikuokite iteraciją

Iteracijos publikuojamos Custom Vision portale.

1. Atidarykite Custom Vision portalą adresu [CustomVision.ai](https://customvision.ai) ir prisijunkite, jei dar nesate prisijungę. Tada atidarykite savo `fruit-quality-detector` projektą.

1. Pasirinkite **Našumo** skirtuką iš viršuje pateiktų parinkčių

1. Šone esančiame sąraše *Iteracijos* pasirinkite naujausią iteraciją

1. Pasirinkite iteracijos **Publikuoti** mygtuką

    ![Mygtukas „Publikuoti“](../../../../../translated_images/lt/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Lange *Modelio publikavimas* nustatykite *prognozavimo išteklių* į `fruit-quality-detector-prediction` išteklių, kurį sukūrėte praėjusioje pamokoje. Palikite pavadinimą tokį, koks yra `Iteration2`, ir pasirinkite **Publikuoti** mygtuką.

1. Kai modelis bus publikuotas, pasirinkite mygtuką **Prognozavimo URL** . Bus parodyta išsami prognozavimo API informacija, kurios reikės norint iškviesti modelį iš IoT įrenginio. Apatinė skiltis pavadinta *Jei turite vaizdo failą*, , ir būtent šios informacijos jums reikia. Nukopijuokite rodomą URL, kuris atrodys maždaug taip:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Kur `<location>` yra vieta, kurią nurodėte kurdami savo Custom Vision išteklių, o `<id>` yra ilgas raidžių ir skaičių ID.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/lt/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Kai publikuojama nauja iteracija, jai suteikiamas kitas pavadinimas. Kaip manote, kaip pakeistumėte IoT įrenginio naudojamą iteraciją?

## Vaizdų klasifikavimas iš IoT įrenginio

Dabar galite naudoti šią prisijungimo informaciją vaizdų klasifikatoriui iškviesti iš savo IoT įrenginio.

### Užduotis – klasifikuokite vaizdus iš IoT įrenginio

Vadovaudamiesi atitinkamu vadovu, klasifikuokite vaizdus naudodami savo IoT įrenginį:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Vienos plokštės kompiuteris – Raspberry Pi/Virtualusis IoT įrenginys](single-board-computer-classify-image.md)

## Modelio tobulinimas

Galite pastebėti, kad rezultatai, gaunami naudojant prie IoT įrenginio prijungtą kamerą, neatitinka lūkesčių. Prognozės ne visada tokios tikslios kaip naudojant iš kompiuterio įkeltus vaizdus. Taip yra todėl, kad modelis buvo mokytas naudojant kitokius duomenis nei tie, kurie naudojami prognozėms.

Norėdami pasiekti geriausių vaizdų klasifikatoriaus rezultatų, mokykite modelį vaizdais, kuo panašesniais į tuos, kurie bus naudojami prognozėms. Pavyzdžiui, jei mokymui vaizdus fotografavote telefono kamera, vaizdo kokybė, ryškumas ir spalvos skirsis nuo kameros, prijungtos prie IoT įrenginio, vaizdų.

![Du bananų vaizdai: mažos raiškos, prastai apšviestas vaizdas iš IoT įrenginio ir didelės raiškos, gerai apšviestas vaizdas iš telefono](../../../../../translated_images/lt/banana-picture-compare.174df164dc326a42.webp)

Viršuje esančiame paveikslėlyje kairėje esantis bananas nufotografuotas Raspberry Pi kamera, o dešinėje esantis tas pats bananas toje pačioje vietoje nufotografuotas iPhone telefonu. Kokybės skirtumas akivaizdus – iPhone nuotrauka ryškesnė, spalvos sodresnės, o kontrastas didesnis.

✅ Kas dar gali lemti neteisingas IoT įrenginiu užfiksuotų vaizdų prognozes? Pagalvokite, kokioje aplinkoje gali būti naudojamas IoT įrenginys ir kokie veiksniai gali paveikti užfiksuojamą vaizdą.

Norėdami patobulinti modelį, galite išmokyti jį iš naujo naudodami IoT įrenginiu užfiksuotus vaizdus.

### Užduotis – patobulinkite modelį

1. Naudodami IoT įrenginį suklasifikuokite kelis prinokusių ir neprinokusių vaisių vaizdus.

1. Custom Vision portale iš naujo išmokykite modelį naudodami vaizdus, esančius skirtuke *Prognozės* .

    > ⚠️ Jei reikia, žr. [1-osios pamokos instrukcijas, kaip iš naujo išmokyti klasifikatorių](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Jei jūsų vaizdai labai skiriasi nuo pradinių mokymui naudotų vaizdų, galite ištrinti visus pradinius vaizdus: pasirinkite juos skirtuke *Mokymo vaizdai* ir paspauskite mygtuką **Naikinti** . Norėdami pasirinkti vaizdą, užveskite ant jo žymeklį – pasirodys varnelė. Spustelėkite ją, kad pasirinktumėte arba atžymėtumėte vaizdą.

1. Išmokykite naują modelio iteraciją ir publikuokite ją atlikdami anksčiau nurodytus veiksmus.

1. Atnaujinkite savo kode galinio punkto URL ir iš naujo paleiskite programą.

1. Kartokite šiuos veiksmus, kol būsite patenkinti prognozių rezultatais.

---

## 🚀 Iššūkis

Kiek prognozes veikia vaizdo raiška ir apšvietimas?

Pabandykite įrenginio kode pakeisti vaizdų raišką ir patikrinkite, ar tai turi įtakos vaizdų kokybei. Taip pat pabandykite pakeisti apšvietimą.

Jei kurtumėte gaminį, skirtą parduoti ūkiams ar gamykloms, kaip užtikrintumėte, kad jis visada veiktų nuosekliai?

## Po paskaitos atliekama viktorina

[Po paskaitos atliekama viktorina](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Apžvalga ir savarankiškas mokymasis

Savo pasirinktinį vaizdų atpažinimo modelį išmokėte naudodami portalą. Tam reikia turėti vaizdų, o realiame pasaulyje gali nepavykti gauti mokymo duomenų, atitinkančių tai, ką užfiksuoja jūsų įrenginio kamera. Šią problemą galite išspręsti mokydami modelį tiesiogiai iš įrenginio, naudodami mokymo API ir IoT įrenginiu užfiksuotus vaizdus.

* Susipažinkite su mokymo API, skaitydami [sparčiosios pradžios vadovą apie Custom Vision SDK naudojimą](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Užduotis

[Reagavimas į klasifikavimo rezultatus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->