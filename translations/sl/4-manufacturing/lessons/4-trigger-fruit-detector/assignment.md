# Izdelajte detektor kakovosti sadja

## Navodila

Izdelajte detektor kakovosti sadja!

Uporabite vse, kar ste se do zdaj naučili, in izdelajte prototip detektorja kakovosti sadja. Na podlagi bližine sprožite klasifikacijo slike z modelom umetne inteligence, ki deluje na robni napravi, rezultate klasifikacije shranite v shrambo in glede na zrelost sadja upravljajte LED-diodo.

To bi morali znati sestaviti s kodo, ki ste jo napisali v vseh dosedanjih lekcijah.

## Merila ocenjevanja

| Merila | Odlično | Zadostno | Potrebne so izboljšave |
| -------- | --------- | -------- | ----------------- |
| Konfiguracija vseh storitev | Uspelo vam je nastaviti IoT Hub, aplikacijo Azure Functions in shrambo Azure | Uspelo vam je nastaviti IoT Hub, ne pa aplikacije Azure Functions ali shrambe Azure | Ni vam uspelo nastaviti nobene internetne storitve IoT |
| Spremljajte bližino in pošljite podatke v IoT Hub, če je predmet bližje od vnaprej določene razdalje, ter sprožite kamero z ukazom | Uspelo vam je izmeriti razdaljo in poslati sporočilo v IoT Hub, ko je predmet dovolj blizu, ter poslati ukaz za sprožitev kamere | Uspelo vam je izmeriti bližino in poslati podatke v IoT Hub, ni pa vam uspelo poslati ukaza kameri | Ni vam uspelo izmeriti razdalje in poslati sporočila v IoT Hub ali sprožiti ukaza  |
| Zajemite sliko, jo klasificirajte in pošljite rezultate v IoT Hub | Uspelo vam je zajeti sliko, jo klasificirati z robno napravo in poslati rezultate v IoT Hub | Uspelo vam je klasificirati sliko, vendar ne z robno napravo, ali pa vam ni uspelo poslati rezultatov v IoT Hub | Ni vam uspelo klasificirati slike |
| Vklopite ali izklopite LED-diodo glede na rezultate klasifikacije z ukazom, poslanim napravi | Uspelo vam je z ukazom vklopiti LED-diodo, če sadež ni bil zrel | Uspelo vam je poslati ukaz napravi, ne pa upravljati LED-diode | Ni vam uspelo poslati ukaza za upravljanje LED-diode |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->