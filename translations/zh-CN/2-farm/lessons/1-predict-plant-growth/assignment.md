# 使用 Jupyter Notebook 可视化 GDD 数据

## 说明

在本课中，你使用 IoT 传感器收集了 GDD 数据。要获得可靠的 GDD 数据，你需要连续多天收集数据。为了帮助可视化温度数据并计算 GDD，你可以使用以下工具： [Jupyter Notebooks](https://jupyter.org) 来分析数据。

先收集几天的数据。你需要确保在 IoT 设备运行期间，服务器代码始终在运行；可以调整电源管理设置，或者运行类似于 [此 Python 脚本，以保持系统处于活动状态](https://github.com/jaqsparow/keep-system-active).

获得温度数据后，你可以使用此仓库中的 Jupyter Notebook 将其可视化并计算 GDD。Jupyter Notebook 将代码和说明混合在称为 <em>单元格</em>, 的块中，通常使用 Python 编写代码。你可以阅读说明，然后逐块运行代码。你也可以编辑代码。例如，在此 Notebook 中，你可以编辑用于计算植物 GDD 的基准温度。

1. 创建一个名为 `gdd-calculation`

1. 下载 [gdd.ipynb](./code-notebook/gdd.ipynb) 文件，并将其复制到 `gdd-calculation` 文件夹中。

1. 复制 `temperature.csv` MQTT 服务器创建的文件

1. 在 `gdd-calculation` 文件夹中创建一个新的 Python 虚拟环境。

1. 安装一些用于 Jupyter Notebook 的 pip 包，以及用于管理和绘制数据的库：

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. 在 Jupyter 中运行 Notebook：

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyter 将启动并在浏览器中打开 Notebook。按照 Notebook 中的说明操作，可视化测得的温度并计算生长度日。

    ![The jupyter notebook](../../../../../translated_images/zh-CN/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## 评分标准

| 标准 | 优秀 | 合格 | 需要改进 |
| -------- | --------- | -------- | ----------------- |
| 采集数据 | 至少采集 2 个完整日的数据 | 至少采集 1 个完整日的数据 | 采集一些数据 |
| 计算 GDD | 成功运行 Notebook 并计算 GDD | 成功运行 Notebook | 无法运行 Notebook |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->