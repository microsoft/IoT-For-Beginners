# Puhastage oma projekt

Pärast iga projekti lõpetamist on hea pilveressursid kustutada.

Iga projekti õppetundides võisite luua mõne järgmistest:

* Ressursirühm
* IoT Hub
* IoT-seadmete registreeringud
* Salvestuskonto
* Functionsi rakendus
* Azure Mapsi konto
* kohandatud nägemise projekt
* Azure Container Registry
* kognitiivteenuste ressurss

Enamik neist ressurssidest ei maksa midagi – need on kas täiesti tasuta või kasutate tasuta paketti. Tasulist paketti nõudvaid teenuseid kasutasite tasuta kasutuspiirides või läheb nende kasutamine maksma vaid mõne sendi.

Kuigi kulud on suhteliselt väikesed, tasub need ressursid pärast kasutamise lõpetamist kustutada. Näiteks saab tasuta paketti kasutades olla ainult üks IoT Hub, nii et teise loomisel peate kasutama tasulist paketti.

Kõik teie teenused loodi ressursirühmadesse, mis teeb nende haldamise lihtsamaks. Saate ressursirühma kustutada ning koos sellega kustutatakse ka kõik selles olevad teenused.

Ressursirühma kustutamiseks käivitage terminalis või käsuviibas järgmine käsk:

```sh
az group delete --name <resource-group-name>
```

Asenda `<resource-group-name>` sind huvitava ressursirühma nimega.

Kuvatakse kinnitusviip:

```output
Are you sure you want to perform this operation? (y/n): 
```

Sisesta `y` ressursirühma kustutamise kinnitamiseks.

Kõigi teenuste kustutamine võtab veidi aega.

> 💁 Lisateavet ressursirühmade kustutamise kohta leiate [Microsoft Docsi Azure Resource Manageri ressursirühmade ja ressursside kustutamise dokumentatsioonist](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->