# Producție și procesare – folosirea IoT pentru a îmbunătăți procesarea alimentelor

Odată ce alimentele ajung într-un centru logistic sau într-o fabrică de procesare, nu sunt întotdeauna trimise direct către supermarketuri. De multe ori, alimentele trec prin mai multe etape de procesare, cum ar fi sortarea în funcție de calitate. În trecut, acest proces se făcea manual: începea pe câmp, unde culegătorii recoltau doar fructele coapte, apoi, la fabrică, fructele treceau pe o bandă transportoare, iar angajații îndepărtau manual fructele lovite sau putrezite. Am cules și sortat căpșuni în timpul unui job de vară, pe când eram la școală, așa că pot confirma că nu este o muncă plăcută.

Sistemele mai moderne se bazează pe IoT pentru sortare. Unele dintre cele mai timpurii dispozitive, precum sortatoarele de la [Weco](https://wecotek.com) folosesc senzori optici pentru a detecta calitatea produselor, respingând, de exemplu, roșiile verzi. Acestea pot fi instalate chiar în combinele agricole sau în fabricile de procesare.

Pe măsură ce progresele în inteligența artificială (AI) și învățarea automată (ML), aceste mașini pot deveni mai performante, folosind modele ML antrenate să facă distincția între fructe și obiecte străine, precum pietre, pământ sau insecte. Aceste modele pot fi antrenate și să detecteze calitatea fructelor, identificând nu doar fructele lovite, ci și semnele timpurii ale bolilor sau ale altor probleme ale culturilor.

> 🎓 Termenul *model ML* se referă la rezultatul antrenării unui software de învățare automată pe un set de date. De exemplu, poți antrena un model ML să facă distincția între roșiile coapte și cele necoapte, apoi poți folosi modelul pe imagini noi pentru a vedea dacă roșiile sunt coapte sau nu.

În aceste 4 lecții vei învăța cum să antrenezi modele AI bazate pe imagini pentru a detecta calitatea fructelor, cum să le folosești de pe un dispozitiv IoT și cum să le rulezi la marginea rețelei — adică pe un dispozitiv IoT, nu în cloud.

> 💁 Aceste lecții folosesc unele resurse cloud. Dacă nu parcurgi toate lecțiile din acest proiect, asigură-te că [cureți resursele proiectului](../clean-up.md).

## Subiecte

1. [Antrenează un detector al calității fructelor](./lessons/1-train-fruit-detector/README.md)
1. [Verifică de pe un dispozitiv IoT calitatea fructelor](./lessons/2-check-fruit-from-device/README.md)
1. [Rulează detectorul de fructe la marginea rețelei](./lessons/3-run-fruit-detector-edge/README.md)
1. [Declanșează detectarea calității fructelor cu ajutorul unui senzor](./lessons/4-trigger-fruit-detector/README.md)

## Mulțumiri

Toate lecțiile au fost scrise cu ♥️ de [Jen Fox](https://github.com/jenfoxbot) și [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->