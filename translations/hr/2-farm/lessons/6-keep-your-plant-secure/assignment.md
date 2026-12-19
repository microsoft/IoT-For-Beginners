# Izradite novi IoT uređaj

## Upute

U posljednjih 6 lekcija naučili ste o digitalnoj poljoprivredi i kako upotrebljavati IoT uređaje za prikupljanje podataka radi predviđanja rasta biljaka te automatizirati zalijevanje na temelju očitanja vlažnosti tla.

Primijenite naučeno i izradite novi IoT uređaj koristeći senzor i aktuator po vlastitom izboru. Šaljite telemetriju u IoT Hub i upotrijebite je za upravljanje aktuatorom putem koda bez poslužitelja. Možete upotrijebiti senzor i aktuator koje ste već koristili u ovom ili prethodnom projektu, a ako imate drugi hardver, isprobajte nešto novo.

## Kriteriji ocjenjivanja

| Kriteriji | Izvrsno | Zadovoljavajuće | Potrebno je poboljšanje |
| -------- | --------- | -------- | ----------------- |
| Programirati IoT uređaj koji upotrebljava senzor i aktuator | Programiran je IoT uređaj koji radi sa senzorom i aktuatorom | Programiran je IoT uređaj koji radi sa senzorom ili aktuatorom | Nije bilo moguće programirati IoT uređaj koji upotrebljava senzor ili aktuator |
| Povezati IoT uređaj s uslugom IoT Hub | Uspješno je implementiran IoT Hub, poslana telemetrija u njega i primljene naredbe iz njega | Uspješno je implementiran IoT Hub i poslana telemetrija u njega ili su primljene naredbe iz njega | Nije bilo moguće implementirati IoT Hub i komunicirati s njim putem IoT uređaja |
| Upravljati aktuatorom pomoću koda bez poslužitelja | Uspješno je implementirana Azure Function za upravljanje uređajem, koju pokreću događaji telemetrije | Uspješno je implementirana Azure Function koju pokreću događaji telemetrije, ali nije bilo moguće upravljati aktuatorom | Nije bilo moguće implementirati Azure Function |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->