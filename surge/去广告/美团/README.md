# 美团去广告与精简（v1.0.0）

基于 [ZenmoFeiShi/Qx](https://github.com/ZenmoFeiShi/Qx) 原模块维护升级（适配美团 `12.71+`，脚本固定至本仓库不可变 commit）。

## 安装地址

- **一键导入**：[在 Surge 中打开](https://niu93.github.io/surge-modules/install.html?module=meituan)
- **固定 Raw 地址**：
  ```text
  https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%BE%8E%E5%9B%A2/Meituan.sgmodule
  ```

## 功能说明

- 拦截美团 Shark 长连接、MQUIC 与 HTTPDNS，防止核心网关绕过 MITM；
- 隐藏开屏广告图、底栏冗余 Tab（视频 / 小团）、购物车顶部横幅与推荐流；
- 清理搜索页默认词、热搜词、内容卡与 AI 搜索气泡，清理小美助手技能配置；
- 清理「我的」页跨业务推荐（`mine_cross_recommend`），**新增隐藏「我的」页钱包卡片（`mine_walletV3`：美团借钱 / 美团月付）与底部工具栏（`mine_serviceV3`：开发票 / 小美评审团 / 更多工具等）**；
- 保留「我的」页头部信息、会员中心、收藏/卡券/美团币与订单模块。

## 可编辑参数（`1`=隐藏，`0`=显示）

| 参数名 | 默认值 | 说明 |
| :--- | :---: | :--- |
| `我的页隐藏钱包` | `1` | 隐藏「我的」页钱包卡片（美团借钱/美团月付），改为 `0` 恢复显示 |
| `我的页隐藏工具栏` | `1` | 隐藏「我的」页底部工具网格（开发票/更多工具等），改为 `0` 恢复显示 |

*(兼容填写 `true` / `false`。)*

## 使用说明

1. 安装并启用本模块后，请先**停用或删除**原有的旧版美团去广告模块，避免重复改写冲突。
2. 确保 Surge 已开启 MITM 并信任本机 CA 证书。
3. 首次启用或修改参数后，彻底划掉美团后台重新打开即可生效。

## 致谢

- 原规则与脚本基础来自 `ZenmoFeiShi`（[ZenmoFeiShi/Qx](https://github.com/ZenmoFeiShi/Qx)）。
