# I-configure ang iyong mikropono at mga speaker - Wio Terminal

Sa bahaging ito ng aralin, magdaragdag ka ng speaker sa iyong Wio Terminal. May built-in nang mikropono ang Wio Terminal, at magagamit ito para kumuha ng tunog ng pagsasalita.

## Hardware

May built-in nang mikropono ang Wio Terminal, at magagamit ito para kumuha ng audio para sa pagkilala ng pagsasalita.

![Ang mikropono sa Wio Terminal](../../../../../translated_images/tl/wio-mic.3f8c843dbe8ad917.webp)

Para magdagdag ng speaker, maaari mong gamitin ang [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Isa itong panlabas na board na may 2 MEMS microphone, pati na rin connector para sa speaker at socket para sa headphone.

![Ang ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/tl/respeaker.f5d19d1c6b14ab16.webp)

Kakailanganin mong magdagdag ng headphone, speaker na may 3.5mm jack, o speaker na may koneksiyong JST gaya ng [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Para ikonekta ang ReSpeaker 2-Mics Pi Hat, kakailanganin mo ng 40 pin-to-pin (na tinatawag ding male-to-male) jumper cable.

> 💁 Kung komportable kang maghinang, maaari mong gamitin ang [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) para ikonekta ang ReSpeaker.

Kakailanganin mo rin ng SD card para mag-download at magpatugtog ng audio. SD Card na hanggang 16GB lang ang sinusuportahan ng Wio Terminal, at kailangang naka-format ang mga ito bilang FAT32 o exFAT.

### Gawain - ikonekta ang ReSpeaker Pi Hat

1. Habang nakapatay ang Wio Terminal, ikonekta ang ReSpeaker 2-Mics Pi Hat sa Wio Terminal gamit ang mga jumper cable at ang mga GPIO socket sa likod ng Wio Terminal:

    Kailangang ikonekta ang mga pin sa ganitong paraan:

    ![Isang diagram ng mga pin](../../../../../translated_images/tl/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Ilagay ang ReSpeaker at Wio Terminal nang nakaharap pataas ang mga GPIO socket at nasa kaliwang bahagi ang mga ito.

1. Magsimula sa socket sa kaliwang sulok sa itaas ng GPIO socket ng ReSpeaker. Ikonekta ang isang pin-to-pin jumper cable mula sa socket sa kaliwang sulok sa itaas ng ReSpeaker papunta sa socket sa kaliwang sulok sa itaas ng Wio Terminal.

1. Ulitin ito hanggang sa dulo ng mga GPIO socket sa kaliwang bahagi. Tiyaking nakakabit nang maayos ang mga pin.

    ![Isang ReSpeaker na nakakonekta ang mga pin sa kaliwa nito sa mga pin sa kaliwa ng Wio Terminal](../../../../../translated_images/tl/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Isang ReSpeaker na nakakonekta ang mga pin sa kaliwa nito sa mga pin sa kaliwa ng Wio Terminal](../../../../../translated_images/tl/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Kung magkakakonekta sa mga ribbon ang mga jumper cable mo, panatilihing magkakasama ang mga ito — mas madali nitong matitiyak na naikonekta mo ang lahat ng cable ayon sa pagkakasunod-sunod.

1. Ulitin ang proseso gamit ang mga GPIO socket sa kanang bahagi ng ReSpeaker at Wio Terminal. Kailangang ilibot ang mga cable na ito sa mga nakalagay na cable.

    ![Isang ReSpeaker na nakakonekta ang mga pin sa kanan nito sa mga pin sa kanan ng Wio Terminal](../../../../../translated_images/tl/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Isang ReSpeaker na nakakonekta ang mga pin sa kanan nito sa mga pin sa kanan ng Wio Terminal](../../../../../translated_images/tl/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Kung magkakakonekta sa mga ribbon ang mga jumper cable mo, paghiwalayin ang mga ito sa dalawang ribbon. Ilusot ang tig-isa sa magkabilang gilid ng mga nakakabit nang cable.

    > 💁 Maaari kang gumamit ng adhesive tape para pagsama-samahin ang mga pin at maiwasan itong matanggal habang ikinokonekta mo ang lahat ng ito.
    >
    > ![Ang mga pin na pinirmi gamit ang tape](../../../../../translated_images/tl/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Kakailanganin mong magdagdag ng speaker.

    * Kung gumagamit ka ng speaker na may JST cable, ikonekta ito sa JST port ng ReSpeaker.

      ![Isang speaker na nakakonekta sa ReSpeaker gamit ang JST cable](../../../../../translated_images/tl/respeaker-jst-speaker.a441d177809df945.webp)

    * Kung gumagamit ka ng speaker na may 3.5mm jack o headphone, isaksak ang mga ito sa 3.5mm jack socket.

      ![Isang speaker na nakakonekta sa ReSpeaker sa pamamagitan ng 3.5mm jack socket](../../../../../translated_images/tl/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Gawain - i-set up ang SD card

1. Ikonekta ang SD Card sa iyong computer gamit ang panlabas na reader kung walang SD Card slot ang iyong computer.

1. I-format ang SD Card gamit ang naaangkop na tool sa iyong computer, at tiyaking FAT32 o exFAT file system ang gagamitin.

1. Ipasok ang SD card sa SD Card slot sa kaliwang bahagi ng Wio Terminal, sa ilalim mismo ng power button. Tiyaking naipasok ito nang lubos at nag-click sa puwesto — maaaring kailanganin mo ng manipis na tool o isa pang SD Card para maitulak ito hanggang dulo.

    ![Pagpasok ng SD card sa SD card slot sa ilalim ng power switch](../../../../../translated_images/tl/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Para ilabas ang SD Card, bahagya mo itong itulak papasok at kusang lalabas ito. Kakailanganin mo ng manipis na tool para gawin ito, gaya ng flat-head screwdriver o isa pang SD Card.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->