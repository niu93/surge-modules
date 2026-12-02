<div align="center">

# Surge Modules

**面向 Surge iOS / macOS 的去广告精简模块、分流规则与编写指南**

[![Platform](https://img.shields.io/badge/Surge-iOS%20%2F%20macOS-0969DA?style=flat-square)](#去广告模块)
[![Scope](https://img.shields.io/badge/仅公开规则-无隐私数据-1A7F37?style=flat-square)](#免责声明)
[![Install Hub](https://img.shields.io/badge/Pages-一键导入导航页-24292F?style=flat-square)](https://niu93.github.io/surge-modules/install.html)

[去广告模块](#去广告模块) · [Rex 分流规则](#rex-分流规则) · [编写与维护](#编写与维护) · [免责声明](#免责声明)

</div>

> [!NOTE]
> 本仓库只发布公开规则、模块与教程，不包含个人配置、订阅地址、节点信息、抓包文件、账号数据或证书私钥。

---

## 去广告模块

点击 **一键导入** 可通过本仓库 GitHub Pages 自动拉起 Surge 安装（无第三方中转）；也可以展开下方模块面板，直接点击代码块右上角复制固定 Raw 地址。

| 模块 | 版本 | 快捷操作 |
| :--- | :---: | :--- |
| **拼多多去广告与精简** | `v2.0.1` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=pinduoduo)** · [说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md) · [源码](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E6%8B%BC%E5%A4%9A%E5%A4%9A/Pinduoduo.sgmodule) |
| **高德地图去广告** | `v0.1.3` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=amap)** · [说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/README.md) · [源码](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/Amap.sgmodule) |
| **肯德基去开屏广告** | `单模块版` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=kfc)** · [源码](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E8%82%AF%E5%BE%B7%E5%9F%BA/KFC-Skip-Launch-Ad.sgmodule) |

<details>
<summary><strong>拼多多去广告与精简</strong>（<code>v2.0.1</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E6%8B%BC%E5%A4%9A%E5%A4%9A/Pinduoduo.sgmodule
```

- 精简首页金刚区、异形横幅、拼小圈入口和部分营销弹窗；
- 底栏保留「首页、聊天、个人中心」，首页保留「百亿补贴」与「多多买菜」；
- 处理开屏、聊天推荐流、个人中心推广和部分兜底推荐；
- 拦截拼多多自带 HTTPDNS、QUIC 和部分长连接通道，减少刷新绕过响应改写的情况；
- 纯原生 Surge 规则、Map Local 和 `jq`，无远程 JavaScript 脚本。

详细文档：[拼多多模块说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md)

</details>

<details>
<summary><strong>高德地图去广告</strong>（<code>v0.1.3</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/Amap.sgmodule
```

- 清理开屏广告、首页天气、优惠卡、推荐图文、榜单及分类栏；
- 清理打车页活动弹窗、优惠气泡、营销浮标、券包及会员展示；
- 精简「我的」页面多余推广入口、任务、好友动态与推荐内容；
- 完整保留搜索、常用入口、通勤快捷条、足迹、语音包、车标及正常地图与打车功能。

详细文档：[高德模块说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/README.md)

</details>

<details>
<summary><strong>肯德基去开屏广告</strong>（<code>单模块版</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E8%82%AF%E5%BE%B7%E5%9F%BA/KFC-Skip-Launch-Ad.sgmodule
```

- 清除肯德基动态开屏广告，自动加载同仓库配套脚本；
- 仅拦截开屏下发接口，不影响点餐、菜单、订单与其他业务功能。

源码文件：[KFC-Skip-Launch-Ad.sgmodule](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E8%82%AF%E5%BE%B7%E5%9F%BA/KFC-Skip-Launch-Ad.sgmodule)

</details>

> [!TIP]
> - 除特别说明外，同一个 App 只启用一份去广告模块，避免重复改写或规则冲突。
> - 模块更新沿用固定 Raw 地址，不为版本递增更换订阅路径；首次启用或更新后如界面未即时刷新，清理 App 缓存并重启后台即可。
> - 需要集中导入或手机端一键复制，可直接打开 [Surge Modules 一键导入导航页](https://niu93.github.io/surge-modules/install.html)。

---

## Rex 分流规则

面向 Surge 主配置的 `RULE-SET` 远程分流规则集（`v1.0.0`，共 25 条去重域名规则），不包含节点与完整配置，无需开启 MITM。

| 规则集 | 条目 | Raw 文件 |
| :--- | :---: | :--- |
| 通用代理 | 21 | [Rex-Proxy.list](https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-Proxy.list) |
| 日本节点 | 3 | [Rex-JP.list](https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-JP.list) |
| 台湾节点 | 1 | [Rex-TW.list](https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-TW.list) |

在主配置 `[Rule]` 中直接引用（点击右上角一键复制）：

```ini
RULE-SET,https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-TW.list,台湾节点
RULE-SET,https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-JP.list,日本节点
RULE-SET,https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%88%86%E6%B5%81/Rex/Rex-Proxy.list,Proxy
```

请放置在宽泛直连、GEOIP 与 `FINAL` 之前，并将末尾策略组名称改为与你的主配置一致。完整说明见 [Rex 分流规则说明](surge/%E5%88%86%E6%B5%81/Rex/README.md)。

---

## 编写与维护

| 目录 | 说明 |
| :--- | :--- |
| [`surge/去广告/`](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/) | App 去广告与界面精简模块及脚本 |
| [`surge/分流/`](surge/%E5%88%86%E6%B5%81/) | 远程 `RULE-SET` 分流规则集 |
| [`surge/教程/`](surge/%E6%95%99%E7%A8%8B/) | [Surge 去广告模块编写指南](surge/%E6%95%99%E7%A8%8B/README.md) |
| [`docs/`](docs/) | GitHub Pages 一键导入与规则复制静态页 |

<details>
<summary>查看仓库编写与维护原则</summary>

- 模块尽量使用精确的主机名、路径和查询边界；
- JSON 响应优先使用带类型保护的原生 `jq`；
- 未知字段、异常结构和不匹配响应默认保留；
- 远程脚本固定到不可变版本，并单独审查来源；
- 发布前区分语法检查、离线回放、请求命中与真机界面验证；
- 模块更新沿用固定 Raw 地址，不为每个版本创建新的订阅路径。

</details>

---

## 免责声明

模块效果受 App 版本、接口变动、网络环境和 Surge 版本影响。启用 MITM 前请使用本机生成的 Surge CA，并按实际使用场景测试登录、推送、图片、视频、聊天、订单与支付等核心功能；如遇异常，请先停用对应模块对照排查。

## 致谢

感谢公开规则作者与社区维护者提供的研究资料，特别致敬说明见 [THANKS.md](surge/THANKS.md)。第三方规则、图标和模块的来源与许可，以各自文件和上游项目声明为准。
