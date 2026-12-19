# Mikrofon és hangszórók beállítása – Wio Terminal

A lecke ezen részében mikrofont és hangszórókat ad hozzá a Wio Terminalhoz. A Wio Terminal beépített mikrofonnal rendelkezik, amely beszéd rögzítésére használható.

## Hardver

A Wio Terminal beépített mikrofonnal rendelkezik, amely beszédfelismeréshez használható hang rögzítésére.

![A Wio Terminal mikrofonja](../../../../../translated_images/hu/wio-mic.3f8c843dbe8ad917.webp)

Hangszóró hozzáadásához használhatja a [ReSpeaker 2-Mics Pi Hat kiegészítőt](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Ez egy külső bővítőkártya, amely 2 MEMS mikrofont, valamint hangszórócsatlakozót és fejhallgató-csatlakozót tartalmaz.

![A ReSpeaker 2-Mics Pi Hat kiegészítő](../../../../../translated_images/hu/respeaker.f5d19d1c6b14ab16.webp)

Szüksége lesz fejhallgatóra, 3,5 mm-es csatlakozóval rendelkező hangszóróra vagy JST-csatlakozós hangszóróra, például erre: [Mono Enclosed Speaker – 2 W, 6 ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

A ReSpeaker 2-Mics Pi Hat csatlakoztatásához 40 tűs, apa-apa (más néven dugó-dugó) jumperkábelre lesz szüksége.

> 💁 Ha magabiztosan forraszt, használhatja a [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal adapterkártyát](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) a ReSpeaker csatlakoztatásához.

Szüksége lesz továbbá egy SD-kártyára a hang letöltéséhez és lejátszásához. A Wio Terminal legfeljebb 16 GB-os SD-kártyákat támogat, és ezeket FAT32 vagy exFAT fájlrendszerrel kell formázni.

### Feladat – a ReSpeaker Pi Hat csatlakoztatása

1. Kikapcsolt Wio Terminal mellett csatlakoztassa a ReSpeaker 2-Mics Pi Hat kiegészítőt a Wio Terminalhoz az áthidaló kábelekkel és a Wio Terminal hátulján található GPIO-aljzatokkal:

    A tüskéket így kell csatlakoztatni:

    ![Tüskekiosztási ábra](../../../../../translated_images/hu/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Helyezze el úgy a ReSpeaker és a Wio Terminal eszközt, hogy a GPIO-aljzatok felfelé és balra nézzenek.

1. Kezdje a ReSpeaker GPIO-aljzatának bal felső csatlakozójánál. Csatlakoztasson egy apa-apa jumperkábelt a ReSpeaker bal felső csatlakozójától a Wio Terminal bal felső csatlakozójáig.

1. Ismételje meg ezt a bal oldali GPIO-aljzatok mentén végig. Ügyeljen arra, hogy a tüskék szorosan illeszkedjenek.

    ![ReSpeaker, amelynek bal oldali tüskéi vezetékekkel a Wio Terminal bal oldali tüskéihez csatlakoznak](../../../../../translated_images/hu/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker, amelynek bal oldali tüskéi vezetékekkel a Wio Terminal bal oldali tüskéihez csatlakoznak](../../../../../translated_images/hu/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Ha az áthidaló kábelek szalagkábelként össze vannak fogva, hagyja őket együtt – így könnyebb biztosítani, hogy minden kábelt a megfelelő sorrendben csatlakoztasson.

1. Ismételje meg a folyamatot a ReSpeaker és a Wio Terminal jobb oldali GPIO-aljzataival. Ezeket a kábeleket a már csatlakoztatott kábelek körül kell elvezetni.

    ![ReSpeaker, amelynek jobb oldali tüskéi vezetékekkel a Wio Terminal jobb oldali tüskéihez csatlakoznak](../../../../../translated_images/hu/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker, amelynek jobb oldali tüskéi vezetékekkel a Wio Terminal jobb oldali tüskéihez csatlakoznak](../../../../../translated_images/hu/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Ha az áthidaló kábelek szalagkábelként össze vannak fogva, válassza szét őket két szalagkábelkötegre. Vezesse el az egyiket a meglévő kábelek egyik, a másikat pedig a másik oldalán.

    > 💁 Ragasztószalaggal egy tömbben tarthatja a tüskéket, így segíthet megelőzni, hogy csatlakoztatás közben bármelyik kicsússzon.
    >
    > ![Ragasztószalaggal rögzített tüskék](../../../../../translated_images/hu/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Hangszórót is csatlakoztatnia kell.

    * Ha JST-kábellel rendelkező hangszórót használ, csatlakoztassa a ReSpeaker JST-portjához.

      ![JST-kábellel a ReSpeakerhez csatlakoztatott hangszóró](../../../../../translated_images/hu/respeaker-jst-speaker.a441d177809df945.webp)

    * Ha 3,5 mm-es csatlakozóval rendelkező hangszórót vagy fejhallgatót használ, dugja be a 3,5 mm-es aljzatba.

      ![A ReSpeakerhez a 3,5 mm-es aljzaton keresztül csatlakoztatott hangszóró](../../../../../translated_images/hu/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Feladat – az SD-kártya előkészítése

1. Csatlakoztassa az SD-kártyát a számítógépéhez; ha nincs SD-kártya-nyílása, használjon külső kártyaolvasót.

1. Formázza meg az SD-kártyát a számítógépén található megfelelő eszközzel, és ügyeljen arra, hogy FAT32 vagy exFAT fájlrendszert használjon.

1. Helyezze be az SD-kártyát a Wio Terminal bal oldalán, közvetlenül a bekapcsológomb alatt található SD-kártya-nyílásba. Ügyeljen arra, hogy teljesen benyomja, amíg kattanást nem hall – ehhez szüksége lehet egy vékony eszközre vagy egy másik SD-kártyára.

    ![Az SD-kártya behelyezése a bekapcsológomb alatti SD-kártya-nyílásba](../../../../../translated_images/hu/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Az SD-kártya kiadásához kissé be kell nyomnia, ezután kiugrik. Ehhez egy vékony eszközre lesz szüksége, például lapos fejű csavarhúzóra vagy egy másik SD-kártyára.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->