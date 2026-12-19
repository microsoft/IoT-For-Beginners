# Fremstilling og forarbejdning – brug af IoT til at forbedre forarbejdningen af fødevarer

Når fødevarer når frem til et centralt knudepunkt eller et forarbejdningsanlæg, bliver de ikke altid bare sendt videre til supermarkederne. Ofte gennemgår fødevarerne en række forarbejdningstrin, for eksempel sortering efter kvalitet. Tidligere blev dette arbejde udført manuelt – det begyndte ude på marken, hvor plukkerne kun plukkede modne frugter, og fortsatte på fabrikken, hvor frugterne kørte på et transportbånd, mens medarbejderne manuelt fjernede frugter med stød eller råd. Jeg har selv plukket og sorteret jordbær som sommerjob, mens jeg gik i skole, så jeg kan bevidne, at det ikke er et sjovt arbejde.

Mere moderne systemer bruger IoT til sortering. Nogle af de tidligste enheder, såsom sorteringsmaskinerne fra [Weco](https://wecotek.com) bruger optiske sensorer til at registrere kvaliteten af afgrøderne og for eksempel frasortere grønne tomater. De kan installeres i høstmaskiner ude på selve gården eller på forarbejdningsanlæg.

I takt med fremskridt inden for kunstig intelligens (AI) og maskinlæring (ML), kan disse maskiner blive mere avancerede og bruge ML-modeller, der er trænet til at skelne mellem frugter og fremmedlegemer som sten, jord eller insekter. Modellerne kan også trænes til at registrere frugternes kvalitet – ikke kun frugter med stød, men også tidlige tegn på sygdom eller andre problemer med afgrøderne.

> 🎓 Udtrykket *ML-model* henviser til resultatet af at træne maskinlæringssoftware på et datasæt. Du kan for eksempel træne en ML-model til at skelne mellem modne og umodne tomater og derefter bruge modellen på nye billeder for at se, om tomaterne er modne eller ej.

I disse 4 lektioner lærer du at træne billedbaserede AI-modeller til at registrere frugtkvalitet, bruge dem fra en IoT-enhed og køre dem på edge – det vil sige på en IoT-enhed i stedet for i skyen.

> 💁 I disse lektioner bruger vi nogle cloudressourcer. Hvis du ikke gennemfører alle lektionerne i dette projekt, skal du sørge for at [rydde op i dit projekt](../clean-up.md).

## Emner

1. [Træn en frugtkvalitetsdetektor](./lessons/1-train-fruit-detector/README.md)
1. [Kontrollér frugtkvaliteten fra en IoT-enhed](./lessons/2-check-fruit-from-device/README.md)
1. [Kør din frugtdetektor på edge](./lessons/3-run-fruit-detector-edge/README.md)
1. [Udløs registrering af frugtkvalitet fra en sensor](./lessons/4-trigger-fruit-detector/README.md)

## Tak

Alle lektionerne er skrevet med ♥️ af [Jen Fox](https://github.com/jenfoxbot) og [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->