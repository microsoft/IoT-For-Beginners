# Mikrofono ir garsiakalbių konfigūravimas – Wio Terminal

Šioje pamokos dalyje prie Wio Terminal prijungsite garsiakalbius. Wio Terminal jau turi įmontuotą mikrofoną, kurį galima naudoti kalbai įrašyti.

## Aparatūra

Wio Terminal jau turi įmontuotą mikrofoną, kurį galima naudoti garsui įrašyti ir kalbai atpažinti.

![Wio Terminal mikrofonas](../../../../../translated_images/lt/wio-mic.3f8c843dbe8ad917.webp)

Norėdami prijungti garsiakalbį, galite naudoti [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Tai išorinė plokštė, kurioje yra 2 MEMS mikrofonai, garsiakalbio jungtis ir ausinių lizdas.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/lt/respeaker.f5d19d1c6b14ab16.webp)

Jums reikės prijungti ausines, garsiakalbį su 3,5 mm kištuku arba garsiakalbį su JST jungtimi, pavyzdžiui, [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Norint prijungti ReSpeaker 2-Mics Pi Hat, reikės 40 sujungiamųjų laidų (dar vadinamų laidais su kištukais abiejuose galuose) .

> 💁 Jei mokate lituoti, galite naudoti [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) ir prijungti ReSpeaker.

Taip pat reikės SD kortelės garsui atsisiųsti ir atkurti. Wio Terminal palaiko tik iki 16 GB talpos SD korteles. Jos turi būti suformatuotos kaip FAT32 arba exFAT.

### Užduotis – prijunkite ReSpeaker Pi Hat

1. Išjungę Wio Terminal, prijunkite ReSpeaker 2-Mics Pi Hat prie Wio Terminal, naudodami sujungiamuosius laidus ir Wio Terminal galinėje pusėje esančius GPIO lizdus:

    Kontaktus reikia sujungti taip:

    ![Kontaktų schema](../../../../../translated_images/lt/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Padėkite ReSpeaker ir Wio Terminal taip, kad GPIO lizdai būtų nukreipti į viršų ir būtų kairėje pusėje.

1. Pradėkite nuo viršutinio kairiojo ReSpeaker GPIO lizdo. Sujunkite viršutinį kairįjį ReSpeaker lizdą su viršutiniu kairiuoju Wio Terminal lizdu sujungiamuoju laidu.

1. Taip sujunkite visus kairėje pusėje esančius GPIO lizdus. Įsitikinkite, kad laidai tvirtai įkišti.

    ![ReSpeaker, kurio kairėje pusėje esantys kontaktai laidais sujungti su kairėje pusėje esančiais Wio Terminal kontaktais](../../../../../translated_images/lt/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker, kurio kairėje pusėje esantys kontaktai laidais sujungti su kairėje pusėje esančiais Wio Terminal kontaktais](../../../../../translated_images/lt/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Jei sujungiamieji laidai sujungti į juosteles, palikite juos kartu – taip bus lengviau įsitikinti, kad visus laidus prijungėte tinkama tvarka.

1. Pakartokite šį veiksmą, naudodami dešinėje pusėje esančius ReSpeaker ir Wio Terminal GPIO lizdus. Šiuos laidus reikia nutiesti aplink jau prijungtus laidus.

    ![ReSpeaker, kurio dešinėje pusėje esantys kontaktai laidais sujungti su dešinėje pusėje esančiais Wio Terminal kontaktais](../../../../../translated_images/lt/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker, kurio dešinėje pusėje esantys kontaktai laidais sujungti su dešinėje pusėje esančiais Wio Terminal kontaktais](../../../../../translated_images/lt/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Jei sujungiamieji laidai sujungti į juosteles, atskirkite juos į dvi juosteles. Vieną nutieskite iš vienos esamų laidų pusės, kitą – iš kitos.

    > 💁 Galite lipnia juosta sutvirtinti kontaktus į vieną bloką, kad jungiant laidus jie neišsitrauktų.
    >
    > ![Lipnia juosta pritvirtinti kontaktai](../../../../../translated_images/lt/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Reikės prijungti garsiakalbį.

    * Jei naudojate garsiakalbį su JST laidu, prijunkite jį prie ReSpeaker JST prievado.

      ![Garsiakalbis, JST laidu prijungtas prie ReSpeaker](../../../../../translated_images/lt/respeaker-jst-speaker.a441d177809df945.webp)

    * Jei naudojate garsiakalbį su 3,5 mm kištuku arba ausines, įkiškite juos į 3,5 mm lizdą.

      ![Garsiakalbis, prie ReSpeaker prijungtas per 3,5 mm lizdą](../../../../../translated_images/lt/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Užduotis – paruoškite SD kortelę

1. Prijunkite SD kortelę prie kompiuterio, o jei jame nėra SD kortelės lizdo, naudokite išorinį skaitytuvą.

1. Suformatuokite SD kortelę kompiuteryje esančiu tinkamu įrankiu ir pasirinkite FAT32 arba exFAT failų sistemą.

1. Įdėkite SD kortelę į Wio Terminal kairėje pusėje, iškart po maitinimo mygtuku, esantį SD kortelės lizdą. Įsitikinkite, kad kortelė įkišta iki galo ir užsifiksavo – gali prireikti plono įrankio arba kitos SD kortelės, kad galėtumėte ją įstumti iki galo.

    ![SD kortelės įdėjimas į lizdą po maitinimo jungikliu](../../../../../translated_images/lt/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Norėdami išimti SD kortelę, šiek tiek ją įstumkite – ji iššoks. Tam reikės plono įrankio, pavyzdžiui, plokščio atsuktuvo arba kitos SD kortelės.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->