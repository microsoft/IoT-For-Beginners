# Izradite univerzalni prevoditelj

## Upute

Univerzalni prevoditelj uređaj je koji može prevoditi između više jezika i tako omogućiti ljudima koji govore različite jezike da međusobno komuniciraju. Iskoristite ono što ste naučili u prethodnih nekoliko lekcija kako biste izradili univerzalni prevoditelj s pomoću 2 IoT uređaja.

> Ako nemate 2 uređaja, slijedite korake iz prethodnih nekoliko lekcija kako biste postavili virtualni IoT uređaj koji će služiti kao jedan od IoT uređaja.

Trebali biste konfigurirati jedan uređaj za jedan jezik, a drugi za drugi jezik. Svaki uređaj trebao bi primati govor, pretvarati ga u tekst, slati tekst drugom uređaju putem IoT Huba i aplikacije Functions, zatim ga prevoditi i reproducirati prevedeni govor.

> 💁 Savjet: Kad šaljete govor s jednog uređaja na drugi, pošaljite i podatak na kojem je jeziku kako bi ga bilo lakše prevesti. Možete čak najprije registrirati svaki uređaj putem IoT Huba i aplikacije Functions te proslijediti jezik koji podržava kako bi se pohranio u Azure Storage. Zatim možete upotrijebiti aplikaciju Functions za prevođenje i slanje prevedenog teksta IoT uređaju.

## Kriteriji ocjenjivanja

| Kriteriji | Izvrsno | Zadovoljavajuće | Potrebno poboljšati |
| -------- | --------- | -------- | ----------------- |
| Izraditi univerzalni prevoditelj | Uspješno je izradio univerzalni prevoditelj koji govor prepoznat na jednom uređaju pretvara u govor koji drugi uređaj reproducira na drugom jeziku | Uspio je osposobiti neke dijelove, kao što su snimanje govora ili prevođenje, ali nije uspio izraditi cjelovito rješenje | Nije uspio izraditi nijedan dio funkcionalnog univerzalnog prevoditelja |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->