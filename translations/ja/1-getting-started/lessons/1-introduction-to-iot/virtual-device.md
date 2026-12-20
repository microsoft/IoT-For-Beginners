# 仮想シングルボードコンピューター

IoTデバイスとセンサーやアクチュエーターを購入する代わりに、コンピューターを使ってIoTハードウェアをシミュレートできます。 [CounterFitプロジェクト](https://github.com/CounterFit-IoT/CounterFit) を使うと、センサーやアクチュエーターなどのIoTハードウェアをシミュレートするアプリをローカルで実行し、Raspberry Piで実際のハードウェアを使う場合と同じ方法で記述したローカルのPythonコードから、センサーやアクチュエーターにアクセスできます。

## セットアップ

CounterFitを使うには、コンピューターにいくつかの無料ソフトウェアをインストールする必要があります。

### タスク

必要なソフトウェアをインストールします。

1. Pythonをインストールします。手順については、 [Pythonダウンロードページ](https://www.python.org/downloads/) を参照して、最新バージョンのPythonをインストールしてください。

1. Visual Studio Codeをインストールします (VS Code)。これは、仮想デバイスのコードをPythonで記述するために使用するエディターです。VS Codeのインストール手順については、 [VS Codeのドキュメント](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) を参照してください。

    > 💁 このレッスンでは、使い慣れたPython IDEやエディターを自由に使用できますが、説明はVS Codeを使うことを前提としています。

1. VS CodeのPylance拡張機能をインストールします。これは、Python言語のサポートを提供するVS Code用の拡張機能です。VS Codeへのこの拡張機能のインストール手順については、 [Pylance拡張機能のドキュメント](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) を参照してください。

CounterFitアプリはプロジェクトごとにインストールするため、インストールと設定の手順は課題の説明にある適切なタイミングで示します。

## Hello world

新しいプログラミング言語や技術を始める際には、「Hello World」アプリケーションを作るのが慣例です。これは、次のようなテキストを出力する小さなアプリケーションです。 `"Hello World"` すべてのツールが正しく設定されていることを確認するためです。

仮想IoTハードウェア用のHello Worldアプリを使って、PythonとVisual Studio Codeが正しくインストールされていることを確認します。また、仮想IoTセンサーやアクチュエーターのためにCounterFitにも接続します。ハードウェアは使わず、すべてが動作していることを確認するために接続するだけです。

このアプリは、次の名前のフォルダーに保存します `nightlight`。この課題の後半で、夜間照明アプリケーションを作るために、別のコードで再利用します。

### Python仮想環境を設定する

Pythonの強力な機能の1つは、 [Pipパッケージ](https://pypi.org) をインストールできることです。これは、他の人が作成してインターネット上に公開したコードのパッケージです。1つのコマンドでコンピューターにPipパッケージをインストールし、そのパッケージをコードで使えます。CounterFitと通信するパッケージのインストールにPipを使います。

通常、パッケージをインストールするとコンピューター上のどこからでも利用できますが、これがパッケージのバージョンに関する問題につながることがあります。たとえば、あるアプリケーションが特定のバージョンのパッケージに依存しているとき、別のアプリケーションのために新しいバージョンをインストールすると、そのアプリケーションが動かなくなる場合があります。この問題を回避するには、 [Python仮想環境](https://docs.python.org/3/library/venv.html)を使います。これは、専用フォルダー内に作成するPythonのコピーのようなもので、Pipパッケージをインストールすると、そのフォルダーだけにインストールされます。

> 💁 Raspberry Piを使っている場合、Pipパッケージを管理するための仮想環境はそのデバイスに設定していません。代わりに、Groveパッケージがインストーラースクリプトによってグローバルにインストールされるため、グローバルパッケージを使っています。

#### タスク - Python仮想環境を設定する

Python仮想環境を設定し、CounterFit用のPipパッケージをインストールします。

1. ターミナルまたはコマンドラインで、好きな場所に新しいディレクトリを作成して移動するため、次のコマンドを実行します。

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. 次に、次のコマンドを実行して、 `.venv` フォルダー内に仮想環境を作成します

    ```sh
    python3 -m venv .venv
    ```

    > 💁 仮想環境を作成するには、明示的に `python3` を呼び出す必要があります。Python 3に加えてPython 2もインストールされている場合に備えるためです (最新バージョン)。Python 2がインストールされている場合、 `python` を呼び出すと、Python 3ではなくPython 2が使われます

1. 仮想環境を有効にします。

    * Windowsの場合:
        * コマンドプロンプト、またはWindows Terminal内のコマンドプロンプトを使っている場合は、次を実行します。

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShellを使っている場合は、次を実行します。

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

            > このシステムではスクリプトの実行が無効になっているというエラーが表示された場合は、適切な実行ポリシーを設定してスクリプトの実行を有効にする必要があります。PowerShellを管理者として起動し、次のコマンドを実行してください。

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            確認を求められたら `Y` と入力します。その後PowerShellを再起動して、もう一度試してください。

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 これらのコマンドは、仮想環境を作成するコマンドを実行した場所と同じ場所から実行してください。 `.venv` フォルダー内に移動する必要はありません。仮想環境を作成したときにいたフォルダーから、有効化コマンドや、パッケージのインストール、コードの実行に使うコマンドを実行してください。

1. 仮想環境を有効にすると、標準の `python` コマンドで、仮想環境の作成に使用したバージョンのPythonが実行されます。バージョンを確認するには、次を実行します。

    ```sh
    python --version
    ```

    出力には次の内容が含まれます。

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 Pythonのバージョンは異なる場合がありますが、3.6以降であれば問題ありません。そうでない場合は、このフォルダーを削除し、新しいバージョンのPythonをインストールしてから、もう一度試してください。

1. 次のコマンドを実行して、CounterFit用のPipパッケージをインストールします。これらのパッケージには、CounterFitアプリ本体とGroveハードウェア用のシムが含まれています。これらのシムを使うと、Groveエコシステムの実際のセンサーやアクチュエーターをプログラミングするようにコードを記述しながら、仮想IoTデバイスに接続できます。

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    これらのPipパッケージは仮想環境内にのみインストールされ、仮想環境の外では利用できません。

### コードを記述する

Python仮想環境の準備ができたら、「Hello World」アプリケーションのコードを記述できます。

#### タスク - コードを記述する

次の内容を出力するPythonアプリケーションを作成します `"Hello World"` コンソールに。

1. ターミナルまたはコマンドラインで、仮想環境内から次のコマンドを実行して、という名前のPythonファイルを作成します `app.py`:

    * Windowsでは次を実行します。

        ```cmd
        type nul > app.py
        ```

    * macOSまたはLinuxでは次を実行します。

        ```cmd
        touch app.py
        ```

1. VS Codeで現在のフォルダーを開きます。

    ```sh
    code .
    ```

    > 💁 ターミナルに `command not found` と表示される場合、macOSではVS CodeがPATHに追加されていません。 [VS Codeのドキュメントにある「コマンドラインから起動する」セクション](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) の手順に従ってVS CodeをPATHに追加し、その後コマンドを実行してください。WindowsとLinuxでは、VS Codeは既定でPATHにインストールされます。

1. VS Codeが起動すると、Python仮想環境が有効になります。選択された仮想環境は、下部のステータスバーに表示されます。

    ![選択した仮想環境を表示するVS Code](../../../../../translated_images/ja/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Codeの起動時にVS Codeターミナルがすでに実行中だった場合、そのターミナルでは仮想環境が有効になっていません。最も簡単な方法は、次の <strong>アクティブなターミナルインスタンスを終了</strong> ボタンを使ってターミナルを終了することです。

    ![VS Codeの「アクティブなターミナルインスタンスを終了」ボタン](../../../../../translated_images/ja/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    ターミナルで仮想環境が有効になっているかどうかは、ターミナルプロンプトの先頭に仮想環境名が表示されているかで確認できます。たとえば、次のように表示されます。

    ```sh
    (.venv) ➜  nightlight
    ```

    プロンプトの先頭に `.venv` が表示されていない場合、ターミナルで仮想環境は有効になっていません。

1. 次を選択して、新しいVS Codeターミナルを起動します。 *ターミナル -> 新しいターミナル、または `` CTRL+` ``を押します。新しいターミナルでは仮想環境が読み込まれ、有効化のコマンドがターミナルに表示されます。プロンプトにも仮想環境名が表示されます (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. VS Codeエクスプローラーで `app.py` ファイルを開き、次のコードを追加します。

    ```python
    print('Hello World!')
    ```

    この `print` 関数は、渡された内容をコンソールに出力します。

1. VS Codeターミナルから、次を実行してPythonアプリを起動します。

    ```sh
    python app.py
    ```

    次の内容が出力されます。

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 「Hello World」プログラムが正常に動作しました!

### 「ハードウェア」を接続する

「Hello World」の2つ目のステップとして、CounterFitアプリを実行し、コードを接続します。これは、IoTハードウェアを開発キットに接続することに相当する仮想的な作業です。

#### タスク - 「ハードウェア」を接続する

1. VS Codeターミナルから、次のコマンドでCounterFitアプリを起動します。

    ```sh
    counterfit
    ```

    アプリが起動し、ウェブブラウザーで開きます。

    ![The Counter Fit app running in a browser](../../../../../translated_images/ja/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. 次のコードを、の先頭に追加します `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    このコードは `CounterFitConnection` クラスを `counterfit_connection` モジュールからインポートします。このモジュールは `counterfit-connection` 先ほどインストールしたPipパッケージに含まれています。次に、 `127.0.0.1`で実行中のCounterFitアプリへの接続を初期化します。これはローカルコンピューターへのアクセスに常に使えるIPアドレスで、 (しばしば *localhost*)と呼ばれ、ポート5000で動作します。

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. 次を選択して、新しいVS Codeターミナルを起動する必要があります。 <strong>新しい統合ターミナルを作成</strong> ボタンを選択します。これは、CounterFitアプリが現在のターミナルで実行中のためです。

    ![VS Codeの「新しい統合ターミナルを作成」ボタン](../../../../../translated_images/ja/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. 新しいターミナルで、前と同じように `app.py` ファイルを実行します。CounterFitのステータスが <strong>接続済み</strong> に変わり、LEDが点灯します。

    ![接続済みと表示されたCounter Fit](../../../../../translated_images/ja/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 このコードは、 [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) フォルダーにあります。

😀 ハードウェアへの接続に成功しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->