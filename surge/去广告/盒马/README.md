# 盒马去广告（v1.0.0）

基于作者杏九（[xingjiu29/Freshippo](https://github.com/xingjiu29/Freshippo)）的 Loon 插件转换为标准 Surge 模块（脚本已固定至不可变 commit）。

## 安装地址

- **一键导入**：[在 Surge 中打开](https://niu93.github.io/surge-modules/install.html?module=freshippo)
- **固定 Raw 地址**：
  ```text
  https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%8E%BB%E5%B9%BF%E5%91%8A/%E7%9B%92%E9%A9%AC/Freshippo.sgmodule
  ```

## 功能说明

- 移除开屏广告（`querysinglepage` 中的 `poweron_ad` / `powerOnAd` / `startup` / `explosion_screen`）；
- 精简首页、搜索页与搜索底纹词（移除新人商品/三单券、搜索底纹、文字搜索发现、搜索热榜、互动专区、三排圈、一拖四、底部广告瀑布流及「双12 / 今日疯抢 / 轻松下厨房」营销子模块）；
- 清空购物车页与「我的」页底部推荐瀑布流（`querytabfeedstream`）；
- 支持自定义开关「我的」页「会员中心入口」与「常用工具栏」。

## 可编辑参数（`1`=隐藏，`0`=显示）

| 参数名 | 默认值 | 说明 |
| :--- | :---: | :--- |
| `我的页隐藏会员卡` | `1` | 移除我的页「会员中心入口」，改为 `0` 恢复显示 |
| `我的页隐藏工具栏` | `1` | 移除收货地址/客服小蜜/发票中心等「常用工具栏」，改为 `0` 恢复显示 |

*(兼容填写 `true` / `false`。)*

## 使用说明

1. 确保 Surge 已开启 MITM 并信任本机生成的 CA 证书（模块仅附加 `acs-m.freshippo.com`）。
2. 如需调整「我的」页会员卡或工具栏显隐，在 Surge 模块详情中点击 **编辑参数** 修改后保存。
3. 首次启用或调整参数后，请彻底划掉盒马后台重新打开生效。
