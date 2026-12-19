# Jupyter Notebookを使ってGDDデータを可視化する

## 手順

このレッスンでは、IoTセンサーを使ってGDDデータを収集しました。正確なGDDデータを得るには、複数日にわたってデータを収集する必要があります。温度データを可視化してGDDを計算するには、 [Jupyter Notebooks](https://jupyter.org) などのツールを使ってデータを分析できます。

まず、数日間データを収集します。IoTデバイスの稼働中は常にサーバーコードも動作している必要があります。そのために、電源管理の設定を調整するか、次のようなものを実行してください。 [システムをアクティブな状態に保つPythonスクリプト](https://github.com/jaqsparow/keep-system-active).

温度データを取得したら、このリポジトリにあるJupyter Notebookを使ってデータを可視化し、GDDを計算できます。Jupyter Notebookでは、コードと説明を <em>セル</em>, と呼ばれるブロックにまとめます。多くの場合、コードはPythonで記述されています。説明を読み、コードブロックを一つずつ実行できます。また、コードを編集することもできます。たとえばこのNotebookでは、植物のGDDの計算に使う基準温度を編集できます。

1. という名前のフォルダーを作成します `gdd-calculation`

1. をダウンロードし、 [gdd.ipynb](./code-notebook/gdd.ipynb) ファイルを `gdd-calculation` フォルダーにコピーします。

1. MQTTサーバーによって作成された `temperature.csv` ファイルをコピーします

1. フォルダー内に新しいPython仮想環境を作成します `gdd-calculation` フォルダー

1. Jupyter Notebook用のpipパッケージと、データの管理やプロットに必要なライブラリをインストールします。

    ```sh
    pip install --upgrade pip
    pip install pandas
    pip install matplotlib
    pip install jupyter
    ```

1. JupyterでNotebookを実行します。

    ```sh
    jupyter notebook gdd.ipynb
    ```

    Jupyterが起動し、ブラウザーでNotebookが開きます。Notebookの説明に従って、測定した温度を可視化し、積算温度（GDD）を計算してください。

    ![The jupyter notebook](../../../../../translated_images/ja/gdd-jupyter-notebook.c5b52cf21094f158.webp)

## 評価基準

| 評価項目 | 優秀 | 十分 | 要改善 |
| -------- | --------- | -------- | ----------------- |
| データの収集 | 少なくとも連続した2日分のデータを収集する | 少なくとも連続した1日分のデータを収集する | データをいくらか収集する |
| GDDの計算 | Notebookを正常に実行し、GDDを計算する | Notebookを正常に実行する | Notebookを実行できない |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->