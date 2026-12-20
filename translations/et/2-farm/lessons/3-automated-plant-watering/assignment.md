# Tõhusama kastmistsükli koostamine

## Juhised

Selles õppetunnis käsitleti relee juhtimist anduriandmete abil ning seda, kuidas relee saab omakorda juhtida niisutussüsteemi pumpa. Kindla mullakoguse puhul peaks pumba kindla aja jooksul töötamine mullaniiskusele alati sama mõju avaldama. See tähendab, et saate hinnata, mitu sekundit kastmist vastab mullaniiskuse näidu teatud langusele. Nende andmete abil saate luua paremini juhitud kastmissüsteemi.

Selle ülesande puhul arvutate, kui kaua peaks pump töötama, et mullaniiskus tõuseks kindla võrra.

> ⚠️ Kui kasutate virtuaalset IoT-riistvara, saate selle protsessi läbi teha, kuid tulemuste simuleerimiseks suurendage mullaniiskuse näitu käsitsi kindla väärtuse võrra iga sekundi kohta, mil relee on sisse lülitatud.

1. Alustage kuivast mullast. Mõõtke mullaniiskust.

1. Lisage kindel kogus vett, käitades pumpa 1 sekundi või valades sisse kindla koguse vett.

    > Pump peaks alati töötama ühtlase kiirusega, nii et iga sekundi jooksul peaks see andma sama koguse vett.

1. Oodake, kuni mullaniiskuse tase stabiliseerub, ja tehke näit.

1. Korrake seda mitu korda ja koostage tulemustest tabel. Selle tabeli näide on toodud allpool.

    | Pumba kogu tööaeg | Mullaniiskus | Langus |
    | --- | --: | -: |
    | Kuiv | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Arvutage mullaniiskuse keskmine suurenemine iga kastmise sekundi kohta. Ülaltoodud näites väheneb näit iga kastmisvee sekundi kohta keskmiselt 20,3 võrra.

1. Kasutage neid andmeid serverikoodi tõhusamaks muutmiseks, käitades pumpa vajaliku aja, et mullaniiskus saavutaks soovitud taseme.

## Hindamisrubriik

| Kriteeriumid | Suurepärane | Piisav | Vajab parandamist |
| -------- | --------- | -------- | ----------------- |
| Mullaniiskuse andmete kogumine | Suudab pärast kindla koguse vee lisamist koguda mitu näitu | Suudab kindlate veekoguste lisamisel koguda mõningaid näite | Suudab koguda ainult ühe või kaks näitu või ei suuda kasutada kindlaid veekoguseid |
| Serverikoodi kalibreerimine | Suudab arvutada mullaniiskuse näidu keskmise languse ja ajakohastada serverikoodi selle kasutamiseks | Suudab arvutada keskmise languse, kuid ei suuda serverikoodi ajakohastada, või ei suuda keskmist õigesti arvutada, kuid kasutab seda väärtust serverikoodi õigeks ajakohastamiseks | Ei suuda keskmist arvutada ega serverikoodi ajakohastada |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->