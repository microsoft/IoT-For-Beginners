# Atsargų tikrinimas naudojant IoT įrenginį

![Šios pamokos apžvalga, pateikta eskizu](../../../../../translated_images/lt/lesson-20.0211df9551a8abb3.webp)

> Eskizą sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad jį pamatytumėte didesnį.

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Įvadas

Ankstesnėje pamokoje sužinojote apie įvairius objektų aptikimo naudojimo mažmeninėje prekyboje būdus. Taip pat išmokote išmokyti objektų aptikimo modelį atpažinti atsargas. Šioje pamokoje sužinosite, kaip naudoti objektų aptikimo modelį iš IoT įrenginio atsargoms skaičiuoti.

Šioje pamokoje aptarsime:

* [Atsargų skaičiavimą](#stock-counting)
* [Objektų aptikimo modelio iškvietimą iš IoT įrenginio](#call-your-object-detector-from-your-iot-device)
* [Apribojimo langelius](#bounding-boxes)
* [Modelio išmokymą iš naujo](#retrain-the-model)
* [Atsargų skaičiavimą](#count-stock)

> 🗑 Tai paskutinė šio projekto pamoka, todėl baigę pamoką ir užduotį nepamirškite išvalyti debesijos paslaugų. Šių paslaugų prireiks užduočiai atlikti, tad pirmiausia būtinai ją atlikite.
>
> Jei reikia instrukcijų, kaip tai padaryti, žr. [projekto išvalymo vadovą](../../../clean-up.md) .

## Atsargų skaičiavimas

Objektų aptikimo modeliai gali būti naudojami atsargoms tikrinti – skaičiuoti jas arba įsitikinti, kad jos yra ten, kur turėtų būti. IoT įrenginius su kameromis galima įrengti visoje parduotuvėje atsargoms stebėti, pradedant nuo didelio aktyvumo vietų, kuriose svarbu papildyti prekes, pavyzdžiui, vietų, kuriose laikomi nedideli didelės vertės prekių kiekiai.

Pavyzdžiui, jei kamera nukreipta į lentynų skyrių, kuriame telpa 8 pomidorų pastos skardinės, o objektų aptikimo modelis aptinka tik 7 skardines, vadinasi, vienos trūksta ir atsargas reikia papildyti.

![7 pomidorų pastos skardinės lentynoje, 4 viršutinėje eilėje, 3 viršuje](../../../../../translated_images/lt/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Aukščiau pateiktame vaizde objektų aptikimo modelis aptiko 7 pomidorų pastos skardines lentynoje, kurioje telpa 8 skardinės. IoT įrenginys gali ne tik pranešti, kad reikia papildyti atsargas, bet ir nurodyti trūkstamos prekės vietą. Tai svarbi informacija, jei lentynoms papildyti naudojate robotus.

> 💁 Atsižvelgiant į parduotuvę ir prekės populiarumą, atsargos tikriausiai nebūtų papildomos, jei trūktų tik 1 skardinės. Reikėtų sukurti algoritmą, kuris, atsižvelgdamas į prekes, klientus ir kitus kriterijus, nustatytų, kada papildyti atsargas.

✅ Kokiais kitais atvejais galėtumėte derinti objektų aptikimą ir robotus?

Kartais lentynose gali atsidurti netinkamos prekės. Taip gali nutikti dėl žmogaus klaidos pildant atsargas arba klientui persigalvojus ir padėjus prekę į pirmą pasitaikiusią laisvą vietą. Jei tai negendantis produktas, pavyzdžiui, konservai, tai tik nepatogumas. Tačiau jei tai greitai gendantis produktas, pavyzdžiui, šaldytas ar atšaldytas maistas, jo gali nebebūti galima parduoti, nes gali būti neįmanoma nustatyti, kiek laiko prekė buvo ne šaldiklyje.

Objektų aptikimą galima naudoti netikėtoms prekėms aptikti ir vėlgi įspėti žmogų arba robotą, kad aptikta prekė būtų kuo greičiau grąžinta į vietą.

![Netikėtai į pomidorų pastos lentyną padėta kukurūzų skardinė](../../../../../translated_images/lt/stock-rogue-corn.be1f3ada8c457854.webp)

Aukščiau pateiktame vaizde kukurūzų skardinė padėta lentynoje šalia pomidorų pastos. Objektų aptikimo modelis ją aptiko, todėl IoT įrenginys gali pranešti žmogui arba robotui, kad skardinę reikia grąžinti į tinkamą vietą.

## Objektų aptikimo modelio iškvietimas iš IoT įrenginio

Paskutinėje pamokoje išmokytą objektų aptikimo modelį galima iškviesti iš IoT įrenginio.

### Užduotis – publikuoti objektų aptikimo modelio iteraciją

Iteracijos publikuojamos „Custom Vision“ portale.

1. Atidarykite „Custom Vision“ portalą adresu [CustomVision.ai](https://customvision.ai) ir prisijunkite, jei dar nesate prisijungę. Tada atidarykite savo `stock-detector` projektą.

1. Pasirinkite **Našumas** skirtuką iš viršuje esančių parinkčių

1. Šone esančiame sąraše pasirinkite naujausią *iteraciją* sąraše

1. Pasirinkite iteracijos **Publikuoti** mygtuką

    ![Mygtukas „Publikuoti“](../../../../../translated_images/lt/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Dialogo lange *Modelio publikavimas* nustatykite *prognozavimo išteklių* į `stock-detector-prediction` išteklių, kurį sukūrėte ankstesnėje pamokoje. Pavadinimą palikite nepakeistą `Iteration2`, tada pasirinkite **Publikuoti** mygtuką.

1. Publikavę pasirinkite mygtuką **Prognozavimo URL** . Bus pateikta išsami informacija apie prognozavimo API, kurios prireiks iš IoT įrenginio iškviečiant modelį. Apatinė skiltis pavadinta *Jei turite vaizdo failą*, – tai yra jums reikalinga informacija. Nukopijuokite rodomą URL, kuris atrodys maždaug taip:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Kur `<location>` bus vieta, kurią nurodėte kurdami pasirinktinės regos išteklių, o `<id>` bus ilgas raidžių ir skaičių ID.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/lt/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Publikavus naują iteraciją, jos pavadinimas bus kitoks. Kaip, jūsų manymu, galėtumėte pakeisti IoT įrenginio naudojamą iteraciją?

### Užduotis – iškviesti objektų aptikimo modelį iš IoT įrenginio

Vadovaudamiesi toliau pateiktu atitinkamu vadovu, naudokite objektų aptikimo modelį iš IoT įrenginio:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Vienos plokštės kompiuteris – Raspberry Pi/Virtualusis įrenginys](single-board-computer-object-detector.md)

## Apribojimo langeliai

Naudodami objektų aptikimo modelį gaunate ne tik aptiktus objektus, jų žymas ir tikimybes, bet ir objektų apribojimo langelius. Jie nurodo vietą, kurioje objektų aptikimo modelis aptiko objektą su nurodyta tikimybe.

> 💁 Apribojimo langelis – tai langelis, apibrėžiantis sritį, kurioje yra aptiktas objektas, t. y. jo ribas nurodantis langelis.

Prognozavimo rezultatuose, esančiuose „Custom Vision“ skirtuke **Prognozės** vaizde, kuriam buvo atlikta prognozė, rodomi apribojimo langeliai.

![4 pomidorų pastos skardinės lentynoje ir 4 aptikimų prognozės: 35,8 %, 33,5 %, 25,7 % ir 16,6 %](../../../../../translated_images/lt/custom-vision-stock-prediction.942266ab1bcca341.webp)

Aukščiau esančiame vaizde aptiktos 4 pomidorų pastos skardinės. Rezultatuose aplink kiekvieną aptiktą objektą uždėtas raudonas kvadratas, nurodantis jo apribojimo langelį.

✅ Atidarykite prognozes „Custom Vision“ portale ir peržiūrėkite apribojimo langelius.

Apribojimo langeliai apibrėžiami 4 reikšmėmis – viršaus ir kairės padėtimi, aukščiu ir pločiu. Šios reikšmės pateikiamos skalėje nuo 0 iki 1 ir nusako padėtį procentais nuo vaizdo dydžio. Koordinačių pradžia ((0,0 padėtis)) yra vaizdo viršutiniame kairiajame kampe, todėl viršaus reikšmė yra atstumas nuo viršaus, o apribojimo langelio apačia apskaičiuojama prie viršaus reikšmės pridėjus aukštį.

![Pomidorų pastos skardinę apibrėžiantis apribojimo langelis](../../../../../translated_images/lt/bounding-box.1420a7ea0d3d15f7.webp)

Aukščiau esančio vaizdo plotis yra 600 pikselių, o aukštis – 800 pikselių. Apribojimo langelio viršus yra 320 pikselių nuo viršaus, todėl viršaus koordinatė yra 0,4 (800 x 0,4 = 320). Nuo kairiojo krašto apribojimo langelis prasideda už 240 pikselių, todėl kairės koordinatė yra 0,4 (600 x 0,4 = 240). Apribojimo langelio aukštis yra 240 pikselių, todėl aukščio reikšmė yra 0,3 (800 x 0,3 = 240). Apribojimo langelio plotis yra 120 pikselių, todėl pločio reikšmė yra 0,2 (600 x 0,2 = 120).

| Koordinatė | Reikšmė |
| ---------- | ----: |
| Viršus        | 0.4   |
| Kairė       | 0.4   |
| Aukštis     | 0.3   |
| Plotis      | 0.2   |

Naudojant procentines reikšmes nuo 0 iki 1, nesvarbu, kokio dydžio yra vaizdas – apribojimo langelio pradžia bus ties 0,4 vaizdo pločio ir aukščio, o jo aukštis sudarys 0,3, plotis – 0,2 vaizdo matmenų.

Apribojimo langelius galima naudoti kartu su tikimybėmis, kad būtų įvertintas aptikimo tikslumas. Pavyzdžiui, objektų aptikimo modelis gali aptikti kelis persidengiančius objektus, pavyzdžiui, vieną skardinę kitos viduje. Jūsų kodas gali patikrinti apribojimo langelius, nustatyti, kad tai neįmanoma, ir ignoruoti objektus, kurie reikšmingai persidengia su kitais.

![Du persidengiantys apribojimo langeliai aplink pomidorų pastos skardinę](../../../../../translated_images/lt/overlap-object-detection.d431e03cae75072a.webp)

Aukščiau pateiktame pavyzdyje vienas apribojimo langelis nurodė prognozuojamą pomidorų pastos skardinę (78,3 % tikimybė). Antrasis apribojimo langelis yra šiek tiek mažesnis ir telpa pirmojo viduje; jo tikimybė – 64,3 %. Jūsų kodas gali patikrinti apribojimo langelius, nustatyti, kad jie visiškai persidengia, ir ignoruoti mažesnę tikimybę, nes viena skardinė negali būti kitos viduje.

✅ Ar galite sugalvoti atvejį, kai vieną objektą aptikti kito viduje yra pagrįsta?

## Modelio išmokymas iš naujo

Kaip ir vaizdų klasifikatorių, modelį galima išmokyti iš naujo naudojant IoT įrenginiu užfiksuotus duomenis. Naudojant šiuos realaus pasaulio duomenis užtikrinama, kad modelis gerai veiks IoT įrenginyje.

Kitaip nei vaizdų klasifikatoriaus atveju, čia negalite tiesiog pažymėti vaizdo. Vietoj to turite peržiūrėti kiekvieną modelio aptiktą apribojimo langelį. Jei langelis apima netinkamą objektą, jį reikia ištrinti; jei jis yra netinkamoje vietoje, jį reikia pakoreguoti.

### Užduotis – išmokyti modelį iš naujo

1. Būtinai užfiksuokite įvairių vaizdų naudodami IoT įrenginį.

1. Skirtuke **Prognozės** pasirinkite vaizdą. Pamatysite raudonus aptiktų objektų apribojimo langelius.

1. Peržiūrėkite kiekvieną apribojimo langelį. Pirmiausia jį pasirinkite – pamatysite iššokantįjį langą su žyma. Jei reikia, koreguokite dydį naudodami apribojimo langelio kampuose esančias rankenėles. Jei žyma neteisinga, pašalinkite ją naudodami mygtuką **X** ir pridėkite tinkamą žymą. Jei apribojimo langelyje nėra objekto, ištrinkite jį naudodami šiukšliadėžės mygtuką.

1. Baigę uždarykite rengyklę – vaizdas bus perkeltas iš skirtuko **Prognozės** į skirtuką **Mokymo vaizdai** . Pakartokite šį procesą su visomis prognozėmis.

1. Naudokite mygtuką **Mokyti** modeliui išmokyti iš naujo. Kai modelis bus išmokytas, publikuokite iteraciją ir atnaujinkite IoT įrenginį, kad jis naudotų naujos iteracijos URL.

1. Iš naujo įdiekite kodą ir išbandykite IoT įrenginį.

## Atsargų skaičiavimas

Derindami aptiktų objektų skaičių ir apribojimo langelius galite skaičiuoti prekes lentynoje.

### Užduotis – suskaičiuoti atsargas

Vadovaudamiesi toliau pateiktu atitinkamu vadovu, suskaičiuokite atsargas naudodami IoT įrenginio objektų aptikimo modelio rezultatus:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Vienos plokštės kompiuteris – Raspberry Pi/Virtualusis įrenginys](single-board-computer-count-stock.md)

---

## 🚀 Iššūkis

Ar galite aptikti netinkamas prekes? Išmokykite modelį atpažinti kelis objektus, tada atnaujinkite programą, kad ji įspėtų, kai aptinkamos netinkamos prekės.

Galite žengti dar toliau: aptikti greta esančias prekes toje pačioje lentynoje ir, nustatę apribojimus apribojimo langeliams, patikrinti, ar kuri nors prekė padėta ne į savo vietą.

## Testas po pamokos

[Testas po pamokos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Apžvalga ir savarankiškas mokymasis

* Sužinokite daugiau apie visapusiškos atsargų aptikimo sistemos architektūrą vadove [„Out of stock detection at the edge“ („Microsoft Docs“), kuriame aprašomas atsargų nebuvimo aptikimas tinklo paribyje](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Sužinokite apie kitus būdus kurti visapusiškus mažmeninės prekybos sprendimus, derinant įvairias IoT ir debesijos paslaugas, peržiūrėję šį vaizdo įrašą: [„Behind the scenes of a retail solution – Hands On“! „YouTube“ vaizdo įrašą](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Užduotis

[Naudokite tinklo paribyje veikiantį objektų aptikimo modelį](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->