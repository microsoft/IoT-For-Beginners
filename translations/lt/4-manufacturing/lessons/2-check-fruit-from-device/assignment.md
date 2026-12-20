# Reagavimas į klasifikavimo rezultatus

## Instrukcijos

Jūsų įrenginys suklasifikavo vaizdus ir turi prognozių reikšmes. Jis gali panaudoti šią informaciją kokiam nors veiksmui atlikti – nusiųsti ją į IoT Hub, kad ją apdorotų kitos sistemos, arba valdyti vykdiklį, pavyzdžiui, įjungti šviesos diodą, kai vaisius neprinokęs.

Pridėkite prie įrenginio kodą, kad jis reaguotų pasirinktu būdu – siųstų duomenis į IoT Hub, valdytų vykdiklį arba atliktų abu veiksmus: siųstų duomenis į IoT Hub, kuriame serverless kodas nustatytų, ar vaisius prinokęs, ir grąžintų komandą vykdikliui valdyti.

## Vertinimo kriterijai

| Kriterijai | Puikiai | Pakankamai | Reikia tobulinti |
| -------- | --------- | -------- | ----------------- |
| Reagavimas į prognozes | Pavyko įgyvendinti reakciją į prognozes, kuri nuosekliai veikia gavus to paties rezultato prognozes. | Pavyko įgyvendinti reakciją, kuri nepriklauso nuo prognozių, pavyzdžiui, tiesiog siųsti neapdorotus duomenis į IoT Hub. | Nepavyko užprogramuoti įrenginio reaguoti į prognozes. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->