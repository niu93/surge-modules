# Surge Modules

面向 Surge iOS / macOS 的模块、分流规则与配置说明。

本仓库只发布公开规则和模块，不包含个人配置、订阅地址、节点信息、抓包文件、账号数据或证书私钥。

## 快速开始

在 Surge 的「模块」中添加对应 Raw 地址即可。除特别说明外，同一个 App 只启用一份去广告模块，避免重复改写或规则冲突。

### 拼多多去广告与精简

当前版本：`v2.0.1`

安装地址：

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E6%8B%BC%E5%A4%9A%E5%A4%9A/Pinduoduo.sgmodule
```

特点：

- 精简首页金刚区、异形横幅、拼小圈入口和部分营销弹窗；
- 底栏保留「首页、聊天、个人中心」；
- 保留首页「百亿补贴」和「多多买菜」；
- 处理开屏、聊天推荐流、个人中心推广和部分兜底推荐；
- 拦截拼多多自带 HTTPDNS、QUIC 和部分长连接通道，减少刷新绕过响应改写的情况；
- 纯原生 Surge 规则、Map Local 和 jq，无远程 JavaScript 脚本。

说明文档：[拼多多模块说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md)

### 高德地图去广告

正式模块：

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/Amap.sgmodule
```

测试模块：

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/Amap-Rebuild-Test.sgmodule
```

说明文档：[高德模块说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/README.md)

## Rex 远程分流规则

Rex 没有单一的完整配置订阅文件，提供以下 3 个可直接远程引用的 Surge `RULE-SET`：

| 规则集 | 远程地址 |
|---|---|
| 通用代理 | [Rex-Proxy.list](https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-Proxy.list) |
| 日本节点 | [Rex-JP.list](https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-JP.list) |
| 台湾节点 | [Rex-TW.list](https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-TW.list) |

在主配置 `[Rule]` 中引用：

```ini
RULE-SET,https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-Proxy.list,Proxy
RULE-SET,https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-JP.list,日本节点
RULE-SET,https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-TW.list,台湾节点
```

把这些规则放在宽泛直连、GEOIP 和 `FINAL` 之前，并确认最后一列的策略组名称与你的主配置一致。它们只提供域名分流规则，不包含节点、订阅凭证或完整 Surge 配置。详细说明见 [`surge/分流/Rex/README.md`](surge/%E5%88%86%E6%B5%81/Rex/README.md)。

## 编写与维护

- 模块尽量使用精确的主机名、路径和查询边界；
- JSON 响应优先使用带类型保护的原生 jq；
- 未知字段、异常结构和不匹配响应默认保留；
- 远程脚本应固定到不可变版本，并单独审查来源；
- 发布前区分语法检查、离线回放、请求命中和真机界面验证；
- 模块更新沿用固定 Raw 地址，不为每个版本创建新的订阅路径。

完整教程：[Surge 去广告模块编写指南](surge/%E6%95%99%E7%A8%8B/README.md)

## 目录

- [`surge/去广告/`](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/)：去广告与 App 精简模块；
- [`surge/分流/`](surge/%E5%88%86%E6%B5%81/)：分流规则集；
- [`surge/教程/`](surge/%E6%95%99%E7%A8%8B/)：模块编写、验证与维护说明。

## 免责声明

模块效果受 App 版本、接口、网络环境和 Surge 版本影响。启用 MITM 前请使用自己的 Surge CA，并按实际功能测试登录、推送、图片、视频、聊天、订单和支付等业务。出现异常时，先停用对应模块对照。

## 致谢

感谢公开规则作者和社区维护者提供的研究资料。第三方规则、图标和模块的来源与许可，以各自文件和上游项目声明为准。
