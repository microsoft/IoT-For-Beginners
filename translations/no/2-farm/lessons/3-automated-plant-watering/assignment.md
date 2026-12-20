# Bygg en mer effektiv vanningssyklus

## Instruksjoner

I denne leksjonen lærte du hvordan du styrer et relé ved hjelp av sensordata, og hvordan reléet igjen kan styre en pumpe i et vanningssystem. For en bestemt mengde jord vil det å kjøre en pumpe i en fast tidsperiode alltid ha samme innvirkning på jordfuktigheten. Det betyr at du kan finne ut hvor mange sekunder med vanning som tilsvarer en bestemt reduksjon i målingen av jordfuktighet. Med disse dataene kan du bygge et mer kontrollert vanningssystem.

I denne oppgaven skal du beregne hvor lenge pumpen bør kjøre for å oppnå en bestemt økning i jordfuktigheten.

> ⚠️ Hvis du bruker virtuell IoT-maskinvare, kan du gå gjennom denne prosessen, men simulere resultatene ved å øke målingen av jordfuktighet manuelt med en fast verdi for hvert sekund reléet er på.

1. Begynn med tørr jord. Mål jordfuktigheten.

1. Tilsett en fast mengde vann, enten ved å kjøre pumpen i ett sekund eller ved å helle på en fast mengde.

    > Pumpen bør alltid kjøre med konstant hastighet, slik at den tilfører samme mengde vann for hvert sekund den går.

1. Vent til jordfuktigheten stabiliserer seg, og ta en måling.

1. Gjenta dette flere ganger, og lag en tabell over resultatene. Nedenfor ser du et eksempel på en slik tabell.

    | Pumpetid totalt | Jordfuktighet | Reduksjon |
    | --- | --: | -: |
    | Tørr | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Beregn den gjennomsnittlige økningen i jordfuktighet per sekund med vann. I eksemplet ovenfor reduseres måleverdien med gjennomsnittlig 20,3 for hvert sekund med vann.

1. Bruk disse dataene til å gjøre serverkoden mer effektiv ved å kjøre pumpen så lenge som nødvendig for å få jordfuktigheten opp på ønsket nivå.

## Vurderingskriterier

| Kriterier | Fremragende | Tilstrekkelig | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Samle inn data om jordfuktighet | Kan samle inn flere målinger etter å ha tilsatt faste mengder vann | Kan samle inn noen målinger med faste mengder vann | Kan bare samle inn én eller to målinger, eller klarer ikke å bruke faste mengder vann |
| Kalibrere serverkoden | Kan beregne en gjennomsnittlig reduksjon i måleverdien for jordfuktighet og oppdatere serverkoden slik at den bruker denne | Kan beregne en gjennomsnittlig reduksjon, men klarer ikke å oppdatere serverkoden, eller klarer ikke å beregne et gjennomsnitt riktig, men bruker verdien til å oppdatere serverkoden riktig | Klarer ikke å beregne et gjennomsnitt eller oppdatere serverkoden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->