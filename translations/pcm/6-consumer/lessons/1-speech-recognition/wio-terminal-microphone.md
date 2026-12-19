# Set your microphone and speakers - Wio Terminal

For this part of the lesson, you go add microphone and speakers to your Wio Terminal. The Wio Terminal get microphone inside am already, and you fit use am to record speech.

## Hardware

The Wio Terminal get microphone inside am already, and you fit use am to capture audio for speech recognition.

![The microphone for the Wio Terminal](../../../../../translated_images/pcm/wio-mic.3f8c843dbe8ad917.webp)

To add speaker, you fit use the [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Na external board wey get 2 MEMS microphones, plus connector for speaker and headphone socket.

![The ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/pcm/respeaker.f5d19d1c6b14ab16.webp)

You go need add either headphones, speaker wey get 3.5mm jack, or speaker wey get JST connection like the [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

To connect the ReSpeaker 2-Mics Pi Hat, you go need 40 pin-to-pin (wey dem dey also call male-to-male) jumper cables.

> 💁 If you sabi solder, you fit use the [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) to connect the ReSpeaker.

You go also need SD card to download and play audio. The Wio Terminal only support SD Cards wey size reach 16GB, and dem need format am as FAT32 or exFAT.

### Task - connect the ReSpeaker Pi Hat

1. As Wio Terminal dey off, use the jumper wires and the GPIO sockets for the back of Wio Terminal to connect the ReSpeaker 2-Mics Pi Hat to am:

    Make you connect the pins this way:

    ![Diagram of the pins](../../../../../translated_images/pcm/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Put the ReSpeaker and Wio Terminal so the GPIO sockets face up, and dey for the left-hand side.

1. Start from the socket for the top left of the GPIO socket on the ReSpeaker. Connect pin-to-pin jumper cable from the top left socket of the ReSpeaker go the top left socket of the Wio Terminal.

1. Repeat this all the way down the GPIO sockets for the left side. Make sure say the pins enter well.

    ![ReSpeaker wey dem wire the left-hand pins to the left-hand pins of the Wio Terminal](../../../../../translated_images/pcm/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker wey dem wire the left-hand pins to the left-hand pins of the Wio Terminal](../../../../../translated_images/pcm/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 If your jumper cables connect together as ribbons, leave dem together - e go make am easier to check say you connect all the cables in order.

1. Repeat the same thing with the right-hand GPIO sockets on the ReSpeaker and Wio Terminal. These cables need to pass round the cables wey don dey there already.

    ![ReSpeaker wey dem wire the right-hand pins to the right-hand pins of the Wio Terminal](../../../../../translated_images/pcm/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker wey dem wire the right-hand pins to the right-hand pins of the Wio Terminal](../../../../../translated_images/pcm/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 If your jumper cables connect together as ribbons, split dem into two ribbons. Pass one for each side of the cables wey dey there already.

    > 💁 You fit use sticky tape hold the pins together as one block, to help make sure say none comot as you dey connect all of dem.
    >
    > ![The pins wey tape hold together](../../../../../translated_images/pcm/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. You go need add speaker.

    * If you dey use speaker wey get JST cable, connect am to the JST port on the ReSpeaker.

      ![Speaker wey connect to the ReSpeaker with JST cable](../../../../../translated_images/pcm/respeaker-jst-speaker.a441d177809df945.webp)

    * If you dey use speaker wey get 3.5mm jack, or headphones, plug dem into the 3.5mm jack socket.

      ![Speaker wey connect to the ReSpeaker through the 3.5mm jack socket](../../../../../translated_images/pcm/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Task - set up the SD card

1. Connect the SD Card to your computer, use external reader if your computer no get SD Card slot.

1. Format the SD Card with the correct tool for your computer, and make sure say you use FAT32 or exFAT file system

1. Put the SD card inside the SD Card slot for the left side of the Wio Terminal, just under the power button. Make sure say the card enter finish and click into place - you fit need thin tool or another SD Card to help push am enter finish.

    ![Putting the SD card inside the SD card slot under the power switch](../../../../../translated_images/pcm/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 To eject the SD Card, push am small and e go come out. You go need thin tool to do this, like flat-head screwdriver or another SD Card.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->