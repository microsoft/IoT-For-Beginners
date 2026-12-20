# Show GDD data with Jupyter Notebook

## Instructions

For dis lesson, you collect GDD data with IoT sensor. To get correct GDD data, you need to collect data for plenty days. To help you show temperature data and calculate GDD, you fit use tools like [Jupyter Notebooks](https://jupyter.org) to analyze the data.

Start by collecting data for some days. You go need make sure say your server code dey run all the time your IoT device dey run, either by adjusting your power management settings or running something like [dis Python script wey dey keep system active](https://github.com/jaqsparow/keep-system-active).

Once you get temperature data, you fit use the Jupyter Notebook wey dey this repo to show am and calculate GDD. Jupyter notebooks dey mix code and instructions for blocks wey dem dey call *cells*, wey often get Python code. You fit read the instructions, then run each code block one by one. You fit also edit the code. For example, for dis notebook, you fit edit the base temperature wey dem use calculate GDD for your plant.

1. Make one folder wey dem call `gdd-calculation`

1. Download the [gdd.ipynb](./code-notebook/gdd.ipynb) file and copy am enter the `gdd-calculation` folder.

1. Copy the `temperature.csv` file wey the MQTT server create

1. Create new Python virtual environment inside the `gdd-calculation` folder.

1. Install some pip packages for Jupyter notebooks, together with libraries wey you need to manage and plot the data:

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. Run the notebook for Jupyter:

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter go start and open the notebook for your browser. Follow the instructions for the notebook to show the temperatures wey dem measure, and calculate the growing degree days.

    ![The jupyter notebook](../../../../../translated_images/pcm/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## Rubric

| Criteria | Excellent | Good enough | Needs improvement |
| -------- | --------- | -------- | ----------------- |
| Collect data | Collect data for at least 2 full days | Collect data for at least 1 full day | Collect some data |
| Calculate GDD | Run the notebook well and calculate GDD | Run the notebook well | No fit run the notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->