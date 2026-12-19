# Konfigurirajte mikrofon in zvočnike – Raspberry Pi

V tem delu lekcije boste Raspberry Pi-ju dodali mikrofon in zvočnike.

## Strojna oprema

Raspberry Pi potrebuje mikrofon.

Raspberry Pi nima vgrajenega mikrofona, zato boste morali priključiti zunanji mikrofon. To lahko storite na več načinov:

* Mikrofon USB
* Slušalke z mikrofonom USB
* Zvočnik za konferenčne klice USB
* Zvočni adapter USB in mikrofon s 3,5-milimetrskim priključkom
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Mikrofoni Bluetooth niso vsi podprti na Raspberry Pi-ju, zato lahko pri povezovanju ali zajemanju zvoka naletite na težave, če imate mikrofon ali slušalke Bluetooth.

Raspberry Pi-ji imajo 3,5-milimetrski priključek za slušalke. Uporabite ga lahko za priklop slušalk z mikrofonom, slušalk ali zvočnika. Zvočnike lahko priključite tudi prek:

* zvoka HDMI prek monitorja ali televizorja
* zvočnikov USB
* slušalk z mikrofonom USB
* zvočnika za konferenčne klice USB
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) s priključenim zvočnikom, bodisi prek 3,5-milimetrskega priključka bodisi prek priključka JST

## Priklop in konfiguracija mikrofona ter zvočnikov

Mikrofon in zvočnike je treba priključiti in konfigurirati.

### Naloga – priklop in konfiguracija mikrofona

1. Mikrofon priključite na ustrezen način. Priključite ga na primer v ena od vrat USB.

1. Če uporabljate ReSpeaker 2-Mics Pi HAT, lahko odstranite osnovni Grove HAT in na njegovo mesto namestite ReSpeaker HAT.

    ![Raspberry Pi z ReSpeaker HAT-om](../../../../../translated_images/sl/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Pozneje v tej lekciji boste potrebovali gumb Grove, vendar je eden vgrajen v ta HAT, zato osnovnega Grove HAT-a ne potrebujete.

    Glejte navodila za [začetek uporabe Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) kjer so navodila za namestitev gonilnika.

    > ⚠️ Navodila uporabljajo `git` za kloniranje repozitorija. Če na svojem Pi-ju nimate nameščenega `git` ga lahko namestite tako, da zaženete naslednji ukaz:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. V terminalu na Pi-ju ali v povezani seji VS Code z oddaljenim SSH-jem zaženite naslednji ukaz, da si ogledate informacije o priključenem mikrofonu:

    ```sh
    arecord -l
    ```

    Prikazal se bo seznam priključenih mikrofonov. Videti bo nekako takole:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Če predpostavimo, da imate samo en mikrofon, bi moral biti prikazan samo en vnos. Konfiguracija mikrofonov v Linuxu je lahko zapletena, zato je najlažje uporabljati samo en mikrofon in odklopiti vse druge.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Naloga – priklop in konfiguracija zvočnika

1. Zvočnike priključite na ustrezen način.

1. V terminalu na Pi-ju ali v povezani seji VS Code z oddaljenim SSH-jem zaženite naslednji ukaz, da si ogledate informacije o priključenih zvočnikih:

    ```sh
    aplay -l
    ```

    Prikazal se bo seznam priključenih zvočnikov. Videti bo nekako takole:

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

    Vedno boste videli `card 0: Headphones` saj gre za vgrajeni priključek za slušalke. Če ste dodali dodatne zvočnike, na primer zvočnik USB, bo prikazan tudi ta.

1. Če uporabljate dodatni zvočnik in ne zvočnika ali slušalk, priključenih na vgrajeni priključek za slušalke, ga morate nastaviti kot privzetega. To storite tako, da zaženete naslednji ukaz:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    S tem boste odprli konfiguracijsko datoteko v `nano`, urejevalniku besedila za terminal. S puščičnimi tipkami na tipkovnici se pomaknite navzdol, dokler ne najdete naslednje vrstice:

    ```output
    defaults.pcm.card 0
    ```

    Spremenite vrednost iz `0` v številko kartice, ki jo želite uporabiti s seznama, vrnjenega ob klicu `aplay -l`. Na primer, v zgornjem izpisu je druga zvočna kartica z imenom `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, ki uporablja kartico 1. Če bi jo želel uporabiti, bi vrstico spremenil v:

    ```output
    defaults.pcm.card 1
    ```

    To vrednost nastavite na ustrezno številko kartice. Do številke se lahko pomaknete s puščičnimi tipkami na tipkovnici, nato pa jo izbrišete in vnesete novo številko, kot običajno pri urejanju besedilnih datotek.

1. Spremembe shranite in zaprite datoteko s pritiskom na `Ctrl+x`. Pritisnite `y` za shranjevanje datoteke, nato pa `return` za izbiro imena datoteke.

### Naloga – preizkus mikrofona in zvočnika

1. Za snemanje 5 sekund zvoka prek mikrofona zaženite naslednji ukaz:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Med izvajanjem ukaza ustvarjajte zvok v mikrofon, na primer govorite, pojte, izvajajte beatbox, igrajte na instrument ali počnite, kar vam ustreza.

1. Po 5 sekundah se bo snemanje ustavilo. Za predvajanje zvoka zaženite naslednji ukaz:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Posneti zvok boste slišali prek zvočnikov. Po potrebi prilagodite izhodno glasnost zvočnika.

1. Če morate prilagoditi glasnost vgrajenega priključka za mikrofon ali ojačenje mikrofona, lahko uporabite pripomoček `alsamixer` . Več o tem pripomočku lahko preberete na strani [priročnika za Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Če se pri predvajanju zvoka prikažejo napake, preverite kartico, ki ste jo nastavili kot `defaults.pcm.card` v datoteki `alsa.conf` .datoteka.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->