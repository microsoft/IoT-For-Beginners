# Gamyba ir perdirbimas – IoT naudojimas maisto perdirbimui tobulinti

Kai maistas pasiekia centrinį paskirstymo centrą arba perdirbimo gamyklą, jis ne visada iškart išsiunčiamas į prekybos centrus. Dažnai maistas pereina kelis perdirbimo etapus, pavyzdžiui, rūšiavimą pagal kokybę. Anksčiau tai buvo daroma rankomis: procesas prasidėdavo lauke, kur rinkėjai skindavo tik prinokusius vaisius, o tada gamykloje vaisiai judėdavo konvejeriu ir darbuotojai rankomis pašalindavo sumuštus ar supuvusius vaisius. Per vasaros atostogas, dar mokydamasis mokykloje, pats skyniau ir rūšiavau braškes, todėl galiu patvirtinti, kad tai nėra smagus darbas.

Šiuolaikiškesnėse sistemose rūšiavimui naudojamas IoT. Kai kurie pirmieji įrenginiai, pavyzdžiui, rūšiuokliai iš [Weco](https://wecotek.com) naudoja optinius jutiklius produkcijos kokybei nustatyti, pavyzdžiui, atmeta žalius pomidorus. Juos galima įrengti pačiuose ūkių kombainuose arba perdirbimo gamyklose.

Tobulėjant dirbtiniam intelektui (AI) ir mašininiam mokymuisi (ML), šios mašinos gali tapti pažangesnės: jose galima naudoti ML modelius, išmokytus atskirti vaisius nuo pašalinių objektų, pavyzdžiui, akmenų, purvo ar vabzdžių. Šiuos modelius taip pat galima išmokyti nustatyti vaisių kokybę – aptikti ne tik sumuštus vaisius, bet ir ankstyvus ligų ar kitų pasėlių problemų požymius.

> 🎓 Terminas *ML modelis* reiškia mašininio mokymosi programinės įrangos mokymo su duomenų rinkiniu rezultatą. Pavyzdžiui, galite išmokyti ML modelį atskirti prinokusius pomidorus nuo neprinokusių, o tada pritaikyti modelį naujiems vaizdams ir nustatyti, ar pomidorai prinokę.

Šiose 4 pamokose sužinosite, kaip išmokyti vaizdais pagrįstus AI modelius nustatyti vaisių kokybę, kaip naudoti juos IoT įrenginyje ir kaip juos paleisti periferiniame įrenginyje – tai yra IoT įrenginyje, o ne debesijoje.

> 💁 Šiose pamokose bus naudojami debesijos ištekliai. Jei neužbaigsite visų šio projekto pamokų, būtinai [išvalykite savo projektą](../clean-up.md).

## Temos

1. [Išmokykite modelį nustatyti vaisių kokybę](./lessons/1-train-fruit-detector/README.md)
1. [Patikrinkite vaisių kokybę naudodami IoT įrenginį](./lessons/2-check-fruit-from-device/README.md)
1. [Paleiskite vaisių aptikimo modelį periferiniame įrenginyje](./lessons/3-run-fruit-detector-edge/README.md)
1. [Suaktyvinkite vaisių kokybės nustatymą jutikliu](./lessons/4-trigger-fruit-detector/README.md)

## Padėkos

Visas pamokas su ♥️ parašė [Jen Fox](https://github.com/jenfoxbot) ir [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->