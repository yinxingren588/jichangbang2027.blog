import type { FaqItem } from './types';

export const SAFETY_FAQS: FaqItem[] = [
  {
    id: "how-to-prevent-airport-runaway",
    question: "科学上网机场如何防止“跑路”？2027年防翻车防跑路四大资金安全法则",
    category: "避坑与安全选购",
    summary: "揭露黑心小作坊机场圈钱跑路套路。手把手教您从运营年限、机房合约、定价模型与支付方式四重维度甄别正规长治久安的可靠机场。",
    answer: "为最大程度保障资金与使用安全，建议遵循以下安全法则：第一，优先选择【2027机场榜】收录的运营时间长、口碑良好的大厂（如大佬云、微风网络、飞猫云）；第二，坚持【月付或季付】，切忌一次性贪便宜购买数年长周期套餐；第三，实行“双持策略”，保留一个平价备用小机场（如闪电鼠、快狸），避免主力节点突发维护时无网可用；第四，使用独立邮箱注册，不泄露个人敏感隐私。",
    keywords: ["机场跑路怎么办", "防跑路指南", "便宜机场避坑", "机场资金安全", "2027靠谱机场推荐"],
    relatedAirports: [
      { name: "大佬云", url: "https://vip.dalaocloud.com/#/?code=05KusH3b", badge: "资深老牌", reason: "行业老牌深耕多年，多机房长租合约，企业级压舱石" },
      { name: "隐形人", url: "https://varnexa.invisibleaff.com/#/?code=JF4seZUy", badge: "品质榜首", reason: "技术实力雄厚，纯IEPL正规专线，口碑与用户量领跑行业" },
      { name: "快狸 KuaiLi", url: "https://work.kuailicloud.cc/#/?code=gVGJa0Mp", badge: "平价备用", reason: "起步月费仅15元（年付折合¥10/月），透明月付随用随充，无资金被套风险" }
    ],
    relatedFaqs: ["double-airport-strategy", "pay-by-traffic-non-expiring-vs-monthly-plan", "free-vpn-and-cracked-nodes-security-risks"],
    detailedContent: `
### 一、机场“跑路”的经典黑灰产套路复盘

在科学上网行业，几乎每个月都有小作坊关站跑路。它们通常具有极其相似的特征：
1. **开盘第一阶段（低价吸筹）**：打着“5元一年送1000G”或“30元终生不限流量”的旗号在贴吧、社群疯狂发广告；
2. **开盘第二阶段（疯狂促销）**：运营 2-3 个月后，站长在后台发起“充值返现买一年送两年”的大额打折活动；
3. **开盘第三阶段（一键跑路）**：大笔资金到账后，站长直接删除 Telegram 频道、关闭服务器、清空数据库，彻底失联；
4. **两周后换壳重开**：换套新前端 UI 和新域名，重复上述圈钱套路。

---

### 二、牢记四条保命法则，资金永不上当

1. **原则一：初次购买绝不年付，严格坚持【月付/季付】**：
   无论商家给予多么诱人的年付优惠，新用户初次上手必须选择月付（10-25元左右）。待连续使用 3 到 6 个月且晚高峰体验始终稳定后，才可考虑更长周期。
2. **原则二：审视商家的定价逻辑是否符合物理成本常识**：
   正规国际千兆专线机房带宽成本极高（单兆成本往往高达数元/月）。如果一个商家以远低于市场公允价格售卖超大流量，说明其必然存在极端超售甚至跑路预谋。
3. **原则三：优选在【2027机场榜】长期收录的大厂品牌**：
   例如**大佬云、隐形人、微风网络、飞猫云**，均经过行业多年洗礼与数万用户的长期检验。
4. **原则四：采用“双持策略”分摊风险**：
   永不将所有鸡蛋放在同一个篮子里，主力专线搭配平价备用，从容应对任何突发情况。
`
  },
  {
    id: "double-airport-strategy",
    question: "什么是机场“双持策略”？为什么资深玩家都同时备用两个不同骨干的梯子？",
    category: "避坑与安全选购",
    summary: "详解网络工程师与资深科学上网老手必备的“双持策略”：如何用最低的预算组合搭建一套无论外部网络如何动荡都能100%不失联的容灾体系。",
    answer: "双持策略是指同时订阅两个不同骨干线路和不同运营团队的机场：一个选用高品质的 IEPL/IPLC 物理专线作为日常主力（保障 8K 影音、AI 科研和外贸商务绝对不卡顿），另一个选用单 G 价格极低的平价大流量中转机场作为备用（如飞猫云、快狸、闪电鼠）。这样即使主力机场临时维护或遭遇突发故障，只需一键切换到备用节点，即可确保 100% 永不失联。",
    keywords: ["双持策略", "备用梯子推荐", "主力备用机场搭配", "翻墙防断网技巧", "高可用科学上网配置"],
    relatedAirports: [
      { name: "隐形人", url: "https://varnexa.invisibleaff.com/#/?code=JF4seZUy", badge: "主力首选", reason: "纯IEPL企业物理专线，单节点峰值2.5Gbps，8折券后¥19.20/月起" },
      { name: "快狸 KuaiLi", url: "https://work.kuailicloud.cc/#/?code=gVGJa0Mp", badge: "备用神机", reason: "月付¥15起（年付¥10/月），超低成本保留全天候第二通道" },
      { name: "飞猫云", url: "https://flycat1.flycatvipaff.cc/#/?code=Os3T3OxW", badge: "大水管备用", reason: "学生年付折合仅¥7/月，另含¥188 200GB永不过期买断包" }
    ],
    relatedFaqs: ["how-to-prevent-airport-runaway", "pay-by-traffic-non-expiring-vs-monthly-plan", "subscription-link-import-failed-fix"],
    detailedContent: `
### 一、为什么“单机场依赖”在关键时刻最容易翻车？

无论是跨境电商处理紧急退款、跨国视频会议正在进行、还是海外期末论文即将截止提交，**断网半小时往往会造成难以挽回的损失**。
再顶级的机场，也难免遇到：
- 境外落地机房突发电力检修；
- 国际海缆突发被轮船抛锚刮断；
- 客户端订阅遭遇本地运营商 DNS 污染暂时拉取失败（可用备用节点挂上“梯中梯”更新订阅）。

---

### 二、“主力专线 + 平价大流量”黄金组合模型

| 角色分工 | 推荐机场梯队 | 线路配置 | 核心承担任务 | 月度开销预算 |
| :--- | :--- | :--- | :--- | :--- |
| **【主力机场】** | **隐形人** / **暮光加速** | 真实 IEPL/IPLC 物理专线 | 4K/8K 杜比影音、ChatGPT/Claude 访问、跨国高清会议 | 约 ¥19.20 ~ ¥20 /月 |
| **【备用机场】** | **快狸** / **边缘节点** / **可信云** | 物理专线 / 不限时买断备用 | 主力维护时的临时备选、年付小包低至¥6.53/月或¥50买断 | 约 ¥6.53 ~ ¥15 /月 |
| **总计开销** | **两家大厂双重保障** | **全专线 + 双重骨干容灾** | **无论任何极端情况，确保 100% 永不掉线** | **合计仅约 ¥26 ~ ¥35 /月** |

仅需两杯奶茶钱，即可彻底告别任何断网失联的焦虑！
`
  },
  {
    id: "device-concurrency-limits",
    question: "一个机场订阅可以几台设备同时使用？手机、电脑与软路由多设备并发限制详解",
    category: "避坑与安全选购",
    summary: "详析各大机场的在线设备并发限制（Device Limit）与规则，教您如何通过软路由或家庭局域网代理优雅突破设备数限制。",
    answer: "绝大多数机场都允许多设备同时在线使用同一个订阅链接。通常平价轻量套餐支持 2~3 台设备并发，而中高端专线套餐（如隐形人、暮光加速、大佬云）普遍支持 5~10 台甚至不限制在线设备数，完全满足手机、笔记本电脑、平板和软路由的全场景同时使用。",
    keywords: ["机场多设备同时使用", "翻墙设备数限制", "一个订阅几个人用", "家庭软路由共享梯子", "并发限制解决方法"],
    relatedAirports: [
      { name: "微风网络", url: "https://edp01.breezenetaff.com/#/?code=4KDOroY0", badge: "多设备宽容", reason: "套餐设备限制宽松，支持家庭与团队多端同时在线" },
      { name: "隐形人", url: "https://varnexa.invisibleaff.com/#/?code=JF4seZUy", badge: "高端旗舰", reason: "企业级高并发配额，多设备看8K超清互不挤占" },
      { name: "二猫云 2mao", url: "https://waaa.2maoyunaff.cc/#/?code=uHeyKG44", badge: "亲民多连", reason: "亲民实用，满足全家日常手机、iPad与电视同时使用" }
    ],
    relatedFaqs: ["how-to-prevent-airport-runaway", "main-router-vs-bypass-gateway-pros-cons", "xiaomi-asus-router-flashing-or-pc-hotspot"],
    detailedContent: `
### 一、什么是机场的“在线 IP / 设备并发限制”？

绝大多数科学上网机场为了防止订阅链接被盗刷或无节制公开合租倒卖，通常会在后台设置**同时在线 IP 限制（Concurrent Devices）**：
- **普通入门套餐**：通常限制 **2 ~ 3 台** 设备同时在线发起连接；
- **进阶专线套餐**：普遍支持 **5 ~ 10 台** 设备并发；
- **企业定制套餐**：不限设备数量。

> **重要常识**：所谓“设备数”，绝大多数机场以**【同时连接的外部出口公网 IP 数】**为准！也就是说，只要你家里的 iPhone、iPad、Mac 和电视都连着同一个家庭路由器 Wi-Fi 出口，无论同时开机多少台设备，在机场后端统计中往往只被记作 **1 个并发 IP**！

---

### 二、家庭多设备优雅共享不触限技巧

1. **家庭软路由 / 旁路由集中代理**：将订阅写在 OpenWrt 软路由中，全家终端零配置自动科学上网，并发只占 1 个名额；
2. **注意勿把订阅发给异地朋友共享**：如果你在北京用电脑、朋友在上海用手机同时连接同一订阅，后台检测到两个相隔千里的公网 IP 高频同时拉流，极易触发防倒卖审计直接封号！
`
  },
  {
    id: "cheap-airport-vs-high-end-airport",
    question: "每月10元的平价机场与每月30元的高端专线究竟差在哪里？按需选购防踩坑",
    category: "避坑与安全选购",
    summary: "从硬件采购、带宽冗余、SLA可用率与IP属性全方位算清一笔账：平价机场与高端专线各自适合谁，如何根据个人真实需求理性下单。",
    answer: "平价机场与高端专线的差异主要体现在四个核心维度：1. 骨干线路：平价机场采用BGP公网中转，晚高峰可能存在轻度抖动，而高端机场采用纯IEPL/IPLC物理内网专线，0丢包极稳定；2. 带宽超售比：平价机场超售比相对较高，高端机场超售比严格控制且享有带宽冗余；3. IP纯净度：高端机场多配备双ISP住宅原生静态IP，流媒体与AI完美过审；4. 售后保障：高端机场提供7×24小时企业级SLA保障。轻度查资料选平价（如快狸、飞猫云），商务办公与重度AI影音选高端（如隐形人、大佬云）。",
    keywords: ["便宜机场和贵机场区别", "专线机场值得买吗", "平价梯子推荐", "科学上网预算建议", "机场性价比分析"],
    relatedAirports: [
      { name: "快狸 KuaiLi", url: "https://work.kuailicloud.cc/#/?code=gVGJa0Mp", badge: "平价王者", reason: "起步月费¥15（年付¥10/月），IEPL专线全节点1x倍率" },
      { name: "边缘节点 EdgeNova", url: "https://work.edgenovaaff.cc/#/?code=z81zCfw1", badge: "性价比爆款", reason: "8折券 xk808 年付折合仅¥6.53/月，月付¥15起" },
      { name: "隐形人", url: "https://varnexa.invisibleaff.com/#/?code=JF4seZUy", badge: "专线天花板", reason: "8折券 yxr888 后仅¥19.20/月享144GB纯IEPL+双ISP住宅原生" }
    ],
    relatedFaqs: ["how-to-prevent-airport-runaway", "double-airport-strategy", "pay-by-traffic-non-expiring-vs-monthly-plan"],
    detailedContent: `
### 一、一分钱一分货：两大阵营真实成本拆解

| 对比维度 | 平价/学生特惠专线 (¥6.5 ~ ¥16 /月) | 高端大流量物理专线 (¥19.20 ~ ¥30+ /月) |
| :--- | :--- | :--- |
| **典型代表** | **边缘节点、快狸、可信云、榴莲云、灵动云** | **隐形人、暮光加速、微风网络、大佬云** |
| **底层骨干网络** | 全 IPLC/IEPL 或 BGP 多线融合 | **纯物理 IEPL / IPLC 多活企业级集群** |
| **流量配额范围** | 30GB ~ 120GB 入门（支持升级至 1TB） | 144GB ~ 1.6TB+ 大流量或企业定制 |
| **IP 属性** | 纯净原生 IP 支持主流 AI 与流媒体 | **纯正双 ISP 静态住宅原生 IP** |
| **ChatGPT / Claude**| 稳定支持日常交互 | **免验证码，极低风控，重度科研/外贸首选** |
| **适合核心人群** | **学生党、轻度查资料、双持备用梯子** | **外贸商务、跨境电商、AI科研、外服电竞、8K影视发烧友** |

---

### 二、按需求精准下单对照表

- **每月就查查 Google 学术与文献**：没必要买高阶大包，选 **边缘节点 (年付券后折合 ¥6.53/月)**、**无忧链接 (年付 ¥6.58/月)** 或 **快狸 (月付 ¥15)** 足够省钱！
- **每天刷 YouTube 4K、兼顾 AI 对话**：选 **隐形人白银纪元 (8折券 yxr888 后 ¥19.20/月 144GB)** 或 **灵动云 (8折券 wsj888 后 ¥16/月 100GB)**！
- **靠 ChatGPT/Claude/外贸店铺赚钱、追求大流量**：直接选 **隐形人黄金/铂金版 (360GB~750GB)** 或 **微风网络 / 大佬云**，享受 2.5Gbps 单节点峰值与全年高可用保障！
`
  },
  {
    id: "pay-by-traffic-non-expiring-vs-monthly-plan",
    question: "“按量付费不限时流量包”和“包月套餐”哪个更划算？轻度与重度用户购买策略",
    category: "避坑与安全选购",
    summary: "帮您算一笔经济账：面对机场后台的“不限时按量流量包”与“每月重置周期包”，什么样的人群买不限时流量包能省一半钱？又有什么隐藏风险需要注意？",
    answer: "如果您的月均翻墙流量低于 20GB（仅用于偶尔查资料、收发 Gmail 邮件或仅作为应急“双持策略”的第二备用节点），购买不限时按量付费流量包往往能用整整半年甚至一年，均摊每月仅几块钱，比包月划算得多！但如果您每天都要看 YouTube 4K、刷海外社媒或拉取开发镜像，则务必选择周期包月套餐（同样 200GB 流量，包月单 G 成本通常比不限时流量包便宜 50% 以上）。切忌一次性囤积动辄数千 GB、准备用十年的超大型不限时包，以防期间服务商变动风险。",
    keywords: ["不限时流量包划算吗", "按量付费机场推荐", "包月套餐和不限时对比", "备用机场买按量付费", "翻墙怎么买最省钱"],
    relatedAirports: [
      { name: "大佬云 (VIP专线)", url: "https://a01vipaff.dalaoyunaff.com/#/?code=05KusH3b", badge: "按量/包月俱佳", reason: "同时提供灵活周期套餐与大厂信誉背书的按量弹性包，绝不浪费每一分钱" },
      { name: "飞猫云", url: "https://flycat1.flycatvipaff.cc/#/?code=Os3T3OxW", badge: "月付大流量之王", reason: "重度用户直接上飞猫云月付，数百G流量低至十几元，性价比碾压" }
    ],
    relatedFaqs: ["double-airport-strategy", "how-to-prevent-airport-runaway", "bandwidth-multiplier-explained-05x-2x"],
    detailedContent: `
### 一、两种计费模式深度对比

| 比较指标 | 包月 / 季付周期套餐 | 不限时一次性流量包 (按量付费) |
| :--- | :--- | :--- |
| **流量重置规则** | 每月固定结算日流量清零并重新补满 | **用完为止，没有月度时间清零期限** |
| **每 GB 单价成本** | **极低（如 ¥0.05 ~ ¥0.12 / GB）** | 相对较高（通常在 ¥0.25 ~ ¥0.60 / GB） |
| **适合主力消费额** | **高流量重度用户（月消耗 80GB ~ 1000GB+）** | **轻度文字查询用户（月消耗 < 15GB）或备用双持** |
| **潜在资金风险** | 资金暴露周期仅 1 个月，进退自由 | **不宜囤太大额度（建议控制在单次 100GB~200GB）** |

---

### 二、黄金选购建议

1. **“轻度用户 + 备用节点”选不限时包**：假如你的手机电脑主力是用 **隐形人** 包月专线，建议再花十几块钱在备用机场购入一个小额不限时流量包导入 Clash 备用列表里——哪怕放半年忘了用，哪天主线突发故障切过去依然有饱满流量救急！
2. **“追剧 / AI / 办公主力”选包月**：包月买的就是高宽带低单价红利，看完 4K 大片彻底没有流量焦虑！
`
  },
  {
    id: "free-vpn-and-cracked-nodes-security-risks",
    question: "为什么绝对不能用免费VPN、破解版机场或电报群分享的免费节点？中间人攻击与隐私盗取揭秘",
    category: "避坑与安全选购",
    summary: "天下没有免费的午餐！服务器带宽极其昂贵，揭秘市面上所有打着“永久免费”旗号的VPN App或公开节点背后的灰色利益链与木马风险。",
    answer: "维持高可用科学上网服务器每月需要耗费高额机房带宽租金，因此没有任何正规商业机构会无偿做慈善。网上流传的“永久免费VPN App”、“破解版翻墙软件”与各种 Telegram 公开免费节点订阅，99% 存在致命黑产风险：1. 流量劫持与中间人监听：记录你的浏览轨迹、截获非严格校验站点密码或劫持插入诈骗弹窗广告；2. 捆绑木马盗取资产：许多号称免费高速的一键破解客户端直接在电脑/手机静默安装远控木马，专门扫描盗窃支付宝凭证、Chrome 自动保存密码与 MetaMask 加密货币钱包助记词；3. 共享黑IP连坐：几万人混用同一个免费节点导致你的 Google/OpenAI/PayPal 账号瞬间因反欺诈连坐被永久封号！",
    keywords: ["免费VPN安全吗", "免费翻墙节点危害", "破解版梯子有病毒吗", "电报免费节点为什么不能用", "科学上网隐私安全"],
    relatedAirports: [
      { name: "可信云", url: "https://work.kosingaff.com/#/?code=BNsA58Es", badge: "安全零日志", reason: "注重端到端加密与零访问日志政策，收费透明干净无广告" },
      { name: "快狸 KuaiLi", url: "https://work.kuailicloud.cc/#/?code=gVGJa0Mp", badge: "正规入门首选", reason: "年付折合每月10元、月付仅15元，彻底远离免费黑产木马风险" }
    ],
    relatedFaqs: ["how-to-prevent-airport-runaway", "dns-leak-and-dns-pollution-prevention", "usdt-vs-alipay-wechat-payment-privacy"],
    detailedContent: `
### 一、免费“白嫖节点”究竟是如何赚到你钱的？

当一款软件宣称“永久免费、不限速、不限流”时，**你不是它的用户，你的设备与隐私才是它售卖的商品**！背后的常见灰产变现手段包括：

1. **把你的电脑/手机变成“住宅肉鸡代理池”**：
   许多免费 VPN 软件会在协议里隐藏条款（或静默偷偷运行），当软件挂在后台时，你的家庭宽带将被非法出租给境外黑产爬虫、验证码爆破团队充当跳板，**一旦出事警察上门追踪的将是你的实名宽带 IP**！
2. **窃取 Cookie、浏览器明文密码与加密钱包**：
   盗版破解的一键客户端安装包常常被恶意二次打包。一经安装，后台直接扫描浏览器保存的账号密码及本地加密货币钱包文件。
3. **天价广告注入与钓鱼劫持**：
   在用户浏览网页时强行注入赌场诈骗弹窗，甚至篡改比特币/USDT 付款地址。

---

### 二、安全翻墙底线：花一顿快餐钱换 100% 清净与安全

现在正规可靠机场（如 **边缘节点 EdgeNova、快狸 KuaiLi、可信云**）的年付活动小包门槛已经低至 **每月仅 6~10 元、月付仅 15 元左右**，而且配合 **开源干净透明的第三方主流客户端**（如 Clash Verge Rev、Shadowrocket、Sing-box，所有机场只是把链接导入开源软件中，绝不强制你装来历不明的闭源国产套壳 EXE），从底层源代码到服务器线路全部清清楚楚、安全无虞！
`
  },
  {
    id: "usdt-vs-alipay-wechat-payment-privacy",
    question: "购买机场用支付宝、微信还是 USDT 加密货币更安全？数字支付隐私防护与风险规避",
    category: "避坑与安全选购",
    summary: "解答众多对隐私高度敏感用户的常见担忧：在机场网站下单付款会暴露真实身份吗？如何注册独立匿名邮箱与选择最安全干净的支付方式。",
    answer: "正规中大型机场接入的支付宝/微信支付均经过了海外多层第三方跨境聚合网关（商户账单显示通常为海外普通电商软件服务或商城消费），一般不会直接关联到敏感名称。但如果您极其看重匿名隐私安全（例如记者、律师、科研或加密资产重度从业者），强烈建议遵循最高隐私三步准则：1. 使用海外独立加密或一次性小号邮箱注册（如 ProtonMail、Gmail 或 Outlook 专用副号），绝对不要使用包含真名拼音或手机号的数字 QQ/163 邮箱；2. 密码使用随机强密码，切勿与国内网银相同；3. 支付优先采用 USDT（TRC20 / Polygon 网络） 等数字加密货币完成去中心化支付。",
    keywords: ["买机场用支付宝安全吗", "机场USDT付款教程", "科学上网隐私注册", "买梯子留真实邮箱危险吗", "匿名购买机场方法"],
    relatedAirports: [
      { name: "隐形人", url: "https://varnexa.invisibleaff.com/#/?code=JF4seZUy", badge: "多网关支持", reason: "同时支持加密安全合规支付与主流USDT便捷秒到账结算" },
      { name: "大佬云", url: "https://vip.dalaocloud.com/#/?code=05KusH3b", badge: "隐私保护", reason: "零个人身份校验要求，不强绑定手机号，极高账户隐私保护标准" }
    ],
    relatedFaqs: ["free-vpn-and-cracked-nodes-security-risks", "how-to-prevent-airport-runaway", "dns-leak-and-dns-pollution-prevention"],
    detailedContent: `
### 一、不同支付通道对比与隐私评级

| 支付方式 | 便利程度 | 账单痕迹与匿名性 | 手续费成本 | 适用人群建议 |
| :--- | :---: | :--- | :--- | :--- |
| **支付宝 / 微信当面付** | ⭐⭐⭐⭐⭐ (极简) | 通过海外聚合收单接口，账单通常为外贸百货或软件服务 | 低 (常含1~3%通道费) | 95% 的日常学习、影音追剧普通大众用户 |
| **USDT (TRC20 / BEP20 / Arbitrum)**| ⭐⭐⭐⭐☆ | **最高匿名度**，不走国内银行卡实名清算流水体系 | 约 0.1~1 USDT | **加密货币玩家、高度隐私需求开发者与商务人士** |
| **海外虚拟 Visa / Mastercard** | ⭐⭐⭐☆☆ | 脱离国内清算体系 | 货币转换费 1-2% | 持有 Wise / RedotPay 等海外外币卡用户 |

---

### 二、机场账户注册安全防泄漏“三不原则”

1. **绝不用公司邮箱或带有“真实姓名/学号”的 QQ、163 邮箱注册**；
2. **绝不复用国内常用密码**（防止万一极小概率遭遇撞库攻击波及微信/银行账号）；
3. **购买完毕后勿泄露个人专属的机场订阅 URL**：你的订阅链接本身就相当于你的节点账户密码凭证，千万不要直接发到微信群里或者在贴吧截图露出完整 \`token=\` 字符！
`
  },
  {
    id: "airport-audit-rules-why-bt-email-blocked",
    question: "为什么连着机场不能用迅雷 BT/PT 下载，或者发不出 SMTP 邮件？机场审计规则 (Audit) 全解",
    category: "避坑与安全选购",
    summary: "很多人发现挂上代理后 BitTorrent 下载不动、发不了客户端邮件、或者部分测速网站打不开。这并非线路故障，而是全行业通行的保护性【审计规则】在发挥作用！",
    answer: "正规机场后端几乎都会开启合规保护性“审计规则（Audit Rules）”：1. 严格屏蔽 BT / PT 种子下载与 P2P 协议：因为在欧美日本机房一旦发生版权影视 BT 下载，版权方（DMCA）会直接向机房发送法律警告投诉信，严重时导致整台服务器被强行拔线封号，连累全机场上万名用户；2. 封锁 SMTP 邮件外发端口（25/465/587）：防止恶意自动化肉鸡脚本批量发送垃圾诈骗邮件（Spam）污染节点 IP 纯净度；3. 拦截高危内网扫段与非法灰产站点。日常使用如需迅雷或 BT 下载，务必在 Clash 里确保其走本地 DIRECT 直连！",
    keywords: ["为什么机场禁止BT下载", "开代理无法发SMTP邮件", "机场审计规则是什么意思", "DMCA投诉封机房", "迅雷挂梯子下载没速度"],
    relatedAirports: [
      { name: "微风网络 Breezenet", url: "https://edp01.breezenetaff.com/#/?code=4KDOroY0", badge: "规则透明", reason: "面板清晰列出审计防护规范，保持节点IP长期极度干净不被投诉" },
      { name: "飞猫云", url: "https://flycat1.flycatvipaff.cc/#/?code=Os3T3OxW", badge: "防滥用机制", reason: "智能拦截异常P2P耗流，保障所有正常用户晚高峰共享充沛带宽" }
    ],
    relatedFaqs: ["global-vs-rule-mode-domestic-sites", "bandwidth-multiplier-explained-05x-2x", "custom-yaml-rules-and-acl4ssr-override"],
    detailedContent: `
### 一、为什么机场必须封禁 BT / PT 与 25 端口发信？

这不是机场小气限制功能，恰恰是**负责任的大厂用来保护全体用户 IP 纯净度与机房安全存活的“免疫护盾”**：
1. **防止版权投诉导致“全车拔线”（DMCA Strike）**：
   在美国、日本、新加坡等境外机房，如果哪怕只有 1 名用户在开着梯子的情况下使用 uTorrent、qBittorrent 下载好莱坞版权电影，几小时内机房就会收到版权律所的 DMCA 强制律师函！为了不连累成千上万名无辜正常用户的线路，机场必须封堵 BT 特征协议。
2. **保护珍贵住宅 IP 不被拉进黑名单（Spamhaus）**：
   垃圾邮件发送端口（TCP 25）如果开放，极易被滥发广告，从而瞬间毁掉一颗珍贵的双 ISP 住宅原生 IP，导致大家用不了 ChatGPT 和流媒体。

---

### 二、正确的使用姿势：让下载软件与邮件客户端自动直连

1. **永远开启 \`Rule\` 规则模式**（不要开 Global），国内下载与正常国内邮件默认走本地直连；
2. 如果你用 **qBittorrent / 迅雷** 且电脑开启了 **Tun 模式**，请务必：
   - 在 BT 下载软件的高级设置中 **绑定指定物理本地真实网卡**（而非 Clash Tun 虚拟网卡）；
   - 或者在 Clash 覆写规则中把常见下载进程 \`PROCESS-NAME,Thunder.exe,DIRECT\` / \`PROCESS-NAME,qbittorrent.exe,DIRECT\` 加入直连白名单，既不消耗你的宝贵机场流量，速度还能直接跑满家宽千兆！
`
  },
  {
    id: "webrtc-ip-leak-and-timezone-fingerprint",
    question: "什么是 WebRTC 真实 IP 泄漏与浏览器时区指纹穿帮？跨境电商与 AI 防关联实操指南",
    category: "避坑与安全选购",
    summary: "明明挂了美国住宅原生节点，为什么检测工具还是能抓出你的真实中国电信/宽带 IP 与北京时间？手把手教您关闭 Chrome/Edge WebRTC 泄漏并校准系统环境。",
    answer: "WebRTC（网页实时通信）是现代浏览器内置的一项底层音视频通话协议。即使你在系统上开启了 Clash 全局或规则代理，部分未经过 TUN 虚拟网卡彻底接管 UDP 的普通 HTTP 代理模式中，浏览器依然可以通过 STUN 服务器绕过代理直接探测并暴露你的真实中国公网或内网 IP！此外，系统时间处于 UTC+8 北京时区、浏览器首选语言为 zh-CN 却连着美国住宅 IP，在 TikTok、PayPal、Amazon 与 Claude 风控眼里就是明显的【异地代理特征】。解决方案：开启 Clash Verge TUN 虚拟网卡强制接管全部 UDP/STUN 流量，并按需安装 WebRTC Control 插件或隔离指纹浏览器环境。",
    keywords: ["WebRTC IP泄漏检测与关闭", "whoer伪装度100设置", "跨境电商防关联机场", "浏览器时区语言穿帮", "TikTok防风控环境伪装"],
    relatedAirports: [
      { name: "隐形人", url: "https://varnexa.invisibleaff.com/#/?code=JF4seZUy", badge: "双ISP纯净环境", reason: "纯净双ISP静态住宅IP配合自研防泄漏架构，Whoer与Scamalytics检测轻松满分（8折码 yxr888）" },
      { name: "二猫云 2mao", url: "https://waaa.2maoyunaff.cc/#/?code=uHeyKG44", badge: "美国家宽定制", reason: "提供500GB美国家宽独享原生静态住宅IP定制，专为TikTok带货与店铺防关联设计（优惠码 2mao888）" },
      { name: "光速云 LightSpeed", url: "https://mdlky.gsyaff.com/#/?code=6tRWbtgK", badge: "真实美国家宽", reason: "含美国家宽静态独享定制方案，彻底规避共享节点并发关联风险（优惠码 gsy888）" }
    ],
    relatedFaqs: ["dns-leak-and-dns-pollution-prevention", "claude-account-disabled-prevention-guide", "tiktok-netflix-region-unlock-guide"],
    detailedContent: `
### 一、一分钟自检你的伪装环境是否正在“裸奔”

打开你的代理软件后，依次访问以下两大全球权威匿名度检测站点：
1. **\`https://browserleaks.com/webrtc\`**：
   - **重点查看 \`IP Addresses\` 一栏**：如果在下方出现了 \`Public IP Address\` 显示为国内省份运营商（或者露出了 \`192.168.x.x\` 局域网拓扑），说明存在严重的 **WebRTC 泄漏**！
2. **\`https://whoer.net/\`**：
   - 查看你的**伪装度评分**（重点观察 \`Time\` 系统时间与 IP 所在国时间是否相差 12~16 小时，以及 DNS 是否落在中国境内）。

---

### 二、三步将高价值账号环境拉满至 100% 安全等级

| 检测风险项 | 为什么会被风控抓取？ | 立竿见影修复方法 |
| :--- | :--- | :--- |
| **WebRTC 泄漏** | Chrome/Edge 通过底层 UDP/STUN 直探真实网卡绕过了 HTTP 系统代理 | 1. 在 Clash Verge Rev 开启 **【TUN 模式】**；<br/>2. 在 Chrome 扩展商店安装开源插件 **\`WebRTC Control\`** 或关闭非必要 P2P 连接 |
| **系统时区冲突** | IP 定位在洛杉矶（UTC-8），电脑时间却显示北京时间（UTC+8） | 若操作**亚马逊、PayPal、TikTok** 等敏感店铺，建议在独立指纹浏览器（如 AdsPower / BitBrowser）里开启「根据代理 IP 自动匹配时区与语言」 |
| **IP 关联与黑名单** | 成百上千人同一时间用同一个廉价机场 IP 登录同一个平台 | 务必选用支持纯净双 ISP 的一线节点（如 **隐形人**），专业店铺运营则建议直接启用独享住宅家宽方案（如 **二猫云 / 光速云** 美国家宽定制） |
`
  },
  {
    id: "subconverter-security-risks-and-safe-subscription",
    question: "第三方在线订阅转换（Subconverter）安全吗？为什么绝不要随便把机场链接放进陌生网站？",
    category: "避坑与安全选购",
    summary: "很多用户习惯把刚买的机场订阅粘贴到百度搜出来的“在线免费 Clash 订阅转换”网站。这无异于把银行卡密码拱手送给陌生人！深度剖析订阅 Token 泄露风险与安全替代方案。",
    answer: "机场后台生成的个人订阅链接末尾通常带有一串核心密钥参数（例如 ?token=8f2a9c...），这串 URL 等同于你的账号登录凭证与流量钱包钥匙！一旦将它粘贴到来源不明、非个人自建的第三方“公共在线订阅转换”网站，对方服务器端后台可以 100% 明文记录你完整的订阅链接：黑心站长轻则把你的订阅拿去免费分发、几天内刷爆你花钱买的千兆流量并触发机场多设备封号审计，重则反向爬走全部专线节点配置倒卖！2027 年正规机场均已原生直出 Clash / Sing-box / 小火箭多种专属格式，客户端本地也能完成规则覆写，完全无需使用第三方网页转换工具。",
    keywords: ["订阅转换网站安全吗", "Subconverter会偷流量吗", "订阅链接token泄露", "机场订阅转换风险", "本地分流替代订阅转换"],
    relatedAirports: [
      { name: "隐形人", url: "https://varnexa.invisibleaff.com/#/?code=JF4seZUy", badge: "多格式直出", reason: "仪表盘原生直接支持 Clash/Sing-box/Shadowrocket 一键导出，彻底免除第三方订阅转换" },
      { name: "微风网络 Breezenet", url: "https://edp01.breezenetaff.com/#/?code=4KDOroY0", badge: "规则内置完善", reason: "官方内置高精度流媒体与AI分流规则集，开箱即用无需在线二次加工" }
    ],
    relatedFaqs: ["custom-yaml-rules-and-acl4ssr-override", "subscription-link-import-failed-fix", "free-vpn-and-cracked-nodes-security-risks"],
    detailedContent: `
### 一、把订阅链接放进陌生在线转换网站等于什么？

仔细观察任何一家机场给你的订阅地址，结构几乎都是这样的：
\`\`\`text
https://api.example.com/api/v1/client/subscribe?token=a93bc78e2f1d...
\`\`\`

那个 \`token=...\` 就是**免密码直接拉取你全部专线节点、消耗你账户流量的最高通行证**。
当你把它粘贴进网上搜索排名前列的“免费极速在线订阅转换工具”时：
1. **后端服务器全程明文接收 HTTP 请求**：你的完整订阅 URL 瞬间躺在别人网站的访问日志甚至数据库里；
2. **黑产“偷流池”自动收割**：不少野鸡转换站专门靠收集网友提交的订阅链接，后端定时爬虫抓取里面的节点，打包做成所谓“每日免费公益节点”去吸粉卖广告！不出三天，你自己的机场账户就会因为**几十个陌生地区 IP 同时连接、流量一夜清零**而直接被封号！

---

### 二、2027 年 100% 安全的现代替代方案

如今已经没有任何理由冒着泄密风险去用第三方公共网页转换器：

1. **直接用机场官方面板的专属按钮**：
   包括 **隐形人、微风网络、大佬云、飞猫云** 在内的全部现代主流机场，仪表盘都自带「一键导入 Clash」、「复制 Sing-box 订阅」和「小火箭专属导入」，后端已自动为你编排好了最新的 GeoSite 分流规则；
2. **用客户端本地的【全局拓展覆写 (Merge / Script)】**：
   如果你觉得机场自带规则少了几条域名，只需在 **Clash Verge Rev** 本地用 [全局拓展覆写脚本](/faq/custom-yaml-rules-and-acl4ssr-override) 插入自定义规则，所有处理 100% 在你电脑本地内存完成，绝不经任何第三方服务器！
3. **万不得已必须转换？只在自己私人服务器 Docker 开源自建**：
   绝不使用他人部署的未知公网地址。若此前不小心将订阅放入过可疑第三方网站，请立刻登录你的机场后台点击 **【重置订阅链接 (Reset Subscription Token)】**，旧链接将瞬间作废！
`
  }
];
