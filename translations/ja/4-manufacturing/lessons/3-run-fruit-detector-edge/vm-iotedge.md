# IoT Edge を実行する仮想マシンを作成する

Azure では、仮想マシンを作成できます。仮想マシンとは、クラウド上のコンピューターで、自由に構成して独自のソフトウェアを実行できます。

> 仮想マシンについて詳しくは、 [Wikipedia の「仮想マシン」のページ](https://wikipedia.org/wiki/Virtual_machine).

## タスク - IoT Edge 仮想マシンをセットアップする

1. 次のコマンドを実行して、Azure IoT Edge があらかじめインストールされた VM を作成します。

    ```sh
    az deployment group create \
                --resource-group fruit-quality-detector \
                --template-uri https://raw.githubusercontent.com/Azure/iotedge-vm-deploy/1.2.0/edgeDeploy.json \
                --parameters dnsLabelPrefix=<vm_name> \
                --parameters adminUsername=<username> \
                --parameters deviceConnectionString="<connection_string>" \
                --parameters authenticationType=password \
                --parameters adminPasswordOrKey="<password>"
    ```

    次の `<vm_name>` を、この仮想マシンの名前に置き換えます。名前はグローバルに一意である必要があるため、 `fruit-quality-detector-vm-` のように、自分の名前や別の値を末尾に付けてください。

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. イメージ分類器を呼び出すには、VM の IP アドレスまたは DNS 名が必要です。次のコマンドを実行して確認します。

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    「 `PublicIps` フィールドまたは「 `Fqdns` フィールドの値をコピーします。

1. VM の利用には料金がかかります。執筆時点では、DS1 VM の料金は約 $0.06/時間です。コストを抑えるには、使用していないときは VM をシャットダウンし、このプロジェクトが終わったら削除してください。

    毎日決まった時刻に VM が自動的にシャットダウンするように設定できます。シャットダウンを忘れた場合でも、自動シャットダウンまでの時間を超えて課金されることはありません。次のコマンドを使って設定します。

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    次の `<vm_name>` を仮想マシンの名前に置き換えます。

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. イメージ分類器はこのエッジデバイス上で実行され、ポート 80 (標準の HTTP ポート)をリッスンします。既定では、仮想マシンのインバウンドポートはブロックされているため、ポート 80 を有効にする必要があります。ポートはネットワーク セキュリティ グループで有効にするため、まず次のコマンドで VM のネットワーク セキュリティ グループ名を確認します。

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    「 `Name` フィールドの値をコピーします。

1. 次のコマンドを実行して、ネットワーク セキュリティ グループにポート 80 を開放するルールを追加します。

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    次の `<nsg name>` を前の手順で確認したネットワーク セキュリティ グループ名に置き換えます。

### タスク - コストを削減するために VM を管理する

1. VM を使用していないときは、シャットダウンしてください。VM をシャットダウンするには、次のコマンドを使います。

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    次の `<vm_name>` を仮想マシンの名前に置き換えます。

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM を再起動するには、次のコマンドを使います。

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    次の `<vm_name>` を仮想マシンの名前に置き換えます。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->