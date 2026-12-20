# Sanidi maikrofoni na spika zako - Wio Terminal

Katika sehemu hii ya somo, utaongeza maikrofoni na spika kwenye Wio Terminal yako. Wio Terminal tayari ina maikrofoni iliyojengewa ndani, ambayo inaweza kutumika kunasa sauti ya usemi.

## Vifaa

Wio Terminal tayari ina maikrofoni iliyojengewa ndani, ambayo inaweza kutumika kunasa sauti kwa ajili ya utambuzi wa usemi.

![Maikrofoni kwenye Wio Terminal](../../../../../translated_images/sw/wio-mic.3f8c843dbe8ad917.webp)

Ili kuongeza spika, unaweza kutumia [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Hii ni bodi ya nje yenye maikrofoni 2 za MEMS, pamoja na kiunganishi cha spika na tundu la vipokea sauti.

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/sw/respeaker.f5d19d1c6b14ab16.webp)

Utahitaji kuongeza vipokea sauti, spika yenye jeki ya 3.5mm, au spika yenye kiunganishi cha JST kama vile [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Ili kuunganisha ReSpeaker 2-Mics Pi Hat, utahitaji nyaya 40 za kuruka za pini-kwa-pini (pia huitwa nyaya za kiume-kwa-kiume) .

> 💁 Ikiwa una ujuzi wa kutosha wa kutumia kifaa cha kutengenezea kwa kuyeyusha bati, unaweza kutumia [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) kuunganisha ReSpeaker.

Utahitaji pia kadi ya SD ya kupakua na kucheza sauti. Wio Terminal hutumia kadi za SD zenye ukubwa wa hadi 16GB pekee, na zinahitaji kuumbizwa kwa FAT32 au exFAT.

### Kazi - unganisha ReSpeaker Pi Hat

1. Wio Terminal ikiwa imezimwa, unganisha ReSpeaker 2-Mics Pi Hat kwenye Wio Terminal kwa kutumia nyaya za kuruka na soketi za GPIO zilizo nyuma ya Wio Terminal:

    Pini zinahitaji kuunganishwa hivi:

    ![Mchoro wa pini](../../../../../translated_images/sw/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Weka ReSpeaker na Wio Terminal huku soketi za GPIO zikitazama juu na zikiwa upande wa kushoto.

1. Anzia kwenye soketi iliyo juu kushoto mwa soketi za GPIO za ReSpeaker. Unganisha kebo ya kuruka ya pini-kwa-pini kutoka kwenye soketi ya juu kushoto ya ReSpeaker hadi kwenye soketi ya juu kushoto ya Wio Terminal.

1. Rudia hivi hadi chini kabisa kwenye soketi za GPIO zilizo upande wa kushoto. Hakikisha pini zimeingizwa kwa uthabiti.

    ![ReSpeaker yenye pini za upande wa kushoto zilizounganishwa na pini za upande wa kushoto za Wio Terminal](../../../../../translated_images/sw/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker yenye pini za upande wa kushoto zilizounganishwa na pini za upande wa kushoto za Wio Terminal](../../../../../translated_images/sw/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Ikiwa nyaya zako za kuruka zimeunganishwa katika utepe, ziache pamoja—hii hurahisisha kuhakikisha kwamba umeunganisha nyaya zote kwa mpangilio.

1. Rudia hatua hizi ukitumia soketi za GPIO za upande wa kulia kwenye ReSpeaker na Wio Terminal. Nyaya hizi zinahitaji kupitishwa kuzunguka nyaya ambazo tayari zimewekwa.

    ![ReSpeaker yenye pini za upande wa kulia zilizounganishwa na pini za upande wa kulia za Wio Terminal](../../../../../translated_images/sw/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker yenye pini za upande wa kulia zilizounganishwa na pini za upande wa kulia za Wio Terminal](../../../../../translated_images/sw/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Ikiwa nyaya zako za kuruka zimeunganishwa katika utepe, zigawanye katika tepe mbili. Pitisha utepe mmoja kila upande wa nyaya zilizopo.

    > 💁 Unaweza kutumia tepu ya kunata kushikilia pini pamoja katika umbo la bloku ili kuzizuia zisitoke unapozingiza zote.
    >
    > ![Pini zilizofungwa kwa tepu](../../../../../translated_images/sw/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Utahitaji kuongeza spika.

    * Ikiwa unatumia spika yenye kebo ya JST, iunganishe kwenye tundu la JST kwenye ReSpeaker.

      ![Spika iliyounganishwa kwenye ReSpeaker kwa kebo ya JST](../../../../../translated_images/sw/respeaker-jst-speaker.a441d177809df945.webp)

    * Ikiwa unatumia spika yenye jeki ya 3.5mm au vipokea sauti, viingize kwenye tundu la jeki ya 3.5mm.

      ![Spika iliyounganishwa kwenye ReSpeaker kupitia tundu la jeki ya 3.5mm](../../../../../translated_images/sw/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Kazi - sanidi kadi ya SD

1. Unganisha kadi ya SD kwenye kompyuta yako, ukitumia kisomaji cha nje ikiwa kompyuta yako haina nafasi ya kadi ya SD.

1. Umbiza kadi ya SD kwa kutumia zana inayofaa kwenye kompyuta yako, ukihakikisha unatumia mfumo wa faili wa FAT32 au exFAT.

1. Ingiza kadi ya SD kwenye nafasi ya kadi ya SD iliyo upande wa kushoto wa Wio Terminal, chini kidogo ya kitufe cha kuwasha/kuzima. Hakikisha kadi imeingizwa ndani kabisa na inasikika ikiingia mahali pake—huenda ukahitaji kifaa chembamba au kadi nyingine ya SD ili kuisukuma ndani kabisa.

    ![Kuingiza kadi ya SD kwenye nafasi ya kadi ya SD chini ya swichi ya kuwasha/kuzima](../../../../../translated_images/sw/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Ili kutoa kadi ya SD, isukume ndani kidogo nayo itatoka. Utahitaji kifaa chembamba kufanya hivyo, kama vile bisibisi bapa au kadi nyingine ya SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->