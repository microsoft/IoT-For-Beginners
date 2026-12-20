# Dirvožemio drėgmės matavimas – Raspberry Pi

Šioje pamokos dalyje prie Raspberry Pi prijungsite talpinį dirvožemio drėgmės jutiklį ir nuskaitysite jo reikšmes.

## Aparatinė įranga

Raspberry Pi reikia talpinio dirvožemio drėgmės jutiklio.

Naudosite jutiklį [Talpinis dirvožemio drėgmės jutiklis](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), kuris dirvožemio drėgmę matuoja nustatydamas dirvožemio talpą – savybę, kintančią keičiantis dirvožemio drėgmei. Didėjant dirvožemio drėgmei, įtampa mažėja.

Tai analoginis jutiklis, todėl jis naudoja analoginį kontaktą ir Pi įrenginio Grove Base Hat esantį 10 bitų ADC, kuris įtampą paverčia skaitmeniniu signalu nuo 1 iki 1 023. Tada šis signalas GPIO kontaktais siunčiamas per I<sup>2</sup>C per Pi GPIO kontaktus.

### Prijunkite dirvožemio drėgmės jutiklį

Grove dirvožemio drėgmės jutiklį galima prijungti prie Raspberry Pi.

#### Užduotis – prijunkite dirvožemio drėgmės jutiklį

Prijunkite dirvožemio drėgmės jutiklį.

![Grove dirvožemio drėgmės jutiklis](../../../../../translated_images/lt/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Vieną Grove kabelio galą įkiškite į dirvožemio drėgmės jutiklio lizdą. Jį galima įkišti tik viena kryptimi.

1. Išjungę Raspberry Pi, kitą Grove kabelio galą prijunkite prie analoginio lizdo, pažymėto **A0** , esančio prie Pi pritvirtintame Grove Base Hat. Šis lizdas yra antras nuo dešinės, lizdų eilėje šalia GPIO kontaktų.

![Grove dirvožemio drėgmės jutiklis prijungtas prie A0 lizdo](../../../../../translated_images/lt/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Įkiškite dirvožemio drėgmės jutiklį į dirvožemį. Ant jo yra „aukščiausios padėties linija“ – balta linija skersai jutiklio. Įkiškite jutiklį iki šios linijos, bet ne giliau.

![Grove dirvožemio drėgmės jutiklis dirvožemyje](../../../../../translated_images/lt/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programuokite dirvožemio drėgmės jutiklį

Dabar Raspberry Pi galima užprogramuoti taip, kad jis naudotų prijungtą dirvožemio drėgmės jutiklį.

### Užduotis – programuokite dirvožemio drėgmės jutiklį

Užprogramuokite įrenginį.

1. Įjunkite Pi ir palaukite, kol jis pasileis

1. Paleiskite VS Code tiesiogiai Pi įrenginyje arba prisijunkite naudodami Remote SSH plėtinį.

    > ⚠️ Jei reikia, žr. [nurodymus, kaip įdiegti ir paleisti VS Code, pateiktus „nightlight“ 1 pamokoje](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Terminale sukurkite naują aplanką `pi` naudotojo namų kataloge, pavadinimu `soil-moisture-sensor`. Šiame aplanke sukurkite failą, pavadinimu `app.py`.

1. Atidarykite šį aplanką VS Code

1. Į failą įtraukite šį kodą, kad importuotumėte reikalingas bibliotekas: `app.py` failą, kad importuotumėte reikalingas bibliotekas:

    ```python
    import time
    from grove.adc import ADC
    ```

    Šis `import time` sakinys importuoja `time` modulį, kuris bus naudojamas vėliau atliekant šią užduotį.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Toliau pridėkite šį kodą, kad sukurtumėte `ADC` klasės egzempliorių:

    ```python
    adc = ADC()
    ```

1. Pridėkite begalinį ciklą, kuris nuskaito šio ADC reikšmes A0 kontakte ir išveda rezultatą į konsolę. Tarp nuskaitymų ciklas gali pristabdyti 10 sekundžių.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Paleiskite Python programą. Konsolėje matysite dirvožemio drėgmės matavimų reikšmes. Įpilkite į dirvožemį vandens arba ištraukite iš jo jutiklį ir stebėkite, kaip keičiasi reikšmė.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Kaip matyti iš pirmiau pateikto pavyzdžio išvesties, pilant vandenį įtampa krinta.

> Šį kodą rasite [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) aplanke.

😀 Dirvožemio drėgmės jutiklio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->