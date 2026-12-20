# Een efficiëntere bewateringscyclus opbouwen

## Instructies

In deze les heb je geleerd hoe je een relais aanstuurt met sensorgegevens. Dat relais kan op zijn beurt een pomp voor een irrigatiesysteem aansturen. Bij een bepaalde hoeveelheid grond zou een pomp die een vaste tijd draait altijd hetzelfde effect op het bodemvocht moeten hebben. Dat betekent dat je kunt bepalen hoeveel seconden irrigeren overeenkomen met een bepaalde daling van de bodemvochtmeting. Met deze gegevens kun je een beter gecontroleerd irrigatiesysteem bouwen.

Voor deze opdracht bereken je hoelang de pomp moet draaien voor een bepaalde stijging van het bodemvocht.

> ⚠️ Als je virtuele IoT-hardware gebruikt, kun je deze stappen doorlopen, maar simuleer je de resultaten door de bodemvochtmeting handmatig met een vaste hoeveelheid per seconde dat het relais aanstaat te verhogen.

1. Begin met droge grond. Meet het bodemvocht.

1. Voeg een vaste hoeveelheid water toe door de pomp 1 seconde te laten draaien of door een vaste hoeveelheid water te gieten.

    > De pomp moet altijd met een constante snelheid draaien, zodat hij elke seconde dat hij draait dezelfde hoeveelheid water levert.

1. Wacht tot het bodemvochtgehalte stabiel is en meet het opnieuw.

1. Herhaal dit meerdere keren en maak een tabel met de resultaten. Hieronder staat een voorbeeld van zo'n tabel.

    | Totale pomptijd | Bodemvocht | Daling |
    | --- | --: | -: |
    | Droog | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Bereken de gemiddelde stijging van het bodemvocht per seconde water geven. In het bovenstaande voorbeeld daalt de meting per seconde water geven gemiddeld met 20,3.

1. Gebruik deze gegevens om de efficiëntie van je servercode te verbeteren en de pomp zo lang te laten draaien als nodig is om het bodemvocht op het gewenste niveau te brengen.

## Beoordelingsrubriek

| Criteria | Uitstekend | Voldoende | Voor verbetering vatbaar |
| -------- | --------- | -------- | ----------------- |
| Bodemvochtgegevens vastleggen | Kan meerdere metingen vastleggen nadat vaste hoeveelheden water zijn toegevoegd | Kan enkele metingen vastleggen met vaste hoeveelheden water | Kan slechts één of twee metingen vastleggen of kan geen vaste hoeveelheden water gebruiken |
| De servercode kalibreren | Kan de gemiddelde daling van de bodemvochtmeting berekenen en de servercode hierop aanpassen | Kan de gemiddelde daling berekenen, maar kan de servercode niet aanpassen, of kan het gemiddelde niet correct berekenen maar gebruikt deze waarde wel om de servercode correct aan te passen | Kan geen gemiddelde berekenen of de servercode aanpassen |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->