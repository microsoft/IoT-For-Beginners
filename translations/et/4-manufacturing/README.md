# Tootmine ja töötlemine – IoT kasutamine toidu töötlemise täiustamiseks

Kui toit jõuab keskusesse või töötlemistehasesse, ei saadeta seda alati lihtsalt supermarketitesse. Sageli läbib toit mitu töötlemisetappi, näiteks sorteeritakse kvaliteedi järgi. Varem tehti seda käsitsi: põllul korjasid korjajad ainult küpseid vilju, seejärel liikusid viljad tehases konveierilindil ja töötajad eemaldasid käsitsi kõik muljutud või riknenud viljad. Olen ise koolivaheaegadel suvetööna maasikaid korjanud ja sorteerinud ning võin kinnitada, et see pole just meeldiv töö.

Nüüdisaegsemates lahendustes kasutatakse sorteerimiseks IoT-d. Mõned kõige varasemad seadmed, näiteks ettevõtte [Weco](https://wecotek.com) sorteerijad, kasutavad saagi kvaliteedi tuvastamiseks optilisi andureid ja praagivad näiteks rohelised tomatid välja. Neid saab kasutada nii põllul kombainides kui ka töötlemistehastes.

Tehisintellekti (AI) ja masinõppe (ML)arenedes muutuvad need masinad üha keerukamaks ning kasutavad masinõppemudeleid, mida on treenitud eristama vilju võõrkehadest, näiteks kividest, mullast või putukatest. Neid mudeleid saab treenida ka viljade kvaliteeti tuvastama: mitte ainult muljutud vilju, vaid ka haigusi või muid saagiprobleeme varases staadiumis.

> 🎓 Mõiste *ML-mudel* tähistab masinõppetarkvara andmestikul treenimise tulemust. Näiteks saab ML-mudelit treenida eristama küpseid ja tooreid tomateid ning seejärel kasutada mudelit uutel piltidel, et kontrollida, kas tomatid on küpsed.

Nendes neljas õppetunnis õpid treenima piltidel põhinevaid tehisintellekti mudeleid viljade kvaliteedi tuvastamiseks, kasutama neid IoT-seadmes ning käivitama neid servseadmes – see tähendab IoT-seadmes, mitte pilves.

> 💁 Nendes õppetundides kasutatakse mõningaid pilveressursse. Kui sa ei läbi kõiki selle projekti õppetunde, siis veendu, et [puhastad oma projekti](../clean-up.md).

## Teemad

1. [Treenige viljade kvaliteedi tuvastajat](./lessons/1-train-fruit-detector/README.md)
1. [Kontrollige viljade kvaliteeti IoT-seadmega](./lessons/2-check-fruit-from-device/README.md)
1. [Käivitage viljade tuvastaja servseadmes](./lessons/3-run-fruit-detector-edge/README.md)
1. [Käivitage viljade kvaliteedi tuvastamine anduri abil](./lessons/4-trigger-fruit-detector/README.md)

## Autorid

Kõik õppetunnid on armastusega kirjutanud [Jen Fox](https://github.com/jenfoxbot) ja [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->