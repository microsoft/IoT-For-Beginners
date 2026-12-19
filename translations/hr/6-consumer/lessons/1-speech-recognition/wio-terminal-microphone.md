# Konfiguriranje mikrofona i zvučnika – Wio Terminal

U ovom ćete dijelu lekcije dodati zvučnik svojem uređaju Wio Terminal. Wio Terminal već ima ugrađen mikrofon koji se može upotrijebiti za snimanje govora.

## Hardver

Wio Terminal već ima ugrađen mikrofon koji se može upotrijebiti za snimanje zvuka radi prepoznavanja govora.

![Mikrofon na uređaju Wio Terminal](../../../../../translated_images/hr/wio-mic.3f8c843dbe8ad917.webp)

Da biste dodali zvučnik, možete upotrijebiti [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). To je vanjska pločica koja sadrži 2 MEMS mikrofona te priključak za zvučnik i utičnicu za slušalice.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/hr/respeaker.f5d19d1c6b14ab16.webp)

Trebat će vam slušalice, zvučnik s priključkom od 3,5 mm ili zvučnik s JST priključkom, kao što je [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Za povezivanje pločice ReSpeaker 2-Mics Pi Hat trebat će vam 40 spojnih žica (koje se nazivaju i muško-muške) .

> 💁 Ako se snalazite s lemljenjem, možete upotrijebiti [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) za povezivanje pločice ReSpeaker.

Trebat će vam i SD kartica za preuzimanje i reprodukciju zvuka. Wio Terminal podržava SD kartice veličine do 16 GB, a one moraju biti formatirane kao FAT32 ili exFAT.

### Zadatak – povezivanje pločice ReSpeaker Pi Hat

1. Dok je Wio Terminal isključen, povežite pločicu ReSpeaker 2-Mics Pi Hat s uređajem Wio Terminal pomoću spojnih žica i GPIO utičnica na stražnjoj strani uređaja Wio Terminal:

    Pinove treba povezati na sljedeći način:

    ![Dijagram rasporeda pinova](../../../../../translated_images/hr/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Postavite pločicu ReSpeaker i uređaj Wio Terminal tako da su GPIO utičnice okrenute prema gore, a nalaze se na lijevoj strani.

1. Počnite od gornje lijeve utičnice GPIO utičnica na pločici ReSpeaker. Spojite gornju lijevu utičnicu pločice ReSpeaker s gornjom lijevom utičnicom uređaja Wio Terminal spojnom žicom.

1. Tako nastavite niz GPIO utičnice s lijeve strane. Provjerite jesu li pinovi čvrsto utaknuti.

    ![Pločica ReSpeaker s lijevim pinovima povezanima s lijevim pinovima uređaja Wio Terminal](../../../../../translated_images/hr/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Pločica ReSpeaker s lijevim pinovima povezanima s lijevim pinovima uređaja Wio Terminal](../../../../../translated_images/hr/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Ako su vaše spojne žice povezane u trake, ostavite ih zajedno – tako ćete lakše provjeriti jeste li sve žice povezali pravilnim redoslijedom.

1. Ponovite postupak koristeći desne GPIO utičnice na pločici ReSpeaker i uređaju Wio Terminal. Te žice trebaju ići oko već postavljenih žica.

    ![Pločica ReSpeaker s desnim pinovima povezanima s desnim pinovima uređaja Wio Terminal](../../../../../translated_images/hr/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Pločica ReSpeaker s desnim pinovima povezanima s desnim pinovima uređaja Wio Terminal](../../../../../translated_images/hr/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Ako su vaše spojne žice povezane u trake, razdvojite ih u dvije trake. Provucite po jednu sa svake strane postojećih žica.

    > 💁 Možete upotrijebiti ljepljivu traku da pričvrstite pinove u blok i spriječite njihovo ispadanje dok ih sve povezujete.
    >
    > ![Pinovi pričvršćeni trakom](../../../../../translated_images/hr/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Trebat ćete dodati zvučnik.

    * Ako upotrebljavate zvučnik s JST kabelom, priključite ga u JST priključak na pločici ReSpeaker.

      ![Zvučnik povezan s pločicom ReSpeaker pomoću JST kabela](../../../../../translated_images/hr/respeaker-jst-speaker.a441d177809df945.webp)

    * Ako upotrebljavate zvučnik s priključkom od 3,5 mm ili slušalice, priključite ih u utičnicu od 3,5 mm.

      ![Zvučnik povezan s pločicom ReSpeaker putem utičnice od 3,5 mm](../../../../../translated_images/hr/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Zadatak – priprema SD kartice

1. Povežite SD karticu s računalom, koristeći vanjski čitač ako računalo nema utor za SD karticu.

1. Formatirajte SD karticu odgovarajućim alatom na računalu i pritom odaberite datotečni sustav FAT32 ili exFAT.

1. Umetnite SD karticu u utor za SD karticu na lijevoj strani uređaja Wio Terminal, odmah ispod gumba za uključivanje. Gurnite karticu do kraja dok ne klikne – možda će vam trebati tanak alat ili druga SD kartica da biste je gurnuli do kraja.

    ![Umetanje SD kartice u utor ispod prekidača za uključivanje](../../../../../translated_images/hr/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Da biste izbacili SD karticu, lagano je pritisnite prema unutra i ona će iskočiti. Za to će vam trebati tanak alat, primjerice ravni odvijač ili druga SD kartica.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->