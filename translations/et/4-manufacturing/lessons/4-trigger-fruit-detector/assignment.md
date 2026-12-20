# Ehita puuviljade kvaliteedi tuvastaja

## Juhised

Ehita puuviljade kvaliteedi tuvastaja!

Kasuta kõike, mida oled seni õppinud, ja ehita puuviljade kvaliteedi tuvastaja prototüüp. Käivita pildi klassifitseerimine läheduse põhjal, kasutades servaseadmes töötavat tehisintellekti mudelit, salvesta klassifitseerimise tulemused salvestusruumi ning juhi LED-i puuvilja küpsuse põhjal.

Selle peaksid saama kokku panna koodi abil, mille oled kõigis senistes õppetundides kirjutanud.

## Hindamiskriteeriumid

| Kriteeriumid | Suurepärane | Piisav | Vajab parandamist |
| -------- | --------- | -------- | ----------------- |
| Seadista kõik teenused | Seadis sisse IoT Hubi, Azure Functionsi rakenduse ja Azure Storage'i | Seadis sisse IoT Hubi, kuid mitte Azure Functionsi rakendust ega Azure Storage'i | Ei suutnud seadistada ühtegi interneti IoT-teenust |
| Jälgi lähedust ja saada andmed IoT Hubi, kui objekt on etteantud kaugusest lähemal, ning käivita kaamera käsu abil | Suutis mõõta kaugust ja saata IoT Hubi sõnumi, kui objekt oli piisavalt lähedal, ning saata käsu kaamera käivitamiseks | Suutis lähedust mõõta ja andmed IoT Hubi saata, kuid ei suutnud kaamerale käsku saata | Ei suutnud kaugust mõõta ega IoT Hubi sõnumit saata või käsku käivitada  |
| Jäädvusta pilt, klassifitseeri see ja saada tulemused IoT Hubi | Suutis pildi jäädvustada, selle servaseadme abil klassifitseerida ja tulemused IoT Hubi saata | Suutis pildi klassifitseerida, kuid mitte servaseadme abil, või ei suutnud tulemusi IoT Hubi saata | Ei suutnud pilti klassifitseerida |
| Lülita LED seadmele saadetud käsu abil sisse või välja vastavalt klassifitseerimise tulemustele | Suutis LED-i käsu abil sisse lülitada, kui puuvili oli toores | Suutis käsu seadmele saata, kuid ei suutnud LED-i juhtida | Ei suutnud LED-i juhtimiseks käsku saata |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->