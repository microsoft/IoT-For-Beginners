# Nastavenie mikrofónu a reproduktorov – Wio Terminal

V tejto časti lekcie pridáte do svojho Wio Terminalu reproduktory. Wio Terminal už má vstavaný mikrofón, ktorý možno použiť na zachytávanie reči.

## Hardvér

Wio Terminal už má vstavaný mikrofón, ktorý možno použiť na zachytávanie zvuku na rozpoznávanie reči.

![Mikrofón vo Wio Terminali](../../../../../translated_images/sk/wio-mic.3f8c843dbe8ad917.webp)

Ak chcete pridať reproduktor, môžete použiť dosku [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Ide o externú dosku, ktorá obsahuje 2 mikrofóny MEMS, ako aj konektor na reproduktor a konektor na slúchadlá.

![Doska ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/sk/respeaker.f5d19d1c6b14ab16.webp)

Budete potrebovať buď slúchadlá, reproduktor s 3,5 mm konektorom alebo reproduktor s konektorom JST, napríklad [Mono Enclosed Speaker – 2 W, 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Na pripojenie dosky ReSpeaker 2-Mics Pi Hat budete potrebovať 40 prepojovacích káblov (označovaných aj ako káble samec-samec) .

> 💁 Ak viete spájkovať, môžete použiť dosku [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) na pripojenie dosky ReSpeaker.

Na stiahnutie a prehrávanie zvuku budete potrebovať aj kartu SD. Wio Terminal podporuje iba karty SD s kapacitou do 16 GB, ktoré musia byť naformátované na FAT32 alebo exFAT.

### Úloha – pripojenie dosky ReSpeaker Pi Hat

1. Keď je Wio Terminal vypnutý, pripojte dosku ReSpeaker 2-Mics Pi Hat k Wio Terminalu pomocou prepojovacích káblov a konektorov GPIO na zadnej strane Wio Terminalu:

    Kolíky musia byť pripojené takto:

    ![Schéma zapojenia kolíkov](../../../../../translated_images/sk/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Umiestnite dosku ReSpeaker a Wio Terminal tak, aby konektory GPIO smerovali nahor a boli na ľavej strane.

1. Začnite pri konektore vľavo hore na konektore GPIO dosky ReSpeaker. Pripojte prepojovací kábel z konektora vľavo hore na doske ReSpeaker ku konektoru vľavo hore na Wio Terminali.

1. Rovnakým spôsobom pokračujte až na koniec konektorov GPIO na ľavej strane. Skontrolujte, či sú kolíky pevne zasunuté.

    ![Doska ReSpeaker s kolíkmi na ľavej strane prepojenými s kolíkmi na ľavej strane Wio Terminalu](../../../../../translated_images/sk/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Doska ReSpeaker s kolíkmi na ľavej strane prepojenými s kolíkmi na ľavej strane Wio Terminalu](../../../../../translated_images/sk/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Ak sú vaše prepojovacie káble spojené do pásov, nechajte ich pokope – ľahšie tak skontrolujete, či ste všetky káble pripojili v správnom poradí.

1. Rovnaký postup zopakujte s konektormi GPIO na pravej strane dosky ReSpeaker a Wio Terminalu. Tieto káble musia viesť okolo už zapojených káblov.

    ![Doska ReSpeaker s kolíkmi na pravej strane prepojenými s kolíkmi na pravej strane Wio Terminalu](../../../../../translated_images/sk/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Doska ReSpeaker s kolíkmi na pravej strane prepojenými s kolíkmi na pravej strane Wio Terminalu](../../../../../translated_images/sk/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Ak sú vaše prepojovacie káble spojené do pásov, rozdeľte ich na dva pásy. Každý veďte po jednej strane už zapojených káblov.

    > 💁 Kolíky môžete zlepiť páskou do jedného celku, aby sa pri pripájaní všetkých káblov nejaký neuvoľnil.
    >
    > ![Kolíky upevnené páskou](../../../../../translated_images/sk/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Budete musieť pripojiť reproduktor.

    * Ak používate reproduktor s káblom JST, pripojte ho ku konektoru JST na doske ReSpeaker.

      ![Reproduktor pripojený k doske ReSpeaker pomocou kábla JST](../../../../../translated_images/sk/respeaker-jst-speaker.a441d177809df945.webp)

    * Ak používate reproduktor s 3,5 mm konektorom alebo slúchadlá, zapojte ich do 3,5 mm konektora.

      ![Reproduktor pripojený k doske ReSpeaker cez 3,5 mm konektor](../../../../../translated_images/sk/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Úloha – príprava karty SD

1. Pripojte kartu SD k počítaču. Ak počítač nemá slot na kartu SD, použite externú čítačku.

1. Naformátujte kartu SD pomocou príslušného nástroja v počítači a použite súborový systém FAT32 alebo exFAT.

1. Vložte kartu SD do slotu na ľavej strane Wio Terminalu, hneď pod tlačidlom napájania. Zasuňte ju úplne dovnútra, až kým nezacvakne – možno budete potrebovať tenký nástroj alebo inú kartu SD, ktorou ju zatlačíte až na doraz.

    ![Vloženie karty SD do slotu pod vypínačom](../../../../../translated_images/sk/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Ak chcete kartu SD vysunúť, mierne na ňu zatlačte a vysunie sa. Budete na to potrebovať tenký nástroj, napríklad plochý skrutkovač alebo inú kartu SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->