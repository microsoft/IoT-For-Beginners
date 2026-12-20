# Trimite notificări folosind Twilio

## Instrucțiuni

Până acum, în codul tău ai doar înregistrat distanța până la geozonă. În această temă, va trebui să adaugi o notificare, fie un mesaj text, fie un e-mail, atunci când coordonatele GPS se află în interiorul geozonei.

Azure Functions oferă numeroase opțiuni de legare, inclusiv la servicii terțe precum Twilio, o platformă de comunicații.

* Creează un cont gratuit pe [Twilio.com](https://www.twilio.com)
* Citește documentația despre legarea Azure Functions la Twilio SMS pe pagina [de documentație Microsoft pentru legarea Twilio la Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Citește documentația despre legarea Azure Functions la Twilio SendGrid pentru a trimite e-mailuri pe pagina [de documentație Microsoft despre legările SendGrid pentru Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Adaugă legarea la aplicația ta Functions pentru a primi notificări atunci când coordonatele GPS se află fie în interiorul, fie în exteriorul geozonei, dar nu în ambele situații.

## Criterii de evaluare

| Criterii | Exemplar | Satisfăcător | Necesită îmbunătățiri |
| -------- | --------- | -------- | ----------------- |
| Configurarea legărilor Functions și primirea unui e-mail sau SMS | A reușit să configureze legările Functions și să primească un e-mail sau SMS atunci când coordonatele se aflau în interiorul sau în exteriorul geozonei, dar nu în ambele situații | A reușit să configureze legările, dar nu a putut trimite e-mailul sau SMS-ul ori a putut trimite mesaje doar atunci când coordonatele se aflau atât în interiorul, cât și în exteriorul geozonei | Nu a reușit să configureze legările și să trimită un e-mail sau SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->