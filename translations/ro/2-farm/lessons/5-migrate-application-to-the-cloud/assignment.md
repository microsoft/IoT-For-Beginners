# Adăugați control manual al releului

## Instrucțiuni

Codul fără server poate fi declanșat de multe lucruri diferite, inclusiv de solicitări HTTP. Puteți folosi declanșatoare HTTP pentru a adăuga o comandă manuală asupra controlului releului, permițând cuiva să pornească sau să oprească releul printr-o solicitare web.

Pentru această temă, trebuie să adăugați două declanșatoare HTTP în aplicația Functions pentru a porni și a opri releul, reutilizând ceea ce ați învățat în această lecție pentru a trimite comenzi dispozitivului.

Câteva sugestii:

* Puteți adăuga un declanșator HTTP la aplicația Functions existentă cu următoarea comandă:

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Înlocuiți `<trigger name>` cu numele declanșatorului HTTP. Folosiți ceva de genul `relay_on` și `relay_off`

* Declanșatoarele HTTP pot avea control al accesului. În mod implicit, acestea necesită transmiterea unei chei API specifice funcției împreună cu URL-ul pentru a rula funcția. Pentru această temă, puteți elimina această restricție, astfel încât oricine să poată rula funcția. Pentru aceasta, actualizați `authLevel` setarea din `function.json` fișier pentru declanșatoarele HTTP, după cum urmează:

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Puteți citi mai multe despre acest control al accesului în documentația despre [cheile de acces la funcții](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* În mod implicit, declanșatoarele HTTP acceptă solicitări GET și POST. Aceasta înseamnă că le puteți apela folosind browserul web — browserele web efectuează solicitări GET.

    Când rulați local aplicația Functions, veți vedea URL-ul declanșatorului:

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Lipiți URL-ul în browser și apăsați `return`, sau `Ctrl+click` (`Cmd+click` pe macOS) pe linkul din fereastra terminalului din VS Code pentru a-l deschide în browserul implicit. Aceasta va rula declanșatorul.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Când implementați aplicația Functions, URL-ul declanșatorului HTTP va fi:

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Unde `<functions app name>` este numele aplicației Functions, iar `<trigger name>` este numele declanșatorului.

## Grilă de evaluare

| Criterii | Exemplar | Satisfăcător | Necesită îmbunătățiri |
| -------- | --------- | -------- | ----------------- |
| Crearea declanșatoarelor HTTP | A creat 2 declanșatoare pentru a porni și opri releul, cu nume adecvate | A creat un declanșator cu un nume adecvat | Nu a reușit să creeze niciun declanșator |
| Controlul releului prin declanșatoarele HTTP | A reușit să conecteze ambele declanșatoare la IoT Hub și să controleze releul în mod corespunzător | A reușit să conecteze un declanșator la IoT Hub și să controleze releul în mod corespunzător | Nu a reușit să conecteze declanșatoarele la IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->