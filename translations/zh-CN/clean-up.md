# 清理项目

完成每个项目后，最好删除云资源。

在每个项目的课程中，你可能创建了以下某些资源：

* 资源组
* IoT 中心
* IoT 设备注册
* 存储帐户
* Functions 应用
* Azure Maps 帐户
* 自定义视觉项目
* Azure 容器注册表
* 认知服务资源

这些资源大多不会产生费用——它们要么完全免费，要么你使用的是免费层。对于需要付费层的服务，你使用的额度应包含在免费额度内，或者只需支付几美分。

尽管费用相对较低，完成后仍值得删除这些资源。例如，免费层只能使用一个 IoT 中心；如果要创建另一个，就需要使用付费层。

你的所有服务都创建在资源组中，因此更易于管理。你可以删除资源组，其中的所有服务也会随之删除。

若要删除资源组，请在终端或命令提示符中运行以下命令：

```sh
az group delete --name <resource-group-name>
```

将 `<resource-group-name>` 替换为你要操作的资源组名称。

系统会显示确认提示：

```output
Are you sure you want to perform this operation? (y/n): 
```

输入 `y` 以确认并删除资源组。

删除所有服务需要一些时间。

> 💁 有关删除资源组的更多信息，请参阅 [Microsoft Docs 上的 Azure 资源管理器资源组和资源删除文档](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->