# Očistite svoj projekt

Nakon što dovršite svaki projekt, dobro je izbrisati resurse u oblaku.

U lekcijama za svaki projekt možda ste izradili nešto od sljedećeg:

* Grupu resursa
* IoT Hub
* Registracije IoT uređaja
* Račun za pohranu
* Aplikaciju Functions
* Račun za Azure Maps
* Projekt prilagođenog vida
* Azure Container Registry
* Resurs kognitivnih usluga

Većina tih resursa neće vas ništa stajati – ili su potpuno besplatni ili koristite besplatni paket. Za usluge koje zahtijevaju plaćeni paket koristili ste ih u opsegu koji je uključen u besplatnu kvotu ili će vas stajati samo nekoliko centi.

Unatoč razmjerno niskim troškovima, isplati se izbrisati te resurse kad završite. Primjerice, u besplatnom paketu možete imati samo jedan IoT Hub, pa ćete, ako želite izraditi još jedan, morati koristiti plaćeni paket.

Sve su vaše usluge izrađene unutar grupa resursa, što olakšava upravljanje. Možete izbrisati grupu resursa, a time će se izbrisati i sve usluge u toj grupi resursa.

Da biste izbrisali grupu resursa, pokrenite sljedeću naredbu u terminalu ili naredbenom retku:

```sh
az group delete --name <resource-group-name>
```

Zamijenite `<resource-group-name>` nazivom grupe resursa koju želite.

Pojavit će se upit za potvrdu:

```output
Are you sure you want to perform this operation? (y/n): 
```

Unesite `y` za potvrdu i brisanje grupe resursa.

Brisanje svih usluga potrajat će neko vrijeme.

> 💁 Više o brisanju grupa resursa možete pročitati u [dokumentaciji o brisanju grupa resursa i resursa u Azure Resource Manageru na Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->