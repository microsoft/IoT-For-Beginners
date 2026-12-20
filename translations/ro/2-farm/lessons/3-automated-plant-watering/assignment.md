# Construiește un ciclu de irigare mai eficient

## Instrucțiuni

În această lecție ai învățat cum să controlezi un releu prin intermediul datelor unui senzor, iar releul poate, la rândul lui, să controleze o pompă pentru un sistem de irigare. Pentru o anumită cantitate de sol, funcționarea pompei pentru o perioadă fixă ar trebui să aibă întotdeauna același impact asupra umidității solului. Asta înseamnă că poți estima câte secunde de irigare corespund unei anumite scăderi a valorii umidității solului. Folosind aceste date, poți construi un sistem de irigare mai bine controlat.

Pentru această temă, vei calcula cât timp ar trebui să funcționeze pompa pentru o anumită creștere a umidității solului.

> ⚠️ Dacă folosești hardware IoT virtual, poți parcurge acest proces, dar simulează rezultatele mărind manual valoarea umidității solului cu o cantitate fixă pentru fiecare secundă în care releul este pornit.

1. Începe cu sol uscat. Măsoară umiditatea solului.

1. Adaugă o cantitate fixă de apă, fie pornind pompa timp de 1 secundă, fie turnând o cantitate fixă de apă.

    > Pompa ar trebui să funcționeze întotdeauna la un debit constant, astfel încât să furnizeze aceeași cantitate de apă în fiecare secundă de funcționare.

1. Așteaptă până când nivelul umidității solului se stabilizează, apoi efectuează o măsurătoare.

1. Repetă acest proces de mai multe ori și creează un tabel cu rezultatele. Mai jos este prezentat un exemplu de astfel de tabel.

    | Timp total de funcționare a pompei | Umiditatea solului | Scădere |
    | --- | --: | -: |
    | Uscat | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Calculează creșterea medie a umidității solului pentru fiecare secundă de udare. În exemplul de mai sus, fiecare secundă de udare scade valoarea măsurată cu o medie de 20,3.

1. Folosește aceste date pentru a îmbunătăți eficiența codului de pe server, pornind pompa pentru timpul necesar pentru a aduce umiditatea solului la nivelul dorit.

## Criterii de evaluare

| Criterii | Excelent | Satisfăcător | Necesită îmbunătățiri |
| -------- | --------- | -------- | ----------------- |
| Înregistrarea datelor despre umiditatea solului | Poate înregistra mai multe măsurători după adăugarea unor cantități fixe de apă | Poate înregistra câteva măsurători folosind cantități fixe de apă | Poate înregistra doar una sau două măsurători sau nu poate folosi cantități fixe de apă |
| Calibrarea codului de pe server | Poate calcula scăderea medie a valorii măsurate a umidității solului și poate actualiza codul de pe server pentru a o folosi | Poate calcula scăderea medie, dar nu poate actualiza codul de pe server sau nu poate calcula corect media, dar folosește această valoare pentru a actualiza corect codul de pe server | Nu poate calcula media sau actualiza codul de pe server |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->