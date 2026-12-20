# Nastavení mikrofonu a reproduktorů – Raspberry Pi

V této části lekce připojíte k Raspberry Pi mikrofon a reproduktory.

## Hardware

Raspberry Pi potřebuje mikrofon.

Raspberry Pi nemá vestavěný mikrofon, takže budete potřebovat externí. Existuje několik možností:

* Mikrofon USB
* Náhlavní souprava USB
* USB konferenční reproduktor s mikrofonem
* Zvukový adaptér USB a mikrofon s 3,5mm konektorem
* [HAT ReSpeaker 2-Mics Pi](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi nepodporuje všechny mikrofony Bluetooth, takže pokud máte mikrofon nebo náhlavní soupravu Bluetooth, může se vyskytnout problém se spárováním nebo zachycením zvuku.

Raspberry Pi mají 3,5mm konektor pro sluchátka. Můžete k němu připojit sluchátka, náhlavní soupravu nebo reproduktor. Reproduktory můžete připojit také pomocí:

* Zvuku HDMI přes monitor nebo televizor
* Reproduktorů USB
* Náhlavní soupravy USB
* USB konferenčního reproduktoru s mikrofonem
* [HATu ReSpeaker 2-Mics Pi](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) s připojeným reproduktorem, a to buď ke 3,5mm konektoru, nebo k portu JST

## Připojení a konfigurace mikrofonu a reproduktorů

Je třeba připojit a nakonfigurovat mikrofon a reproduktory.

### Úkol – připojení a konfigurace mikrofonu

1. Připojte mikrofon vhodným způsobem. Můžete ho například připojit k jednomu z portů USB.

1. Pokud používáte HAT ReSpeaker 2-Mics Pi, můžete odejmout základní HAT Grove a nasadit na jeho místo HAT ReSpeaker.

    ![Raspberry Pi s HATem ReSpeaker](../../../../../translated_images/cs/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Později v této lekci budete potřebovat tlačítko Grove, které je ale součástí tohoto HATu, takže základní HAT Grove není potřeba.

    Po nasazení HATu bude potřeba nainstalovat ovladače. Postupujte podle pokynů [Seeed pro začátečníky](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) k instalaci ovladačů.

    > ⚠️ Pokyny používají `git` ke klonování úložiště. Pokud na Raspberry Pi nemáte nainstalovaný `git` , můžete ho nainstalovat spuštěním následujícího příkazu:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Zobrazte informace o připojeném mikrofonu spuštěním následujícího příkazu v Terminálu na Raspberry Pi nebo při připojení přes VS Code a vzdálenou relaci SSH:

    ```sh
    arecord -l
    ```

    Zobrazí se seznam připojených mikrofonů. Může vypadat například takto:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Pokud máte jen jeden mikrofon, měl by se zobrazit pouze jeden záznam. Konfigurace mikrofonů může být v Linuxu složitá, proto je nejjednodušší používat jen jeden mikrofon a všechny ostatní odpojit.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Úkol – připojení a konfigurace reproduktoru

1. Připojte reproduktory vhodným způsobem.

1. Zobrazte informace o připojených reproduktorech spuštěním následujícího příkazu v Terminálu na Raspberry Pi nebo při připojení přes VS Code a vzdálenou relaci SSH:

    ```sh
    aplay -l
    ```

    Zobrazí se seznam připojených reproduktorů. Může vypadat například takto:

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

    Vždy se zobrazí `card 0: Headphones` protože jde o vestavěný konektor pro sluchátka. Pokud jste připojili další reproduktory, například reproduktor USB, zobrazí se také v seznamu.

1. Pokud používáte další reproduktor, nikoli reproduktor nebo sluchátka připojená k vestavěnému konektoru pro sluchátka, je třeba ho nastavit jako výchozí. Proveďte to spuštěním následujícího příkazu:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Tím se otevře konfigurační soubor v editoru `nano`, textovém editoru v Terminálu. Pomocí šipek na klávesnici přejděte dolů, dokud nenajdete následující řádek:

    ```output
    defaults.pcm.card 0
    ```

    Změňte hodnotu z `0` na číslo karty, kterou chcete použít ze seznamu vráceného příkazem `aplay -l`. Například ve výstupu výše je druhá zvuková karta s názvem `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, používající kartu 1. Pokud bych ji chtěl použít, upravil bych řádek takto:

    ```output
    defaults.pcm.card 1
    ```

    Nastavte tuto hodnotu na odpovídající číslo karty. Pomocí šipek na klávesnici přejděte na číslo, pak ho smažte a zadejte nové jako při běžné úpravě textového souboru.

1. Uložte změny a zavřete soubor stisknutím `Ctrl+x`. Stisknutím `y` soubor uložíte a stisknutím `return` vyberete název souboru.

### Úkol – otestování mikrofonu a reproduktoru

1. Spuštěním následujícího příkazu nahrajte pomocí mikrofonu 5 sekund zvuku:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Během běhu tohoto příkazu vytvářejte u mikrofonu zvuk, například mluvte, zpívejte, beatboxujte, hrajte na hudební nástroj nebo dělejte cokoli, co vás napadne.

1. Po 5 sekundách se nahrávání zastaví. Spuštěním následujícího příkazu přehrajte zvuk:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Zvuk se přehraje přes reproduktory. Podle potřeby upravte hlasitost na reproduktoru.

1. Pokud potřebujete upravit hlasitost vestavěného mikrofonního portu nebo zesílení mikrofonu, můžete použít nástroj `alsamixer` . Více informací o tomto nástroji najdete na stránce [příručky Linuxu k alsamixeru](https://linux.die.net/man/1/alsamixer)

1. Pokud se při přehrávání zvuku objeví chyby, zkontrolujte kartu nastavenou jako `defaults.pcm.card` v souboru `alsa.conf` .‌

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->