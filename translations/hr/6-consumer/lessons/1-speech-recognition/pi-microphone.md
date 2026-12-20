# Konfiguriranje mikrofona i zvučnika – Raspberry Pi

U ovom ćete dijelu lekcije Raspberry Pi-ju dodati mikrofon i zvučnike.

## Hardver

Raspberry Pi treba mikrofon.

Pi nema ugrađeni mikrofon, pa ćete morati dodati vanjski. To možete učiniti na nekoliko načina:

* USB mikrofon
* USB slušalice s mikrofonom
* USB zvučnik s mikrofonom sve u jednom
* USB audioadapter i mikrofon s priključkom od 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi ne podržava sve Bluetooth mikrofone, pa biste mogli imati poteškoća s uparivanjem ili snimanjem zvuka ako imate Bluetooth mikrofon ili slušalice s mikrofonom.

Raspberry Pi uređaji imaju priključak za slušalice od 3,5 mm. Putem njega možete priključiti slušalice, slušalice s mikrofonom ili zvučnik. Zvučnike možete dodati i pomoću:

* HDMI zvuka putem monitora ili televizora
* USB zvučnika
* USB slušalica s mikrofonom
* USB zvučnika s mikrofonom sve u jednom
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) s priključenim zvučnikom, bilo na priključak od 3,5 mm ili na JST priključak

## Priključivanje i konfiguriranje mikrofona i zvučnika

Mikrofon i zvučnici moraju se priključiti i konfigurirati.

### Zadatak – priključivanje i konfiguriranje mikrofona

1. Priključite mikrofon odgovarajućim načinom. Primjerice, priključite ga u jedan od USB priključaka.

1. Ako koristite ReSpeaker 2-Mics Pi HAT, možete ukloniti Grove Base HAT i na njegovo mjesto postaviti ReSpeaker HAT.

    ![Raspberry Pi s ReSpeaker HAT-om](../../../../../translated_images/hr/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Grove tipka trebat će vam kasnije u ovoj lekciji, no na ovom je HAT-u već ugrađena, pa Grove Base HAT nije potreban.

    Nakon što postavite HAT, morat ćete instalirati neke upravljačke programe. Pogledajte [Seeedove upute za početak rada](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) za upute o instalaciji upravljačkih programa.

    > ⚠️ Upute koriste `git` za kloniranje repozitorija. Ako na Pi-ju nemate instaliran `git` , možete ga instalirati pokretanjem sljedeće naredbe:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Pokrenite sljedeću naredbu u terminalu na Pi-ju ili povezani putem VS Codea i udaljene SSH sesije kako biste vidjeli informacije o priključenom mikrofonu:

    ```sh
    arecord -l
    ```

    Vidjet ćete popis priključenih mikrofona. Izgledat će otprilike ovako:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Ako imate samo jedan mikrofon, trebali biste vidjeti samo jedan unos. Konfiguriranje mikrofona u Linuxu može biti zahtjevno, pa je najjednostavnije koristiti samo jedan mikrofon i isključiti sve ostale.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Zadatak – priključivanje i konfiguriranje zvučnika

1. Priključite zvučnike odgovarajućim načinom.

1. Pokrenite sljedeću naredbu u terminalu na Pi-ju ili povezani putem VS Codea i udaljene SSH sesije kako biste vidjeli informacije o priključenim zvučnicima:

    ```sh
    aplay -l
    ```

    Vidjet ćete popis priključenih zvučnika. Izgledat će otprilike ovako:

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

    Uvijek ćete vidjeti `card 0: Headphones` jer je to ugrađeni priključak za slušalice. Ako ste dodali dodatne zvučnike, primjerice USB zvučnik, vidjet ćete ih i na popisu.

1. Ako koristite dodatni zvučnik, a ne zvučnik ili slušalice priključene na ugrađeni priključak za slušalice, trebate ga postaviti kao zadani. Da biste to učinili, pokrenite sljedeću naredbu:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Time ćete otvoriti konfiguracijsku datoteku u `nano`, tekstnom uređivaču koji se koristi u terminalu. Pomičite se prema dolje pomoću tipki sa strelicama na tipkovnici dok ne pronađete sljedeći redak:

    ```output
    defaults.pcm.card 0
    ```

    Promijenite vrijednost iz `0` u broj kartice koju želite koristiti s popisa dobivenog pokretanjem naredbe `aplay -l`. Primjerice, u gornjem se izlazu nalazi druga zvučna kartica pod nazivom `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, koja koristi karticu 1. Da bih je koristio, izmijenio bih redak ovako:

    ```output
    defaults.pcm.card 1
    ```

    Postavite ovu vrijednost na odgovarajući broj kartice. Strelicama na tipkovnici pomaknite se do broja, a zatim ga izbrišite i upišite novi broj kao i pri uobičajenom uređivanju tekstnih datoteka.

1. Spremite promjene i zatvorite datoteku pritiskom na `Ctrl+x`. Pritisnite `y` da biste spremili datoteku, a zatim `return` da biste odabrali naziv datoteke.

### Zadatak – testiranje mikrofona i zvučnika

1. Pokrenite sljedeću naredbu da biste snimili 5 sekundi zvuka putem mikrofona:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Dok se naredba izvodi, stvarajte zvuk u mikrofon, primjerice govorite, pjevajte, beatboxajte, svirajte instrument ili radite što god želite.

1. Nakon 5 sekundi snimanje će se zaustaviti. Pokrenite sljedeću naredbu da biste reproducirali snimku:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Čut ćete reproducirani zvuk iz zvučnika. Po potrebi prilagodite izlaznu glasnoću zvučnika.

1. Ako trebate prilagoditi glasnoću ugrađenog priključka za mikrofon ili pojačanje mikrofona, možete koristiti uslužni program `alsamixer` . Više o tom uslužnom programu možete pročitati na stranici [priručnika za Linuxov alsamixer](https://linux.die.net/man/1/alsamixer)

1. Ako se pojave pogreške pri reprodukciji zvuka, provjerite karticu koju ste postavili kao `defaults.pcm.card` u datoteci `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->