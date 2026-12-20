# Nastavenie mikrofónu a reproduktorov – Raspberry Pi

V tejto časti lekcie pridáte k zariadeniu Raspberry Pi mikrofón a reproduktory.

## Hardvér

Raspberry Pi potrebuje mikrofón.

Raspberry Pi nemá vstavaný mikrofón, preto budete musieť pripojiť externý. Môžete to urobiť viacerými spôsobmi:

* Mikrofón USB
* Náhlavná súprava USB
* USB konferenčný reproduktor
* Zvukový adaptér USB a mikrofón s 3,5 mm konektorom
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Mikrofóny Bluetooth nie sú na Raspberry Pi podporované všetky, takže ak máte mikrofón alebo náhlavnú súpravu Bluetooth, môžu sa vyskytnúť problémy so spárovaním alebo zachytávaním zvuku.

Zariadenia Raspberry Pi majú 3,5 mm konektor na slúchadlá. Môžete k nemu pripojiť slúchadlá, náhlavnú súpravu alebo reproduktor. Reproduktory môžete pripojiť aj pomocou:

* zvuku HDMI cez monitor alebo televízor
* reproduktorov USB
* náhlavnej súpravy USB
* USB konferenčného reproduktora
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) s pripojeným reproduktorom, buď ku konektoru 3,5 mm, alebo k portu JST

## Pripojenie a nastavenie mikrofónu a reproduktorov

Mikrofón a reproduktory treba pripojiť a nastaviť.

### Úloha – pripojenie a nastavenie mikrofónu

1. Pripojte mikrofón vhodným spôsobom. Môžete ho napríklad pripojiť k jednému z portov USB.

1. Ak používate ReSpeaker 2-Mics Pi HAT, môžete odstrániť základný kryt Grove a na jeho miesto nasadiť kryt ReSpeaker.

    ![Raspberry Pi s krytom ReSpeaker](../../../../../translated_images/sk/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Tlačidlo Grove budete v tejto lekcii potrebovať neskôr, ale tento kryt ho už obsahuje, takže základný kryt Grove nie je potrebný.

    Po nasadení krytu budete musieť nainštalovať ovládače. Pozrite si [pokyny Seeed na začiatok](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) s pokynmi na inštaláciu ovládača.

    > ⚠️ Pokyny používajú `git` na klonovanie úložiska. Ak vo svojom Pi nemáte nainštalovaný `git` môžete ho nainštalovať spustením nasledujúceho príkazu:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Ak chcete zobraziť informácie o pripojenom mikrofóne, spustite v termináli nasledujúci príkaz buď priamo na Pi, alebo po pripojení cez VS Code a vzdialenú reláciu SSH:

    ```sh
    arecord -l
    ```

    Zobrazí sa zoznam pripojených mikrofónov. Bude vyzerať približne takto:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Ak máte iba jeden mikrofón, mal by sa zobraziť iba jeden záznam. Nastavenie mikrofónov v systéme Linux môže byť zložité, preto je najjednoduchšie používať iba jeden mikrofón a všetky ostatné odpojiť.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Úloha – pripojenie a nastavenie reproduktora

1. Pripojte reproduktory vhodným spôsobom.

1. Ak chcete zobraziť informácie o pripojených reproduktoroch, spustite v termináli nasledujúci príkaz buď priamo na Pi, alebo po pripojení cez VS Code a vzdialenú reláciu SSH:

    ```sh
    aplay -l
    ```

    Zobrazí sa zoznam pripojených reproduktorov. Bude vyzerať približne takto:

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

    Vždy sa zobrazí `card 0: Headphones` pretože ide o vstavaný konektor na slúchadlá. Ak ste pripojili ďalšie reproduktory, napríklad reproduktor USB, zobrazí sa aj ten.

1. Ak používate ďalší reproduktor, a nie reproduktor alebo slúchadlá pripojené k vstavanému konektoru na slúchadlá, musíte ho nastaviť ako predvolený. Urobíte to spustením nasledujúceho príkazu:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Tým sa otvorí konfiguračný súbor v editore `nano`, čo je textový editor v termináli. Pomocou šípok na klávesnici prejdite nadol, kým nenájdete nasledujúci riadok:

    ```output
    defaults.pcm.card 0
    ```

    Zmeňte hodnotu z `0` na číslo karty, ktorú chcete použiť zo zoznamu zobrazeného po spustení príkazu `aplay -l`. Vo vyššie uvedenom výstupe je napríklad druhá zvuková karta s názvom `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, ktorá používa kartu 1. Ak ju chcete použiť, zmenil by som riadok na:

    ```output
    defaults.pcm.card 1
    ```

    Nastavte túto hodnotu na príslušné číslo karty. Pomocou šípok na klávesnici môžete prejsť na číslo a potom ho pri úprave textových súborov bežným spôsobom vymazať a zadať nové.

1. Uložte zmeny a zatvorte súbor stlačením `Ctrl+x`. Stlačením `y` uložíte súbor a potom stlačením `return` vyberiete názov súboru.

### Úloha – testovanie mikrofónu a reproduktora

1. Spustite nasledujúci príkaz, ktorý nahrá 5 sekúnd zvuku cez mikrofón:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Počas vykonávania príkazu vydávajte do mikrofónu zvuky, napríklad rozprávajte, spievajte, beatboxujte, hrajte na hudobný nástroj alebo robte čokoľvek, čo vám napadne.

1. Nahrávanie sa po 5 sekundách zastaví. Prehrajte zvuk spustením nasledujúceho príkazu:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Zvuk sa prehrá cez reproduktory. Podľa potreby upravte hlasitosť na reproduktore.

1. Ak potrebujete upraviť hlasitosť vstavaného mikrofónového portu alebo zosilnenie mikrofónu, môžete použiť nástroj `alsamixer` . Viac informácií o tomto nástroji nájdete na stránke [manuálovej stránke Linuxu pre alsamixer](https://linux.die.net/man/1/alsamixer)

1. Ak sa pri prehrávaní zvuku vyskytnú chyby, skontrolujte kartu, ktorú ste nastavili ako `defaults.pcm.card` v súbore `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->