# 京东去广告与精简模块（v1.0.0）

融合原有京东去广告规则与商品页「直播讲解」隐藏规则，用于过滤开屏配置、推广楼层、搜索推荐，同时隐藏商品页直播讲解入口并阻止直播流加载。

## 安装地址

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E4%BA%AC%E4%B8%9C/JD.sgmodule
```

## 主要内容

- **规则拦截（`[Rule]`）**：拦截 `jddebug.com` 诊断上报，以及商品页直播拉流域名 `zt-pull-ai.jdcloud.com`、`jdpull-las.jd.com`。
- **直播详情拦截（`[URL Rewrite]`）**：拒绝 `api.m.jd.com/client.action` 中 `functionId` 为 `liveBasicDetailV12010` / `liveSimpleDetailV1206` 的直播详情请求。
- **推荐屏蔽（`[Map Local]`）**：屏蔽 `searchBoxWord`、`stationPullService`、`uniformRecommend0` / `uniformRecommend6`。
- **直播讲解隐藏（`[Body Rewrite]`）**：对 `functionId=asyncWare` 响应使用带类型保护的原生 `jq`，当 `mergePatches` 中条目包含「直播讲解」标识时移除 `data.liveInfo`，其余正常业务数据原样保留。
- **开屏与推广楼层清理（`[Script]`）**：调用固定到不可变 commit（`fce294f`）的上游 `jd.js` 过滤开屏配置与推广楼层，兼容明文与 Base64 响应。

## 使用说明

1. 在 Surge 模块管理中安装上述地址，确保开启 Rewrite、Scripting 与 MITM，并信任本机 Surge CA。
2. 同一个 App 请只启用这一份京东去广告模块，安装后请停用原有旧版「京东去广告」，避免重复改写冲突。
3. 启用或更新后如页面仍残留旧浮标，可彻底划掉京东后台或清理缓存后重进。

## 来源与致谢

开屏与推广楼层清理脚本来自上游项目 [Reukix/ukix](https://github.com/Reukix/ukix)（已固定至不可变 commit `fce294fbce406f8cc26cf9062e94ee3e05e88898`），许可与版权归原作者所有。
