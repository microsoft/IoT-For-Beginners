# Curățați-vă proiectul

După ce finalizați fiecare proiect, este recomandat să ștergeți resursele din cloud.

În lecțiile pentru fiecare proiect, este posibil să fi creat unele dintre următoarele resurse:

* Un grup de resurse
* Un hub IoT
* Înregistrări de dispozitive IoT
* Un cont de stocare
* O aplicație Functions
* Un cont Azure Maps
* Un proiect Custom Vision
* Un registru Azure Container Registry
* O resursă Cognitive Services

Majoritatea acestor resurse nu vor costa nimic — fie sunt complet gratuite, fie folosiți un nivel gratuit. Pentru serviciile care necesită un nivel cu plată, le-ați folosit la un nivel inclus în limita gratuită sau acestea vor costa doar câțiva cenți.

Chiar dacă aceste costuri sunt relativ mici, merită să ștergeți resursele după ce ați terminat. De exemplu, puteți avea un singur hub IoT care folosește nivelul gratuit, așa că, dacă doriți să creați altul, va trebui să folosiți un nivel cu plată.

Toate serviciile au fost create în grupuri de resurse, ceea ce le face mai ușor de gestionat. Puteți șterge grupul de resurse, iar toate serviciile din acel grup vor fi șterse odată cu acesta.

Pentru a șterge grupul de resurse, rulați următoarea comandă în terminal sau în linia de comandă:

```sh
az group delete --name <resource-group-name>
```

Înlocuiți `<resource-group-name>` cu numele grupului de resurse care vă interesează.

Va apărea o solicitare de confirmare:

```output
Are you sure you want to perform this operation? (y/n): 
```

Introduceți `y` pentru a confirma și a șterge grupul de resurse.

Ștergerea tuturor serviciilor va dura puțin.

> 💁 Puteți citi mai multe despre ștergerea grupurilor de resurse în [documentația Azure Resource Manager despre ștergerea grupurilor de resurse și a resurselor, pe Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->