# Anulează cronometrul

## Instrucțiuni

Până acum, în această lecție, ai antrenat un model să înțeleagă setarea unui cronometru. O altă funcție utilă este anularea unui cronometru — poate că pâinea este gata și poate fi scoasă din cuptor înainte să expire timpul.

Adaugă o intenție nouă în aplicația LUIS pentru a anula cronometrul. Nu va avea nevoie de entități, dar va avea nevoie de câteva exemple de propoziții. Gestionează acest caz în codul fără server dacă este intenția principală, înregistrând faptul că intenția a fost recunoscută și returnând un răspuns adecvat.

## Criterii de evaluare

| Criterii | Excelent | Satisfăcător | Necesită îmbunătățiri |
| -------- | --------- | -------- | ----------------- |
| Adaugă intenția de anulare a cronometrului în aplicația LUIS | A reușit să adauge intenția și să antreneze modelul | A reușit să adauge intenția, dar nu să antreneze modelul | Nu a reușit să adauge intenția și să antreneze modelul  |
| Gestionează intenția în aplicația fără server | A reușit să detecteze intenția ca intenție principală și să o înregistreze | A reușit să detecteze intenția ca intenție principală | Nu a reușit să detecteze intenția ca intenție principală |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->