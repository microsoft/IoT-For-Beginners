# Podešavanje mikrofona i zvučnika - Raspberry Pi

U ovom delu lekcije dodaćete mikrofon i zvučnike na Raspberry Pi.

## Hardver

Raspberry Pi-ju je potreban mikrofon.

Pi nema ugrađen mikrofon, pa ćete morati da dodate spoljni mikrofon. Postoji više načina da to uradite:

* USB mikrofon
* USB slušalice sa mikrofonom
* USB zvučnik sa mikrofonom, sve u jednom
* USB audio adapter i mikrofon sa priključkom od 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Nisu svi Bluetooth mikrofoni podržani na Raspberry Pi-ju, pa ako imate Bluetooth mikrofon ili slušalice sa mikrofonom, možda ćete imati problema sa uparivanjem ili snimanjem zvuka.

Raspberry Pi uređaji imaju priključak za slušalice od 3,5 mm. Možete ga koristiti za povezivanje slušalica, slušalica sa mikrofonom ili zvučnika. Zvučnike možete povezati i preko:

* HDMI zvuka preko monitora ili televizora
* USB zvučnici
* USB slušalice sa mikrofonom
* USB zvučnik sa mikrofonom, sve u jednom
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) sa priključenim zvučnikom, bilo na priključak od 3,5 mm ili na JST priključak

## Povezivanje i podešavanje mikrofona i zvučnika

Mikrofon i zvučnici moraju da se povežu i podese.

### Zadatak – povezivanje i podešavanje mikrofona

1. Povežite mikrofon odgovarajućim načinom. Na primer, povežite ga preko jednog od USB priključaka.

1. Ako koristite ReSpeaker 2-Mics Pi HAT, možete da uklonite Grove osnovni HAT, a zatim da postavite ReSpeaker HAT na njegovo mesto.

    ![Raspberry Pi sa ReSpeaker HAT-om](../../../../../translated_images/sr/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Kasnije u ovoj lekciji biće vam potrebno Grove dugme, ali ono je ugrađeno u ovaj HAT, tako da Grove osnovni HAT nije potreban.

    Kada postavite HAT, moraćete da instalirate neke upravljačke programe. Pogledajte [Seeed uputstva za početak](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) za uputstva za instalaciju upravljačkih programa.

    > ⚠️ Uputstva koriste `git` za kloniranje repozitorijuma. Ako nemate `git` instaliran na Pi-ju, možete da ga instalirate pokretanjem sledeće komande:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Pokrenite sledeću komandu u Terminalu, bilo na Pi-ju ili povezani preko VS Code-a i udaljene SSH sesije, da biste videli informacije o povezanom mikrofonu:

    ```sh
    arecord -l
    ```

    Prikazaće se spisak povezanih mikrofona. Izgledaće otprilike ovako:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Ako imate samo jedan mikrofon, trebalo bi da vidite samo jedan unos. Podešavanje mikrofona u Linuxu može biti komplikovano, pa je najlakše koristiti samo jedan mikrofon i isključiti sve ostale.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Zadatak – povezivanje i podešavanje zvučnika

1. Povežite zvučnike odgovarajućim načinom.

1. Pokrenite sledeću komandu u Terminalu, bilo na Pi-ju ili povezani preko VS Code-a i udaljene SSH sesije, da biste videli informacije o povezanim zvučnicima:

    ```sh
    aplay -l
    ```

    Prikazaće se spisak povezanih zvučnika. Izgledaće otprilike ovako:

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

    Uvek ćete videti `card 0: Headphones` jer je to ugrađeni priključak za slušalice. Ako ste dodali još zvučnika, na primer USB zvučnik, i on će biti prikazan na spisku.

1. Ako koristite dodatni zvučnik, a ne zvučnik ili slušalice povezane na ugrađeni priključak za slušalice, potrebno je da ga podesite kao podrazumevani. Da biste to uradili, pokrenite sledeću komandu:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Otvoriće se konfiguraciona datoteka u `nano`, tekstualnom uređivaču koji radi u terminalu. Pomoću tastera sa strelicama na tastaturi pomerajte se nadole dok ne pronađete sledeći red:

    ```output
    defaults.pcm.card 0
    ```

    Promenite vrednost iz `0` u broj kartice koju želite da koristite sa spiska dobijenog pokretanjem komande `aplay -l`. Na primer, u gornjem izlazu postoji druga zvučna kartica pod nazivom `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, koja koristi karticu 1. Da bih je koristio, izmenio bih red ovako:

    ```output
    defaults.pcm.card 1
    ```

    Postavite ovu vrednost na odgovarajući broj kartice. Pomoću tastera sa strelicama na tastaturi možete da dođete do broja, a zatim ga obrišete i unesete novi broj kao i obično prilikom uređivanja tekstualnih datoteka.

1. Sačuvajte izmene i zatvorite datoteku pritiskom na `Ctrl+x`. Pritisnite `y` da biste sačuvali datoteku, a zatim `return` da biste izabrali ime datoteke.

### Zadatak – testiranje mikrofona i zvučnika

1. Pokrenite sledeću komandu da biste snimili 5 sekundi zvuka preko mikrofona:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Dok se ova komanda izvršava, pravite zvukove u mikrofon, na primer govorite, pevajte, bitboksujte, svirajte neki instrument ili radite šta god želite.

1. Posle 5 sekundi snimanje će se zaustaviti. Pokrenite sledeću komandu da biste reprodukovali zvuk:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Čućete reprodukciju zvuka preko zvučnika. Po potrebi podesite jačinu zvuka na zvučniku.

1. Ako treba da podesite jačinu zvuka ugrađenog priključka za mikrofon ili pojačanje mikrofona, možete da koristite uslužni program `alsamixer` . Više o ovom uslužnom programu možete da pročitate na stranici [Linux alsamixer man stranici](https://linux.die.net/man/1/alsamixer)

1. Ako dobijete greške pri reprodukciji zvuka, proverite karticu koju ste postavili kao `defaults.pcm.card` u datoteci `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->