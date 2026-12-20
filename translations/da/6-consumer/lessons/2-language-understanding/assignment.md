# Annuller timeren

## Instruktioner

Indtil videre i denne lektion har du trænet en model til at forstå, hvordan man indstiller en timer. En anden nyttig funktion er at annullere en timer – måske er dit brød færdigt og kan tages ud af ovnen, før timeren er udløbet.

Tilføj en ny hensigt til din LUIS-app for at annullere timeren. Den har ikke brug for entiteter, men skal have nogle eksempelsætninger. Håndter dette i din serverløse kode, hvis det er den primære hensigt, ved at logge, at hensigten blev genkendt, og returnere et passende svar.

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkeligt | Skal forbedres |
| -------- | --------- | -------- | ----------------- |
| Tilføj hensigten om at annullere timeren i LUIS-appen | Kunne tilføje hensigten og træne modellen | Kunne tilføje hensigten, men ikke træne modellen | Kunne hverken tilføje hensigten eller træne modellen  |
| Håndter hensigten i den serverløse app | Kunne registrere hensigten som den primære hensigt og logge den | Kunne registrere hensigten som den primære hensigt | Kunne ikke registrere hensigten som den primære hensigt |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->