# Nastavení mikrofonu a reproduktorů – Wio Terminal

V této části lekce připojíte k zařízení Wio Terminal sluchátka a reproduktory. Wio Terminal už má vestavěný mikrofon, který lze použít k zachycení řeči.

## Hardware

Wio Terminal už má vestavěný mikrofon, který lze použít k zachycení zvuku pro rozpoznávání řeči.

![Mikrofon na zařízení Wio Terminal](../../../../../translated_images/cs/wio-mic.3f8c843dbe8ad917.webp)

K připojení reproduktoru můžete použít [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Jedná se o externí desku se 2 mikrofony MEMS, konektorem pro reproduktor a sluchátkovým výstupem.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/cs/respeaker.f5d19d1c6b14ab16.webp)

Budete potřebovat sluchátka, reproduktor s 3,5mm konektorem nebo reproduktor s konektorem JST, například [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

K připojení ReSpeaker 2-Mics Pi Hat budete potřebovat 40pinové propojovací kabely (označované také jako samec-samec) .

> 💁 Pokud umíte pájet, můžete použít [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) k připojení zařízení ReSpeaker.

Budete také potřebovat SD kartu ke stažení a přehrávání zvuku. Wio Terminal podporuje pouze SD karty s kapacitou do 16 GB, které musí být naformátované jako FAT32 nebo exFAT.

### Úkol – připojení ReSpeaker Pi Hat

1. Vypněte Wio Terminal a připojte k němu ReSpeaker 2-Mics Pi Hat pomocí propojovacích kabelů a konektorů GPIO na zadní straně zařízení Wio Terminal:

    Piny je třeba propojit takto:

    ![Schéma zapojení pinů](../../../../../translated_images/cs/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Umístěte ReSpeaker a Wio Terminal tak, aby konektory GPIO směřovaly nahoru a byly na levé straně.

1. Začněte konektorem vlevo nahoře na ReSpeakeru. Propojte ho kabelem pin-to-pin s konektorem vlevo nahoře na zařízení Wio Terminal.

1. Stejně postupujte po celé levé straně konektorů GPIO. Zkontrolujte, že jsou piny pevně zasunuté.

    ![ReSpeaker s levými piny propojenými s levými piny zařízení Wio Terminal](../../../../../translated_images/cs/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker s levými piny propojenými s levými piny zařízení Wio Terminal](../../../../../translated_images/cs/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Pokud jsou vaše propojovací kabely spojené do pásků, ponechte je pohromadě – usnadní vám to kontrolu, že jste všechny kabely zapojili ve správném pořadí.

1. Stejným způsobem propojte pravé konektory GPIO na ReSpeakeru a zařízení Wio Terminal. Tyto kabely musí vést kolem již zapojených kabelů.

    ![ReSpeaker s pravými piny propojenými s pravými piny zařízení Wio Terminal](../../../../../translated_images/cs/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker s pravými piny propojenými s pravými piny zařízení Wio Terminal](../../../../../translated_images/cs/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Pokud jsou vaše propojovací kabely spojené do pásků, rozdělte je na dva pásky. Veďte jeden po každé straně stávajících kabelů.

    > 💁 Piny můžete zafixovat do bloku lepicí páskou, aby se při jejich zapojování neuvolnily.
    >
    > ![Piny zajištěné páskou](../../../../../translated_images/cs/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Je třeba připojit reproduktor.

    * Pokud používáte reproduktor s kabelem JST, připojte ho ke konektoru JST na ReSpeakeru.

      ![Reproduktor připojený k ReSpeakeru kabelem JST](../../../../../translated_images/cs/respeaker-jst-speaker.a441d177809df945.webp)

    * Pokud používáte reproduktor s 3,5mm konektorem nebo sluchátka, zapojte je do 3,5mm konektoru.

      ![Reproduktor připojený k ReSpeakeru pomocí 3,5mm konektoru](../../../../../translated_images/cs/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Úkol – příprava SD karty

1. Připojte SD kartu k počítači. Pokud počítač nemá slot na SD kartu, použijte externí čtečku.

1. Naformátujte SD kartu příslušným nástrojem v počítači a použijte souborový systém FAT32 nebo exFAT.

1. Vložte SD kartu do slotu na levé straně zařízení Wio Terminal, hned pod tlačítkem napájení. Zatlačte ji úplně dovnitř, dokud nezacvakne – možná budete potřebovat tenký nástroj nebo jinou SD kartu, abyste ji zatlačili až na doraz.

    ![Vložení SD karty do slotu pod vypínačem](../../../../../translated_images/cs/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Chcete-li SD kartu vysunout, lehce na ni zatlačte a ona se vysune. Budete k tomu potřebovat tenký nástroj, například plochý šroubovák nebo jinou SD kartu.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->