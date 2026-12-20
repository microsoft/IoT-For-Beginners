# Set up your microphone and speakers - Raspberry Pi

For dis part of di lesson, you go add microphone and speakers to your Raspberry Pi.

## Hardware

Di Raspberry Pi need microphone.

Di Pi no get microphone inside am, so you go need add external microphone. You fit do am for different ways:

* USB microphone
* USB headset
* USB all-in-one speakerphone
* USB audio adapter and microphone wey get 3.5mm jack
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 No be all Bluetooth microphones dey work with Raspberry Pi, so if you get Bluetooth microphone or headset, you fit get wahala to pair am or capture audio.

Raspberry Pis get 3.5mm headphone jack. You fit use am connect headphones, headset or speaker. You fit also add speakers with:

* HDMI audio through monitor or TV
* USB speakers
* USB headset
* USB all-in-one speakerphone
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) wey get speaker join am, either for the 3.5mm jack or the JST port

## Connect and set up di microphone and speakers

You need connect and set up di microphone and speakers.

### Task - connect and set up di microphone

1. Connect di microphone with the correct method. For example, connect am through one of the USB ports.

1. If you dey use ReSpeaker 2-Mics Pi HAT, you fit remove the Grove base hat, then put the ReSpeaker hat for the same place.

    ![A raspberry pi wey get ReSpeaker hat](../../../../../translated_images/pcm/pi-respeaker-hat.f00fabe7dd039a93.webp)

    You go need Grove button later for dis lesson, but one dey inside dis hat, so you no need the Grove base hat.

    After you don put the hat, you go need install some drivers. Check the [Seeed getting started instructions](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) for how to install the driver.

    > ⚠️ Di instructions dey use `git` to clone repository. If you no get `git` installed for your Pi, you fit install am by running dis command:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Run dis command for your Terminal, either for the Pi or while connected through VS Code and remote SSH session, to see information about the microphone wey connect:

    ```sh
    arecord -l
    ```

    You go see list of microphones wey connect. E go look something like dis:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    If you get only one microphone, you suppose see only one item. E fit hard to set up microphones for Linux, so e easiest to use only one microphone and unplug any others.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Task - connect and set up di speaker

1. Connect di speakers with the correct method.

1. Run dis command for your Terminal, either for the Pi or while connected through VS Code and remote SSH session, to see information about the speakers wey connect:

    ```sh
    aplay -l
    ```

    You go see list of speakers wey connect. E go look something like dis:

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

    You go always see `card 0: Headphones` because na the headphone jack wey dey inside di device. If you don add more speakers, like USB speaker, you go see am for the list too.

1. If you dey use extra speaker, instead of speaker or headphones wey connect to the headphone jack wey dey inside di device, you need set am as the default. To do am, run dis command:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Dis go open configuration file for `nano`, na text editor wey dey work for Terminal. Use arrow keys for your keyboard scroll down until you find dis line:

    ```output
    defaults.pcm.card 0
    ```

    Change the value from `0` to the card number of the card wey you wan use from the list wey come back from the call to `aplay -l`. For example, for the output above, dey get second sound card wey dem call `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, wey dey use card 1. To use am, I go change the line to:

    ```output
    defaults.pcm.card 1
    ```

    Set dis value to the correct card number. You fit move go the number with arrow keys for your keyboard, then delete am and type the new number like normal when you dey edit text files.

1. Save di changes and close the file by pressing `Ctrl+x`. Press `y` to save di file, then press `return` to choose the file name.

### Task - test di microphone and speaker

1. Run dis command to record 5 seconds of audio through the microphone:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    As dis command dey run, make noise into the microphone, like talk, sing, beatbox, play instrument or anything wey you like.

1. After 5 seconds, di recording go stop. Run dis command to play the audio back:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    You go hear the audio play back through the speakers. Adjust the volume for your speaker as e need be.

1. If you need adjust the volume of the microphone port wey dey inside di device, or adjust the microphone gain, you fit use the `alsamixer` utility. You fit read more about dis utility for the [Linux alsamixer man page](https://linux.die.net/man/1/alsamixer)

1. If you get errors when you dey play the audio back, check the card wey you set as the `defaults.pcm.card` for the `alsa.conf` file.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->