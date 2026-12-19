# Počistite projekt

Ko končate posamezen projekt, je dobro izbrisati vire v oblaku.

V lekcijah za posamezne projekte ste morda ustvarili nekaj od naslednjega:

* Skupina virov
* IoT Hub
* Registracije naprav IoT
* Račun za shranjevanje
* Aplikacija Functions
* Račun Azure Maps
* Projekt Custom Vision
* Azure Container Registry
* Vir storitev Cognitive Services

Večina teh virov ne bo povzročila stroškov – bodisi so popolnoma brezplačni bodisi uporabljate brezplačno raven. Pri storitvah, za katere je potrebna plačljiva raven, ste jih uporabljali v obsegu, ki je zajet v brezplačni količini, ali pa bodo stale le nekaj centov.

Kljub razmeroma nizkim stroškom je te vire vredno izbrisati, ko jih ne potrebujete več. Na primer, v brezplačni ravni lahko uporabljate samo en IoT Hub, zato boste morali za ustvarjanje drugega uporabiti plačljivo raven.

Vse vaše storitve so bile ustvarjene znotraj skupin virov, kar olajša njihovo upravljanje. Skupino virov lahko izbrišete, s tem pa bodo izbrisane tudi vse storitve v njej.

Če želite izbrisati skupino virov, v terminalu ali ukaznem pozivu zaženite naslednji ukaz:

```sh
az group delete --name <resource-group-name>
```

Zamenjajte `<resource-group-name>` z imenom skupine virov, ki vas zanima.

Prikazalo se bo potrditveno sporočilo:

```output
Are you sure you want to perform this operation? (y/n): 
```

Vnesite `y` za potrditev in izbris skupine virov.

Brisanje vseh storitev bo trajalo nekaj časa.

> 💁 Več o brisanju skupin virov lahko preberete v [dokumentaciji o brisanju skupin virov in virov v storitvi Azure Resource Manager na spletnem mestu Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->