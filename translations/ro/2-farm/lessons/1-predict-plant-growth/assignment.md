# Vizualizarea datelor GDD folosind un Jupyter Notebook

## Instrucțiuni

În această lecție ați colectat date GDD folosind un senzor IoT. Pentru a obține date GDD bune, trebuie să colectați date timp de mai multe zile. Pentru a vizualiza datele de temperatură și a calcula GDD, puteți folosi instrumente precum [Jupyter Notebooks](https://jupyter.org) pentru a analiza datele.

Începeți prin a colecta date timp de câteva zile. Va trebui să vă asigurați că serverul rulează tot timpul cât dispozitivul IoT este pornit, fie ajustând setările de gestionare a energiei, fie rulând ceva precum [acest script Python care menține sistemul activ](https://github.com/jaqsparow/keep-system-active).

După ce aveți date despre temperatură, puteți folosi Jupyter Notebook din acest depozit pentru a le vizualiza și a calcula GDD. Notebookurile Jupyter combină codul și instrucțiunile în blocuri numite *celule*, care conțin adesea cod Python. Puteți citi instrucțiunile, apoi executa fiecare bloc de cod, pe rând. De asemenea, puteți modifica codul. De exemplu, în acest notebook puteți modifica temperatura de bază folosită pentru a calcula GDD pentru planta dvs.

1. Creați un folder numit `gdd-calculation`

1. Descărcați fișierul [gdd.ipynb](./code-notebook/gdd.ipynb) și copiați-l în `gdd-calculation` folder.

1. Copiați fișierul `temperature.csv` creat de serverul MQTT

1. Creați un mediu virtual Python nou în `gdd-calculation` folder.

1. Instalați câteva pachete pip pentru notebookurile Jupyter, împreună cu bibliotecile necesare pentru gestionarea și reprezentarea grafică a datelor:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Rulați notebookul în Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter va porni și va deschide notebookul în browser. Parcurgeți instrucțiunile din notebook pentru a vizualiza temperaturile măsurate și a calcula gradele-zile de creștere.

    ![The jupyter notebook](../../../../../translated_images/ro/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Grilă de evaluare

| Criterii | Excelent | Satisfăcător | Necesită îmbunătățiri |
| -------- | --------- | -------- | ----------------- |
| Colectarea datelor | Colectați date pentru cel puțin 2 zile complete | Colectați date pentru cel puțin 1 zi completă | Colectați câteva date |
| Calcularea GDD | Rulați cu succes notebookul și calculați GDD | Rulați cu succes notebookul | Nu reușiți să rulați notebookul |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->