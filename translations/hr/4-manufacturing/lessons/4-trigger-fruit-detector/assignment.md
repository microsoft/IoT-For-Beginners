# Izradite detektor kvalitete voća

## Upute

Izradite detektor kvalitete voća!

Iskoristite sve što ste dosad naučili i izradite prototip detektora kvalitete voća. Pokrenite klasifikaciju slika na temelju blizine pomoću AI modela koji se izvodi na rubnom uređaju, pohranite rezultate klasifikacije i upravljajte LED-icom ovisno o zrelosti voća.

Sve biste to trebali moći sastaviti pomoću koda koji ste dosad napisali u svim lekcijama.

## Kriteriji ocjenjivanja

| Kriteriji | Izvrsno | Zadovoljavajuće | Potrebno poboljšati |
| -------- | --------- | -------- | ----------------- |
| Konfigurirati sve usluge | Uspješno postavljanje IoT Huba, aplikacije Azure Functions i servisa Azure Storage | Uspješno postavljanje IoT Huba, ali ne i aplikacije Azure Functions ili servisa Azure Storage | Nije uspjelo postavljanje nijedne internetske IoT usluge |
| Nadzirati blizinu i slati podatke u IoT Hub ako je objekt bliže od unaprijed određene udaljenosti te naredbom pokrenuti kameru | Uspješno mjerenje udaljenosti i slanje poruke u IoT Hub kad je objekt dovoljno blizu te slanje naredbe za pokretanje kamere | Uspješno mjerenje blizine i slanje podataka u IoT Hub, ali ne i slanje naredbe kameri | Nije uspjelo mjerenje udaljenosti i slanje poruke u IoT Hub ni pokretanje naredbe  |
| Snimiti sliku, klasificirati je i poslati rezultate u IoT Hub | Uspješno snimanje slike, njezina klasifikacija pomoću rubnog uređaja i slanje rezultata u IoT Hub | Uspješna klasifikacija slike, ali ne pomoću rubnog uređaja, ili neuspješno slanje rezultata u IoT Hub | Nije uspjelo klasificiranje slike |
| Uključiti ili isključiti LED-icu ovisno o rezultatima klasifikacije, pomoću naredbe poslane uređaju | Uspješno uključivanje LED-ice naredbom ako voće nije bilo zrelo | Uspješno slanje naredbe uređaju, ali ne i upravljanje LED-icom | Nije uspjelo slanje naredbe za upravljanje LED-icom |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->