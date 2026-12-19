# Bygg en universell oversetter

## Instruksjoner

En universell oversetter er en enhet som kan oversette mellom flere språk, slik at personer som snakker ulike språk, kan kommunisere. Bruk det du har lært de siste leksjonene, til å bygge en universell oversetter ved hjelp av 2 IoT-enheter.

> Hvis du ikke har 2 enheter, følger du trinnene i de foregående leksjonene for å sette opp en virtuell IoT-enhet som én av IoT-enhetene.

Du bør konfigurere én enhet for ett språk og én for et annet. Hver enhet skal motta tale, konvertere den til tekst, sende den til den andre enheten via IoT Hub og en Functions-app, oversette den og spille av den oversatte talen.

> 💁 Tips: Når du sender tale fra én enhet til en annen, bør du også sende språket talen er på, slik at den blir enklere å oversette. Du kan til og med la hver enhet registrere seg via IoT Hub og en Functions-app først, og sende inn språket den støtter, slik at det lagres i Azure Storage. Deretter kan du bruke en Functions-app til å utføre oversettelsene og sende den oversatte teksten til IoT-enheten.

## Vurderingskriterier

| Kriterier | Fremragende | Tilfredsstillende | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Lag en universell oversetter | Klarte å bygge en universell oversetter som konverterer tale som registreres av én enhet, til tale som spilles av på en annen enhet på et annet språk | Klarte å få noen komponenter til å fungere, for eksempel å ta opp tale eller oversette, men klarte ikke å bygge en komplett løsning fra ende til ende | Klarte ikke å bygge noen deler av en fungerende universell oversetter |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->