# Išvalykite projektą

Baigus kiekvieną projektą, verta ištrinti debesijos išteklius.

Kiekvieno projekto pamokose galėjote sukurti kai kuriuos iš šių išteklių:

* Išteklių grupė
* IoT Hub
* IoT įrenginių registracijos
* Saugyklos paskyra
* Functions programa
* Azure Maps paskyra
* „Custom Vision“ projektas
* Azure Container Registry
* „Cognitive Services“ išteklius

Dauguma šių išteklių nieko nekainuos – jie yra visiškai nemokami arba naudojate nemokamą paslaugų lygį. Už paslaugas, kurioms taikomas mokamas lygis, mokėsite tik pagal nemokamo naudojimo limitą arba vos kelis centus.

Net ir atsižvelgiant į palyginti mažas išlaidas, baigus darbą verta šiuos išteklius ištrinti. Pavyzdžiui, nemokamu lygiu galite turėti tik vieną IoT Hub, todėl norėdami sukurti kitą turėsite naudoti mokamą lygį.

Visos paslaugos buvo sukurtos išteklių grupėse, todėl jas lengviau tvarkyti. Galite ištrinti išteklių grupę – kartu su ja bus ištrintos ir visos joje esančios paslaugos.

Norėdami ištrinti išteklių grupę, terminale arba komandų eilutėje vykdykite šią komandą:

```sh
az group delete --name <resource-group-name>
```

Pakeiskite `<resource-group-name>` jus dominančios išteklių grupės pavadinimu.

Bus pateiktas patvirtinimo raginimas:

```output
Are you sure you want to perform this operation? (y/n): 
```

Įveskite `y` ir patvirtinkite išteklių grupės ištrynimą.

Visų paslaugų ištrynimas šiek tiek užtruks.

> 💁 Daugiau apie išteklių grupių ištrynimą galite perskaityti [„Microsoft Docs“ dokumentacijoje apie „Azure Resource Manager“ išteklių grupių ir išteklių ištrynimą](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->