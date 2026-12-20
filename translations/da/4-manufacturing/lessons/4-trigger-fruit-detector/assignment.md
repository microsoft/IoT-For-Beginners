# Byg en frugtkvalitetsdetektor

## Instruktioner

Byg frugtkvalitetsdetektoren!

Brug alt det, du har lært indtil nu, til at bygge prototypen på en frugtkvalitetsdetektor. Udløs billedklassificering baseret på nærhed ved hjælp af en AI-model, der kører på edge-enheden, gem klassificeringsresultaterne i lageret, og styr en LED afhængigt af frugtens modenhed.

Du bør kunne samle det hele ved hjælp af kode, du allerede har skrevet i alle lektionerne indtil nu.

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkeligt | Skal forbedres |
| -------- | --------- | -------- | ----------------- |
| Konfigurer alle tjenesterne | Kunne konfigurere en IoT Hub, en Azure Functions-applikation og Azure Storage | Kunne konfigurere IoT Hub, men hverken Azure Functions-appen eller Azure Storage | Kunne ikke konfigurere nogen internetbaserede IoT-tjenester |
| Overvåg nærhed, og send dataene til IoT Hub, hvis et objekt er tættere på end en på forhånd fastsat afstand, og udløs kameraet via en kommando | Kunne måle afstanden og sende en meddelelse til IoT Hub, når et objekt er tæt nok på, samt sende en kommando, der udløser kameraet | Kunne måle nærheden og sende data til IoT Hub, men kunne ikke sende en kommando til kameraet | Kunne hverken måle afstanden og sende en meddelelse til IoT Hub eller udløse en kommando  |
| Tag et billede, klassificer det, og send resultaterne til IoT Hub | Kunne tage et billede, klassificere det ved hjælp af en edge-enhed og sende resultaterne til IoT Hub | Kunne klassificere billedet, men ikke ved hjælp af en edge-enhed, eller kunne ikke sende resultaterne til IoT Hub | Kunne ikke klassificere et billede |
| Tænd eller sluk LED'en afhængigt af klassificeringsresultaterne ved hjælp af en kommando sendt til en enhed | Kunne tænde en LED via en kommando, hvis frugten var umoden | Kunne sende kommandoen til enheden, men ikke styre LED'en | Kunne ikke sende en kommando til at styre LED'en |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->