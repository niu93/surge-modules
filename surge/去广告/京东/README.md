# 京东去广告与精简模块（v1.1.0）

融合原有京东去广告规则与商品页「直播讲解」隐藏规则，用于过滤开屏配置、推广楼层、搜索推荐，同时隐藏商品页直播讲解入口并阻止直播流加载；支持在 Surge 模块的「编辑参数」中按需单独开启或关闭各项功能。

## 安装地址

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E4%BA%AC%E4%B8%9C/JD.sgmodule
```

## 参数开关说明

在 Surge 中点击本模块的「编辑参数」，所有开关均采用统一规则：**保持默认值 = 开启（默认隐藏/拦截）**，**改为 `#` = 关闭（恢复显示/放行）**，关闭后对应规则行不会加载；恢复开启只需还原默认值即可。

| 参数名 | 默认值（开启） | 说明 |
| :--- | :---: | :--- |
| `隐藏直播讲解` | `http-response-jq` | 隐藏商品页「直播讲解」浮标（`asyncWare`） |
| `拦截直播详情接口` | `^http` | 拦截直播详情接口（`liveBasicDetailV12010` / `liveSimpleDetailV1206`） |
| `拦截直播拉流域名` | `DOMAIN` | 拦截商品页两个直播拉流域名（`zt-pull-ai.jdcloud.com` / `jdpull-las.jd.com`） |
| `屏蔽搜索热词` | `^https` | 屏蔽首页搜索框轮播热词（`searchBoxWord`） |
| `屏蔽站点推送` | `^https` | 屏蔽站点推送接口（`stationPullService`） |
| `屏蔽统一推荐流` | `^https` | 屏蔽 `uniformRecommend0` / `uniformRecommend6`（如影响 0.01 元红包半屏商详或凑单流，可单独改为 `#` 关闭） |
| `过滤开屏与推广楼层` | `jd-adblock` | 通过上游 `jd.js` 过滤开屏配置与推广楼层 |
| `拦截诊断上报` | `URL-REGEX` | 拦截 `jddebug.com` 诊断上报请求 |

## 主要内容

- **规则拦截（`[Rule]`）**：拦截 `jddebug.com` 诊断上报，以及商品页直播拉流域名 `zt-pull-ai.jdcloud.com`、`jdpull-las.jd.com`。
- **请求头清理（`[Header Rewrite]`）**：移除 `api.m.jd.com` 请求中的 `j-e-c` / `j-e-h` 响应加密协商头与 `available-dictionary` 字典压缩头，避免京东 16.2+ 回包加密或采用 `dcb` 压缩导致 `jq` 与脚本无法解析。
- **直播详情拦截（`[URL Rewrite]`）**：拒绝 `api.m.jd.com/client.action` 中 `functionId` 为 `liveBasicDetailV12010` / `liveSimpleDetailV1206` 的直播详情请求。
- **推荐屏蔽（`[Map Local]`）**：拆分独立规则分别屏蔽 `searchBoxWord`、`stationPullService`、`uniformRecommend0` / `uniformRecommend6`。
- **直播讲解隐藏（`[Body Rewrite]`）**：对 `functionId=asyncWare` 响应使用带类型保护的原生 `jq`，当 `mergePatches` 中条目包含「直播讲解」标识时移除 `data.liveInfo`，其余正常业务数据原样保留。
- **开屏与推广楼层清理（`[Script]`）**：调用固定到不可变 commit（`fce294f`）的上游 `jd.js` 过滤开屏配置与推广楼层，兼容明文与 Base64 响应。

## 使用说明

1. 在 Surge 模块管理中安装上述地址，确保开启 Rewrite、Scripting 与 MITM，并信任本机 Surge CA。
2. 同一个 App 请只启用这一份京东去广告模块，安装后请停用原有旧版「京东去广告」，避免重复改写冲突。
3. 修改模块参数后，如页面仍残留旧浮标或缓存，请彻底划掉京东后台后重新打开。

## 来源与致谢

- 开屏与推广楼层清理脚本来自上游项目 [Reukix/ukix](https://github.com/Reukix/ukix)（已固定至不可变 commit `fce294fbce406f8cc26cf9062e94ee3e05e88898`），许可与版权归原作者所有。
- 京东 16.2+ 剥离 `j-e-c` / `j-e-h` / `available-dictionary` 请求头与 `uniformRecommend` 凑单影响说明参考自 [Hey-sayiwanna/Surge-Modules](https://github.com/Hey-sayiwanna/Surge-Modules)。
