# Odzivanje na rezultate razvrščanja

## Navodila

Naprava je razvrstila slike in pridobila vrednosti napovedi. Te informacije lahko uporabi za izvedbo določene naloge – pošlje jih lahko v IoT Hub, kjer jih obdelajo drugi sistemi, ali pa upravlja aktuator, na primer prižge LED, ko sadež še ni zrel.

Dodajte napravi kodo, da se bo odzvala na izbrani način – tako, da pošlje podatke v IoT Hub, upravlja aktuator ali združi oboje: pošlje podatke v IoT Hub, kjer brezstrežniška koda ugotovi, ali je sadež zrel, in pošlje nazaj ukaz za upravljanje aktuatorja.

## Ocenjevalna lestvica

| Merila | Odlično | Zadostno | Potrebne so izboljšave |
| -------- | --------- | -------- | ----------------- |
| Odzivanje na napovedi | Uspelo vam je izvesti odziv na napovedi, ki deluje dosledno pri napovedih z enako vrednostjo. | Uspelo vam je izvesti odziv, ki ni odvisen od napovedi, na primer zgolj pošiljanje neobdelanih podatkov v IoT Hub | Naprave niste uspeli programirati tako, da bi se odzivala na napovedi. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->