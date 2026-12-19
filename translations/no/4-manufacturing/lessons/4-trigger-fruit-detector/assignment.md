# Bygg en detektor for fruktkvalitet

## Instruksjoner

Bygg detektoren for fruktkvalitet!

Bruk alt du har lært så langt, og bygg prototypen på en detektor for fruktkvalitet. Start bildeklassifisering basert på nærhet ved hjelp av en AI-modell som kjører på kantenheten, lagre resultatene av klassifiseringen i lagring, og styr en LED basert på hvor moden frukten er.

Du bør kunne sette dette sammen ved hjelp av kode du har skrevet tidligere i alle leksjonene så langt.

## Vurderingskriterier

| Kriterier | Fremragende | Tilstrekkelig | Trenger forbedring |
| -------- | --------- | -------- | ----------------- |
| Konfigurer alle tjenestene | Klarte å konfigurere en IoT Hub, en Azure Functions-applikasjon og Azure Storage | Klarte å konfigurere IoT Hub, men verken Azure Functions-appen eller Azure Storage | Klarte ikke å konfigurere noen internettbaserte IoT-tjenester |
| Overvåk avstanden, og send dataene til IoT Hub hvis et objekt er nærmere enn en forhåndsdefinert avstand. Utløs kameraet via en kommando | Klarte å måle avstanden og sende en melding til IoT Hub når et objekt var nær nok, og sende en kommando for å utløse kameraet | Klarte å måle avstanden og sende data til IoT Hub, men klarte ikke å sende en kommando til kameraet | Klarte ikke å måle avstanden og sende en melding til IoT Hub eller utløse en kommando  |
| Ta et bilde, klassifiser det, og send resultatene til IoT Hub | Klarte å ta et bilde, klassifisere det ved hjelp av en kantenhet og sende resultatene til IoT Hub | Klarte å klassifisere bildet, men ikke ved hjelp av en kantenhet, eller klarte ikke å sende resultatene til IoT Hub | Klarte ikke å klassifisere et bilde |
| Slå LED-en av eller på avhengig av klassifiseringsresultatene, ved hjelp av en kommando som sendes til en enhet | Klarte å slå på en LED via en kommando hvis frukten var umoden | Klarte å sende kommandoen til enheten, men ikke å styre LED-en | Klarte ikke å sende en kommando for å styre LED-en |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->