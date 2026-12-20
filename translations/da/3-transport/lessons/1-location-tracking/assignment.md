# Undersøg andre GPS-data

## Instruktioner

NMEA-sætningerne fra din GPS-sensor indeholder også andre data end positionsdata. Undersøg de yderligere data, og brug dem i din IoT-enhed.

For eksempel – kan du hente den aktuelle dato og tid? Hvis du bruger en mikrokontroller, kan du indstille uret ved hjælp af GPS-data på samme måde, som du indstillede det ved hjælp af NTP-signaler i det forrige projekt? Kan du hente højden (din højde over havets overflade), eller din aktuelle hastighed?

Hvis du bruger en virtuel IoT-enhed, kan du hente nogle af disse data ved at sende NMEA-sætninger, der er genereret ved hjælp af værktøjer [nmeagen.org](https://www.nmeagen.org).

## Bedømmelseskriterier

| Kriterier | Fremragende | Tilstrækkelig | Kræver forbedring |
| -------- | --------- | -------- | ----------------- |
| Hent flere GPS-data | Kan hente og bruge flere GPS-data, enten som telemetri eller til at konfigurere IoT-enheden | Kan hente flere GPS-data, men kan ikke bruge dem | Kan ikke hente flere GPS-data |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->