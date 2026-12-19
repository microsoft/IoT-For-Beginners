# Käivita äärel muid teenuseid

## Juhised

Äärel ei saa käitada ainult pildiklassifikaatoreid – IoT Edge’i seadmesse saab juurutada kõike, mida saab konteinerisse pakendada. Serverita koodi, mis töötab Azure Functionsina, näiteks varasemates õppetundides loodud päästikuid, saab käitada konteinerites ja seega ka IoT Edge’is.

Vali üks varasematest õppetundidest ja proovi käitada Azure Functionsi rakendust IoT Edge’i konteineris. Juhendi selle kohta, kuidas seda teha mõne teise Functions Appi projektiga, leiad [Õpetus: Azure Functionsi juurutamine IoT Edge’i moodulitena Microsofti dokumentatsioonis](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## Hindamiskriteeriumid

| Kriteeriumid | Suurepärane | Piisav | Vajab täiustamist |
| -------- | --------- | -------- | ----------------- |
| Azure Functionsi rakenduse juurutamine IoT Edge’i | Azure Functionsi rakendus õnnestus IoT Edge’i juurutada ja kasutada seda koos IoT-seadmega, et käivitada IoT-andmete põhjal päästik | Functionsi rakendus õnnestus IoT Edge’i juurutada, kuid päästikut ei õnnestunud käivitada | Functionsi rakendust ei õnnestunud IoT Edge’i juurutada |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->