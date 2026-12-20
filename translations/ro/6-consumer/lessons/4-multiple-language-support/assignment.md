# Construiește un traducător universal

## Instrucțiuni

Un traducător universal este un dispozitiv care poate traduce între mai multe limbi, permițându-le persoanelor care vorbesc limbi diferite să comunice. Folosește ceea ce ai învățat în ultimele lecții pentru a construi un traducător universal cu ajutorul a 2 dispozitive IoT.

> Dacă nu ai 2 dispozitive, urmează pașii din ultimele lecții pentru a configura un dispozitiv IoT virtual ca unul dintre dispozitivele IoT.

Configurează un dispozitiv pentru o limbă și celălalt pentru o altă limbă. Fiecare dispozitiv trebuie să accepte vorbirea, să o convertească în text, să îl trimită către celălalt dispozitiv prin IoT Hub și o aplicație Functions, apoi să îl traducă și să redea vorbirea tradusă.

> 💁 Sfat: Când trimiți vorbirea de la un dispozitiv la altul, trimite și limba în care este, pentru a o putea traduce mai ușor. Ai putea chiar să înregistrezi mai întâi fiecare dispozitiv folosind IoT Hub și o aplicație Functions și să transmiți limba acceptată de acesta pentru a fi stocată în Azure Storage. Apoi ai putea folosi o aplicație Functions pentru a face traducerile și a trimite textul tradus către dispozitivul IoT.

## Grilă de evaluare

| Criterii | Excelent | Satisfăcător | Necesită îmbunătățiri |
| -------- | --------- | -------- | ----------------- |
| Creează un traducător universal | A reușit să construiască un traducător universal, transformând vorbirea detectată de un dispozitiv în vorbire redată de un alt dispozitiv, într-o limbă diferită | A reușit să facă să funcționeze unele componente, precum captarea vorbirii sau traducerea, dar nu a reușit să construiască o soluție completă, de la un capăt la altul | Nu a reușit să construiască nicio parte a unui traducător universal funcțional |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->