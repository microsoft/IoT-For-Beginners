# 建立一部執行 IoT Edge 的虛擬機器

在 Azure 中，你可以建立虛擬機器，即雲端中的電腦；你可以按自己的需要設定它，並在上面執行自己的軟件。

> 💁 你可以在 [維基百科的「虛擬機器」頁面](https://wikipedia.org/wiki/Virtual_machine).

## 任務 - 設定 IoT Edge 虛擬機器

1. 執行以下命令，建立一部已預先安裝 Azure IoT Edge 的 VM：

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

    請將 `<vm_name>` 替換為這部虛擬機器的名稱。名稱必須在全球範圍內唯一，因此可以使用類似 `fruit-quality-detector-vm-` 並在末尾加上你的姓名或其他值。

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. 你需要 VM 的 IP 位址或 DNS 名稱，才能從中呼叫影像分類器。執行以下命令以取得相關資料：

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    複製 `PublicIps` 欄位或 `Fqdns` 欄位的值。

1. VM 需要費用。撰寫本文時，DS1 VM 每小時約需 $0.06 美元。為了控制成本，不使用 VM 時應將它關機，完成此專案後則應將它刪除。

    你可以設定 VM 在每天指定時間自動關機。這表示即使你忘記將它關機，收費也不會超過自動關機前的時間。使用以下命令進行設定：

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    請將 `<vm_name>` 替換為你的虛擬機器名稱。

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. 你的影像分類器會在這部邊緣裝置上執行，並在連接埠 80 監聽 (標準 HTTP 連接埠)。虛擬機器預設會封鎖輸入連接埠，因此你需要啟用連接埠 80。連接埠是在網絡安全組中啟用的，所以首先你需要知道 VM 的網絡安全組名稱，可以透過以下命令找到：

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    複製 `Name` 欄位的值。

1. 執行以下命令，將規則加入網絡安全組以開啟連接埠 80：

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    請將 `<nsg name>` 替換為上一步中的網絡安全組名稱。

### 任務 - 管理 VM 以降低成本

1. 不使用 VM 時，應將它關機。使用以下命令將 VM 關機：

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    請將 `<vm_name>` 替換為你的虛擬機器名稱。

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. 使用以下命令重新啟動 VM：

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    請將 `<vm_name>` 替換為你的虛擬機器名稱。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->