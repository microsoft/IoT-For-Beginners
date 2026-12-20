# Čitanje GPS podataka – virtualni IoT hardver

U ovom ćete dijelu lekcije virtualnom IoT uređaju dodati GPS senzor i čitati njegove vrijednosti.

## Virtualni hardver

Virtualni IoT uređaj koristit će simulirani GPS senzor kojem se pristupa putem UART-a preko serijskog priključka.

Fizički GPS senzor ima antenu za primanje radiovalova sa GPS satelita i pretvaranje GPS signala u GPS podatke. Virtualna inačica simulira taj postupak tako što omogućuje postavljanje geografske širine i dužine, slanje sirovih NMEA rečenica ili prijenos GPX datoteke s više lokacija koje se mogu uzastopno dohvaćati.

> 🎓 NMEA rečenice obradit ćemo kasnije u ovoj lekciji

### Dodavanje senzora u CounterFit

Da biste koristili virtualni GPS senzor, morate ga dodati u aplikaciju CounterFit

#### Zadatak – dodajte senzor u CounterFit

Dodajte GPS senzor u aplikaciju CounterFit.

1. Izradite novu Python aplikaciju na računalu u mapi naziva `gps-sensor` s jednom datotekom naziva `app.py` i Python virtualnim okruženjem te dodajte pip pakete za CounterFit.

    > ⚠️ Po potrebi pogledajte [upute za izradu i postavljanje Python projekta za CounterFit u 1. lekciji](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instalirajte dodatni Pip paket da biste instalirali prilagodnik za CounterFit koji može komunicirati sa senzorima temeljenima na UART-u putem serijske veze. Instalirajte ga u terminalu s aktiviranim virtualnim okruženjem.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Provjerite je li web-aplikacija CounterFit pokrenuta

1. Izradite GPS senzor:

    1. U okviru *Stvaranje senzora* na ploči *Senzori* otvorite padajući popis *Vrsta senzora* i odaberite *UART GPS*.

    1. Ostavite polje *Priključak* postavljeno na */dev/ttyAMA0*

    1. Odaberite gumb **Dodaj** da biste izradili GPS senzor na priključku `/dev/ttyAMA0`

    ![Postavke GPS senzora](../../../../../translated_images/hr/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS senzor bit će izrađen i prikazan na popisu senzora.

    ![Izrađeni GPS senzor](../../../../../translated_images/hr/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programiranje GPS senzora

Virtualni IoT uređaj sada se može programirati za korištenje virtualnog GPS senzora.

### Zadatak – programirajte GPS senzor

Programirajte aplikaciju za GPS senzor.

1. Provjerite je li `gps-sensor` aplikacija otvorena u VS Codeu

1. Otvorite `app.py` datoteku

1. Dodajte sljedeći kod na početak datoteke `app.py` da biste povezali aplikaciju s CounterFitom:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ispod toga dodajte sljedeći kod za uvoz potrebnih biblioteka, uključujući biblioteku za serijski priključak CounterFita:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Ovaj kod uvozi modul `serial` iz modula `counterfit_shims_serial` Pip paketa. Zatim se povezuje sa `/dev/ttyAMA0` serijskim priključkom – to je adresa serijskog priključka koji virtualni GPS senzor koristi za svoj UART priključak.

1. Ispod toga dodajte sljedeći kod za čitanje sa serijskog priključka i ispis vrijednosti na konzolu:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Definirana je funkcija naziva `print_gps_data` koja ispisuje redak koji joj je proslijeđen na konzolu.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Pokrenite ovaj kod u drugom terminalu, a ne u onom u kojem je pokrenuta aplikacija CounterFit, kako bi aplikacija CounterFit ostala pokrenuta.

1. U aplikaciji CounterFit promijenite vrijednost GPS senzora. To možete učiniti na jedan od sljedećih načina:

    * Postavite **Izvor** na `Lat/Lon`, a zatim postavite točnu geografsku širinu i dužinu te broj satelita korištenih za određivanje GPS položaja. Ta će se vrijednost poslati samo jednom, stoga označite okvir **Ponavljanje** kako bi se podaci ponavljali svake sekunde.

      ![GPS senzor s odabranom geografskom širinom i dužinom](../../../../../translated_images/hr/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Postavite **Izvor** na `NMEA` i dodajte NMEA rečenice u tekstni okvir. Sve će se te vrijednosti poslati, uz odgodu od 1 sekunde prije svake nove GGA (određivanja položaja) rečenice koja se može pročitati.

      ![GPS senzor s postavljenim NMEA rečenicama](../../../../../translated_images/hr/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Možete upotrijebiti alat kao što je [nmeagen.org](https://www.nmeagen.org) za generiranje tih rečenica crtanjem na karti. Te će se vrijednosti poslati samo jednom, stoga označite okvir **Ponavljanje** kako bi se podaci ponovili jednu sekundu nakon što se svi pošalju.

    * Postavite **Izvor** na GPX datoteku i prenesite GPX datoteku s lokacijama rute. GPX datoteke možete preuzeti s brojnih popularnih stranica za kartiranje i planinarenje, kao što je [AllTrails](https://www.alltrails.com/). Te datoteke sadrže više GPS lokacija koje čine rutu, a GPS senzor vraćat će svaku novu lokaciju u razmacima od 1 sekunde.

      ![GPS senzor s postavljenom GPX datotekom](../../../../../translated_images/hr/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Te će se vrijednosti poslati samo jednom, stoga označite okvir **Ponavljanje** kako bi se podaci ponovili jednu sekundu nakon što se svi pošalju.

    Nakon što konfigurirate postavke GPS-a, odaberite gumb **Postavi** da biste primijenili te vrijednosti na senzor.

1. Vidjet ćete sirovi izlaz GPS senzora, otprilike ovako:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Program GPS senzora uspješno je dovršen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->