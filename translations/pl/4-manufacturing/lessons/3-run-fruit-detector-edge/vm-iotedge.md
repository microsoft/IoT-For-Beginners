# Utwórz maszynę wirtualną z systemem IoT Edge

Na platformie Azure możesz utworzyć maszynę wirtualną — komputer w chmurze, który możesz dowolnie skonfigurować i uruchamiać na nim własne oprogramowanie.

> 💁 Więcej informacji o maszynach wirtualnych znajdziesz na stronie [Maszyna wirtualna w Wikipedii](https://wikipedia.org/wiki/Virtual_machine).

## Zadanie — skonfiguruj maszynę wirtualną z systemem IoT Edge

1. Uruchom następujące polecenie, aby utworzyć maszynę wirtualną z preinstalowanym systemem Azure IoT Edge:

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

    Zastąp `<vm_name>` nazwą tej maszyny wirtualnej. Musi być unikatowa globalnie, więc użyj czegoś w rodzaju `fruit-quality-detector-vm-` z własnym imieniem lub inną wartością na końcu.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Aby wywołać z niej klasyfikator obrazów, potrzebujesz adresu IP lub nazwy DNS maszyny wirtualnej. Uruchom następujące polecenie, aby uzyskać te informacje:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Skopiuj wartość pola `PublicIps` lub `Fqdns` pola.

1. Maszyny wirtualne kosztują. W chwili pisania tego tekstu maszyna wirtualna DS1 kosztuje około $0.06 za godzinę. Aby ograniczyć koszty, wyłączaj maszynę wirtualną, gdy z niej nie korzystasz, a po zakończeniu tego projektu usuń ją.

    Możesz skonfigurować maszynę wirtualną tak, aby wyłączała się automatycznie o określonej porze każdego dnia. Dzięki temu, jeśli zapomnisz ją wyłączyć, opłata nie będzie naliczana za czas dłuższy niż do automatycznego wyłączenia. Użyj następującego polecenia, aby to skonfigurować:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Zastąp `<vm_name>` nazwą swojej maszyny wirtualnej.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Klasyfikator obrazów będzie działać na tym urządzeniu brzegowym, nasłuchując na porcie 80 (standardowym porcie HTTP). Domyślnie porty przychodzące w maszynach wirtualnych są zablokowane, więc musisz włączyć port 80. Porty włącza się w grupach zabezpieczeń sieci, dlatego najpierw musisz poznać nazwę grupy zabezpieczeń sieci dla swojej maszyny wirtualnej. Możesz ją znaleźć za pomocą następującego polecenia:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Skopiuj wartość pola `Name` pola.

1. Uruchom następujące polecenie, aby dodać regułę otwierającą port 80 w grupie zabezpieczeń sieci:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Zastąp `<nsg name>` nazwą grupy zabezpieczeń sieci z poprzedniego kroku.

### Zadanie — zarządzaj maszyną wirtualną, aby ograniczyć koszty

1. Gdy nie korzystasz z maszyny wirtualnej, wyłącz ją. Aby ją wyłączyć, użyj następującego polecenia:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Zastąp `<vm_name>` nazwą swojej maszyny wirtualnej.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Aby ponownie uruchomić maszynę wirtualną, użyj następującego polecenia:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Zastąp `<vm_name>` nazwą swojej maszyny wirtualnej.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->