# Sukurkite universalų vertėją

## Instrukcijos

Universalus vertėjas – tai įrenginys, galintis versti iš vienos kalbos į kitą, kad skirtingomis kalbomis kalbantys žmonės galėtų bendrauti. Pasinaudokite tuo, ką išmokote per kelias ankstesnes pamokas, ir sukurkite universalų vertėją naudodami 2 IoT įrenginius.

> Jei neturite 2 įrenginių, atlikite kelių ankstesnių pamokų veiksmus ir nustatykite virtualų IoT įrenginį, kurį naudosite kaip vieną iš IoT įrenginių.

Vieną įrenginį sukonfigūruokite vienai kalbai, o kitą – kitai. Kiekvienas įrenginys turėtų priimti kalbą, paversti ją tekstu, siųsti tekstą į kitą įrenginį per IoT Hub ir Functions programėlę, tada išversti tekstą ir atkurti išverstą kalbą.

> 💁 Patarimas: siųsdami kalbą iš vieno įrenginio į kitą, taip pat nurodykite, kokia kalba ji yra, kad būtų lengviau ją išversti. Galite netgi pirmiausia užregistruoti kiekvieną įrenginį naudodami IoT Hub ir Functions programėlę, perduodami palaikomą kalbą, kurią reikėtų išsaugoti Azure Storage. Tada vertimui galėtumėte naudoti Functions programėlę ir išverstą tekstą siųsti į IoT įrenginį.

## Vertinimo kriterijai

| Kriterijai | Puikiai | Pakankamai gerai | Reikia tobulinti |
| -------- | --------- | -------- | ----------------- |
| Sukurti universalų vertėją | Pavyko sukurti universalų vertėją, kuris vieno įrenginio aptiktą kalbą paverčia kita kalba, atkuriama kitu įrenginiu | Pavyko įgyvendinti kai kurias dalis, pavyzdžiui, įrašyti kalbą arba ją išversti, tačiau nepavyko sukurti viso sprendimo nuo pradžios iki galo | Nepavyko sukurti nė vienos veikiančio universalaus vertėjo dalies |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->