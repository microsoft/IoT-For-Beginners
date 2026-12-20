# Konfigūruokite mikrofoną ir garsiakalbius – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite mikrofoną ir garsiakalbius.

## Aparatinė įranga

Raspberry Pi reikia mikrofono.

Raspberry Pi neturi integruoto mikrofono, todėl reikės prijungti išorinį. Tai galima padaryti keliais būdais:

* USB mikrofonas
* USB ausinės su mikrofonu
* USB garsiakalbis su mikrofonu
* USB garso adapteris ir mikrofonas su 3,5 mm kištuku
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi palaiko ne visus „Bluetooth“ mikrofonus, todėl naudojant „Bluetooth“ mikrofoną ar ausines gali kilti susiejimo arba garso įrašymo problemų.

Raspberry Pi turi 3,5 mm ausinių lizdą. Prie jo galite prijungti ausines su mikrofonu arba garsiakalbį. Garsiakalbius taip pat galite prijungti naudodami:

* HDMI garso išvestį per monitorių arba televizorių
* USB garsiakalbius
* USB ausines su mikrofonu
* USB garsiakalbį su mikrofonu
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) su prijungtu garsiakalbiu – prie 3,5 mm lizdo arba JST prievado

## Prijunkite ir sukonfigūruokite mikrofoną bei garsiakalbius

Mikrofoną ir garsiakalbius reikia prijungti ir sukonfigūruoti.

### Užduotis – prijungti ir sukonfigūruoti mikrofoną

1. Prijunkite mikrofoną tinkamu būdu. Pavyzdžiui, prijunkite jį prie vieno iš USB prievadų.

1. Jei naudojate ReSpeaker 2-Mics Pi HAT, galite nuimti „Grove“ pagrindo HAT ir į jo vietą įstatyti „ReSpeaker“ HAT.

    ![Raspberry Pi su „ReSpeaker“ HAT](../../../../../translated_images/lt/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Vėliau šioje pamokoje reikės „Grove“ mygtuko, tačiau jis jau įmontuotas šiame HAT, todėl „Grove“ pagrindo HAT nereikalingas.

    Įdėję HAT turėsite įdiegti tvarkykles. Žr. [„Seeed“ darbo pradžios instrukcijas](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) kuriose pateikiamos tvarkyklių diegimo instrukcijos.

    > ⚠️ Instrukcijose naudojama komanda `git` norint klonuoti saugyklą. Jei jūsų Pi nėra įdiegta programa `git` ją galite įdiegti vykdydami šią komandą:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Norėdami peržiūrėti informaciją apie prijungtą mikrofoną, terminale vykdykite šią komandą – pačiame Pi arba prisijungę per VS Code nuotoliniu SSH seansu:

    ```sh
    arecord -l
    ```

    Pamatysite prijungtų mikrofonų sąrašą. Jis atrodys maždaug taip:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Jei turite tik vieną mikrofoną, turėtumėte matyti tik vieną įrašą. Mikrofonų konfigūravimas sistemoje „Linux“ gali būti keblus, todėl paprasčiausia naudoti tik vieną mikrofoną ir atjungti visus kitus.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Užduotis – prijungti ir sukonfigūruoti garsiakalbį

1. Prijunkite garsiakalbius tinkamu būdu.

1. Norėdami peržiūrėti informaciją apie prijungtus garsiakalbius, terminale vykdykite šią komandą – pačiame Pi arba prisijungę per VS Code nuotoliniu SSH seansu:

    ```sh
    aplay -l
    ```

    Pamatysite prijungtų garsiakalbių sąrašą. Jis atrodys maždaug taip:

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

    Visada matysite `card 0: Headphones` nes tai yra integruotas ausinių lizdas. Jei prijungėte papildomų garsiakalbių, pavyzdžiui, USB garsiakalbį, matysite ir jį.

1. Jei naudojate papildomą garsiakalbį, o ne garsiakalbį ar ausines, prijungtus prie integruoto ausinių lizdo, turite jį nustatyti kaip numatytąjį. Norėdami tai padaryti, vykdykite šią komandą:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Bus atvertas konfigūracijos failas programoje `nano`– tekstų rengyklėje, veikiančioje terminale. Klaviatūros rodyklių klavišais slinkite žemyn, kol rasite šią eilutę:

    ```output
    defaults.pcm.card 0
    ```

    Pakeiskite reikšmę iš `0` į norimos naudoti kortelės numerį iš sąrašo, gauto vykdant komandą `aplay -l`. Pavyzdžiui, aukščiau pateiktame išvesties tekste yra antroji garso plokštė, pavadinta `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, kurios numeris yra 1. Norint ją naudoti, eilutę reikėtų pakeisti taip:

    ```output
    defaults.pcm.card 1
    ```

    Nustatykite tinkamą kortelės numerį. Rodyklių klavišais pereikite prie numerio, tada ištrinkite jį ir įrašykite naują taip, kaip įprastai redaguodami tekstinius failus.

1. Išsaugokite pakeitimus ir užverkite failą paspausdami `Ctrl+x`. Paspauskite `y` norėdami išsaugoti failą, tada `return` norėdami pasirinkti failo pavadinimą.

### Užduotis – išbandyti mikrofoną ir garsiakalbį

1. Norėdami įrašyti 5 sekundžių garsą per mikrofoną, vykdykite šią komandą:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Kol ši komanda vykdoma, skleiskite garsą į mikrofoną, pavyzdžiui, kalbėkite, dainuokite, beatboxuokite, grokite instrumentu ar darykite ką tik norite.

1. Įrašymas sustos po 5 sekundžių. Norėdami paleisti įrašą, vykdykite šią komandą:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Garsas bus atkurtas per garsiakalbius. Jei reikia, sureguliuokite garsiakalbių išvesties garsumą.

1. Jei reikia reguliuoti integruoto mikrofono prievado garsumą arba mikrofono stiprinimą, galite naudoti `alsamixer` paslaugų programą. Daugiau apie ją galite sužinoti [„Linux“ alsamixer vadovo puslapyje](https://linux.die.net/man/1/alsamixer)

1. Jei atkuriant garsą įvyksta klaidų, patikrinkite, ar kortelė, kurią nustatėte kaip `defaults.pcm.card` faile `alsa.conf` yra tinkama.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->