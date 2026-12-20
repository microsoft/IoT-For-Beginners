# Sukurkite vaisių kokybės detektorių

## Instrukcijos

Sukurkite vaisių kokybės detektorių!

Pritaikykite viską, ko iki šiol išmokote, ir sukurkite vaisių kokybės detektoriaus prototipą. Naudodami tinklo paribyje veikiantį DI modelį, pagal artumą inicijuokite vaizdo klasifikavimą, išsaugokite klasifikavimo rezultatus saugykloje ir valdykite LED pagal vaisiaus sunokimą.

Turėtumėte sugebėti visa tai sujungti naudodami kodą, kurį parašėte ankstesnėse šių pamokų dalyse.

## Vertinimo kriterijai

| Kriterijai | Puikiai | Pakankamai | Reikia tobulinti |
| -------- | --------- | -------- | ----------------- |
| Sukonfigūruoti visas paslaugas | Sugebėjo nustatyti IoT Hub, Azure Functions programą ir Azure saugyklą | Sugebėjo nustatyti IoT Hub, bet ne Azure Functions programą ar Azure saugyklą | Nepavyko nustatyti jokių interneto IoT paslaugų |
| Stebėti artumą ir siųsti duomenis į IoT Hub, jei objektas yra arčiau nei iš anksto nustatytas atstumas, o kamerą suaktyvinti komanda | Sugebėjo išmatuoti atstumą ir, objektui esant pakankamai arti, išsiųsti pranešimą į IoT Hub bei nusiųsti komandą kamerai suaktyvinti | Sugebėjo išmatuoti artumą ir siųsti duomenis į IoT Hub, bet nepavyko nusiųsti komandos kamerai | Nepavyko išmatuoti atstumo ir siųsti pranešimo į IoT Hub arba suaktyvinti komandos  |
| Užfiksuoti vaizdą, jį klasifikuoti ir siųsti rezultatus į IoT Hub | Sugebėjo užfiksuoti vaizdą, klasifikuoti jį naudojant tinklo paribio įrenginį ir siųsti rezultatus į IoT Hub | Sugebėjo klasifikuoti vaizdą, bet ne naudodamas tinklo paribio įrenginį, arba nepavyko siųsti rezultatų į IoT Hub | Nepavyko klasifikuoti vaizdo |
| Įjungti arba išjungti LED, atsižvelgiant į klasifikavimo rezultatus, naudojant įrenginiui siunčiamą komandą | Sugebėjo komanda įjungti LED, jei vaisius buvo neprinokęs | Sugebėjo nusiųsti komandą įrenginiui, bet nepavyko valdyti LED | Nepavyko nusiųsti komandos LED valdyti |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->