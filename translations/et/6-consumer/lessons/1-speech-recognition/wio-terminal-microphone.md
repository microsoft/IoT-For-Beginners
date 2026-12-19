# Mikrofoni ja kõlarite seadistamine – Wio Terminal

Selles õppetunni osas lisate Wio Terminalile mikrofoni ja kõlarid. Wio Terminalil on juba sisseehitatud mikrofon, mida saab kasutada kõne salvestamiseks.

## Riistvara

Wio Terminalil on juba sisseehitatud mikrofon, mida saab kasutada kõne tuvastamiseks heli salvestamiseks.

![Wio Terminali mikrofon](../../../../../translated_images/et/wio-mic.3f8c843dbe8ad917.webp)

Kõlari lisamiseks võite kasutada [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). See on väline plaat, millel on 2 MEMS-mikrofoni ning kõlariühendus ja kõrvaklapipesa.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/et/respeaker.f5d19d1c6b14ab16.webp)

Teil on vaja lisada kas kõrvaklapid, 3,5 mm pistikuga kõlar või JST-ühendusega kõlar, näiteks [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

ReSpeaker 2-Mics Pi Hati ühendamiseks vajate 40 ots-otsaga (mida nimetatakse ka isane-isane) ühendusjuhet.

> 💁 Kui oskate joota, võite kasutada [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) ReSpeakeri ühendamiseks.

Heli allalaadimiseks ja taasesitamiseks läheb vaja ka SD-kaarti. Wio Terminal toetab ainult kuni 16 GB suuruseid SD-kaarte, mis peavad olema vormindatud FAT32- või exFAT-failisüsteemiga.

### Ülesanne – ReSpeaker Pi Hati ühendamine

1. Kui Wio Terminal on välja lülitatud, ühendage ReSpeaker 2-Mics Pi Hat Wio Terminaliga, kasutades ühendusjuhtmeid ja Wio Terminali tagaküljel olevaid GPIO-pesasid:

    Kontaktid tuleb ühendada järgmiselt:

    ![Kontaktide skeem](../../../../../translated_images/et/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Asetage ReSpeaker ja Wio Terminal nii, et GPIO-pesad oleksid suunatud üles ja asuksid vasakul.

1. Alustage ReSpeakeri GPIO-pesa vasakpoolsest ülemisest pesast. Ühendage ReSpeakeri vasakpoolne ülemine pesa ots-otsaga ühendusjuhtme abil Wio Terminali vasakpoolse ülemise pesaga.

1. Korrake seda kogu vasakpoolsete GPIO-pesade ulatuses. Veenduge, et ühendusjuhtmed oleksid kindlalt paigas.

    ![ReSpeaker, mille vasakpoolsed kontaktid on ühendatud Wio Terminali vasakpoolsete kontaktidega](../../../../../translated_images/et/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker, mille vasakpoolsed kontaktid on ühendatud Wio Terminali vasakpoolsete kontaktidega](../../../../../translated_images/et/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Kui ühendusjuhtmed on ühendatud ribadeks, hoidke need koos – nii on lihtsam veenduda, et kõik juhtmed on õiges järjekorras ühendatud.

1. Korrake sama ReSpeakeri ja Wio Terminali parempoolsete GPIO-pesadega. Need juhtmed peavad minema juba paigaldatud juhtmete ümbert.

    ![ReSpeaker, mille parempoolsed kontaktid on ühendatud Wio Terminali parempoolsete kontaktidega](../../../../../translated_images/et/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker, mille parempoolsed kontaktid on ühendatud Wio Terminali parempoolsete kontaktidega](../../../../../translated_images/et/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Kui ühendusjuhtmed on ribadena, jagage need kaheks ribaks. Viige kumbki olemasolevatest juhtmetest ühelt poolt mööda.

    > 💁 Võite kasutada kleeplinti, et hoida kontaktid plokina koos ja vältida nende väljatulekut ühendamise ajal.
    >
    > ![Teibiga kinnitatud kontaktid](../../../../../translated_images/et/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Peate lisama kõlari.

    * Kui kasutate JST-kaabliga kõlarit, ühendage see ReSpeakeri JST-porti.

      ![JST-kaabliga ReSpeakeriga ühendatud kõlar](../../../../../translated_images/et/respeaker-jst-speaker.a441d177809df945.webp)

    * Kui kasutate 3,5 mm pistikuga kõlarit või kõrvaklappe, ühendage need 3,5 mm pesasse.

      ![3,5 mm pesa kaudu ReSpeakeriga ühendatud kõlar](../../../../../translated_images/et/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Ülesanne – SD-kaardi ettevalmistamine

1. Ühendage SD-kaart arvutiga, kasutades välist kaardilugejat, kui arvutil pole SD-kaardi pesa.

1. Vormindage SD-kaart arvutis sobiva tööriistaga ja kasutage kindlasti FAT32- või exFAT-failisüsteemi.

1. Sisestage SD-kaart Wio Terminali vasakul küljel, toitenupu all olevasse SD-kaardi pessa. Veenduge, et kaart oleks lõpuni sisse lükatud ja klõpsataks paika – selle lõpuni lükkamiseks võib vaja minna peenikest tööriista või teist SD-kaarti.

    ![SD-kaardi sisestamine toitelüliti all asuvasse SD-kaardi pessa](../../../../../translated_images/et/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 SD-kaardi väljutamiseks tuleb seda veidi sissepoole vajutada, misjärel see tuleb välja. Selleks läheb vaja peenikest tööriista, näiteks lapikpeaga kruvikeerajat või teist SD-kaarti.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->