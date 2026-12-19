# Izradite učinkovitiji ciklus navodnjavanja

## Upute

U ovoj ste lekciji naučili kako upravljati relejem pomoću podataka senzora, a taj relej može upravljati pumpom u sustavu za navodnjavanje. Za određenu količinu tla, rad pumpe tijekom fiksnog vremena uvijek bi trebao jednako utjecati na vlažnost tla. To znači da možete utvrditi koliko sekundi navodnjavanja odgovara određenom smanjenju očitanja vlažnosti tla. Pomoću tih podataka možete izraditi sustav za navodnjavanje kojim se upravlja preciznije.

U ovom ćete zadatku izračunati koliko dugo pumpa treba raditi da bi se vlažnost tla povećala za određenu vrijednost.

> ⚠️ Ako upotrebljavate virtualni IoT hardver, možete proći kroz ovaj postupak, ali rezultate simulirajte tako da ručno povećavate očitanje vlažnosti tla za fiksnu vrijednost za svaku sekundu rada releja.

1. Započnite sa suhim tlom. Izmjerite vlažnost tla.

1. Dodajte fiksnu količinu vode, tako da pumpu uključite na 1 sekundu ili ulijete fiksnu količinu vode.

    > Pumpa bi uvijek trebala raditi stalnom brzinom, pa bi svake sekunde rada trebala isporučiti jednaku količinu vode.

1. Pričekajte da se razina vlažnosti tla ustali pa je očitajte.

1. Ponovite postupak nekoliko puta i izradite tablicu rezultata. Primjer takve tablice prikazan je u nastavku.

    | Ukupno vrijeme rada pumpe | Vlažnost tla | Smanjenje |
    | --- | --: | -: |
    | Suho | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Izračunajte prosječno povećanje vlažnosti tla po sekundi zalijevanja. U gornjem primjeru očitanje se za svaku sekundu zalijevanja smanjuje u prosjeku za 20,3.

1. Upotrijebite te podatke za poboljšanje učinkovitosti koda poslužitelja tako da pumpa radi potrebno vrijeme kako bi se vlažnost tla podigla na željenu razinu.

## Kriteriji ocjenjivanja

| Kriteriji | Izvrsno | Zadovoljavajuće | Potrebno poboljšati |
| -------- | --------- | -------- | ----------------- |
| Prikupljanje podataka o vlažnosti tla | Može prikupiti više očitanja nakon dodavanja fiksnih količina vode | Može prikupiti neka očitanja uz fiksne količine vode | Može prikupiti samo jedno ili dva očitanja ili ne može upotrebljavati fiksne količine vode |
| Kalibracija koda poslužitelja | Može izračunati prosječno smanjenje očitanja vlažnosti tla i ažurirati kod poslužitelja tako da ga upotrebljava | Može izračunati prosječno smanjenje, ali ne može ažurirati kod poslužitelja, ili ne može točno izračunati prosjek, ali tom vrijednošću može ispravno ažurirati kod poslužitelja | Ne može izračunati prosjek ni ažurirati kod poslužitelja |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->