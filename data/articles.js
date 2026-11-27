// 机场GO (jichanggo.xyz) — 教程、避坑指南与深度评测文章库（共 10 篇完整干货）

window.ARTICLES_DATA = [
  {
    id: "airport-buying-guide-2026",
    category: "选购指南",
    date: "2026-11-26",
    readTime: "6 分钟阅读",
    title: "2026-2027 机场选购避坑全指南：IEPL 专线与普通中转有什么区别？",
    summary: "新手买机场最容易踩坑的 5 个地方：直连、中转、IEPL/IPLC 专线到底差在哪？为什么晚高峰会卡顿？一篇文章讲透。",
    content: `
      <p>市面上的机场五花八门，价格从几元到上百元不等。很多新手在挑选时只看价格或节点数量，结果买回去发现晚高峰看 YouTube 只有 480P，甚至打开网页都转圈。其实，决定机场体验的核心因素主要有三个：<strong>传输线路类型、入口带宽冗余、落地 IP 质量</strong>。</p>
      <h2>一、直连、公网中转与 IEPL/IPLC 专线的区别</h2>
      <ul>
        <li><strong>直连机场</strong>：本地流量直接连接海外 VPS，成本极低但极其容易受国际出口波动影响，晚高峰丢包严重，仅适合极轻度应急。</li>
        <li><strong>公网中转（BGP 隧道）</strong>：先通过国内高带宽机房中转，再转发至海外落地机。稳定性远高于直连，性价比突出，如灵动云、微风网络 Breezenet 等均在中转调度上做了深度优化。</li>
        <li><strong>IEPL / IPLC 专线</strong>：通过运营商内网专线跨境传输，不过公网拥堵路由，具备最低延迟、最低抖动与极强抗干扰能力，适合主力办公、4K 流媒体与游戏加速，如隐形人、暮光加速、飞猫云、大佬云、U1S1 等。</li>
      </ul>
      <h2>二、挑选机场的 4 个实用原则</h2>
      <ol>
        <li><strong>优先月付或小周期试用</strong>：无论口碑多好，建议首次入手先选月付套餐，确认当地宽带环境（电信/联通/移动）晚高峰 20:00-23:00 的实际表现后再考虑季付或年付。</li>
        <li><strong>主备搭配更稳妥</strong>：重度依赖 AI、开发或跨境办公的用户，建议准备 1 家主力专线机场 + 1 家高性价比备用机场（或买断不限时流量包）。</li>
        <li><strong>关注流媒体与 AI 解锁</strong>：如果你常使用 ChatGPT、Claude、Netflix、Disney+，购买前务必查看节点是否支持原生解锁或双 ISP 纯净 IP。</li>
        <li><strong>善用优惠码</strong>：本站收录的 16 家带优惠码机场均可在注册/下单时直接抵扣，长期下来能省下不少预算。</li>
      </ol>
      <blockquote>小提示：在机场GO首页点击任意机场卡片的「套餐详情」，即可查看该品牌的全部月付/年付/买断价格与专属优惠码。</blockquote>
    `
  },
  {
    id: "clash-verge-rev-guide",
    category: "客户端教程",
    date: "2026-11-25",
    readTime: "7 分钟阅读",
    title: "Clash Verge Rev（Mihomo）桌面端保姆级配置教程：导入订阅与 TUN 模式",
    summary: "Windows 与 macOS 桌面端最主流的开源代理客户端 Clash Verge Rev 完整上手步骤，涵盖订阅导入、自动测速与 TUN 虚拟网卡开启。",
    content: `
      <p>Clash Verge Rev 基于高性能 Mihomo（Clash.Meta）内核打造，完美支持 VLESS、Trojan、Shadowsocks、Hysteria2 等现代协议，是 Windows 与 macOS 用户的首选桌面端工具。</p>
      <h2>一、下载与安装</h2>
      <p>前往本站 <a href="downloads.html" style="color:var(--primary);font-weight:600;">客户端下载中心</a> 获取官方 GitHub Release 安装包（Windows 选 <code>x64-setup.exe</code>，Apple Silicon Mac 选 <code>aarch64.dmg</code>）。</p>
      <h2>二、导入机场订阅链接</h2>
      <ol>
        <li>登录你购买的机场官网面板（如隐形人、暮光加速、飞猫云等），点击「一键导入 Clash」或复制「Clash 订阅链接」。</li>
        <li>打开 Clash Verge Rev，进入左侧「订阅（Profiles）」页面，将订阅链接粘贴到顶部输入框并点击「导入」。</li>
        <li>点击刚导入的配置文件使其高亮激活。</li>
      </ol>
      <h2>三、开启系统代理与智能分流</h2>
      <ul>
        <li>进入「代理（Proxies）」页面，确认顶部模式为 <strong>规则（Rule）</strong>，这样国内网站直连、海外网站走代理，互不影响网速。</li>
        <li>进入「设置（Settings）」，打开 <strong>系统代理（System Proxy）</strong> 开关即可正常访问外网。</li>
        <li>如果你需要在终端命令行（Git/npm/Python）或游戏中使用代理，建议同时开启 <strong>TUN 模式</strong>（需先安装服务模式）。</li>
      </ul>
    `
  },
  {
    id: "shadowrocket-ios-tutorial",
    category: "客户端教程",
    date: "2026-11-24",
    readTime: "6 分钟阅读",
    title: "iOS 小火箭（Shadowrocket）从零上手到分流规则配置",
    summary: "iPhone 与 iPad 用户如何使用 Shadowrocket 导入机场订阅、开启自动测速并避免海外软件耗尽流量？",
    content: `
      <p>Shadowrocket（俗称“小火箭”）是 iOS 平台最轻量且功能全面的代理客户端，支持几乎所有主流机场订阅格式。</p>
      <h2>一、获取与安装</h2>
      <p>Shadowrocket 未在国区 App Store 上架，需要切换至美区、港区或日区等非国区 Apple ID 进行购买下载（售价约 $2.99 一次性买断）。</p>
      <h2>二、导入订阅与开启连接</h2>
      <ol>
        <li>在手机 Safari 浏览器打开机场官网，点击「一键导入 Shadowrocket」即可自动拉起小火箭；或手动复制订阅链接，在小火箭右上角点击「+」，类型选择 <code>Subscribe</code> 并粘贴链接保存。</li>
        <li>回到首页，在「全局路由」中选择 <strong>配置（Config）</strong>，切勿长期使用「代理（Proxy）」全全局模式，以免国内 App 流量也走机场扣费。</li>
        <li>点击顶部的「未连接」开关，首次会弹出 VPN 权限请求，点击「允许」并输入锁屏密码即可。</li>
      </ol>
      <h2>三、实用技巧：开启自动更新与延迟测试</h2>
      <p>在「设置 → 订阅」中开启「打开时更新」，即可每次启动自动同步机场最新节点；在首页点击「连通性测试」，即可直观看到各地区节点的响应延迟。</p>
    `
  },
  {
    id: "buyout-plans-comparison",
    category: "省钱攻略",
    date: "2026-11-23",
    readTime: "6 分钟阅读",
    title: "永久不限时买断包值不值得买？34 家机场买断方案横向对比",
    summary: "每月流量用不完好浪费？对比隐形人、无忧链接、一翻云、云界线、榴莲云、光速云等 20+ 家提供永久买断包的机场，算出最划算方案。",
    content: `
      <p>对于仅在出差、查资料或作为“第二备用机场”的用户来说，包月套餐月底清零往往很浪费。此时「一次性买断 · 永不过期」的不限时流量包就是最优解。</p>
      <h2>高性价比永久买断包盘点</h2>
      <ul>
        <li><strong>超低门槛入门</strong>：<strong>环球梯</strong>（¥39 / 30GB）、<strong>云界线</strong>（¥48.88 / 50GB）、<strong>可信云</strong>（¥50 / 50GB 限量）。</li>
        <li><strong>百元级实用主力</strong>：<strong>一翻云 1fly</strong>（¥100 / 150GB，单价约 ¥0.67/GB）、<strong>无忧链接</strong>（¥98 / 100GB）、<strong>榴莲云</strong>（¥99 / 100GB）、<strong>光速云 LightSpeed</strong>（¥147 / 247GB，约 ¥0.60/GB）。</li>
        <li><strong>大流量长期囤货</strong>：<strong>一翻云 1fly</strong>（¥400 / 800GB，单价仅 ¥0.50/GB）、<strong>极连云</strong>（¥399 / 600GB）、<strong>暮光加速</strong>（¥318 / 400GB）、<strong>闪跃 FlashLeap</strong>（¥288 / 200GB）。</li>
      </ul>
      <blockquote>避坑提示：购买买断包前请注意设备数限制。本站收录的绝大多数买断包均不限在线设备，但个别品牌（如隐形人买断包限 1-3 台、浪网 180G 独立 IP 包限 1 台）有明确设备限制，下单前可在详情页核对。</blockquote>
    `
  },
  {
    id: "client-setup-tutorial",
    category: "新手教程",
    date: "2026-11-20",
    readTime: "8 分钟阅读",
    title: "全平台代理客户端总览：Windows / macOS / iOS / Android 怎么选？",
    summary: "买好机场订阅后怎么用？一文理清全平台主流免费开源客户端与付费客户端的选择建议与常见故障排查。",
    content: `
      <p>买到合适的机场后，只需在官网面板复制「订阅链接（Subscription URL）」，再导入到对应平台的客户端中即可使用。</p>
      <h2>一、Windows / macOS 桌面端推荐</h2>
      <ul>
        <li><strong>Clash Verge Rev（基于 Mihomo 内核）</strong>：目前桌面端最主流的开源客户端，支持规则分流、TUN 虚拟网卡模式以及自动测速。</li>
        <li><strong>FlClash / Mihomo Party</strong>：界面现代、开箱即用，支持多端风格统一。</li>
      </ul>
      <h2>二、iOS / iPadOS 客户端推荐</h2>
      <ul>
        <li><strong>Shadowrocket（小火箭）</strong>：轻量可靠，性价比最高，几乎所有机场均提供一键导入按钮。</li>
        <li><strong>Stash / Quantumult X</strong>：功能更强的进阶工具，适合有自定义重写与策略组需求的用户。</li>
      </ul>
      <h2>三、Android 客户端推荐</h2>
      <ul>
        <li><strong>Clash Meta for Android / FlClash</strong>：直接导入 Clash 订阅链接，推荐在策略组中开启「自动选择（url-test）」。</li>
        <li><strong>v2rayNG / NekoBox</strong>：轻量可靠，适合兼容多种单节点或 Sing-box 订阅格式。</li>
      </ul>
      <h2>四、常见问题排查</h2>
      <p>如果导入订阅后无法联网，请依次检查：1）本地系统时间是否准确（误差超过 2 分钟会导致 TLS 握手失败）；2）浏览器是否安装了冲突的代理插件；3）尝试点击更新订阅获取最新节点列表。</p>
    `
  },
  {
    id: "coupon-summary-guide",
    category: "省钱攻略",
    date: "2026-11-18",
    readTime: "4 分钟阅读",
    title: "机场GO 独家优惠码汇总：16 家支持专属折扣码的品牌清单",
    summary: "整理隐形人、暮光加速、微风网络、飞猫云、光速云、宇宙云等 16 家机场可用优惠码，一键复制立省费用。",
    content: `
      <p>在购买机场套餐时，很多人会忽略结账页面的「优惠码 / Coupon」输入框。实际上，使用本站整理的专属优惠码，通常可以获得首单或循环折扣。</p>
      <h2>目前已核验的可用优惠码清单</h2>
      <ul>
        <li><strong>隐形人</strong>：<code>yxr888</code></li>
        <li><strong>暮光加速</strong>：<code>mm88</code></li>
        <li><strong>微风网络 Breezenet</strong>：<code>weifeng90</code></li>
        <li><strong>飞猫云</strong>：<code>flycat888</code></li>
        <li><strong>飞V</strong>：<code>fly1111</code></li>
        <li><strong>灵动云</strong>：<code>ld888</code></li>
        <li><strong>浪网 WaveNet</strong>：<code>lw888</code></li>
        <li><strong>Firefly机场</strong>：<code>firefly</code></li>
        <li><strong>闪跃 FlashLeap</strong>：<code>shanyue</code></li>
        <li><strong>无忧链接</strong>：<code>wuyou666</code></li>
        <li><strong>星岛梦 StarDream</strong>：<code>nmw888</code></li>
        <li><strong>光速云 LightSpeed</strong>：<code>jichangcha09</code></li>
        <li><strong>唯兔云（V2云）</strong>：<code>rabbit</code></li>
        <li><strong>U1S1（有一说一）</strong>：<code>U1S1</code></li>
        <li><strong>全球云</strong>：<code>tt88</code></li>
        <li><strong>宇宙云 YuZhou</strong>：<code>YUZHOU553</code></li>
      </ul>
      <p>你可以直接前往本站的 <a href="coupons.html" style="color:var(--primary);font-weight:600;">优惠码专区</a>，一键复制优惠码并直达对应官网使用。</p>
    `
  },
  {
    id: "streaming-and-ai-unlock",
    category: "深度评测",
    date: "2026-11-15",
    readTime: "5 分钟阅读",
    title: "ChatGPT、Claude 与 Netflix 4K 怎么选节点？解锁原理与实测建议",
    summary: "为什么有些节点能看 YouTube 却用不了 ChatGPT 或看不了 Netflix 非自制剧？带你了解原生住宅 IP 与双 ISP 纯净出口的重要性。",
    content: `
      <p>很多用户在日常使用中会遇到这样的困惑：明明网速很快，但打开 ChatGPT 提示 Access Denied，或者 Netflix 只能看到自制剧。这通常不是速度问题，而是<strong>落地 IP 的归属地与风控评级</strong>问题。</p>
      <h2>一、AI 工具（ChatGPT / Claude / Gemini）对节点的要求</h2>
      <p>OpenAI 与 Anthropic 对部分香港 IP 及高风控机房段存在访问限制。因此使用 AI 工具时，建议优先选择<strong>日本、新加坡、美国或台湾</strong>节点，并尽量挑选带有「AI友好」或「原生/双 ISP 住宅 IP」标识的机场，例如隐形人、灵猫、微风网络、飞猫云、星岛梦、光速云等。</p>
      <h2>二、流媒体（Netflix / Disney+ / TikTok）解锁</h2>
      <p>流媒体平台会检测代理出口是否属于数据中心。优质机场会通过原生 IP 落地或双 ISP 住宅出口来实现全剧库观看。在客户端中，你可以利用分流规则将流媒体流量固定指向香港、新加坡或台湾节点，将 AI 流量指向美国或日本节点，互不干扰。</p>
    `
  },
  {
    id: "vless-and-singbox-explained",
    category: "技术科普",
    date: "2026-11-12",
    readTime: "5 分钟阅读",
    title: "VLESS 协议与 Sing-box 内核科普：为什么新锐机场都在升级？",
    summary: "从 Shadowsocks、VMess 到 VLESS 与 Sing-box，了解新一代轻量代理协议在抗识别、握手速度与多端能耗上的优势。",
    content: `
      <p>近年来，越来越多如环球梯、神行加速、光速云、唯兔云等机场开始提供 VLESS 协议与 Sing-box 原生订阅支持。这并非噱头，而是实打实的底层体验升级。</p>
      <h2>为什么推荐支持 VLESS / Sing-box 的机场？</h2>
      <ul>
        <li><strong>更快的连接握手</strong>：VLESS 去掉了冗余加密开销，配合 TLS/Reality 传输，首包加载速度明显更快。</li>
        <li><strong>更低的手机耗电</strong>：Sing-box 内核采用 Go 语言重写路由栈，在 iOS 与 Android 后台常驻时内存占用与发热更低。</li>
        <li><strong>兼容老旧与现代全生态</strong>：同时支持 Clash、Sing-box 与 VLESS 的机场，既能让新设备跑满 2.5Gbps，也能兼顾老旧路由器。</li>
      </ul>
    `
  },
  {
    id: "monthly-vs-pay-as-you-go",
    category: "选购指南",
    date: "2026-11-08",
    readTime: "4 分钟阅读",
    title: "年付小包 vs 月付大流量：不同预算怎么买单价最低？",
    summary: "同样是 100GB 流量，年付保活只要 ¥6-8/月，而标准月付 ¥19-25/月。教你根据每月实际消耗选择最省钱的套餐组合。",
    content: `
      <p>本站收录的 34 家机场普遍同时提供「年付轻量小包（¥79-¥137/年）」和「标准月付大流量（¥15-¥30/月）」两类周期。</p>
      <ul>
        <li><strong>每月仅用 30GB-80GB（日常查资料、收发邮件、用 AI）</strong>：选择年付轻量版最划算！例如无忧链接 MINI（¥79/年，40G/月）、唯兔云年付（约 ¥80/年，45G/月）、飞猫学生版（¥84/年，50G/月）、隐形人星耀风暴（¥109/年，80G/月）。</li>
        <li><strong>每天看 4K 视频、下载大文件（月均 150GB-500GB+）</strong>：直接入手标准月付或半年/年付中档套餐，单 GB 成本可低至 ¥0.10-¥0.18/GB。</li>
      </ul>
      <p>你也可以使用本站新增的 <a href="tools.html" style="color:var(--primary);font-weight:600;">每 GB 单价计算器与预算推荐工具</a> 快速测算。</p>
    `
  },
  {
    id: "speedtest-methodology",
    category: "技术科普",
    date: "2026-11-03",
    readTime: "5 分钟阅读",
    title: "如何科学测试机场的真实速度？别被假延迟和测速图骗了",
    summary: "Ping 值低不代表真快，单线程测速与晚高峰 YouTube 4K/8K 实战才是检验机场成色的试金石。",
    content: `
      <p>很多新手习惯只看客户端里的「延迟（ms）」数值，其实在隧道中转或专线架构下，Ping 值往往只反映了你到国内入口服务器的延迟，而无法反映跨境段的真实质量。</p>
      <h2>更靠谱的 3 项测试方法</h2>
      <ol>
        <li><strong>晚高峰（20:30 - 22:30）实战测速</strong>：白天几乎所有机场都很快；真正拉开差距的是晚上八点半以后的高峰期丢包率与单线程速率。</li>
        <li><strong>YouTube 4K/8K 详细统计信息</strong>：播放 4K 60fps 视频并右键打开「Stats for nerds」，观察连接速度（Connection Speed）是否能稳定在 50,000 Kbps 以上且缓冲区健康。</li>
        <li><strong>连续稳定性（长连接不掉线）</strong>：在 AI 流式输出、SSH 终端或视频会议中观察是否频繁断流重连。</li>
      </ol>
    `
  }
];
