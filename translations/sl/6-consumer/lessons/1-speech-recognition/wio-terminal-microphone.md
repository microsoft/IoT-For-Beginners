# Nastavite mikrofon in zvočnike – Wio Terminal

V tem delu lekcije boste Wio Terminalu dodali mikrofon in zvočnike. Wio Terminal že ima vgrajen mikrofon, ki ga lahko uporabite za zajem govora.

## Strojna oprema

Wio Terminal že ima vgrajen mikrofon, ki ga lahko uporabite za zajem zvoka za prepoznavanje govora.

![Mikrofon na napravi Wio Terminal](../../../../../translated_images/sl/wio-mic.3f8c843dbe8ad917.webp)

Če želite dodati zvočnik, lahko uporabite [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). To je zunanja plošča, ki vsebuje 2 mikrofona MEMS ter priključek za zvočnik in vtičnico za slušalke.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/sl/respeaker.f5d19d1c6b14ab16.webp)

Dodati boste morali slušalke, zvočnik s 3,5-milimetrskim priključkom ali zvočnik s priključkom JST, kot je [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Za priključitev ReSpeaker 2-Mics Pi Hat boste potrebovali 40 mostičnih kablov z zatiči na obeh koncih (imenovanih tudi moški-moški) .

> 💁 Če znate spajkati, lahko uporabite [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) za priključitev ReSpeaker.

Za prenos in predvajanje zvoka boste potrebovali tudi kartico SD. Wio Terminal podpira samo kartice SD do velikosti 16 GB, ki morajo biti formatirane kot FAT32 ali exFAT.

### Naloga – priključite ReSpeaker Pi Hat

1. Ko je Wio Terminal izklopljen, povežite ReSpeaker 2-Mics Pi Hat z napravo Wio Terminal z mostičnimi kabli in GPIO-vtičnicami na zadnji strani naprave Wio Terminal:

    Zatiči morajo biti povezani tako:

    ![Shema zatičev](../../../../../translated_images/sl/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Namestite ReSpeaker in Wio Terminal tako, da sta GPIO-vtičnici obrnjeni navzgor in na levi strani.

1. Začnite pri vtičnici zgoraj levo na GPIO-vtičnici ReSpeaker. Z mostičnim kablom z zatiči na obeh koncih povežite vtičnico zgoraj levo na ReSpeakerju z vtičnico zgoraj levo na napravi Wio Terminal.

1. To ponovite vzdolž celotne GPIO-vtičnice na levi strani. Prepričajte se, da so zatiči trdno vstavljeni.

    ![ReSpeaker z levimi zatiči, povezanimi z levimi zatiči naprave Wio Terminal](../../../../../translated_images/sl/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker z levimi zatiči, povezanimi z levimi zatiči naprave Wio Terminal](../../../../../translated_images/sl/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Če so vaši mostični kabli povezani v snope, jih pustite skupaj – tako boste lažje preverili, ali ste vse kable povezali v pravilnem vrstnem redu.

1. Postopek ponovite z desnimi GPIO-vtičnicami na ReSpeakerju in napravi Wio Terminal. Ti kabli morajo potekati okoli kablov, ki so že nameščeni.

    ![ReSpeaker z desnimi zatiči, povezanimi z desnimi zatiči naprave Wio Terminal](../../../../../translated_images/sl/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker z desnimi zatiči, povezanimi z desnimi zatiči naprave Wio Terminal](../../../../../translated_images/sl/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Če so vaši mostični kabli povezani v snope, jih razdelite na dva snopa. Vsakega napeljite po eni strani obstoječih kablov.

    > 💁 Z lepilnim trakom lahko zatiče pritrdite v blok, da preprečite, da bi kateri izmed njih med povezovanjem izpadel.
    >
    > ![Zatiči, pritrjeni z lepilnim trakom](../../../../../translated_images/sl/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Dodati boste morali zvočnik.

    * Če uporabljate zvočnik s kablom JST, ga priključite v vrata JST na ReSpeakerju.

      ![Zvočnik, priključen na ReSpeaker s kablom JST](../../../../../translated_images/sl/respeaker-jst-speaker.a441d177809df945.webp)

    * Če uporabljate zvočnik s 3,5-milimetrskim vtičem ali slušalke, jih vstavite v 3,5-milimetrsko vtičnico.

      ![Zvočnik, priključen na ReSpeaker prek 3,5-milimetrske vtičnice](../../../../../translated_images/sl/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Naloga – nastavite kartico SD

1. Kartico SD povežite z računalnikom; če računalnik nima reže za kartico SD, uporabite zunanji čitalnik.

1. Kartico SD formatirajte z ustreznim orodjem v računalniku in uporabite datotečni sistem FAT32 ali exFAT.

1. Vstavite kartico SD v režo za kartico SD na levi strani naprave Wio Terminal, tik pod gumbom za vklop. Prepričajte se, da je kartica vstavljena do konca in se zaskoči – morda boste za potiskanje do konca potrebovali tanek pripomoček ali drugo kartico SD.

    ![Vstavljanje kartice SD v režo pod stikalom za vklop](../../../../../translated_images/sl/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Če želite izvrniti kartico SD, jo morate rahlo potisniti navznoter, nato pa bo izskočila. Za to boste potrebovali tanek pripomoček, na primer ploščati izvijač ali drugo kartico SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->