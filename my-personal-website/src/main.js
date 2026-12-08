import './style.css';

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const projects = [
  {
    slug: 'projects',
    name: '项目经历',
    date: '2024.06 — 2026.12',
    description: '覆盖电商全链路经营与可解释机器学习、武汉轨道交通与住宅价格实证研究，以及矿产规划空间数据治理三个核心项目。',
    hint: '点击进入查看详情，内含 3 份完整交互项目报告 →',
    mobileCta: '查看详情与完整项目报告',
    previews: ['Olist 电商全链路分析', '武汉轨交与房价研究', '河池矿业空间治理'],
    previewCaptions: ['含完整交互报告 · MySQL · SHAP', '含实证报告 · OLS · R²=0.757', '含治理报告 · ArcMap · 230+ 区块'],
    detail: `
      <p class="detail-lead">坚持从数据质量治理与统计口径出发，串联 SQL、Python、地理空间分析与可解释机器学习，输出可复核、可落地的分析结论。</p>
      <section>
        <span class="detail-date">2026 · 全链路商业分析作品集项目</span>
        <h3>Olist 电商平台经营分析与客户价值挖掘</h3>
        <div class="detail-metrics">
          <div class="detail-metric"><strong>96,478 笔</strong><span>已送达订单 · 1,322 万 BRL GMV</span></div>
          <div class="detail-metric"><strong>61.49% GMV</strong><span>Cluster 3 近期高客单客群贡献</span></div>
          <div class="detail-metric"><strong>ROI 7.07x</strong><span>促复购中性预期净增 16.74 万 BRL</span></div>
        </div>
        <div class="report-cta">
          <a class="report-link" href="${asset('reports/olist/executive.html')}" target="_blank" rel="noopener noreferrer">打开 Olist 完整交互作品集（25 图 · 21 表 · 交互地图 &amp; ROI 模拟）↗</a>
        </div>
        <ul>
          <li>数据质量治理：基于巴西 Olist 9 张真实业务表搭建 MySQL 8.0 数据库，完成全量审计与主外键校验，识别评论表 789 组一对多映射与地理表 26.18% 冗余记录并规范代理主键。</li>
          <li>经营与客户价值挖掘：量化卖家集中度（Gini = 0.788，Top 10% 卖家占 67.1% GMV）；穿透 3.00% 表面复购率剥离 28.8% 的 24h 内拆单，还原真实跨期复购率 2.13%（中位间隔 76.8 天、次月留存均值 0.47%）；通过 log1p 修正与 K-Means（K=4）锁定占人数 34.68% 却贡献 61.49% GMV 的「近期高客单单次客（Cluster 3）」。</li>
          <li>地理空间与履约归因：运用 GeoPandas 绘制巴西 27 州双联地图、Hexbin 供需错配与 OD 流向矩阵，揭示 SP 单州发出 70.9% 订单导致 63.6% 跨州长途履约；Mann-Whitney U 与卡方检验（p &lt; 0.0001）证实延迟使评分由 4.29 跌至 2.57，1 星差评优势比 OR = 12.13x，且首单延迟显著抑制复购（OR = 0.71）。</li>
          <li>发货前延迟预测与商业测算：严格采用 2018-05-01 Out-Of-Time 时间切分与 18 项零泄漏发货前特征建模（Logistic ROC-AUC 0.6627 / Top 10% Lift 2.16x；XGBoost Top 5% Lift 2.18x），以 SHAP 定位跨州配送（14.5%）、承诺天数（13.1%）与干线缓冲（12.1%）为核心驱动；What-If 测算 Top 10% 预警配额年化拦截约 900 单、减少约 68 笔 1 星差评。</li>
        </ul>
      </section>
      <section>
        <span class="detail-date">2026.06 · 论文作者</span>
        <h3>武汉市轨道交通可达性对住宅价格的影响研究</h3>
        <div class="detail-metrics">
          <div class="detail-metric"><strong>1,071 个</strong><span>武汉住宅小区实证样本</span></div>
          <div class="detail-metric"><strong>R² = 0.757</strong><span>OLS 特征价格模型解释力</span></div>
          <div class="detail-metric"><strong>-0.0433***</strong><span>最近地铁站距离标准化系数</span></div>
        </div>
        <div class="report-cta">
          <a class="report-link" href="${asset('reports/wuhan-housing/index.html')}" target="_blank" rel="noopener noreferrer">打开武汉房价完整实证作品集（OLS 回归表 · Moran's I · 空间图）↗</a>
        </div>
        <ul>
          <li>多源数据整合与清洗：收集并整理武汉市 1,071 个小区房价数据及高德地图地铁 POI 数据，使用 Python 完成数据清洗、缺失值处理、异常值截尾与米制投影空间坐标转换。</li>
          <li>特征构建与计量建模：构建最近地铁站距离与 500/1000/2000 米多尺度缓冲区站点数量两类可达性指标；基于特征价格模型建立 OLS 回归，控制社区属性及地区/商圈虚拟变量，并采用 HC0 稳健标准误与 VIF 共线性诊断。</li>
          <li>空间诊断与结论：实证表明最近地铁站距离对住宅价格具有显著负向影响（p &lt; 0.01），接入便利性比周边站点简单计数更具解释力；对残差开展 KNN/IDW Moran's I 检验（KNN I = 0.0233，p = 0.027）并审慎评估 SAR/SEM 空间模型边界。</li>
        </ul>
      </section>
      <section>
        <span class="detail-date">2026.09 — 2026.12 · 导师科研项目</span>
        <h3>广西省河池市矿产规划项目</h3>
        <div class="detail-metrics">
          <div class="detail-metric"><strong>230+ 区块</strong><span>空间与属性规范化核对完成</span></div>
          <div class="detail-metric"><strong>182 条</strong><span>核查报告记录的精确匹配</span></div>
          <div class="detail-metric"><strong>44 条</strong><span>模糊候选人工核验通过</span></div>
        </div>
        <div class="report-cta">
          <a class="report-link" href="${asset('reports/hechi-mining/index.html')}" target="_blank" rel="noopener noreferrer">打开河池矿业完整治理作品集（四步流程 · ArcMap 脱敏核验）↗</a>
        </div>
        <ul>
          <li>多源数据匹配：整合多批次 SHP、Excel 及 CSV 数据，针对区块名称不一致的问题，使用 Python 进行模糊查找与候选相似度筛选，结合人工核验（T/F 标记）处理重复及遗漏记录。</li>
          <li>数据清洗与属性标准化：使用 Python 脚本辅助批量更新属性字段，完成 KSMC 名称标准化，以及区块面积、开采主矿种、设置类型等业务信息的核对与更新。</li>
          <li>空间数据核查：在 ArcMap 10.8 中开展图斑检查与空间数据核对，排查坐标系不一致导致的位置异常，最终完成约 230 余个矿业区块数据的整理与规范化（仅公开脱敏流程与汇总信息）。</li>
        </ul>
      </section>`
  },
  {
    slug: 'education',
    name: '教育经历',
    date: '2022.09 — 至今',
    description: '中国地质大学（武汉）应用统计推免硕士，管理科学与工程本科专业排名 6/37，具备扎实的数理统计与多语言分析能力。',
    hint: '点击查看课程体系与完整技术栈 →',
    mobileCta: '查看教育与技术栈详情',
    previews: ['应用统计 · 硕士', '管理科学与工程 · 本科', '技术栈与数理训练'],
    previewCaptions: ['2026.09 — 至今 · 推免保研', 'GPA 3.37/4 · 排名 6/37', 'Python · SQL · R · GIS'],
    detail: `
      <p class="detail-lead">本科管理科学与工程推免至本校应用统计硕士，兼具数理统计功底、计量与机器学习训练及业务问题拆解视角。</p>
      <section>
        <span class="detail-date">2026.09 — 至今 · 研究生推免</span>
        <h3>中国地质大学（武汉）· 应用统计（硕士）</h3>
        <ul>
          <li>以本科专业排名 6 / 37 获推免资格，攻读经济管理学院应用统计硕士学位。</li>
          <li>主修课程：现代多元统计、统计机器学习、现代经济计量方法、应用随机过程、空间数据分析。</li>
          <li>研究与实践方向聚焦商业数据分析、统计建模与解释、空间数据分析及可解释机器学习。</li>
        </ul>
      </section>
      <section>
        <span class="detail-date">2022.09 — 2026.06 · 全日制本科</span>
        <h3>中国地质大学（武汉）· 管理科学与工程（本科）</h3>
        <ul>
          <li>GPA 3.37 / 4，专业排名 6 / 37。</li>
          <li>主修课程：高等数学 A、线性代数 A、概率论与数理统计、应用统计学、Python 语言设计、R 语言设计。</li>
        </ul>
      </section>
      <section>
        <span class="detail-date">核心工具与能力认证</span>
        <h3>技术栈、统计方法与英语能力</h3>
        <ul>
          <li>Python：熟练运用 Pandas、NumPy、Scikit-learn、XGBoost、SHAP、GeoPandas、Matplotlib/Plotly 完成数据清洗、模糊匹配、建模与可视化。</li>
          <li>SQL &amp; R：掌握 MySQL 建表与数据治理，熟练使用 SELECT、WHERE、GROUP BY、ORDER BY、JOIN 完成多表关联与指标聚合；使用 R、RStudio 与 Quarto 开展统计分析与报告输出。</li>
          <li>统计分析与空间工具：掌握描述性统计、假设检验（Mann-Whitney U、卡方检验）、OLS/Logistic 回归、方差分析、主成分分析、K-Means 聚类、双重差分法（DID）及 ArcGIS / ArcMap。</li>
          <li>英语能力：通过大学英语六级（CET-6），具备英文专业文献与技术文档阅读及问题检索能力。</li>
        </ul>
      </section>`
  },
  {
    slug: 'experience',
    name: '实习与竞赛',
    date: '2023 — 2026',
    description: '政府住建部门数据分析实习经历，叠加华为杯研赛队长、美赛、华数杯国三与全国大学生数学竞赛国二等多项建模荣誉。',
    hint: '点击查看实习成果与数模获奖详情 →',
    mobileCta: '查看实习与竞赛详情',
    previews: ['个旧市住建局 · 实习', '华为杯研赛 · 队长', '美赛 & 华数杯 · 获奖'],
    previewCaptions: ['2024.07 — 2024.08 · 统计归因', '整数规划 · 无人机协同调度', 'XGBoost · DID · 全国三等奖'],
    detail: `
      <p class="detail-lead">在真实政务事故分析与高强度数学建模竞赛中，持续锤炼统计推断、运筹优化、机器学习与团队协作能力。</p>
      <section>
        <span class="detail-date">2024.07 — 2024.08 · 云南省个旧市</span>
        <h3>云南省个旧市住建局 · 实习生</h3>
        <ul>
          <li>参与区域安全生产事故数据整理，运用 Python 完成数据清洗、结构化处理与描述性统计分析。</li>
          <li>辅助开展事故数据分类及特征识别，梳理事故高发维度与关键风险标签。</li>
          <li>运用卡方检验、Logistic 回归等统计方法定量分析事故影响因素，辅助业务部门识别事故发生的相关因素。</li>
        </ul>
      </section>
      <section>
        <span class="detail-date">华为杯第二十三届中国研究生数学建模竞赛 · 队长</span>
        <h3>无人机运输与通信协同优化建模</h3>
        <ul>
          <li>担任队长主导建模方案与 Python 求解实现，统筹任务拆解与进度推进。</li>
          <li>结合整数规划与启发式算法，完成 80 个货箱、15 个服务区的运输调度、通信中继及资源分区协同优化。</li>
          <li>通过多维度敏感性分析评估不同约束与参数扰动下的方案稳健性。</li>
        </ul>
      </section>
      <section>
        <span class="detail-date">2025 年美国大学生数学建模竞赛（MCM/ICM）· 队员</span>
        <h3>奥运会奖牌预测与教练效应因果评估</h3>
        <ul>
          <li>基于历史赛事数据构建 XGBoost 与随机森林融合预测框架，开展各国奥运奖牌数量预测。</li>
          <li>结合双重差分法（DID）分析“伟大教练”因素与奖牌表现之间的关系，并通过敏感性分析与参数调优评估模型稳定性。</li>
        </ul>
      </section>
      <section>
        <span class="detail-date">2024.08 · 2024 年华数杯全国大学生数学建模竞赛 · 全国三等奖</span>
        <h3>多目标旅游城市评价与 144 小时跨城路径优化</h3>
        <ul>
          <li>构建基于 TOPSIS-AHP 的多指标综合评价模型，结合环境、交通等 6 项指标对 50 个旅游城市进行量化筛选。</li>
          <li>结合动态规划与贪心算法构建路径优化模型，设计 144 小时内跨 16 个城市的旅游路线，并综合优化门票及交通成本。</li>
        </ul>
      </section>
      <section>
        <span class="detail-date">获奖与荣誉</span>
        <h3>竞赛与校园奖项</h3>
        <ul>
          <li>全国大学生数学竞赛（非数学类）全国二等奖（2024）。</li>
          <li>2024 年华数杯全国大学生数学建模大赛全国三等奖。</li>
          <li>“地大杯”篮球赛第七名（2023）。</li>
        </ul>
      </section>`
  }
];

const categories = [
  { id: 'business', label: '商业客群分析', color: 'blue' },
  { id: 'spatial', label: '空间地理分析', color: 'orange' },
  { id: 'ml', label: '机器学习与 ROI', color: 'pink' },
  { id: 'research', label: '科研与数据治理', color: 'black' }
];

const explorations = [
  {
    title: '巴西 27 州订单规模与延迟率双联地图',
    project: 'Olist 电商分析 · 模块四',
    category: 'spatial',
    cover: '/portfolio/olist-brazil-map.png',
    projectIndex: 0,
    left: 23,
    top: 200,
    rotate: -1.5,
    kind: 'landscape',
    summary: '基于 GeoPandas 巴西 27 州边界绘制双联分级统计地图：圣保罗（SP）单州承接 70.9% 发货量，东北部偏远州延迟率（AL 23.9%、MA 19.7%、PI 16.0%）高达 SP 省内（5.9%）的 3–4 倍。',
    metrics: [
      ['70.9%', 'SP 单州发货占比'],
      ['63.6%', '全国跨州长途履约占比'],
      ['12.13x', '延迟导致 1 星差评 OR']
    ]
  },
  {
    title: 'Olist 月度 GMV 与黑五峰值趋势',
    project: 'Olist 电商分析 · 模块二',
    category: 'business',
    cover: '/portfolio/olist-monthly-sales.png',
    projectIndex: 0,
    left: 72,
    top: 12,
    rotate: 2.5,
    kind: 'landscape',
    summary: '追踪 2016-09 至 2018-08 期间 96,478 笔已送达订单的月度 GMV 与订单量双轴演变：2017-11 黑五达 98.78 万 BRL 峰值，2018 年步入月均 90.2 万 BRL 稳态期。',
    metrics: [
      ['1,322 万', '累计商品 GMV (BRL)'],
      ['98.78 万', '2017 黑五单月峰值'],
      ['137.04', '订单平均客单价 (BRL)']
    ]
  },
  {
    title: '武汉 1,071 小区二手房价格空间分布',
    project: '武汉轨道交通与房价研究',
    category: 'spatial',
    cover: '/portfolio/wuhan-price-spatial.png',
    projectIndex: 0,
    left: -1,
    top: 175,
    rotate: -3.5,
    kind: 'portrait',
    summary: '呈现武汉市 1,071 个住宅小区单位面积价格的空间集聚格局（静态脱敏展示）；结合 OLS 特征价格模型与 HC0 稳健标准误，证实最近地铁站距离对房价呈显著负向关联（R² = 0.757）。',
    metrics: [
      ['1,071', '住宅小区有效样本'],
      ['0.757', '论文 OLS 回归 R²'],
      ['-0.0433***', '最近站距离标准化系数']
    ]
  },
  {
    title: 'K-Means (K=4) 客户多维画像与 Treemap',
    project: 'Olist 电商分析 · 模块三',
    category: 'business',
    cover: '/portfolio/olist-kmeans-profile.png',
    projectIndex: 0,
    left: 32,
    top: 10,
    rotate: 0.5,
    kind: 'landscape',
    summary: '针对 97% 客户为单次购买导致传统规则 RFM 区分度受限的问题，经 log1p 偏态修正与 K-Means（K=4）聚类，锁定占人数 34.68% 却贡献 61.49% GMV（813 万 BRL）的核心高潜群体 Cluster 3。',
    metrics: [
      ['34.68%', 'Cluster 3 客户人数占比'],
      ['61.49%', 'Cluster 3 GMV 贡献率'],
      ['251.08', 'Cluster 3 客均消费 (BRL)']
    ]
  },
  {
    title: 'SHAP 全局特征重要性与蜂群组合图',
    project: 'Olist 电商分析 · 模块五',
    category: 'ml',
    cover: '/portfolio/olist-shap-beeswarm.png',
    projectIndex: 0,
    left: 47,
    top: 165,
    rotate: 1.5,
    kind: 'landscape',
    summary: '在 2018-05-01 Out-Of-Time 严格无泄漏时间切分下构建发货前延迟风险预测模型，利用 SHAP 蜂群图量化 18 项特征边际贡献，定位是否跨州（14.5%）、承诺天数（13.1%）与干线缓冲（12.1%）为前三大风险驱动。',
    metrics: [
      ['0.6627', 'Logistic OOT ROC-AUC'],
      ['2.18x', 'XGBoost Top 5% 命中 Lift'],
      ['18 项', '严格发货前零泄漏特征']
    ]
  },
  {
    title: 'Cohort 月度留存热力图与衰减曲线',
    project: 'Olist 电商分析 · 模块三',
    category: 'business',
    cover: '/portfolio/olist-cohort-retention.png',
    projectIndex: 0,
    left: 3,
    top: 390,
    rotate: -2.5,
    kind: 'landscape',
    summary: '追踪连续 18 个首单批次的月度留存表现并严格标注末端右删失区间：所有批次 M+1 次月留存均低于 0.7%（均值 0.47%），剥离 24h 内拆单后真实跨期复购仅 2.13%。',
    metrics: [
      ['2.13%', '真实跨期复购率'],
      ['0.47%', 'M+1 次月平均留存率'],
      ['76.8 天', '首单至二单间隔中位数']
    ]
  },
  {
    title: 'Cluster 3 促复购 ROI 敏感性热力图',
    project: 'Olist 电商分析 · 模块六',
    category: 'ml',
    cover: '/portfolio/olist-roi-heatmap.png',
    projectIndex: 0,
    left: 71,
    top: 255,
    rotate: -1,
    kind: 'landscape',
    summary: '基于转化率 × 营销补贴率二维 What-If 敏感性测算：面向 32,380 名 Cluster 3 客户在首单后 30–60 天定向发券，中性预期（3% 转化、10% 补贴）可净增 GMV 16.74 万 BRL，ROI 达 7.07x。',
    metrics: [
      ['16.74 万', '中性预期净增 GMV (BRL)'],
      ['7.07x', '中性情景 GMV ROI'],
      ['900 单/年', 'Top 10% 延迟预警拦截']
    ]
  },
  {
    title: '跨州物流 OD 流向弧线与延迟矩阵',
    project: 'Olist 电商分析 · 模块四',
    category: 'spatial',
    cover: '/portfolio/olist-od-flow.png',
    projectIndex: 0,
    left: 27,
    top: 390,
    rotate: 2,
    kind: 'landscape',
    summary: '将百万级邮编聚合中位数经纬度后绘制全国核心货源州向目的州的 OD 流向弧线与州际延迟热力矩阵，证实跨州订单延迟率（9.26%）显著高于同州（6.06%，OR = 1.58x）。',
    metrics: [
      ['9.26%', '跨州订单延迟交付率'],
      ['6.06%', '同州订单延迟交付率'],
      ['32.1 天', '延迟订单平均总耗时']
    ]
  },
  {
    title: '河池矿业区块 ArcMap 与模糊匹配核验',
    project: '广西河池矿产规划项目',
    category: 'research',
    cover: '/portfolio/hechi-match-review.jpg',
    projectIndex: 0,
    left: 52,
    top: 420,
    rotate: -2,
    kind: 'landscape',
    summary: '导师科研项目脱敏过程记录：结合 ArcMap 10.8 与 Python 字符串相似度算法生成候选配对，通过人工 T/F 复核机制保障空间要素与属性表的准确关联，完成 230 余个区块数据规范化。',
    metrics: [
      ['230+', '核对完成矿业区块'],
      ['182 条', '规范化后精确匹配'],
      ['44 条', '模糊候选人工核验通过']
    ]
  }
];

const experiences = [
  ['2026.09 – 至今', '中国地质大学（武汉）', '应用统计硕士（推免）'],
  ['2026.09 – 2026.12', '广西河池矿产规划项目', '空间与属性数据治理'],
  ['2024.07 – 2024.08', '云南省个旧市住建局', '数据分析实习生'],
  ['2022.09 – 2026.06', '中国地质大学（武汉）', '管理科学与工程本科']
];

const projectRows = projects.map((project, index) => {
  const previews = project.previews.map((label, imageIndex) => `<div class="project-preview preview-${imageIndex} experience-poster theme-${index}"><span>0${imageIndex + 1}</span><strong>${label}</strong><small>${project.previewCaptions?.[imageIndex] || 'CHEN KEFU / PORTFOLIO'}</small></div>`).join('');
  const slides = project.previews.map((label, imageIndex) => `<button class="mobile-slide" type="button" data-detail="${index}" aria-label="查看${project.name}·${label}详情"><span class="mobile-poster theme-${index}"><i>0${imageIndex + 1}</i><strong>${label}</strong><small>${project.previewCaptions?.[imageIndex] || 'CHEN KEFU / PORTFOLIO'}</small></span></button>`).join('');
  const dots = project.previews.map((_, imageIndex) => `<span class="${imageIndex === 0 ? 'on' : ''}"></span>`).join('');
  return `
    <button type="button" class="project-row" data-project="${index}" data-detail="${index}">
      <div class="project-label">
        <h2>${project.name}</h2>
        <p>${project.description}</p>
        <p class="date">${project.date}</p>
        <p class="row-hint">${project.hint || '点击查看完整详情 →'}</p>
      </div>
      <div class="project-previews" aria-hidden="true">${previews}</div>
    </button>
    <article class="mobile-project" aria-labelledby="${project.slug}-title">
      <header><h2 id="${project.slug}-title"><button class="mobile-title" type="button" data-detail="${index}">${project.name}</button></h2><p class="date">${project.date}</p></header>
      <div class="mobile-strip">${slides}</div>
      <div class="mobile-dots" aria-hidden="true">${dots}</div>
      <p class="mobile-description">${project.description}</p>
      <button type="button" class="read-case" data-detail="${index}">${project.mobileCta || '查看完整详情'} <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    </article>`;
}).join('');

const categoryMarkup = categories.map((category, index) => {
  const ending = index === 0 ? '、<br>' : index === 1 ? '、' : index === 2 ? ' 与 ' : '。';
  return `<button type="button" class="category" data-category="${category.id}" aria-pressed="false"><span class="category-pill ${category.color}">${category.label}</span></button>${ending}`;
}).join('');

const explorationCards = explorations.map((item, index) => `
  <li class="exploration-card ${item.kind}" data-index="${index}" data-category="${item.category}" style="--left:${item.left}%;--top:${item.top}px;--rotate:${item.rotate}deg;--z:${index + 1}">
    <button type="button" class="exploration-media" data-visual="${index}" draggable="false" aria-label="查看可视化解析：${item.title}" style="aspect-ratio:${item.kind === 'portrait' ? '4/4' : '16/10'}">
      <img class="post-cover" src="${asset(item.cover)}" alt="${item.title}" loading="lazy" draggable="false">
      <span class="post-caption">${item.title}</span>
      <span class="post-link-badge">查看解析 ↗</span>
    </button>
    <span class="pin" aria-hidden="true" style="background-image:url('${asset(`explorations/pins/${categories.find((category) => category.id === item.category).color}.webp`)}')"></span>
  </li>`).join('');

const experienceMarkup = experiences.map(([years, company, role]) => `<li><span class="years">${years}</span><span class="company">${company}</span><span class="role">${role}</span></li>`).join('');

document.querySelector('#app').innerHTML = `
  <a class="skip-link" href="#work">跳至核心内容</a>
  <main>
    <section class="hero" aria-label="个人简介">
      <p class="hero-intro">用统计建模与数据可视化，<br>把复杂数据变成清晰决策。 <button type="button" class="more" data-open-about aria-haspopup="dialog">[more]</button></p>
      <p class="hero-education">应用统计硕士 · 中国地质大学（武汉）<br>Data Analytics · Business · GIS</p>
      <h1 class="hero-word" aria-label="陈柯夫 · Statistics">Statistics</h1>
      <div class="badge-stage">
        <div class="badge-rig" role="img" tabindex="0" aria-label="陈柯夫的交互胸卡。拖动可移动。">
          <span class="badge-shadow" aria-hidden="true"></span>
          <img src="${asset('assets/badge-still.webp')}" alt="" width="704" height="1768" fetchpriority="high" draggable="false">
          <span class="custom-badge-card"><img class="badge-photo" src="${asset('assets/profile-photo.jpg')}" alt=""><span class="badge-person"><b>陈</b><b>柯夫</b></span><span class="badge-role"><i>陈柯夫</i><strong>Data Analyst · Applied Statistics</strong><small>Python · SQL · GIS · ML</small></span></span>
        </div>
      </div>
      <div class="mobile-lanyard">
        <div class="mobile-lanyard-visual"><img src="${asset('assets/badge-lanyard.webp')}" alt="陈柯夫的个人胸卡" width="900" height="1997" fetchpriority="high" draggable="false"><span class="custom-badge-card"><img class="badge-photo" src="${asset('assets/profile-photo.jpg')}" alt=""><span class="badge-person"><b>陈</b><b>柯夫</b></span><span class="badge-role"><i>陈柯夫</i><strong>Data Analyst · Applied Statistics</strong><small>Python · SQL · GIS · ML</small></span></span></div>
      </div>
      <div class="mobile-hero-copy">
        <p class="lead">用统计建模与数据可视化，把复杂数据变成清晰决策。</p>
        <p class="meta">应用统计硕士 · 中国地质大学（武汉）· Data Analyst / BA. <button type="button" class="more" data-open-about aria-haspopup="dialog">[more]</button></p>
      </div>
    </section>

    <section id="work" class="work" aria-label="核心经历与项目">${projectRows}</section>

    <section class="explorations" aria-labelledby="explorations-title">
      <div class="explorations-head">
        <h2 id="explorations-title">可视化作品墙</h2>
        <p><span>这里展示我来自真实项目的</span> ${categoryMarkup}</p>
      </div>
      <ul class="explorations-board">${explorationCards}</ul>
    </section>
  </main>

  <footer class="footer">
    <h2>Find me online,<br>let’s connect</h2>
    <p>
      <span class="contact-line">欢迎在 <a class="social" href="https://github.com/kf1734528-hub" target="_blank" rel="noopener noreferrer"><span class="social-pill twitter">GitHub @kf1734528-hub</span></a> 查看代码与项目仓库，</span>
      <span class="contact-line">也可以发邮件至 <a class="social" href="mailto:kf1734528@gmail.com"><span class="social-pill email">kf1734528@gmail.com</span></a> 与我联系。</span>
    </p>
  </footer>

  <dialog id="about-dialog" class="about-dialog" aria-labelledby="about-title">
    <div class="about-panel">
      <div class="about-drag">
        <div class="about-grab" aria-hidden="true"><span></span></div>
        <header><h2 id="about-title">About</h2><button type="button" class="about-close" aria-label="关闭"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
      </div>
      <div class="about-body">
        <div class="bio">
          <p>我是陈柯夫，中国地质大学（武汉）应用统计专业硕士研究生（本科管理科学与工程，排名 6/37 推免入学），目前正在准备 2027 年 Data Analyst / Business Analyst 实习。</p>
          <p>我习惯从数据质量审计与业务口径出发，把 MySQL 数据治理、统计假设检验、地理空间分析与可解释机器学习串成可复核、可落地的决策闭环。工作之外热爱篮球、健身与旅游。</p>
        </div>
        <div class="headshot"><img class="profile-photo" src="${asset('assets/profile-photo.jpg')}" alt="陈柯夫肖像"></div>
        <section aria-labelledby="experience-title"><h3 id="experience-title">学习与实践经历</h3><ol class="experience">${experienceMarkup}</ol></section>
      </div>
    </div>
  </dialog>

  <dialog id="detail-dialog" class="detail-dialog" aria-labelledby="detail-title">
    <div class="detail-panel">
      <header><div><span id="detail-meta"></span><h2 id="detail-title"></h2></div><button type="button" class="detail-close" aria-label="关闭"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
      <div id="detail-content" class="detail-content"></div>
    </div>
  </dialog>
`;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileQuery = window.matchMedia('(max-width: 700px)');

function setupBadge() {
  const stage = document.querySelector('.badge-stage');
  let scene;
  let loading = false;
  let disposed = false;

  async function load() {
    if (mobileQuery.matches || scene || loading || disposed) return;
    loading = true;
    try {
      const { createBadgeScene } = await import('./badge-scene.js');
      if (disposed) return;
      scene = await createBadgeScene(stage, { reducedMotion, mobileQuery });
      if (disposed) scene.dispose();
    } catch (error) {
      console.error('Could not initialize the interactive badge:', error);
      stage.dataset.renderer = 'fallback';
    } finally {
      loading = false;
    }
  }

  mobileQuery.addEventListener('change', load);
  load();
  if (import.meta.hot) import.meta.hot.dispose(() => {
    disposed = true;
    mobileQuery.removeEventListener('change', load);
    scene?.dispose();
  });
}

function setupMobileLanyard() {
  const image = document.querySelector('.mobile-lanyard-visual');
  let angle = 0;
  let velocity = reducedMotion.matches ? 0 : -0.35;
  let lastScroll = window.scrollY;
  let last = performance.now();
  function tick(now) {
    const dt = Math.min(2, (now - last) / 16.67);
    last = now;
    if (!reducedMotion.matches) {
      velocity += -angle * 0.028 * dt;
      velocity *= Math.pow(0.9, dt);
      angle += velocity * dt;
      angle = Math.max(-6, Math.min(6, angle));
      image.style.transform = `rotate(${angle.toFixed(3)}deg)`;
    }
    requestAnimationFrame(tick);
  }
  image.addEventListener('pointerdown', () => {
    if (mobileQuery.matches && !reducedMotion.matches) velocity += 7.5;
  });
  window.addEventListener('scroll', () => {
    const delta = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    if (mobileQuery.matches && window.scrollY < window.innerHeight && !reducedMotion.matches) velocity -= Math.max(-3, Math.min(3, delta * 0.045));
  }, { passive: true });
  requestAnimationFrame(tick);
}

function setupProjects() {
  const work = document.querySelector('.work');
  const rows = [...document.querySelectorAll('.project-row')];
  const activate = (row) => {
    rows.forEach((candidate) => {
      candidate.classList.toggle('active', candidate === row);
      candidate.classList.toggle('muted', candidate !== row);
    });
  };
  const clear = () => rows.forEach((row) => row.classList.remove('active', 'muted'));
  rows.forEach((row) => {
    row.addEventListener('pointerenter', () => activate(row));
    row.addEventListener('focus', () => activate(row));
    row.addEventListener('blur', clear);
  });
  work.addEventListener('pointerleave', clear);

  document.querySelectorAll('.mobile-strip').forEach((strip) => {
    const dots = [...strip.nextElementSibling.children];
    strip.addEventListener('scroll', () => {
      const slide = strip.firstElementChild;
      const index = Math.round(strip.scrollLeft / (slide.offsetWidth + 8));
      dots.forEach((dot, dotIndex) => dot.classList.toggle('on', dotIndex === index));
    }, { passive: true });
  });
}

function setupExplorations(openVisual) {
  const board = document.querySelector('.explorations-board');
  const cards = [...document.querySelectorAll('.exploration-card')];
  const buttons = [...document.querySelectorAll('.category')];
  let selected = null;
  let topZ = cards.length + 1;

  function applyFilter(category) {
    board.dataset.filter = category || '';
    cards.forEach((card, index) => {
      const matches = !category || card.dataset.category === category;
      card.classList.toggle('aside', !matches);
      card.style.setProperty('--filter-x', '0px');
      card.style.setProperty('--filter-y', '0px');
      card.style.setProperty('--filter-scale', '1');
      if (category && matches && !mobileQuery.matches) {
        const peers = cards.filter((candidate) => candidate.dataset.category === category);
        const peerIndex = peers.indexOf(card);
        const rowWidth = Math.min(board.clientWidth * 0.68, Math.max(0, (peers.length - 1) * 300));
        const targetX = peers.length === 1
          ? board.clientWidth / 2 - (parseFloat(getComputedStyle(card).left) || 0) - card.offsetWidth / 2
          : board.clientWidth / 2 - rowWidth / 2 + peerIndex * (rowWidth / (peers.length - 1)) - (parseFloat(getComputedStyle(card).left) || 0) - card.offsetWidth / 2;
        const targetY = board.clientHeight * 0.48 - (parseFloat(getComputedStyle(card).top) || 0) - card.offsetHeight / 2;
        card.style.setProperty('--filter-x', `${targetX}px`);
        card.style.setProperty('--filter-y', `${targetY}px`);
        card.style.setProperty('--filter-scale', '1');
        card.style.zIndex = `${topZ + index}`;
      } else if (category && !matches && !mobileQuery.matches) {
        const direction = index % 2 ? 1 : -1;
        card.style.setProperty('--filter-x', `${direction * (180 + index * 12)}px`);
        card.style.setProperty('--filter-y', `${(index % 3 - 1) * 60}px`);
        card.style.setProperty('--filter-scale', '.7');
      } else {
        card.style.zIndex = `${index + 1}`;
      }
    });
    buttons.forEach((button) => {
      button.classList.toggle('off', Boolean(category) && button.dataset.category !== category);
      button.setAttribute('aria-pressed', String(selected === button.dataset.category));
    });
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      selected = selected === button.dataset.category ? null : button.dataset.category;
      applyFilter(selected);
    });
    button.addEventListener('pointerenter', (event) => {
      if (!selected && event.pointerType === 'mouse') applyFilter(button.dataset.category);
    });
    button.addEventListener('pointerleave', (event) => {
      if (!selected && event.pointerType === 'mouse') applyFilter(null);
    });
  });

  cards.forEach((card, index) => {
    const media = card.querySelector('.exploration-media');
    let drag = null;
    let moved = false;
    let offsetX = 0;
    let offsetY = 0;
    let angle = explorations[index].rotate;

    function update() {
      card.style.setProperty('--drag-x', `${offsetX}px`);
      card.style.setProperty('--drag-y', `${offsetY}px`);
      card.style.setProperty('--drag-rotate', `${angle}deg`);
    }

    card.addEventListener('pointerdown', (event) => {
      moved = false;
      if (mobileQuery.matches || event.button !== 0 || selected) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: offsetX, startY: offsetY };
      card.style.zIndex = `${++topZ}`;
    });
    window.addEventListener('pointermove', (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!moved) {
        if (Math.hypot(dx, dy) < 6) return;
        moved = true;
        card.setPointerCapture(event.pointerId);
        card.classList.add('held');
      }
      offsetX = drag.startX + dx;
      offsetY = drag.startY + dy;
      angle = Math.max(-10, Math.min(10, explorations[index].rotate + dx * 0.025));
      update();
    });
    const release = (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      drag = null;
      card.classList.remove('held');
      if (card.hasPointerCapture(event.pointerId)) card.releasePointerCapture(event.pointerId);
      if (event.type === 'pointercancel') moved = false;
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    card.addEventListener('lostpointercapture', release);
    card.addEventListener('keydown', (event) => {
      const delta = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[event.key];
      if (!delta) return;
      event.preventDefault();
      offsetX += delta[0];
      offsetY += delta[1];
      update();
    });
    media.addEventListener('dragstart', (event) => event.preventDefault());
    card.addEventListener('click', (event) => {
      if (moved && event.detail !== 0) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
        return;
      }
      moved = false;
      openVisual(index);
    }, true);
  });

  window.addEventListener('resize', () => applyFilter(selected));
}

function setupDetails() {
  const dialog = document.querySelector('#detail-dialog');
  const title = dialog.querySelector('#detail-title');
  const meta = dialog.querySelector('#detail-meta');
  const content = dialog.querySelector('#detail-content');

  function showDialog() {
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('modal-open');
      requestAnimationFrame(() => dialog.classList.add('shown'));
    }
    dialog.querySelector('.detail-panel').scrollTop = 0;
  }

  function openProject(index) {
    const project = projects[index];
    if (!project) return;
    title.textContent = project.name;
    meta.textContent = project.date;
    content.innerHTML = project.detail;
    showDialog();
  }

  function openVisual(index) {
    const item = explorations[index];
    if (!item) return;
    const category = categories.find((c) => c.id === item.category);
    title.textContent = item.title;
    meta.textContent = `${item.project} · ${category ? category.label : ''}`;
    const metricsMarkup = item.metrics.map(([value, label]) => `<div class="detail-metric"><strong>${value}</strong><span>${label}</span></div>`).join('');
    const reportUrl = asset(
      item.project.startsWith('Olist')
        ? 'reports/olist/executive.html'
        : item.project.includes('武汉')
          ? 'reports/wuhan-housing/index.html'
          : 'reports/hechi-mining/index.html'
    );
    const coverUrl = asset(item.cover);
    content.innerHTML = `
      <figure class="visual-figure"><img src="${coverUrl}" alt="${item.title}"></figure>
      <p class="detail-lead">${item.summary}</p>
      <div class="detail-metrics">${metricsMarkup}</div>
      <div class="visual-actions">
        <a class="visual-btn" href="${reportUrl}" target="_blank" rel="noopener noreferrer">打开完整作品集报告 ↗</a>
        <button type="button" class="visual-btn secondary" data-jump-project="${item.projectIndex}">查看项目摘要 →</button>
        <a class="visual-btn secondary" href="${coverUrl}" target="_blank" rel="noopener noreferrer">高清原图 ↗</a>
      </div>`;
    const jumpButton = content.querySelector('[data-jump-project]');
    jumpButton?.addEventListener('click', () => openProject(Number(jumpButton.dataset.jumpProject)));
    showDialog();
  }

  function close() {
    if (!dialog.open) return;
    dialog.classList.remove('shown');
    const finish = () => {
      dialog.close();
      document.documentElement.classList.remove('modal-open');
    };
    reducedMotion.matches ? finish() : window.setTimeout(finish, 420);
  }

  document.querySelectorAll('[data-detail]').forEach((button) => button.addEventListener('click', () => openProject(Number(button.dataset.detail))));
  dialog.querySelector('.detail-close').addEventListener('click', close);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); close(); });

  return { openProject, openVisual };
}

function setupAbout() {
  const dialog = document.querySelector('#about-dialog');
  const panel = dialog.querySelector('.about-panel');
  const dragArea = dialog.querySelector('.about-drag');
  let drag = null;

  function open() {
    if (dialog.open) return;
    dialog.showModal();
    document.documentElement.classList.add('modal-open');
    requestAnimationFrame(() => dialog.classList.add('shown'));
  }
  function close() {
    if (!dialog.open) return;
    dialog.classList.remove('shown');
    panel.style.transform = '';
    dialog.style.backgroundColor = '';
    const finish = () => {
      dialog.close();
      document.documentElement.classList.remove('modal-open');
    };
    reducedMotion.matches ? finish() : window.setTimeout(finish, 500);
  }

  document.querySelectorAll('[data-open-about]').forEach((button) => button.addEventListener('click', open));
  dialog.querySelector('.about-close').addEventListener('click', close);
  dialog.addEventListener('click', (event) => { if (event.target === dialog) close(); });
  dialog.addEventListener('cancel', (event) => { event.preventDefault(); close(); });

  dragArea.addEventListener('pointerdown', (event) => {
    if (!mobileQuery.matches || event.button !== 0 || event.target.closest('button')) return;
    drag = { id: event.pointerId, y: event.clientY, offset: 0, lastY: event.clientY, lastT: event.timeStamp, velocity: 0 };
    dragArea.setPointerCapture(event.pointerId);
    panel.classList.add('dragging');
  });
  dragArea.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const raw = event.clientY - drag.y;
    drag.offset = raw >= 0 ? raw : -6 * Math.sqrt(-raw);
    drag.velocity = (event.clientY - drag.lastY) / Math.max(1, event.timeStamp - drag.lastT);
    drag.lastY = event.clientY;
    drag.lastT = event.timeStamp;
    panel.style.transform = `translateY(${drag.offset}px)`;
    dialog.style.backgroundColor = `rgb(0 0 0 / ${Math.max(0, 0.18 * (1 - Math.max(0, drag.offset) / panel.offsetHeight))})`;
  });
  const release = (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const shouldClose = drag.offset > panel.offsetHeight / 4 || (drag.offset > 0 && drag.velocity > 0.4);
    drag = null;
    panel.classList.remove('dragging');
    panel.style.transform = '';
    dialog.style.backgroundColor = '';
    if (shouldClose) close();
  };
  dragArea.addEventListener('pointerup', release);
  dragArea.addEventListener('pointercancel', release);
  dialog.querySelector('.about-close').addEventListener('pointerdown', (event) => event.stopPropagation());
}

function setupHeroWord() {
  const word = document.querySelector('.hero-word');
  if (!word) return;
  const fit = () => {
    if (mobileQuery.matches) return;
    const target = window.innerWidth * 0.94;
    word.style.fontSize = '100px';
    const measured = word.getBoundingClientRect().width;
    if (measured > 0) word.style.fontSize = `${(100 * target / measured).toFixed(2)}px`;
  };
  fit();
  document.fonts.ready.then(fit);
  window.addEventListener('resize', fit);
}

setupHeroWord();
setupBadge();
setupMobileLanyard();
setupProjects();
const { openVisual } = setupDetails();
setupExplorations(openVisual);
setupAbout();
