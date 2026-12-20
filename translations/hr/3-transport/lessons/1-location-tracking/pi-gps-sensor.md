# Čitanje GPS podataka – Raspberry Pi

U ovom dijelu lekcije dodat ćete GPS senzor na Raspberry Pi i očitavati podatke s njega.

## Hardver

Raspberry Pi treba GPS senzor.

Senzor koji ćete koristiti je [Grove GPS Air530 senzor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ovaj se senzor može povezati s više GPS sustava radi brzog i preciznog određivanja položaja. Sastoji se od 2 dijela – osnovne elektronike senzora i vanjske antene povezane tankom žicom koja prima radiovalove sa satelita.

Ovo je UART senzor, pa šalje GPS podatke putem UART-a.

## Povezivanje GPS senzora

Grove GPS senzor može se povezati s Raspberry Pi-jem.

### Zadatak – povezivanje GPS senzora

Povežite GPS senzor.

![Grove GPS senzor](../../../../../translated_images/hr/grove-gps-sensor.247943bf69b03f0d.webp)

1. Umetnite jedan kraj Grove kabela u utičnicu na GPS senzoru. Može se umetnuti samo na jedan način.

1. Dok je Raspberry Pi isključen, spojite drugi kraj Grove kabela na UART utičnicu označenu **UART** na Grove Base Hatu pričvršćenom na Pi. Ta se utičnica nalazi u srednjem redu, na strani najbližoj utoru za SD karticu, na suprotnom kraju od USB priključaka i Ethernet utičnice.

    ![Grove GPS senzor spojen na UART utičnicu](../../../../../translated_images/hr/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Postavite GPS senzor tako da njegova antena ima nesmetan pogled na nebo – najbolje pokraj otvorenog prozora ili na otvorenom. Lakše je dobiti jasniji signal ako ništa ne zaklanja antenu.

## Programiranje GPS senzora

Sada se Raspberry Pi može programirati za upotrebu spojenog GPS senzora.

### Zadatak – programiranje GPS senzora

Programirajte uređaj.

1. Uključite Pi i pričekajte da se pokrene

1. GPS senzor ima 2 LED diode – plavu koja treperi pri prijenosu podataka i zelenu koja treperi svake sekunde pri primanju podataka sa satelita. Provjerite treperi li plava LED dioda kad uključite Pi. Nakon nekoliko minuta zelena LED dioda počet će treperiti; ako ne počne, možda ćete morati premjestiti antenu.

1. Pokrenite VS Code izravno na Pi-ju ili se povežite putem proširenja Remote SSH.

    > ⚠️ Ako je potrebno, pogledajte [upute za postavljanje i pokretanje VS Codea u 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Noviji modeli Raspberry Pi-ja koji podržavaju Bluetooth imaju sukob između serijskog priključka koji upotrebljava Bluetooth i onoga koji upotrebljava Grove UART priključak. Da biste to riješili, učinite sljedeće:

    1. U terminalu VS Codea uredite `/boot/config.txt` datoteku pomoću `nano`, ugrađenog uređivača teksta u terminalu, sljedećom naredbom:

        ```sh
        sudo nano /boot/config.txt
        ```

        > Ovu datoteku ne možete uređivati u VS Codeu jer je morate urediti pomoću `sudo` povišenih ovlasti. VS Code se ne pokreće s tim ovlastima.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Možete zalijepiti tekst uobičajenim tipkovnim prečacima za svoj uređaj (`Ctrl+v` u sustavima Windows, Linux ili Raspberry Pi OS, `Cmd+v` u sustavu macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Ova datoteka sadrži nekoliko parova ključ/vrijednost razdvojenih razmacima. Uklonite sve parove ključ/vrijednost za ključ `console`. Vjerojatno će izgledati otprilike ovako:

        ```output
        console=serial0,115200 console=tty1 
        ```

        Do ovih unosa možete doći pomoću tipki sa strelicama, a zatim ih izbrisati uobičajenim tipkama `del` ili `backspace` tipkama.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        Nova verzija izgledat će ovako:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Slijedite gore navedene korake da biste spremili ovu datoteku i izašli iz nano uređivača

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. U terminalu izradite novu mapu u `pi` korisničkom početnom direktoriju pod nazivom `gps-sensor`. Izradite datoteku u toj mapi pod nazivom `app.py`.

1. Otvorite ovu mapu u VS Codeu

1. GPS modul šalje UART podatke putem serijskog priključka. Instalirajte `pyserial` Pip paket za komunikaciju sa serijskim priključkom iz Python koda:

    ```sh
    pip3 install pyserial
    ```

1. Dodajte sljedeći kod u svoju `app.py` datoteku:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Ovaj kod uvozi `serial` modul iz `pyserial` Pip paketa. Zatim se povezuje sa `/dev/ttyAMA0` serijskim priključkom – to je adresa serijskog priključka koji Grove Pi Base Hat upotrebljava za svoj UART priključak. Zatim briše sve postojeće podatke iz te serijske veze.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Pokrenite ovaj kod. Vidjet ćete sirovi izlaz GPS senzora, otprilike ovakav:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Ako pri zaustavljanju i ponovnom pokretanju koda dobijete neku od sljedećih pogrešaka, dodajte `try - except` blok u svoju while petlju.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) mapi.

😀 Vaš program za GPS senzor uspješno radi!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->