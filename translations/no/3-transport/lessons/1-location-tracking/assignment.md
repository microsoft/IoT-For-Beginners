# Undersøk andre GPS-data

## Instruksjoner

NMEA-setningene fra GPS-sensoren inneholder også andre data enn posisjonsdata. Undersøk de ekstra dataene, og bruk dem i IoT-enheten din.

For eksempel – kan du hente gjeldende dato og klokkeslett? Hvis du bruker en mikrokontroller, kan du stille klokken ved hjelp av GPS-data på samme måte som du gjorde med NTP-signaler i det forrige prosjektet? Kan du hente høyde (høyden din over havet), eller gjeldende hastighet?

Hvis du bruker en virtuell IoT-enhet, kan du hente noen av disse dataene ved å sende NMEA-setninger som genereres ved hjelp av verktøy [nmeagen.org](https://www.nmeagen.org).

## Vurderingsmatrise

| Kriterier | Fremragende | Tilfredsstillende | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Hent flere GPS-data | Kan hente og bruke flere GPS-data, enten som telemetri eller til å konfigurere IoT-enheten | Kan hente flere GPS-data, men kan ikke bruke dem | Kan ikke hente flere GPS-data |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->