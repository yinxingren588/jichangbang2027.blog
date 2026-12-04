---
title: "本地电脑开启 TUN 代理后连国内阿里云/腾讯云 SSH 或 Windows 远程桌面 (RDP) 极卡怎么破？"
question: "本地电脑开启 TUN 代理后连国内阿里云/腾讯云 SSH 或 Windows 远程桌面 (RDP) 极卡怎么破？"
summary: "运维与开发者常遇到的“发夹弯降速”坑：打开 TUN 后连自己的国内服务器 SSH 敲字符卡成 PPT、Windows 远程桌面 mstsc 频繁掉线？教你精确设置 SSH/RDP 与指定服务器 IP 强直连规则！"
category: "开发与极客进阶"
keywords: ["开Clash连接阿里云SSH卡顿","TUN模式Windows远程桌面掉线","mstsc走直连规则配置","国内VPS绕路香港减速","Mihomo SSH进程直连"]
pubDate: "2026-11-20"
updatedDate: "2026-11-25"
author: "2027机场榜技术专家组"
---

### 一、什么是运维最痛恨的“国内机房海外绕圈 (Hairpin Routing)”？

当阿里云、腾讯云或华为云刚刚分配给你一台公网 IPv4（尤其是某些新收购的广播段）时，客户端内置的 `GeoIP CN` 数据库可能还没来得及把该 IP 段标记为中国大陆！
一旦开启了 **TUN 虚拟网卡模式**：
1. 你的 SSH 客户端向阿里云（比如上海机房）发起数据包；
2. Clash 在本地查库没查到属于 `CN`，于是把它塞进默认兜底节点——**先发往香港或美国节点，再由香港/美国机房公网绕回上海阿里云**！
3. 本来 10ms 的极速运维操作，瞬间变成 200ms+ 跨国高丢包回环，`Remote Desktop (RDP)` 直接冻结卡死！

---

### 二、复制即用的极客开发者强直连白名单规则

打开 **Clash Verge Rev ➔ 订阅 ➔ 全局拓展配置 (Global Merge)**，按需插入以下 `prepend-rules`（直接排在全部订阅规则最前面生效）：

```yaml
prepend-rules:
  # 1. 把你自己管理的固定国内服务器 IP 加入绝对直连白名单（最快最准）
  - IP-CIDR,你的国内服务器IP/32,DIRECT,no-resolve

  # 2. 如果你只通过 SSH/RDP 连国内机器，可直接对常用客户端进程放行直连
  # (⚠️ 注意：如果您需要通过代理连海外 AWS/Oracle VPS，则不要直接放行整个 ssh.exe，请改用上面第 1 步指定 IP！)
  - PROCESS-NAME,mstsc.exe,DIRECT
  - PROCESS-NAME,AnyDesk.exe,DIRECT
  - PROCESS-NAME,ToDesk.exe,DIRECT
  - PROCESS-NAME,SunloginClient.exe,DIRECT

  # 3. 如果有使用 Cloudflare Tunnel 或国内镜像加速库也可在此独立放行
  - DOMAIN-SUFFIX,aliyuncs.com,DIRECT
  - DOMAIN-SUFFIX,qcloud.com,DIRECT
```

> **实战建议**：如果是国内远程控管软件（如 ToDesk、向日葵、Windows 自带 `mstsc.exe`），永远优先将它们锁定为 `DIRECT`；如果是 `SSH` 且平时既要连国内阿里云也要连海外 AWS/Vultr，则**只把国内几台云主机的精确 IP 填入 `IP-CIDR,x.x.x.x/32,DIRECT`**，海外云主机继续享受 **隐形人 / 暮光加速** 的物理专线 20ms 秒连加速，两全其美！
