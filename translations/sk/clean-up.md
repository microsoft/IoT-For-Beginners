# Vyčistenie projektu

Po dokončení každého projektu je vhodné odstrániť cloudové zdroje.

V lekciách k jednotlivým projektom ste mohli vytvoriť niektoré z nasledujúcich zdrojov:

* Skupinu zdrojov
* Centrum IoT
* Registrácie zariadení IoT
* Účet úložiska
* Aplikáciu Functions
* Účet Azure Maps
* Projekt Custom Vision
* Register kontajnerov Azure
* Prostriedok kognitívnych služieb

Väčšina týchto zdrojov nebude nič stáť – buď sú úplne bezplatné, alebo využívate bezplatnú úroveň. Pri službách, ktoré vyžadujú platenú úroveň, ste ich používali v rozsahu zahrnutom v bezplatnom limite, prípadne vás budú stáť len niekoľko centov.

Aj napriek pomerne nízkym nákladom sa oplatí tieto zdroje po dokončení práce odstrániť. Napríklad v rámci bezplatnej úrovne môžete mať iba jedno centrum IoT, takže ak chcete vytvoriť ďalšie, budete musieť použiť platenú úroveň.

Všetky služby ste vytvorili v skupinách zdrojov, čo uľahčuje ich správu. Skupinu zdrojov môžete odstrániť a spolu s ňou sa odstránia aj všetky služby v nej.

Ak chcete odstrániť skupinu zdrojov, spustite v termináli alebo príkazovom riadku nasledujúci príkaz:

```sh
az group delete --name <resource-group-name>
```

Nahraďte `<resource-group-name>` názvom skupiny zdrojov, ktorú chcete odstrániť.

Zobrazí sa potvrdenie:

```output
Are you sure you want to perform this operation? (y/n): 
```

Zadajte `y` na potvrdenie a odstránenie skupiny zdrojov.

Odstránenie všetkých služieb chvíľu potrvá.

> 💁 Ďalšie informácie o odstraňovaní skupín zdrojov nájdete v dokumentácii [Odstraňovanie skupín zdrojov a zdrojov v Azure Resource Manageri na lokalite Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->