# Mjerenje vlažnosti tla – Raspberry Pi

U ovom ćete dijelu lekcije Raspberry Pi-ju dodati kapacitivni senzor vlage tla i očitati njegove vrijednosti.

## Hardver

Raspberry Pi treba kapacitivni senzor vlage tla.

Senzor koji ćete upotrijebiti jest [Kapacitivni senzor vlage tla](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), koji mjeri vlažnost tla otkrivanjem kapacitivnosti tla, svojstva koje se mijenja s promjenom vlažnosti tla. Kako se vlažnost tla povećava, napon se smanjuje.

Ovo je analogni senzor, pa koristi analogni pin i 10-bitni ADC u Grove Base Hatu na Pi-ju za pretvaranje napona u digitalni signal od 1 do 1.023. Zatim se šalje putem I<sup>2</sup>C-a preko GPIO pinova na Pi-ju.

### Povezivanje senzora vlage tla

Grove senzor vlage tla može se povezati s Raspberry Pi-jem.

#### Zadatak – povezivanje senzora vlage tla

Povežite senzor vlage tla.

![Grove senzor vlage tla](../../../../../translated_images/hr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Umetnite jedan kraj kabela Grove u priključnicu na senzoru vlage tla. Može se umetnuti samo u jednom smjeru.

1. Dok je Raspberry Pi isključen, povežite drugi kraj kabela Grove s analognom priključnicom označenom **A0** na Grove Base Hatu spojenom na Pi. Ta je priključnica druga zdesna, u nizu priključnica pokraj GPIO pinova.

![Grove senzor vlage tla povezan s priključnicom A0](../../../../../translated_images/hr/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Umetnite senzor vlage tla u tlo. Na njemu je oznaka najviše dopuštene razine – bijela crta preko senzora. Umetnite senzor do te crte, ali ne preko nje.

![Grove senzor vlage tla u tlu](../../../../../translated_images/hr/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programiranje senzora vlage tla

Sada se Raspberry Pi može programirati za upotrebu priključenog senzora vlage tla.

### Zadatak – programiranje senzora vlage tla

Programirajte uređaj.

1. Uključite Pi i pričekajte da se pokrene

1. Pokrenite VS Code izravno na Pi-ju ili se povežite putem proširenja Remote SSH.

    > ⚠️ Po potrebi možete pogledati [upute za postavljanje i pokretanje VS Codea u lekciji nightlight – 1. lekcija](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. U terminalu stvorite novu mapu u `pi` početnom direktoriju korisnika pod nazivom `soil-moisture-sensor`. U toj mapi stvorite datoteku pod nazivom `app.py`.

1. Otvorite tu mapu u VS Codeu

1. Dodajte sljedeći kod u `app.py` datoteku za uvoz potrebnih biblioteka:

    ```python
    import time
    from grove.adc import ADC
    ```

    Naredba `import time` uvozi `time` modul koji će se upotrijebiti kasnije u ovom zadatku.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Dodajte sljedeći kod ispod ovoga da biste stvorili instancu `ADC` klase:

    ```python
    adc = ADC()
    ```

1. Dodajte beskonačnu petlju koja čita podatke s ovog ADC-a na pinu A0 i ispisuje rezultat u konzolu. Zatim petlja može čekati 10 sekundi između očitanja.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Pokrenite Python aplikaciju. Očitanja vlažnosti tla prikazat će se u konzoli. Dodajte vodu u tlo ili izvadite senzor iz tla i pogledajte kako se vrijednost mijenja.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    U gornjem primjeru izlaza možete vidjeti kako napon pada dok se dodaje voda.

> 💁 Ovaj kod možete pronaći u mapi [koda/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Uspješno ste izradili program za senzor vlage tla!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->