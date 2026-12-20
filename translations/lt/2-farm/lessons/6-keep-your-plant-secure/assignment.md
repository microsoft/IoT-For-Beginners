# Sukurkite naują IoT įrenginį

## Instrukcijos

Per pastarąsias 6 pamokas sužinojote apie skaitmeninį žemės ūkį ir tai, kaip naudoti IoT įrenginius duomenims rinkti, augalų augimui prognozuoti ir laistymui automatizuoti pagal dirvožemio drėgmės rodmenis.

Pasinaudokite tuo, ką išmokote, ir sukurkite naują IoT įrenginį naudodami pasirinktą jutiklį ir vykdiklį. Siųskite telemetriją į IoT Hub ir naudokite ją vykdikliui valdyti naudojant kodą be serverio. Galite naudoti jutiklį ir vykdiklį, kuriuos jau naudojote šiame arba ankstesniame projekte, arba, jei turite kitos aparatinės įrangos, išbandykite ką nors naujo.

## Vertinimo kriterijai

| Kriterijai | Puikiai | Pakankamai | Reikia tobulinti |
| -------- | --------- | -------- | ----------------- |
| Užprogramuoti IoT įrenginį, kad jis naudotų jutiklį ir vykdiklį | Užprogramavo IoT įrenginį, veikiantį su jutikliu ir vykdikliu | Užprogramavo IoT įrenginį, veikiantį su jutikliu arba vykdikliu | Nepavyko užprogramuoti IoT įrenginio, kad jis naudotų jutiklį arba vykdiklį |
| Prijungti IoT įrenginį prie IoT Hub | Pavyko įdiegti IoT Hub, siųsti į jį telemetriją ir gauti iš jo komandas | Pavyko įdiegti IoT Hub ir siųsti telemetriją arba gauti komandas | Nepavyko įdiegti IoT Hub ir palaikyti ryšio su juo iš IoT įrenginio |
| Valdyti vykdiklį naudojant kodą be serverio | Pavyko įdiegti Azure Function, kuri valdo įrenginį, suaktyvinama telemetrijos įvykių | Pavyko įdiegti Azure Function, suaktyvinamą telemetrijos įvykių, tačiau nepavyko valdyti vykdiklio | Nepavyko įdiegti Azure Function |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->