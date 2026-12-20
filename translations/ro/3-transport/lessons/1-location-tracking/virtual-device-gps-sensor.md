# Citește datele GPS – hardware IoT virtual

În această parte a lecției, vei adăuga un senzor GPS dispozitivului IoT virtual și vei citi valorile de la acesta.

## Hardware virtual

Dispozitivul IoT virtual va utiliza un senzor GPS simulat, accesibil prin UART printr-un port serial.

Un senzor GPS fizic are o antenă care recepționează unde radio de la sateliții GPS și transformă semnalele GPS în date GPS. Versiunea virtuală simulează acest lucru permițându-ți să setezi o latitudine și o longitudine, să trimiți propoziții NMEA brute sau să încarci un fișier GPX cu mai multe locații, care pot fi returnate pe rând.

> 🎓 Propozițiile NMEA vor fi prezentate mai târziu în această lecție

### Adăugarea senzorului în CounterFit

Pentru a utiliza un senzor GPS virtual, trebuie să adaugi unul în aplicația CounterFit.

#### Sarcină – adăugarea senzorului în CounterFit

Adaugă senzorul GPS în aplicația CounterFit.

1. Creează pe computer o aplicație Python nouă într-un folder numit `gps-sensor` cu un singur fișier numit `app.py` și un mediu virtual Python, apoi adaugă pachetele Pip CounterFit.

    > ⚠️ Poți consulta [dacă este nevoie, instrucțiunile pentru crearea și configurarea unui proiect Python CounterFit din lecția 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instalează un pachet Pip suplimentar pentru a instala un shim CounterFit care poate comunica cu senzori bazați pe UART printr-o conexiune serială. Asigură-te că îl instalezi dintr-un terminal cu mediul virtual activat.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Asigură-te că aplicația web CounterFit rulează.

1. Creează un senzor GPS:

    1. În *Create sensor* caseta din panoul *Sensors* , deschide lista derulantă a casetei *Sensor type* și selectează *UART GPS*.

    1. Lasă *Port* setat la */dev/ttyAMA0*

    1. Selectează butonul **Add** pentru a crea senzorul GPS la portul `/dev/ttyAMA0`

    ![Setările senzorului GPS](../../../../../translated_images/ro/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Senzorul GPS va fi creat și va apărea în lista de senzori.

    ![Senzorul GPS creat](../../../../../translated_images/ro/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programarea senzorului GPS

Dispozitivul IoT virtual poate fi acum programat să utilizeze senzorul GPS virtual.

### Sarcină – programarea senzorului GPS

Programează aplicația senzorului GPS.

1. Asigură-te că `gps-sensor` aplicația este deschisă în VS Code

1. Deschide fișierul `app.py` fișier

1. Adaugă următorul cod în partea de sus a fișierului `app.py` pentru a conecta aplicația la CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adaugă următorul cod mai jos pentru a importa bibliotecile necesare, inclusiv biblioteca pentru portul serial CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Acest cod importă modulul `serial` din pachetul Pip `counterfit_shims_serial` . Apoi se conectează la portul `/dev/ttyAMA0` serial – aceasta este adresa portului serial utilizat de senzorul GPS virtual pentru portul său UART.

1. Adaugă următorul cod mai jos pentru a citi datele de la portul serial și a afișa valorile în consolă:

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

    Este definită o funcție numită `print_gps_data` care afișează în consolă linia transmisă acesteia.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Rulează acest cod, asigurându-te că folosești un terminal diferit de cel în care rulează aplicația CounterFit, astfel încât aceasta să rămână în execuție.

1. În aplicația CounterFit, modifică valoarea senzorului GPS. Poți face acest lucru în unul dintre următoarele moduri:

    * Setează **Source** la `Lat/Lon`, apoi setează explicit latitudinea, longitudinea și numărul de sateliți utilizați pentru obținerea poziției GPS. Această valoare va fi trimisă o singură dată, așa că bifează caseta **Repeat** pentru ca datele să se repete în fiecare secundă.

      ![Senzorul GPS cu latitudinea și longitudinea selectate](../../../../../translated_images/ro/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Setează **Source** la `NMEA` și adaugă propoziții NMEA în caseta de text. Toate aceste valori vor fi trimise, cu o întârziere de 1 secundă înainte ca fiecare nouă propoziție GGA ((fixare a poziției)) să poată fi citită.

      ![Senzorul GPS cu propozițiile NMEA setate](../../../../../translated_images/ro/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Poți folosi un instrument precum [nmeagen.org](https://www.nmeagen.org) pentru a genera aceste propoziții desenând pe o hartă. Aceste valori vor fi trimise o singură dată, așa că bifează caseta **Repeat** pentru ca datele să se repete la o secundă după ce au fost trimise toate.

    * Setează **Source** la GPX file și încarcă un fișier GPX cu locațiile traseului. Poți descărca fișiere GPX de pe mai multe site-uri populare de hărți și drumeții, precum [AllTrails](https://www.alltrails.com/). Aceste fișiere conțin mai multe locații GPS care alcătuiesc un traseu, iar senzorul GPS va returna fiecare locație nouă la intervale de 1 secundă.

      ![Senzorul GPS cu un fișier GPX setat](../../../../../translated_images/ro/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Aceste valori vor fi trimise o singură dată, așa că bifează caseta **Repeat** pentru ca datele să se repete la o secundă după ce au fost trimise toate.

    După ce ai configurat setările GPS, selectează butonul **Set** pentru a salva aceste valori în senzor.

1. Vei vedea datele brute de ieșire ale senzorului GPS, asemănătoare cu următoarele:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Poți găsi acest cod în folderul [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Programul senzorului GPS a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->