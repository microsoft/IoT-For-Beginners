# Pranešimų siuntimas naudojant Twilio

## Instrukcijos

Iki šiol jūsų kode buvo užregistruojamas tik atstumas iki geografinės zonos. Atlikdami šią užduotį turėsite pridėti pranešimą – tekstinį pranešimą arba el. laišką, kuris būtų siunčiamas, kai GPS koordinatės yra geografinės zonos viduje.

Azure Functions siūlo daugybę susiejimų parinkčių, įskaitant susiejimus su trečiųjų šalių paslaugomis, pavyzdžiui, komunikacijos platforma Twilio.

* Užsiregistruokite ir susikurkite nemokamą paskyrą svetainėje [Twilio.com](https://www.twilio.com)
* Perskaitykite dokumentaciją apie Azure Functions susiejimą su Twilio SMS paslauga, pateiktą [„Microsoft“ dokumentacijos puslapyje apie Twilio susiejimą su Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Perskaitykite dokumentaciją apie Azure Functions susiejimą su Twilio SendGrid, skirtą el. laiškams siųsti, pateiktą [„Microsoft“ dokumentacijos puslapyje apie Azure Functions susiejimus su SendGrid](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Pridėkite susiejimą prie savo Functions programos, kad gautumėte pranešimą, kai GPS koordinatės yra geografinės zonos viduje arba už jos ribų, bet ne abiem atvejais.

## Vertinimo kriterijai

| Kriterijai | Puikiai | Pakankamai | Reikia tobulinti |
| -------- | --------- | -------- | ----------------- |
| Sukonfigūruoti funkcijų susiejimus ir gauti el. laišką arba SMS | Pavyko sukonfigūruoti funkcijų susiejimus ir gauti el. laišką arba SMS, kai koordinatės buvo geografinės zonos viduje arba už jos ribų, bet ne abiem atvejais | Pavyko sukonfigūruoti susiejimus, bet nepavyko išsiųsti el. laiško arba SMS, arba pavyko juos išsiųsti tik tada, kai koordinatės buvo ir geografinės zonos viduje, ir už jos ribų | Nepavyko sukonfigūruoti susiejimų ir išsiųsti el. laiško arba SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->