# Byg en mere effektiv vandingscyklus

## Instruktioner

I denne lektion har du lært, hvordan du styrer et relæ via sensordata, og hvordan relæet derefter kan styre en pumpe til et vandingssystem. For en bestemt mængde jord bør det altid have samme effekt på jordens fugtighed, hvis pumpen kører i et fast tidsrum. Det betyder, at du kan finde ud af, hvor mange sekunders vanding der svarer til et bestemt fald i jordfugtighedsmålingen. Ved hjælp af disse data kan du opbygge et mere styret vandingssystem.

I denne opgave skal du beregne, hvor længe pumpen skal køre for at opnå en bestemt stigning i jordens fugtighed.

> ⚠️ Hvis du bruger virtuel IoT-hardware, kan du gennemgå denne proces, men simulere resultaterne ved manuelt at øge jordfugtighedsmålingen med en fast værdi for hvert sekund, relæet er tændt.

1. Begynd med tør jord. Mål jordens fugtighed.

1. Tilsæt en fast mængde vand, enten ved at lade pumpen køre i 1 sekund eller ved at hælde en fast mængde vand på.

    > Pumpen bør altid køre med en konstant hastighed, så den bør tilføre den samme mængde vand for hvert sekund, den kører.

1. Vent, indtil jordens fugtighedsniveau stabiliserer sig, og aflæs målingen.

1. Gentag dette flere gange, og lav en tabel over resultaterne. Nedenfor er der et eksempel på en sådan tabel.

    | Pumpens samlede køretid | Jordfugtighed | Fald |
    | --- | --: | -: |
    | Tør | 643 |  0 |
    | 1 sek.  | 621 | 22 |
    | 2 sek.  | 601 | 20 |
    | 3 sek.  | 579 | 22 |
    | 4 sek.  | 560 | 19 |
    | 5 sek.  | 539 | 21 |
    | 6 sek.  | 521 | 18 |

1. Beregn den gennemsnitlige stigning i jordfugtighed pr. sekunds vanding. I eksemplet ovenfor falder målingen i gennemsnit med 20,3 for hvert sekunds vanding.

1. Brug disse data til at gøre serverkoden mere effektiv ved at lade pumpen køre i den nødvendige tid for at opnå det ønskede niveau af jordfugtighed.

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkeligt | Kræver forbedring |
| -------- | --------- | -------- | ----------------- |
| Indsamling af jordfugtighedsdata | Kan indsamle flere målinger efter tilsætning af faste mængder vand | Kan indsamle nogle målinger med faste mængder vand | Kan kun indsamle en eller to målinger eller kan ikke bruge faste mængder vand |
| Kalibrering af serverkoden | Kan beregne det gennemsnitlige fald i jordfugtighedsmålingen og opdatere serverkoden, så den bruger dette | Kan beregne et gennemsnitligt fald, men kan ikke opdatere serverkoden, eller kan ikke beregne et korrekt gennemsnit, men bruger værdien til at opdatere serverkoden korrekt | Kan ikke beregne et gennemsnit eller opdatere serverkoden |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->