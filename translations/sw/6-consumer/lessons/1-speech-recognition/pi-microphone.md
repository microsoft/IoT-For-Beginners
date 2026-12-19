# Sanidi maikrofoni na spika zako - Raspberry Pi

Katika sehemu hii ya somo, utaongeza maikrofoni na spika kwenye Raspberry Pi yako.

## Vifaa

Raspberry Pi inahitaji maikrofoni.

Pi haina maikrofoni iliyojengewa ndani, kwa hivyo utahitaji kuongeza maikrofoni ya nje. Kuna njia kadhaa za kufanya hivyo:

* Maikrofoni ya USB
* Vifaa vya sauti vya USB
* Spika ya mkutano ya USB ya kifaa kimoja
* Adapta ya sauti ya USB na maikrofoni yenye jaketi ya 3.5mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Si maikrofoni zote za Bluetooth zinazotumika kwenye Raspberry Pi, kwa hivyo ikiwa una maikrofoni au vifaa vya sauti vya Bluetooth, huenda ukakumbana na matatizo ya kuoanisha au kunasa sauti.

Raspberry Pi huja na jaketi ya vipokea sauti ya 3.5mm. Unaweza kulitumia kuunganisha vipokea sauti, kifaa cha sauti au spika. Pia unaweza kuongeza spika kwa kutumia:

* Sauti ya HDMI kupitia kifuatiliaji au runinga
* Spika za USB
* Vifaa vya sauti vya USB
* Spika ya mkutano ya USB ya kifaa kimoja
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) iliyo na spika iliyounganishwa, ama kwenye jaketi ya 3.5mm au kwenye mlango wa JST

## Unganisha na usanidi maikrofoni na spika

Maikrofoni na spika zinahitaji kuunganishwa na kusanidiwa.

### Kazi - unganisha na usanidi maikrofoni

1. Unganisha maikrofoni kwa kutumia njia inayofaa. Kwa mfano, iunganishe kupitia mojawapo ya milango ya USB.

1. Ikiwa unatumia ReSpeaker 2-Mics Pi HAT, unaweza kuondoa Grove base hat, kisha uweke ReSpeaker hat mahali pake.

    ![Raspberry Pi yenye ReSpeaker hat](../../../../../translated_images/sw/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Utahitaji kitufe cha Grove baadaye katika somo hili, lakini kitufe kimoja kimejengewa ndani ya hat hii, kwa hivyo Grove base hat haihitajiki.

    Baada ya hat kuwekwa, utahitaji kusakinisha viendeshi. Rejelea [maelekezo ya kuanza ya Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) kwa maelekezo ya kusakinisha viendeshi.

    > ⚠️ Maelekezo yanatumia `git` kuiga hazina. Ikiwa huna `git` iliyosakinishwa kwenye Pi yako, unaweza kuisakinisha kwa kutekeleza amri ifuatayo:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Tekeleza amri ifuatayo katika Kituo chako cha Amri, kwenye Pi au ukiwa umeunganishwa kupitia VS Code na kipindi cha mbali cha SSH, ili kuona maelezo kuhusu maikrofoni iliyounganishwa:

    ```sh
    arecord -l
    ```

    Utaona orodha ya maikrofoni zilizounganishwa. Itaonekana kama ifuatavyo:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Tukichukulia kuwa una maikrofoni moja tu, unapaswa kuona ingizo moja pekee. Kusanidi maikrofoni kunaweza kuwa kugumu kwenye Linux, kwa hivyo ni rahisi zaidi kutumia maikrofoni moja tu na kuchomoa nyingine zozote.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Kazi - unganisha na usanidi spika

1. Unganisha spika kwa kutumia njia inayofaa.

1. Tekeleza amri ifuatayo katika Kituo chako cha Amri, kwenye Pi au ukiwa umeunganishwa kupitia VS Code na kipindi cha mbali cha SSH, ili kuona maelezo kuhusu spika zilizounganishwa:

    ```sh
    aplay -l
    ```

    Utaona orodha ya spika zilizounganishwa. Itaonekana kama ifuatavyo:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Utaona kila wakati `card 0: Headphones` kwa kuwa hii ndiyo jaketi ya vipokea sauti iliyojengewa ndani. Ikiwa umeongeza spika nyingine, kama vile spika ya USB, utaiona pia ikiwa imeorodheshwa.

1. Ikiwa unatumia spika ya ziada, badala ya spika au vipokea sauti vilivyounganishwa kwenye jaketi ya vipokea sauti iliyojengewa ndani, unahitaji kuiweka kuwa chaguomsingi. Ili kufanya hivyo, tekeleza amri ifuatayo:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Hii itafungua faili ya usanidi katika `nano`, kihariri cha maandishi kinachotumia Kituo cha Amri. Sogeza chini kwa kutumia vitufe vya mishale kwenye kibodi yako hadi upate mstari ufuatao:

    ```output
    defaults.pcm.card 0
    ```

    Badilisha thamani kutoka `0` hadi nambari ya kadi unayotaka kutumia kutoka kwenye orodha iliyorudishwa na mwito wa `aplay -l`. Kwa mfano, kwenye matokeo yaliyo hapo juu kuna kadi ya pili ya sauti inayoitwa `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, inayotumia kadi nambari 1. Ili kuitumia, ningesasisha mstari uwe:

    ```output
    defaults.pcm.card 1
    ```

    Weka thamani hii iwe nambari ya kadi inayofaa. Unaweza kuelekeza kishale kwenye nambari kwa kutumia vitufe vya mishale kwenye kibodi yako, kisha uifute na uandike nambari mpya kama kawaida unapohariri faili za maandishi.

1. Hifadhi mabadiliko na ufunge faili kwa kubonyeza `Ctrl+x`. Bonyeza `y` ili kuhifadhi faili, kisha `return` ili kuchagua jina la faili.

### Kazi - jaribu maikrofoni na spika

1. Tekeleza amri ifuatayo ili kurekodi sekunde 5 za sauti kupitia maikrofoni:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Wakati amri hii inaendeshwa, toa sauti kwenye maikrofoni, kwa mfano kwa kuzungumza, kuimba, kupiga beatbox, kucheza ala ya muziki au kufanya jambo lolote unalopenda.

1. Baada ya sekunde 5, kurekodi kutakoma. Tekeleza amri ifuatayo ili kucheza sauti hiyo:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Utasikia sauti ikichezwa kupitia spika. Rekebisha sauti ya spika yako inavyohitajika.

1. Ikiwa unahitaji kurekebisha sauti ya mlango wa maikrofoni iliyojengewa ndani, au kurekebisha ukuzaji wa maikrofoni, unaweza kutumia `alsamixer` zana. Unaweza kusoma zaidi kuhusu zana hii kwenye [ukurasa wa mwongozo wa Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Ukipata hitilafu unapocheza sauti, angalia kadi uliyoiweka kuwa `defaults.pcm.card` katika faili ya `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->