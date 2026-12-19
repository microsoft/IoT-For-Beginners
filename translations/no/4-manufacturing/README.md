# Produksjon og bearbeiding – bruk av IoT for å forbedre matforedlingen

Når maten når et sentralt knutepunkt eller et foredlingsanlegg, sendes den ikke alltid rett videre til supermarkedene. Ofte går maten gjennom flere bearbeidingstrinn, for eksempel sortering etter kvalitet. Dette var tidligere en manuell prosess – den begynte ute på jordet, der plukkerne bare plukket moden frukt. På fabrikken kjørte frukten deretter på et transportbånd, og ansatte fjernet manuelt all frukt som var støtskadd eller råtten. Jeg har selv plukket og sortert jordbær i sommerjobb mens jeg gikk på skolen, så jeg kan bekrefte at dette ikke er noen morsom jobb.

Mer moderne løsninger bruker IoT til sortering. Noen av de tidligste enhetene, som sorteringsmaskinene fra [Weco](https://wecotek.com) bruker optiske sensorer til å oppdage kvaliteten på produktene, og avviser for eksempel grønne tomater. Disse kan tas i bruk i innhøstingsmaskiner ute på gården eller i foredlingsanlegg.

Etter hvert som kunstig intelligens (AI) og maskinlæring (ML)utvikler seg, kan disse maskinene bli mer avanserte og bruke ML-modeller som er trent til å skille mellom frukt og fremmedlegemer som steiner, jord eller insekter. Modellene kan også trenes til å oppdage fruktkvalitet – ikke bare støtskader, men også tidlige tegn på sykdom eller andre problemer med avlingen.

> 🎓 Begrepet *ML-modell* viser til resultatet av å trene programvare for maskinlæring på et datasett. Du kan for eksempel trene en ML-modell til å skille mellom modne og umodne tomater og deretter bruke modellen på nye bilder for å se om tomatene er modne eller ikke.

I disse fire leksjonene lærer du hvordan du trener AI-modeller basert på bilder til å oppdage fruktkvalitet, hvordan du bruker dem fra en IoT-enhet, og hvordan du kjører dem på kanten – det vil si på en IoT-enhet i stedet for i skyen.

> 💁 I disse leksjonene brukes noen skytjenester. Hvis du ikke fullfører alle leksjonene i dette prosjektet, må du sørge for å [rydde opp i prosjektet](../clean-up.md).

## Emner

1. [Tren en detektor for fruktkvalitet](./lessons/1-train-fruit-detector/README.md)
1. [Kontroller fruktkvaliteten fra en IoT-enhet](./lessons/2-check-fruit-from-device/README.md)
1. [Kjør fruktdetektoren på kanten](./lessons/3-run-fruit-detector-edge/README.md)
1. [Utløs registrering av fruktkvalitet fra en sensor](./lessons/4-trigger-fruit-detector/README.md)

## Bidragsytere

Alle leksjonene er skrevet med ♥️ av [Jen Fox](https://github.com/jenfoxbot) og [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->