# Local Device Loopback

> [!WARNING]
> 本模块已在最新代理软件中失效，**仅支持 Surge 商店版 `6.0.1`、测试版 `6.100（4035）` 使用**。

将 `10.7.0.1` 通过 Surge 的 `IP Rewrite` 反射（`reflect`）回本机，供 iOS 本地开发与调试工具（例如 SideStore、本地 JIT/调试工具等）在开启 Surge 时正常完成本机回环通信。

## 安装地址

```text
https://raw.githubusercontent.com/niu93/surge-modules/main/surge/%E5%B7%A5%E5%85%B7/LocalDeviceLoopback/LocalDeviceLoopback.sgmodule
```

## 主要内容

- **`[General]`**：
  - `ipv6-vif = auto`
  - `tun-included-routes = %INSERT% 10.7.0.1/32`（确保发往 `10.7.0.1` 的流量进入 Surge TUN 接管）
- **`[IP Rewrite]`**：
  - `10.7.0.1 = reflect`（将目标地址为 `10.7.0.1` 的流量反射回本机）

## 使用说明

1. 在 Surge 模块管理中通过上述地址导入，或在导航页点击一键导入并启用即可，无需开启 MITM。
2. 如无需使用本地回环工具，随时关闭该模块即可恢复默认路由。
