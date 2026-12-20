# Raspberry Pi

この [Raspberry Pi](https://raspberrypi.org) はシングルボードコンピューターです。さまざまなデバイスやエコシステムを使ってセンサーやアクチュエーターを追加できます。このレッスンでは、 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)と呼ばれるハードウェアエコシステムを使用します。PiのプログラミングにはPythonを使い、Groveセンサーにアクセスします。

![Raspberry Pi 4](../../../../../translated_images/ja/raspberry-pi-4.fd4590d308c3d456.webp)

## セットアップ

IoTハードウェアとしてRaspberry Piを使用する場合、2つの方法があります。これらのレッスンをすべてPi上で直接プログラミングしながら進める方法と、Piを「ヘッドレス」でリモート接続可能な状態にして、コンピューターからプログラミングする方法です。

始める前に、Grove Base HatもPiに接続する必要があります。

### タスク - セットアップ

PiにGrove Base Hatを取り付け、Piを設定する

1. Grove Base HatをPiに接続します。HatのソケットをPiのGPIOピン全体にかぶせ、ピンに沿ってしっかりと固定されるまで下ろします。Piの上に重ねて取り付けるため、Piを覆う形になります。

    ![Grove Hatの取り付け](../../../../../images/pi-grove-hat-fitting.gif)

1. Piをどの方法でプログラミングするかを決め、以下の該当するセクションに進んでください。

    * [Pi上で直接作業する](#work-directly-on-your-pi)
    * [リモート接続してPiをプログラミングする](#remote-access-to-code-the-pi)

### Pi上で直接作業する

Pi上で直接作業する場合は、Raspberry Pi OSのデスクトップ版を使い、必要なツールをすべてインストールできます。

#### タスク - Pi上で直接作業する

開発用にPiをセットアップします。

1. の手順に従って [Raspberry Piのセットアップガイド](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) Piをセットアップし、キーボードに接続して/マウス/モニターを接続し、Wi-Fiまたはイーサネットネットワークに接続して、ソフトウェアを更新します。

Groveセンサーとアクチュエーターを使ってPiをプログラミングするには、デバイスコードを記述するためのエディターと、Groveハードウェアと連携するさまざまなライブラリやツールをインストールする必要があります。

1. Piが再起動したら、上部メニューバーの **Terminal** アイコンをクリックするか、 *メニュー -> アクセサリ -> Terminal*

1. 次のコマンドを実行して、OSとインストール済みソフトウェアが最新であることを確認します。

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. 次のコマンドを実行して、Groveハードウェアに必要なライブラリをすべてインストールします。

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    まずGitをインストールし、続いてPythonパッケージをインストールするためのPipをインストールします。

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. メニューを使うか、Terminalで次のコマンドを実行してPiを再起動します。

    ```sh
    sudo reboot
    ```

1. Piが再起動したら、Terminalを再び起動し、次のコマンドを実行して [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) をインストールします。これは、Pythonでデバイスコードを書くために使用するエディターです。

    ```sh
    sudo apt install code
    ```

    インストールすると、VS Codeは上部メニューから起動できるようになります。

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. Pylanceをインストールします。これはPython言語サポートを提供するVS Code用拡張機能です。VS Codeへのインストール方法は、 [Pylance拡張機能のドキュメント](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) を参照してください。

### リモート接続してPiをプログラミングする

Pi上で直接プログラミングする代わりに、Piをキーボードに接続せずに「ヘッドレス」で動作させ、コンピューターから設定およびプログラミングできます。/マウス/モニターも接続せず、Visual Studio Codeを使ってコンピューターから設定およびプログラミングします。

#### Pi OSをセットアップする

リモートでプログラミングするには、Pi OSをSDカードにインストールする必要があります。

##### タスク - Pi OSをセットアップする

ヘッドレスPi OSをセットアップします。

1. 次の場所から **Raspberry Pi Imager** をダウンロードします。 [Raspberry Pi OSソフトウェアページ](https://www.raspberrypi.org/software/) からダウンロードしてインストールします

1. 必要に応じてアダプターを使い、SDカードをコンピューターに挿入します

1. Raspberry Pi Imagerを起動します

1. Raspberry Pi Imagerで **CHOOSE OS** ボタンを選択し、次に *Raspberry Pi OS (その他)*, を選択してから *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi OS Liteが選択されたRaspberry Pi Imager](../../../../../translated_images/ja/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Liteは、デスクトップUIやUIベースのツールを含まないRaspberry Pi OSのバージョンです。ヘッドレスPiではこれらは不要で、インストール容量を小さくし、起動時間を短縮できます。

1. 次に **CHOOSE STORAGE** ボタンを選択し、SDカードを選びます

1. 次の方法で **Advanced Options** を開きます。 `Ctrl+Shift+X`これらのオプションを使うと、SDカードに書き込む前にRaspberry Pi OSをある程度事前設定できます。

    1. 「 **Enable SSH** 」チェックボックスをオンにし、 `pi` ユーザーのパスワードを設定します。これは後でPiへのログインに使用するパスワードです。

    1. Wi-Fi経由でPiに接続する予定の場合は、 **Configure WiFi** チェックボックスをオンにし、Wi-FiのSSIDとパスワードを入力して、Wi-Fiの国を選択します。イーサネットケーブルを使う場合は、この操作は不要です。接続するネットワークがコンピューターと同じであることを確認してください。

    1. 「 **Set locale settings** 」チェックボックスをオンにし、国とタイムゾーンを設定します

    1. 次に **SAVE** ボタンを選択します

1. 次に **WRITE** ボタンを選択して、OSをSDカードに書き込みます。macOSを使用している場合、ディスクイメージを書き込むツールには特権アクセスが必要なため、パスワードの入力を求められます。

OSがSDカードに書き込まれます。完了するとOSによってカードが取り出され、そのことが通知されます。コンピューターからSDカードを取り外してPiに挿入し、Piの電源を入れて、正常に起動するまで約2分待ちます。

#### Piに接続する

次の手順では、Piにリモートアクセスします。これは `ssh`を使って行えます。これはmacOS、Linux、および最近のバージョンのWindowsで利用できます。

##### タスク - Piに接続する

Piにリモートアクセスします。

1. Terminalまたはコマンドプロンプトを起動し、次のコマンドを入力してPiに接続します。

    ```sh
    ssh pi@raspberrypi.local
    ```

    Windowsで、 `ssh` が含まれていない古いバージョンを使用している場合は、OpenSSHを使用できます。インストール手順は [OpenSSHのインストールに関するドキュメント](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. を参照してください。これでPiに接続され、パスワードの入力を求められます。

    を使ってネットワーク上のコンピューターを検出できる機能は、LinuxとWindowsに比較的新しく追加されたものです。LinuxまたはWindowsを使用していて、ホスト名が見つからないというエラーが表示される場合は、ZeroConfネットワークを有効にするための追加ソフトウェアをインストールする必要があります `<hostname>.local` 。 (AppleではBonjourとも呼ばれています):

    1. Linuxを使用している場合は、次のコマンドでAvahiをインストールします。

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. Windowsを使用している場合、ZeroConfを有効にする最も簡単な方法は、 [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999)をインストールすることです。 [iTunes for Windows](https://www.apple.com/itunes/download/) をインストールして、ユーティリティの新しいバージョンを入手する方法もあります (これは単体では入手できません).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. Raspberry Pi ImagerのAdvanced Optionsで設定したパスワードを入力します

#### Pi上のソフトウェアを設定する

Piに接続したら、OSが最新であることを確認し、Groveハードウェアと連携するさまざまなライブラリやツールをインストールする必要があります。

##### タスク - Pi上のソフトウェアを設定する

Piにインストールされたソフトウェアを設定し、Groveライブラリをインストールします。

1. の `ssh` セッションで次のコマンドを実行してPiを更新し、再起動します。

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Piが更新されて再起動します。Piの再起動時に `ssh` セッションは終了するため、約30秒待ってから再接続してください。

1. 再接続した `ssh` セッションで次のコマンドを実行して、Groveハードウェアに必要なライブラリをすべてインストールします。

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    まずGitをインストールし、続いてPythonパッケージをインストールするためのPipをインストールします。

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. 次のコマンドを実行してPiを再起動します。

    ```sh
    sudo reboot
    ```

    「 `ssh` 」セッションはPiの再起動時に終了します。再接続する必要はありません。

#### リモートアクセス用にVS Codeを設定する

Piの設定が完了したら、コンピューター上のVisual Studio Codeを使ってPiに接続できます (VS Code) は、Pythonでデバイスコードを書くために使用する無料の開発者向けテキストエディターです。

##### タスク - リモートアクセス用にVS Codeを設定する

必要なソフトウェアをインストールし、Piにリモート接続します。

1. 次の手順に従って、コンピューターにVS Codeをインストールします。 [VS Codeのドキュメント](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. 次のドキュメントの手順に従います。 [SSHを使用したVS Code Remote Developmentのドキュメント](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) 必要なコンポーネントをインストールします

1. 同じ手順に従って、VS CodeをPiに接続します

1. 接続したら、次の手順に従って [拡張機能の管理](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) 手順を確認し、 [Pylance拡張機能](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) をPiにリモートインストールします

## Hello World

新しいプログラミング言語やテクノロジーを始めるときに、「Hello World」アプリケーションを作るのが伝統です。これは、 `"Hello World"` のようなテキストを出力し、ツールがすべて正しく設定されていることを示す小さなアプリケーションです。

Pi用のHello Worldアプリを作成すると、PythonとVisual Studio Codeが正しくインストールされていることを確認できます。

このアプリは、 `nightlight`という名前のフォルダーに作成します。この課題の後半では、夜間照明アプリケーションを作るために、別のコードでこのフォルダーを再利用します。

### タスク - Hello World

Hello Worldアプリを作成します。

1. Pi上で直接、またはコンピューター上でRemote SSH拡張機能を使ってPiに接続した状態で、VS Codeを起動します

1. 次を選択して VS Code のターミナルを起動します： *ターミナル -> 新しいターミナルを選択するか、 `` CTRL+` ``を押します。ターミナルは `pi` ユーザーのホームディレクトリで開きます。

1. 次のコマンドを実行して、コード用のディレクトリを作成し、 `app.py` という名前の Python ファイルをそのディレクトリ内に作成します：

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. VS Code でこのフォルダーを開くには、 *ファイル -> 開く...* を選択し、 *nightlight* フォルダーを選択して **OK**

    ![nightlight フォルダーが表示された VS Code のフォルダーを開くダイアログ](../../../../../translated_images/ja/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. 次の `app.py` ファイルを VS Code のエクスプローラーで開き、以下のコードを追加します：

    ```python
    print('Hello World!')
    ```

    この `print` 関数は、渡された内容をコンソールに出力します。

1. VS Code のターミナルで次を実行して、Python アプリを起動します：

    ```sh
    python app.py
    ```

    > 💁 このコードを実行するには、明示的に `python3` を呼び出す必要がある場合があります。Python 3 に加えて Python 2 がインストールされている場合 (最新バージョン)。Python 2 がインストールされている場合、 `python` を呼び出すと Python 3 ではなく Python 2 が使われます。デフォルトでは、最新バージョンの Raspberry Pi OS には Python 3 のみがインストールされています。

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 このコードは [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) フォルダーにあります。

😀 「Hello World」プログラムは正常に実行できました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->