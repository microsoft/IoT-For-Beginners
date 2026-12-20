# I-configure ang mikropono at mga speaker mo - Raspberry Pi

Sa bahaging ito ng aralin, magdaragdag ka ng mikropono at mga speaker sa Raspberry Pi mo.

## Hardware

Kailangan ng Raspberry Pi ng mikropono.

Walang built-in na mikropono ang Pi, kaya kakailanganin mong magdagdag ng panlabas na mikropono. Maraming paraan para gawin ito:

* USB na mikropono
* USB na headset
* USB na all-in-one na speakerphone
* USB na audio adapter at mikropono na may 3.5mm na jack
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Hindi lahat ng Bluetooth na mikropono ay sinusuportahan ng Raspberry Pi, kaya kung mayroon kang Bluetooth na mikropono o headset, maaaring magkaroon ka ng mga problema sa pagpapares o pagkuha ng audio.

May 3.5mm na headphone jack ang mga Raspberry Pi. Magagamit mo ito para magkonekta ng mga headphone, headset o speaker. Maaari ka ring magdagdag ng mga speaker gamit ang:

* HDMI na audio sa pamamagitan ng monitor o TV
* Mga USB speaker
* USB na headset
* USB na all-in-one na speakerphone
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) na may nakakabit na speaker, sa 3.5mm na jack man o sa JST port

## Ikonekta at i-configure ang mikropono at mga speaker

Kailangang ikonekta at i-configure ang mikropono at mga speaker.

### Gawain - ikonekta at i-configure ang mikropono

1. Ikonekta ang mikropono gamit ang angkop na paraan. Halimbawa, ikonekta ito sa isa sa mga USB port.

1. Kung ginagamit mo ang ReSpeaker 2-Mics Pi HAT, maaari mong alisin ang Grove base hat, pagkatapos ay ikabit ang ReSpeaker hat sa puwesto nito.

    ![Isang Raspberry Pi na may ReSpeaker hat](../../../../../translated_images/tl/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Kakailanganin mo ng Grove button sa bandang huli ng araling ito, pero may built-in nang button sa hat na ito, kaya hindi na kailangan ang Grove base hat.

    Kapag naikabit na ang hat, kakailanganin mong mag-install ng ilang driver. Sumangguni sa [mga tagubilin ng Seeed para sa pagsisimula](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) para sa mga tagubilin sa pag-install ng driver.

    > ⚠️ Ginagamit ng mga tagubilin ang `git` para mag-clone ng repository. Kung hindi naka-install ang `git` sa Pi mo, mai-install mo ito sa pamamagitan ng pagpapatakbo ng sumusunod na command:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Patakbuhin ang sumusunod na command sa Terminal mo, sa Pi man o habang nakakonekta gamit ang VS Code at isang remote na SSH session, para makita ang impormasyon tungkol sa nakakonektang mikropono:

    ```sh
    arecord -l
    ```

    Makakakita ka ng listahan ng mga nakakonektang mikropono. Magmumukha itong ganito:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Kung ipagpapalagay na iisa lang ang mikropono mo, dapat iisa lang ang makikita mong entry. Maaaring maging mahirap ang pag-configure ng mga mikropono sa Linux, kaya pinakamadaling gumamit lang ng isang mikropono at tanggalin ang pagkakasaksak ng iba pa.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Gawain - ikonekta at i-configure ang speaker

1. Ikonekta ang mga speaker gamit ang angkop na paraan.

1. Patakbuhin ang sumusunod na command sa Terminal mo, sa Pi man o habang nakakonekta gamit ang VS Code at isang remote na SSH session, para makita ang impormasyon tungkol sa mga nakakonektang speaker:

    ```sh
    aplay -l
    ```

    Makakakita ka ng listahan ng mga nakakonektang speaker. Magmumukha itong ganito:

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

    Palagi mong makikita ang `card 0: Headphones` dahil ito ang built-in na headphone jack. Kung nagdagdag ka ng mga speaker, gaya ng USB speaker, makikita mo rin ang mga ito sa listahan.

1. Kung gumagamit ka ng karagdagang speaker, sa halip na speaker o headphone na nakakonekta sa built-in na headphone jack, kailangan mo itong itakda bilang default. Para gawin ito, patakbuhin ang sumusunod na command:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Magbubukas ito ng configuration file sa `nano`, isang text editor na ginagamit sa Terminal. Mag-scroll pababa gamit ang mga arrow key sa keyboard mo hanggang makita mo ang sumusunod na linya:

    ```output
    defaults.pcm.card 0
    ```

    Palitan ang value mula sa `0` ng numero ng card na gusto mong gamitin mula sa listahang ibinalik ng pagtawag sa `aplay -l`. Halimbawa, sa output sa itaas ay may pangalawang sound card na tinatawag na `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, na gumagamit ng card 1. Para gamitin ito, ia-update ko ang linya nang ganito:

    ```output
    defaults.pcm.card 1
    ```

    Itakda ang value na ito sa naaangkop na numero ng card. Pumunta sa numero gamit ang mga arrow key sa keyboard mo, pagkatapos ay burahin ito at i-type ang bagong numero gaya ng karaniwan kapag nag-e-edit ng mga text file.

1. I-save ang mga pagbabago at isara ang file sa pamamagitan ng pagpindot sa `Ctrl+x`. Pindutin ang `y` para i-save ang file, pagkatapos ay `return` para piliin ang pangalan ng file.

### Gawain - subukan ang mikropono at speaker

1. Patakbuhin ang sumusunod na command para magrekord ng 5 segundo ng audio gamit ang mikropono:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Habang tumatakbo ang command na ito, gumawa ng ingay sa mikropono, halimbawa, magsalita, kumanta, mag-beatbox, tumugtog ng instrumento o gawin ang anumang gusto mo.

1. Pagkalipas ng 5 segundo, hihinto ang pagre-record. Patakbuhin ang sumusunod na command para pakinggan muli ang audio:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Maririnig mong pinapatugtog muli sa mga speaker ang nairekord na audio. Ayusin ang volume ng output sa speaker mo kung kinakailangan.

1. Kung kailangan mong ayusin ang volume ng built-in na port ng mikropono, o ang gain ng mikropono, maaari mong gamitin ang `alsamixer` utility. Makakabasa ka pa tungkol sa utility na ito sa [man page ng Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Kung nagkakaroon ka ng mga error sa pagpapatugtog muli ng audio, tingnan kung tama ang card na itinakda mo bilang `defaults.pcm.card` sa `alsa.conf` file.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->