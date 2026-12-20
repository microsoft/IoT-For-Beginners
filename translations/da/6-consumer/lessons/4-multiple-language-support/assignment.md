# Byg en universel oversætter

## Instruktioner

En universel oversætter er en enhed, der kan oversætte mellem flere sprog, så folk, der taler forskellige sprog, kan kommunikere med hinanden. Brug det, du har lært i løbet af de seneste lektioner, til at bygge en universel oversætter ved hjælp af 2 IoT-enheder.

> Hvis du ikke har 2 enheder, skal du følge trinnene i de foregående lektioner for at konfigurere en virtuel IoT-enhed, der kan fungere som en af IoT-enhederne.

Du skal konfigurere den ene enhed til ét sprog og den anden til et andet. Hver enhed skal kunne modtage tale, konvertere den til tekst, sende teksten til den anden enhed via IoT Hub og en Functions-app, oversætte den og afspille den oversatte tale.

> 💁 Tip: Når du sender tale fra én enhed til en anden, skal du også sende oplysninger om, hvilket sprog talen er på, så den er nemmere at oversætte. Du kan endda lade hver enhed registrere sig først via IoT Hub og en Functions-app og sende oplysninger om, hvilke sprog den understøtter, så de kan gemmes i Azure Storage. Derefter kan du bruge en Functions-app til at udføre oversættelserne og sende den oversatte tekst til IoT-enheden.

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkeligt | Kræver forbedring |
| -------- | --------- | -------- | ----------------- |
| Byg en universel oversætter | Kunne bygge en universel oversætter, der konverterer tale, som registreres af én enhed, til tale, der afspilles på en anden enhed på et andet sprog | Kunne få nogle komponenter til at fungere, f.eks. optagelse af tale eller oversættelse, men kunne ikke bygge en komplet løsning fra start til slut | Kunne ikke bygge nogen dele af en fungerende universel oversætter |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->