# Sukurkite efektyvesnį laistymo ciklą

## Instrukcijos

Šioje pamokoje sužinojote, kaip valdyti relę pagal jutiklio duomenis. Relė savo ruožtu gali valdyti drėkinimo sistemos siurblį. Jei dirvožemio plotas yra apibrėžtas, tam tikrą laiką veikiantis siurblys dirvožemio drėgmei turėtų daryti tokį patį poveikį. Tai reiškia, kad galite nustatyti, kiek sekundžių laistymo atitinka tam tikrą dirvožemio drėgmės rodmens sumažėjimą. Naudodami šiuos duomenis galite sukurti geriau valdomą drėkinimo sistemą.

Atlikdami šią užduotį apskaičiuosite, kiek laiko turėtų veikti siurblys, kad dirvožemio drėgmė padidėtų tam tikru dydžiu.

> ⚠️ Jei naudojate virtualią IoT įrangą, galite atlikti šį procesą, tačiau rezultatus imituokite rankiniu būdu kiekvieną sekundę, kol įjungta relė, fiksuotu dydžiu padidindami dirvožemio drėgmės rodmenį.

1. Pradėkite nuo sauso dirvožemio. Išmatuokite dirvožemio drėgmę.

1. Įpilkite fiksuotą vandens kiekį: įjunkite siurblį 1 sekundei arba įpilkite iš anksto nustatytą vandens kiekį.

    > Siurblys visada turėtų veikti pastoviu greičiu, todėl kiekvieną veikimo sekundę jis turėtų tiekti tokį patį vandens kiekį.

1. Palaukite, kol dirvožemio drėgmės lygis stabilizuosis, ir atlikite matavimą.

1. Pakartokite tai kelis kartus ir sudarykite rezultatų lentelę. Tokios lentelės pavyzdys pateiktas toliau.

    | Bendras siurblio veikimo laikas | Dirvožemio drėgmė | Sumažėjimas |
    | --- | --: | -: |
    | Sausas dirvožemis | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Apskaičiuokite vidutinį dirvožemio drėgmės padidėjimą per sekundę laistymo. Pateiktame pavyzdyje kiekviena laistymo sekundė sumažina rodmenį vidutiniškai 20,3.

1. Naudokite šiuos duomenis serverio kodo efektyvumui pagerinti: įjunkite siurblį reikiamam laikui, kad dirvožemio drėgmė pasiektų norimą lygį.

## Vertinimo kriterijai

| Kriterijai | Puikiai | Pakankamai | Reikia tobulinti |
| -------- | --------- | -------- | ----------------- |
| Dirvožemio drėgmės duomenų fiksavimas | Geba užfiksuoti kelis rodmenis įpylus fiksuotus vandens kiekius | Geba užfiksuoti kelis rodmenis įpylus fiksuotus vandens kiekius | Geba užfiksuoti tik vieną ar du rodmenis arba nesugeba naudoti fiksuotų vandens kiekių |
| Serverio kodo kalibravimas | Geba apskaičiuoti vidutinį dirvožemio drėgmės rodmens sumažėjimą ir atitinkamai atnaujinti serverio kodą | Geba apskaičiuoti vidutinį sumažėjimą, bet negali atnaujinti serverio kodo; arba negali teisingai apskaičiuoti vidurkio, tačiau panaudoja šią reikšmę serverio kodui tinkamai atnaujinti | Negali apskaičiuoti vidurkio arba atnaujinti serverio kodo |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->