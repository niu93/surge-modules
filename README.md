<div align="center">

# 晚风的代理模块主页

**Proxy Modules · 个人维护的代理软件模块、分流规则与编写指南**

[![Surge](https://img.shields.io/badge/Surge-iOS%20%2F%20macOS-0969DA?style=flat-square)](#surge)
[![Egern](https://img.shields.io/badge/Egern-iOS-6E40C9?style=flat-square)](#egern)
[![Scope](https://img.shields.io/badge/仅公开规则-无隐私数据-1A7F37?style=flat-square)](#免责声明)
[![Install Hub](https://img.shields.io/badge/Pages-一键导入导航页-24292F?style=flat-square)](https://niu93.github.io/surge-modules/install.html)

[Surge](#surge) / [Egern](#egern) / [编写与维护](#编写与维护) / [免责声明](#免责声明)

</div>

> [!NOTE]
> 本仓库为个人维护的公开模块与规则主页，按 **代理软件 → 模块 / 分流** 组织；仅发布公开规则、模块、脚本与教程，不包含个人配置、订阅地址、节点信息、抓包文件、账号数据或证书私钥。

---

## Surge

### 模块

点击 **一键导入** 可通过本仓库 GitHub Pages 自动拉起 Surge 安装（无第三方中转）；也可以展开下方模块面板，直接点击代码块右上角复制固定 Raw 地址。

| 模块 | 版本 | 快捷操作 |
| :--- | :---: | :--- |
| **拼多多去广告与精简** | `v2.0.1` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=pinduoduo)** / [说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E6%8B%BC%E5%A4%9A%E5%A4%9A/README.md) / [源码](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E6%8B%BC%E5%A4%9A%E5%A4%9A/Pinduoduo.sgmodule) |
| **高德地图去广告** | `v0.1.5` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=amap)** / [说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/README.md) / [源码](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/Amap.sgmodule) |
| **京东去广告与精简** | `v2.0.0` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=jd)** / [说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E4%BA%AC%E4%B8%9C/README.md) / [源码](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E4%BA%AC%E4%B8%9C/JD.sgmodule) |
| **盒马去广告** | `v1.0.0` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=freshippo)** / [说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%9B%92%E9%A9%AC/README.md) / [源码](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%9B%92%E9%A9%AC/Freshippo.sgmodule) |
| **美团去广告与精简** | `v1.0.0` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=meituan)** / [说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%BE%8E%E5%9B%A2/README.md) / [源码](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%BE%8E%E5%9B%A2/Meituan.sgmodule) |
| **Local Device Loopback** | `工具 · 限旧版` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=local-device-loopback)** / [说明](surge/%E5%B7%A5%E5%85%B7/LocalDeviceLoopback/README.md) / [源码](surge/%E5%B7%A5%E5%85%B7/LocalDeviceLoopback/LocalDeviceLoopback.sgmodule) |
| **Telegram 客户端跳转（Petergram）** | `v1.1.2` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=surge-telegram)** / [模块源码](surge/%E5%8A%9F%E8%83%BD%E5%A2%9E%E5%BC%BA/Telegram/Telegram-Petergram.sgmodule) / [脚本源码](surge/%E5%8A%9F%E8%83%BD%E5%A2%9E%E5%BC%BA/Telegram/Telegram-Petergram.js) |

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
<summary><strong>高德地图去广告</strong>（<code>v0.1.5</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/Amap.sgmodule
```

- 清理开屏广告、首页天气、优惠卡、推荐图文、榜单及分类栏；
- 清理打车页活动弹窗、优惠气泡、营销浮标、任务卡、券包及会员展示；
- 精简「我的」页面多余推广入口、任务、好友动态与推荐内容；
- 完整保留搜索、常用入口、通勤快捷条、足迹、语音包、车标及正常地图与打车功能。

详细文档：[高德模块说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E9%AB%98%E5%BE%B7/README.md)

</details>

<details>
<summary><strong>京东去广告与精简</strong>（<code>v2.0.0</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E4%BA%AC%E4%B8%9C/JD.sgmodule
```

- 基于 `JDPure`（v19）深度精简底座（上游脚本固定至不可变 commit），支持京东与京东外卖 App；
- 支持在 Surge「编辑参数」或京东「我的 → 设置 → 去广告设置」开关首页顶栏「特价 / 新品」与我的页「钱包」；
- 融合商品页「直播讲解」浮标隐藏（带类型保护原生 `jq`）、直播详情接口与两个直播拉流域名拦截，均支持单独开关；
- 阻断核心网关私有长连接、QUIC、HTTPDNS 并剥离 `j-e-c` / `available-dictionary` 请求头保障规则命中。

详细文档：[京东模块说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E4%BA%AC%E4%B8%9C/README.md)

</details>

<details>
<summary><strong>盒马去广告</strong>（<code>v1.0.0</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%9B%92%E9%A9%AC/Freshippo.sgmodule
```

- 移除开屏广告与弹窗广告，精简首页、搜索页、搜索底纹词及底部广告瀑布流；
- 清空购物车页与「我的」页底部推荐瀑布流；
- 支持在 Surge「编辑参数」中输入 `1` / `0` 开关我的页「会员中心入口」与「常用工具栏」；
- 配套脚本固定至不可变 commit，MITM 作用域仅限 `acs-m.freshippo.com`。

详细文档：[盒马模块说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%9B%92%E9%A9%AC/README.md)

</details>

<details>
<summary><strong>美团去广告与精简</strong>（<code>v1.0.0</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%BE%8E%E5%9B%A2/Meituan.sgmodule
```

- 基于 `ZenmoFeiShi/Qx` 原模块维护升级（适配美团 `12.71+`，脚本固定至不可变 commit）；
- 拦截 Shark、MQUIC 与 HTTPDNS，隐藏开屏图、底栏冗余 Tab、搜索推荐词/AI 气泡、购物车横幅与推荐流；
- 新增隐藏「我的」页钱包卡片（美团借钱 / 美团月付）与底部工具栏（开发票 / 小美评审团 / 更多工具等），支持在 Surge「编辑参数」中输入 `1` / `0` 开关。

详细文档：[美团模块说明](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%BE%8E%E5%9B%A2/README.md)

</details>

<details>
<summary><strong>Local Device Loopback</strong>（<code>工具 · 限旧版</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%B7%A5%E5%85%B7/LocalDeviceLoopback/LocalDeviceLoopback.sgmodule
```

- **版本限制**：已在最新代理软件中失效，仅支持 Surge 商店版 `6.0.1`、测试版 `6.100（4035）` 使用；
- 将 `10.7.0.1/32` 纳入 Surge TUN 路由，并通过 `[IP Rewrite]` 的 `reflect` 反射回本机；
- 供 iOS 本地开发与调试工具（如 SideStore 等）在开启 Surge 时完成本机回环通信，无需 MITM。

详细文档：[Local Device Loopback 说明](surge/%E5%B7%A5%E5%85%B7/LocalDeviceLoopback/README.md)

</details>

<details>
<summary><strong>Telegram 客户端跳转（Petergram）</strong>（<code>v1.1.2</code> · 复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8A%9F%E8%83%BD%E5%A2%9E%E5%BC%BA/Telegram/Telegram-Petergram.sgmodule
```

- 拦截 `t.me` 与 `telegram.me` 的 `HTTP GET` 请求，按模块参数通过 `302` 跳转到所选 Telegram 客户端（MITM 作用域仅限 `t.me`、`telegram.me`，脚本固定至不可变 commit）；
- 支持在 Surge「编辑参数」中输入数字切换 `CLIENT`：`0`=Telegram（默认不重定向）、`1`=Petergram、`2`=Nagram、`3`=Swiftgram、`4`=Turrit、`5`=iMe、`6`=Nicegram、`7`=Lingogram、`8`=Regram（兼容大小写不敏感英文名）；
- 支持公开用户名/频道/帖子（含白名单参数 `start` / `startapp` / `startgroup` / `startchannel` / `admin` / `single` / `comment`）、手机号（`/+...`）、群邀请（`/+...`、`joinchat`）、贴纸包（`addstickers`）与分享链接（`share/url`，忽略 `utm_*`）；
- 保守白名单策略：`/s/...` 网页预览、官方保留路径、私密频道 `/c/...`、话题及未知/异常参数均原样透传。

关联源码：[Telegram-Petergram.sgmodule](surge/%E5%8A%9F%E8%83%BD%E5%A2%9E%E5%BC%BA/Telegram/Telegram-Petergram.sgmodule) / [Telegram-Petergram.js](surge/%E5%8A%9F%E8%83%BD%E5%A2%9E%E5%BC%BA/Telegram/Telegram-Petergram.js)

</details>

> [!TIP]
> - 除特别说明外，同一个 App 只启用一份去广告模块，避免重复改写或规则冲突。
> - 模块更新沿用固定 Raw 地址，不为版本递增更换订阅路径；首次启用或更新后如界面未即时刷新，请清理 App 缓存并重启后台（拼多多需卸载重装）。

### 分流

**Rex 远程分流规则集**（`v1.0.0`，共 25 条去重域名规则），面向 Surge 主配置 `RULE-SET`，不包含节点与完整配置，无需开启 MITM。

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

## Egern

### 模块

点击 **一键导入** 可通过本仓库 GitHub Pages 自动拉起 Egern 安装，也可以展开下方模块面板复制固定 Raw 地址手动导入。

| 模块 | 类型 | 快捷操作 |
| :--- | :---: | :--- |
| **Telegram 客户端跳转（Petergram）** | `脚本模块` | **[一键导入](https://niu93.github.io/surge-modules/install.html?module=egern-telegram)** / [模块源码](Egern/Telegram/Telegram.yaml) / [脚本源码](Egern/Telegram/TgRedirect.js) |

<details>
<summary><strong>Telegram 客户端跳转（Petergram）</strong>（复制 Raw 链接与功能详情）</summary>

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/Egern/Telegram/Telegram.yaml
```

- 拦截 `t.me` 与 `telegram.me` 网页链接，通过 `302` 自动跳转到所选 Telegram 第三方客户端；
- 内置 `CLIENT` 环境变量切换目标客户端，支持 `Telegram`（默认）、`Nagram`、`Swiftgram`、`Turrit`、`iMe`、`Nicegram`、`Lingogram`、`Regram`、`Petergram`；
- 支持群组/频道邀请（`/+...`、`joinchat`）、贴纸包（`addstickers`）、分享链接（`share/url`）、用户名及帖子直达（兼容 `/s/` 预览路径）；
- 需在 Egern 中开启 MITM 并信任证书（作用域仅限 `t.me`、`telegram.me`）。

关联脚本：[TgRedirect.js](Egern/Telegram/TgRedirect.js)

</details>

### 分流

> 暂未收录 Egern 专属分流规则，后续新增后将归类于此。

---

## 编写与维护

如需在手机端集中一键导入或复制链接，可直接打开 **[代理模块一键导入导航页](https://niu93.github.io/surge-modules/install.html)**。

| 目录 | 说明 |
| :--- | :--- |
| [`surge/去广告/`](surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/) | Surge 去广告与 App 精简模块及脚本 |
| [`surge/功能增强/`](surge/%E5%8A%9F%E8%83%BD%E5%A2%9E%E5%BC%BA/) | Surge 功能增强模块与配套脚本 |
| [`surge/工具/`](surge/%E5%B7%A5%E5%85%B7/) | Surge 网络与本机辅助工具模块 |
| [`surge/分流/`](surge/%E5%88%86%E6%B5%81/) | Surge 远程 `RULE-SET` 分流规则集 |
| [`surge/教程/`](surge/%E6%95%99%E7%A8%8B/) | [Surge 去广告模块编写指南](surge/%E6%95%99%E7%A8%8B/README.md) |
| [`Egern/`](Egern/) | Egern 功能模块与配套脚本 |
| [`docs/`](docs/) | GitHub Pages 多代理软件一键导入导航页 |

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

模块效果受 App 版本、接口变动、网络环境和代理软件版本影响。启用 MITM 前请使用本机生成的 CA 证书，并按实际使用场景测试登录、推送、图片、视频、聊天、订单与支付等核心功能；如遇异常，请先停用对应模块对照排查。

## 致谢

感谢公开规则作者与社区维护者提供的研究资料，特别致敬说明见 [THANKS.md](surge/THANKS.md)。第三方规则、图标和模块的来源与许可，以各自文件和上游项目声明为准。
