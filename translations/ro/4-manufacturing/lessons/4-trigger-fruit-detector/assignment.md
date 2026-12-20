# Construiește un detector al calității fructelor

## Instrucțiuni

Construiește detectorul calității fructelor!

Folosește tot ce ai învățat până acum și construiește prototipul detectorului calității fructelor. Declanșează clasificarea imaginilor în funcție de proximitate, folosind un model AI care rulează pe dispozitivul edge, stochează rezultatele clasificării și controlează un LED în funcție de gradul de coacere al fructului.

Ar trebui să poți realiza acest proiect folosind codul pe care l-ai scris anterior în toate lecțiile de până acum.

## Criterii de evaluare

| Criterii | Excelent | Satisfăcător | Necesită îmbunătățiri |
| -------- | --------- | -------- | ----------------- |
| Configurează toate serviciile | A reușit să configureze un IoT Hub, o aplicație Azure Functions și Azure Storage | A reușit să configureze IoT Hub, dar nu și aplicația Azure Functions sau Azure Storage | Nu a reușit să configureze niciun serviciu IoT online |
| Monitorizează proximitatea și trimite datele către IoT Hub dacă un obiect se află la o distanță mai mică decât cea prestabilită; apoi declanșează camera printr-o comandă | A reușit să măsoare distanța și să trimită un mesaj către IoT Hub când un obiect este suficient de aproape și să trimită o comandă pentru declanșarea camerei | A reușit să măsoare proximitatea și să trimită date către IoT Hub, dar nu a reușit să trimită o comandă către cameră | Nu a reușit să măsoare distanța și să trimită un mesaj către IoT Hub sau să declanșeze o comandă  |
| Captează o imagine, clasific-o și trimite rezultatele către IoT Hub | A reușit să capteze o imagine, să o clasifice folosind un dispozitiv edge și să trimită rezultatele către IoT Hub | A reușit să clasifice imaginea, dar nu folosind un dispozitiv edge, sau nu a reușit să trimită rezultatele către IoT Hub | Nu a reușit să clasifice o imagine |
| Aprinde sau stinge LED-ul în funcție de rezultatele clasificării, folosind o comandă trimisă unui dispozitiv | A reușit să aprindă un LED printr-o comandă dacă fructul nu era copt | A reușit să trimită comanda către dispozitiv, dar nu să controleze LED-ul | Nu a reușit să trimită o comandă pentru a controla LED-ul |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->