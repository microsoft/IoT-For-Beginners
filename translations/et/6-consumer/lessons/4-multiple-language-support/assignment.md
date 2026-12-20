# Ehita universaalne tõlkeseade

## Juhised

Universaalne tõlkeseade on seade, mis suudab tõlkida mitme keele vahel, võimaldades eri keeli kõnelevatel inimestel suhelda. Kasuta viimaste õppetundide jooksul õpitut, et ehitada kahe IoT-seadme abil universaalne tõlkeseade.

> Kui sul ei ole kaht seadet, järgi eelmiste õppetundide juhiseid, et seadistada üks IoT-seadmetest virtuaalse IoT-seadmena.

Seadista üks seade kasutama üht keelt ja teine teist keelt. Iga seade peaks vastu võtma kõne, teisendama selle tekstiks, saatma selle IoT Hubi ja Functionsi rakenduse kaudu teisele seadmele, seejärel tõlkima teksti ja esitama tõlgitud kõne.

> 💁 Näpunäide: Kui saadad kõne ühest seadmest teise, saada kaasa ka selle keel, et tõlkimine oleks lihtsam. Võid lasta igal seadmel end esmalt IoT Hubi ja Functionsi rakenduse kaudu registreerida ning edastada toetatava keele, mis salvestatakse Azure Storage’i. Seejärel saad kasutada Functionsi rakendust tõlgete tegemiseks ja tõlgitud teksti IoT-seadmesse saatmiseks.

## Hindamiskriteeriumid

| Kriteeriumid | Suurepärane | Piisav | Vajab parandamist |
| -------- | --------- | -------- | ----------------- |
| Universaalse tõlkeseadme loomine | Suutis ehitada universaalse tõlkeseadme, teisendades ühe seadmega tuvastatud kõne teises keeles kõneks, mida esitab teine seade | Suutis mõned komponendid tööle saada, näiteks kõne salvestamise või tõlkimise, kuid ei suutnud terviklahendust valmis ehitada | Ei suutnud universaalse tõlkeseadme ühtegi toimivat osa ehitada |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->