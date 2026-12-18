# Dirvožemio drėgmės matavimas – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite talpinį dirvožemio drėgmės jutiklį ir nuskaitysite jo reikšmes.

## Aparatinė įranga

Raspberry Pi reikia talpinio dirvožemio drėgmės jutiklio.

Naudosite jutiklį – [talpinį dirvožemio drėgmės jutiklį](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), kuris matuoja dirvožemio drėgmę nustatydamas dirvožemio talpą – savybę, kuri kinta keičiantis dirvožemio drėgmei. Didėjant dirvožemio drėgmei, įtampa mažėja.

Tai analoginis jutiklis, todėl jis naudoja analoginį kontaktą, o Grove Base Hat plokštėje, prijungtoje prie Pi, esantis 10 bitų ADC keičia įtampą į skaitmeninį signalą nuo 1 iki 1 023. Tada signalas siunčiamas per I<sup>2</sup>C per Pi GPIO kontaktus.

### Prijunkite dirvožemio drėgmės jutiklį

Grove dirvožemio drėgmės jutiklį galima prijungti prie Raspberry Pi.

#### Užduotis – prijunkite dirvožemio drėgmės jutiklį

Prijunkite dirvožemio drėgmės jutiklį.

![Grove dirvožemio drėgmės jutiklis](../../../../../translated_images/lt/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Vieną Grove kabelio galą įkiškite į dirvožemio drėgmės jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Išjungę Raspberry Pi, kitą Grove kabelio galą prijunkite prie analoginio lizdo, pažymėto **A0** , esančio prie Pi prijungtoje Grove Base Hat plokštėje. Šis lizdas yra antras iš dešinės, lizdų eilėje šalia GPIO kontaktų.

![Grove dirvožemio drėgmės jutiklis, prijungtas prie A0 lizdo](../../../../../translated_images/lt/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Įsmeikite dirvožemio drėgmės jutiklį į dirvožemį. Ant jo yra didžiausio įsmeigimo gylio žyma – balta linija. Įsmeikite jutiklį iki šios linijos, bet ne už jos.

![Grove dirvožemio drėgmės jutiklis dirvožemyje](../../../../../translated_images/lt/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programuokite dirvožemio drėgmės jutiklį

Dabar Raspberry Pi galima užprogramuoti taip, kad jis naudotų prijungtą dirvožemio drėgmės jutiklį.

### Užduotis – užprogramuokite dirvožemio drėgmės jutiklį

Užprogramuokite įrenginį.

1. Įjunkite Pi ir palaukite, kol jis bus paleistas

1. Paleiskite VS Code tiesiogiai Pi įrenginyje arba prisijunkite naudodami plėtinį Remote SSH.

    > ⚠️ Jei reikia, galite peržiūrėti [instrukcijas, kaip nustatyti ir paleisti VS Code, pateiktas „nightlight“ 1-oje pamokoje](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Terminale sukurkite naują aplanką `pi` naudotojo namų kataloge, pavadintą `soil-moisture-sensor`. Šiame aplanke sukurkite failą, pavadintą `app.py`.

1. Atidarykite šį aplanką VS Code

1. Į failą įtraukite toliau pateiktą kodą, kad importuotumėte reikiamas bibliotekas: `app.py` failą, kad importuotumėte reikiamas bibliotekas:

    ```python
    import time
    from grove.adc import ADC
    ```

    Komanda `import time` importuoja `time` modulį, kuris bus naudojamas vėliau atliekant šią užduotį.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Toliau įtraukite šį kodą, kad sukurtumėte klasės `ADC` egzempliorių:

    ```python
    adc = ADC()
    ```

1. Pridėkite begalinį ciklą, kuris nuskaito ADC reikšmę iš A0 kontakto ir išveda rezultatą į konsolę. Tarp nuskaitymų ciklas gali palaukti 10 sekundžių.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Paleiskite Python programą. Dirvožemio drėgmės matavimai bus išvedami į konsolę. Įpilkite į dirvožemį vandens arba ištraukite iš jo jutiklį ir stebėkite, kaip keičiasi reikšmė.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Pateiktoje išvestyje matyti, kaip įpylus vandens įtampa sumažėja.

> 💁 Šį kodą rasite aplanke [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Dirvožemio drėgmės jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->