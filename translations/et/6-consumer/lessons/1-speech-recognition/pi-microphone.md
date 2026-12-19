# Mikrofoni ja kõlarite seadistamine – Raspberry Pi

Selles õppetunni osas lisad oma Raspberry Pi-le mikrofoni ja kõlarid.

## Riistvara

Raspberry Pi vajab mikrofoni.

Pi-l pole sisseehitatud mikrofoni, seega pead ühendama välise mikrofoni. Selleks on mitu võimalust:

* USB-mikrofon
* USB-peakomplekt
* USB-kõlartelefon
* USB-helikaart ja 3,5 mm pistikuga mikrofon
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Kõik Bluetoothi mikrofonid ei ühildu Raspberry Pi-ga, seega võib Bluetoothi mikrofoni või peakomplekti kasutamisel tekkida probleeme sidumise või heli salvestamisega.

Raspberry Pi-del on 3,5 mm kõrvaklapipesa. Selle kaudu saad ühendada kõrvaklapid, peakomplekti või kõlari. Kõlareid saab ühendada ka järgmiselt:

* HDMI-heli monitori või teleri kaudu
* USB-kõlarid
* USB-peakomplekt
* USB-kõlartelefon
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) ühendatud kõlariga kas 3,5 mm pistiku või JST-pordi kaudu

## Mikrofoni ja kõlarite ühendamine ning seadistamine

Mikrofon ja kõlarid tuleb ühendada ja seadistada.

### Ülesanne – ühenda ja seadista mikrofon

1. Ühenda mikrofon sobival viisil. Näiteks ühenda see ühe USB-pordi kaudu.

1. Kui kasutad ReSpeaker 2-Mics Pi HAT-i, võid Grove'i alusplaadi eemaldada ja paigaldada selle asemele ReSpeakeri HAT-i.

    ![Raspberry Pi koos ReSpeakeri HAT-iga](../../../../../translated_images/et/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Selles õppetunnis läheb sul hiljem vaja Grove'i nuppu, kuid see HAT sisaldab juba üht nuppu, seega pole Grove'i alusplaati vaja.

    Kui HAT on paigaldatud, pead installima mõned draiverid. Vaata [Seeedi alustamisjuhiseid](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) draiverite installimise juhiste saamiseks.

    > ⚠️ Juhistes kasutatakse `git` hoidla kloonimiseks. Kui sinu Pi-s pole `git` installitud, saad selle installida järgmise käsu käivitamisega:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Käivita järgmine käsk Pi terminalis või VS Code'i ja SSH-kaugühenduse kaudu ning vaata ühendatud mikrofoni teavet:

    ```sh
    arecord -l
    ```

    Näed ühendatud mikrofonide loendit. See näeb välja umbes nii:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Kui sul on ainult üks mikrofon, peaks loendis olema ainult üks kirje. Mikrofonide seadistamine võib Linuxis olla keeruline, seega on kõige lihtsam kasutada ainult üht mikrofoni ja teised lahti ühendada.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Ülesanne – ühenda ja seadista kõlar

1. Ühenda kõlarid sobival viisil.

1. Käivita järgmine käsk Pi terminalis või VS Code'i ja SSH-kaugühenduse kaudu ning vaata ühendatud kõlarite teavet:

    ```sh
    aplay -l
    ```

    Näed ühendatud kõlarite loendit. See näeb välja umbes nii:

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

    Näed alati `card 0: Headphones` sest see on sisseehitatud kõrvaklapipesa. Kui oled ühendanud lisakõlareid, näiteks USB-kõlari, näed ka neid loendis.

1. Kui kasutad lisakõlarit, mitte sisseehitatud kõrvaklapipessa ühendatud kõlarit või kõrvaklappe, pead määrama selle vaikekõlariks. Selleks käivita järgmine käsk:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    See avab seadistusfaili redaktoris `nano`, mis on terminalipõhine tekstiredaktor. Liigu klaviatuuri nooleklahvide abil allapoole, kuni leiad järgmise rea:

    ```output
    defaults.pcm.card 0
    ```

    Muuda väärtus väärtusest `0` selle helikaardi numbriks, mida soovid kasutada käsu `aplay -l`väljundis olevast loendist. Näiteks on ülaltoodud väljundis teine helikaart nimega `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, mis kasutab kaarti 1. Selle kasutamiseks muudaksin rea järgmiseks:

    ```output
    defaults.pcm.card 1
    ```

    Määra väärtuseks sobiva kaardi number. Liigu nooleklahvidega numbrini, seejärel kustuta see ja kirjuta tekstifaili redigeerides uus number tavalisel viisil.

1. Salvesta muudatused ja sulge fail, vajutades `Ctrl+x`. Vajuta `y` faili salvestamiseks, seejärel vajuta `return` failinime valimiseks.

### Ülesanne – testi mikrofoni ja kõlarit

1. Salvesta järgmise käsuga mikrofoni kaudu 5 sekundit heli:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Käsu töötamise ajal tee mikrofoni lähedal häält, näiteks räägi, laula, biitboksi, mängi pilli või tee mida iganes soovid.

1. Salvestamine peatub 5 sekundi pärast. Heli taasesitamiseks käivita järgmine käsk:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Kuulete heli kõlaritest taasesitatuna. Vajaduse korral reguleeri kõlari helitugevust.

1. Kui pead sisseehitatud mikrofonipordi helitugevust või mikrofoni võimendust muutma, saad kasutada utiliiti `alsamixer` . Selle utiliidi kohta saad rohkem lugeda lehelt [Linuxi alsamixer'i manuaalileht](https://linux.die.net/man/1/alsamixer)

1. Kui heli taasesitamisel tekib vigu, kontrolli kaarti, mille määrasid väärtuseks `defaults.pcm.card` failis `alsa.conf` . файл.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->