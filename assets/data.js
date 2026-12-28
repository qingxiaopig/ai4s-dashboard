/* 数据快照（双源）
 * A. AtomGit openJiuwen/agent-solution · pub-ai4s · 分支增量（merge-base 12735f553..HEAD）
 *    由 analysis-agent/branch_scope_generic.py 产出结果整理。
 * B. 算力作战体验和验证Lab · 工具清单 v6（18 个 CodeHub 仓库）
 *    来自 算力作战体验和验证Lab_工具清单_v6.xlsx、卡片清单与代码统计.xlsx、作者代码贡献统计.xlsx。
 * 两套口径统计对象不同，不可相加；禁止手工新增未统计的数据。
 */
window.AI4S_DATA = {
  meta: {
    repo: "openJiuwen/agent-solution",
    branch: "pub-ai4s",
    head: "e219ed713",
    base: "12735f553",
    syncAt: "2026-12-28 10:00 +08:00",
    range: "2026-10-20 ~ 2026-12-25",
    days: 67
  },

  totals: {
    commits: 29,
    contentCommits: 18,
    mergeCommits: 11,
    files: 1488,
    add: 313846,
    del: 0,
    net: 313846,
    cumAdd: 313866,
    cumDel: 20,
    binary: 24
  },

  /* 按内容提交逐日聚合；合并提交不计入文件与行数 */
  daily: [
    { date: "10-20", key: "2026-10-20", commits: 4, files: 19, lines: 7007, skills: 1 },
    { date: "10-21", key: "2026-10-21", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-22", key: "2026-10-22", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-23", key: "2026-10-23", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-24", key: "2026-10-24", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-25", key: "2026-10-25", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-26", key: "2026-10-26", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-27", key: "2026-10-27", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-28", key: "2026-10-28", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-29", key: "2026-10-29", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "10-30", key: "2026-10-30", commits: 1, files: 30, lines: 3440, skills: 2 },
    { date: "12-15", key: "2026-12-15", commits: 1, files: 341, lines: 84267, skills: 0 },
    { date: "12-16", key: "2026-12-16", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "12-17", key: "2026-12-17", commits: 1, files: 463, lines: 77502, skills: 1 },
    { date: "12-18", key: "2026-12-18", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "12-19", key: "2026-12-19", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "12-20", key: "2026-12-20", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "12-21", key: "2026-12-21", commits: 1, files: 39, lines: 5352, skills: 0 },
    { date: "12-22", key: "2026-12-22", commits: 5, files: 392, lines: 80159, skills: 5 },
    { date: "12-23", key: "2026-12-23", commits: 3, files: 143, lines: 25336, skills: 1 },
    { date: "12-24", key: "2026-12-24", commits: 0, files: 0, lines: 0, skills: 0 },
    { date: "12-25", key: "2026-12-25", commits: 2, files: 58, lines: 5827, skills: 0 }
  ],

  commits: [
    {
      hash: "43be9fb3c", author: "ww0205", date: "2026-10-20 16:53",
      msg: "feat(AI-CHEM): 新增 debateclaw-mcp-ws 辩论与假说生成技能",
      files: 16, add: 6958, del: 0, net: 6958, type: "内容", domain: "AI-CHEM"
    },
    {
      hash: "733a61605", author: "ww0205", date: "2026-10-20 17:00",
      msg: "docs(AI-CHEM): 新增业务域 README，介绍科研五步法资产规划",
      files: 1, add: 44, del: 0, net: 44, type: "内容", domain: "AI-CHEM"
    },
    {
      hash: "cb45d15cd", author: "ww0205", date: "2026-10-20 17:02",
      msg: "docs(AI-CHEM): 修正科研五步法第四/五阶段名称",
      files: 1, add: 3, del: 3, net: 0, type: "内容", domain: "AI-CHEM"
    },
    {
      hash: "939b0f8c9", author: "ww0205", date: "2026-10-20 17:03",
      msg: "docs(AI-CHEM): 修正科研五步法第一阶段名称为知识与数据获取",
      files: 1, add: 2, del: 2, net: 0, type: "内容", domain: "AI-CHEM"
    },
    {
      hash: "cf6309dcb", author: "lbchw", date: "2026-10-21 10:26",
      msg: "!854 merge pub-ai4s into pub-ai4s",
      files: 17, add: 7002, del: 0, net: 0, type: "合并", domain: "AI-CHEM"
    },
    {
      hash: "6f4ad1783", author: "gcw_8EkgHHri", date: "2026-10-30 18:33",
      msg: "feat(ai-bio): 新增生物学业务域（bio-graphrag 服务 + 2 个抗体技能）",
      files: 30, add: 3440, del: 0, net: 3440, type: "内容", domain: "ai-bio"
    },
    {
      hash: "21afec910", author: "lbchw", date: "2026-10-30 18:38",
      msg: "!995 merge pub-ai4s into pub-ai4s",
      files: 30, add: 3440, del: 0, net: 0, type: "合并", domain: "ai-bio"
    },
    {
      hash: "4af16b415", author: "y00907261", date: "2026-12-15 14:59",
      msg: "feat(knowledge): 新增知识与数据接入业务域",
      files: 341, add: 84267, del: 0, net: 84267, type: "内容", domain: "knowledge"
    },
    {
      hash: "e4b041ba3", author: "lbchw", date: "2026-12-21 10:00",
      msg: "!1767 merge pub-ai4s into pub-ai4s",
      files: 341, add: 84267, del: 0, net: 0, type: "合并", domain: "knowledge"
    },
    {
      hash: "3465df272", author: "guanwenting", date: "2026-12-17 10:05",
      msg: "feat: add data processing and multi-stage results framework",
      files: 463, add: 77502, del: 0, net: 77502, type: "内容", domain: "data-frame"
    },
    {
      hash: "177b4ccbf", author: "starwinner", date: "2026-12-21 15:11",
      msg: "add ai-agri 农业育种领域",
      files: 39, add: 5352, del: 0, net: 5352, type: "内容", domain: "ai-agri"
    },
    {
      hash: "50f99f58f", author: "gcw_8EkgHHri", date: "2026-12-21 16:36",
      msg: "!1899 merge pub-ai4s into pub-ai4s",
      files: 39, add: 5352, del: 0, net: 0, type: "合并", domain: "ai-agri"
    },
    {
      hash: "f7735696a", author: "guanwenting", date: "2026-12-22 09:05",
      msg: "!1816 merge pub-ai4s into pub-ai4s",
      files: 463, add: 77502, del: 0, net: 0, type: "合并", domain: "data-frame"
    },
    {
      hash: "7a669074e", author: "starwinner", date: "2026-12-22 09:22",
      msg: "添加skills（水稻文献绘图、品种图谱、蛋白互作、蛋白折叠）",
      files: 99, add: 14044, del: 13, net: 14031, type: "内容", domain: "ai-agri"
    },
    {
      hash: "3591082a9", author: "maoming", date: "2026-12-22 17:17",
      msg: "feat(ai-chem): 新增 LabDesignBench 实验方案测评与 Agent 执行轨迹评分",
      files: 54, add: 19291, del: 0, net: 19291, type: "内容", domain: "tools"
    },
    {
      hash: "faa00a368", author: "maoming", date: "2026-12-22 17:17",
      msg: "feat(ai-chem): 新增 LabBridgeFlow 实验室工作流编译与全分支仿真框架",
      files: 152, add: 43997, del: 0, net: 43997, type: "内容", domain: "tools"
    },
    {
      hash: "e963999d8", author: "maoming", date: "2026-12-22 17:17",
      msg: "feat(ai-chem): 新增 KGCheck 知识图谱证据核验与矛盾诊断工具",
      files: 87, add: 33022, del: 0, net: 33022, type: "内容", domain: "tools"
    },
    {
      hash: "c9afab677", author: "gcw_8EkgHHri", date: "2026-12-22 18:14",
      msg: "!1911 merge pub-ai4s into pub-ai4s",
      files: 99, add: 14044, del: 13, net: 0, type: "合并", domain: "ai-agri"
    },
    {
      hash: "35204e6d0", author: "guanwenting", date: "2026-12-23 09:06",
      msg: "!1933 merge pub-ai4s into pub-ai4s",
      files: 293, add: 96310, del: 0, net: 0, type: "合并", domain: "data-frame"
    },
    {
      hash: "f62c4b248", author: "xiaoqingzhu", date: "2026-12-23 09:33",
      msg: "feat: add SevenNet Ascend sciaccel delivery（材料计算昇腾交付包）",
      files: 67, add: 10571, del: 0, net: 10571, type: "内容", domain: "sciaccel"
    },
    {
      hash: "85e468a2b", author: "xiaoqingzhu", date: "2026-12-23 09:45",
      msg: "docs: add sciaccel environment and publication links",
      files: 1, add: 47, del: 0, net: 47, type: "内容", domain: "sciaccel"
    },
    {
      hash: "1f6f85404", author: "maoming", date: "2026-12-23 11:17",
      msg: "feat(ai-chem): 新增四个可独立使用的 LabDesignTrain 训练工具",
      files: 84, add: 9497, del: 0, net: 9497, type: "内容", domain: "tools"
    },
    {
      hash: "b4cad7f6d", author: "guanwenting", date: "2026-12-23 11:30",
      msg: "!1961 merge pub-ai4s into pub-ai4s",
      files: 84, add: 9497, del: 0, net: 0, type: "合并", domain: "tools"
    },
    {
      hash: "708a6ac99", author: "guanwenting", date: "2026-12-23 15:16",
      msg: "!1953 merge feat/sciaccel-sevennet-ascend into pub-ai4s",
      files: 67, add: 10618, del: 0, net: 0, type: "合并", domain: "sciaccel"
    },
    {
      hash: "d02970942", author: "xiaoqingzhu", date: "2026-12-25 15:05",
      msg: "refactor(sciaccel): move all contents into sciaccel/sevennet subdirectory",
      files: 65, add: 0, del: 0, net: 0, type: "内容", domain: "sciaccel"
    },
    {
      hash: "b8a8db9a9", author: "xiaoqingzhu", date: "2026-12-25 15:14",
      msg: "docs(sciaccel): 更新目录移动后 README 与技术博客中的克隆进入路径",
      files: 2, add: 2, del: 2, net: 0, type: "内容", domain: "sciaccel"
    },
    {
      hash: "2b59bced8", author: "guanwenting", date: "2026-12-25 15:44",
      msg: "!2047 merge feat/sciaccel-sevennet-subdir into pub-ai4s",
      files: 65, add: 2, del: 2, net: 0, type: "合并", domain: "sciaccel"
    },
    {
      hash: "f03c63f67", author: "xiaoqingzhu", date: "2026-12-25 16:25",
      msg: "feat(sciaccel): add MACE-MP-0 / MACE-MPA-0 Ascend diatomics practice",
      files: 58, add: 5827, del: 0, net: 5827, type: "内容", domain: "sciaccel"
    },
    {
      hash: "e219ed713", author: "guanwenting", date: "2026-12-25 17:05",
      msg: "!1972 merge feat/sciaccel-mace-best-practices into pub-ai4s",
      files: 58, add: 5827, del: 0, net: 0, type: "合并", domain: "sciaccel"
    }
  ],

  authors: [
    {
      name: "maoming", email: "maoming.maoming@huawei.com",
      commits: 4, merges: 0, add: 105807, del: 0, net: 105807, files: 377,
      first: "2026-12-22 17:17", last: "2026-12-23 11:17",
      mergeOnly: false, domain: "tools（实验流程三件套）"
    },
    {
      name: "y00907261", email: "daniel.yangxin@huawei.com",
      commits: 1, merges: 0, add: 84267, del: 0, net: 84267, files: 341,
      first: "2026-12-15 14:59", last: "2026-12-15 14:59",
      mergeOnly: false, domain: "knowledge（知识与数据接入）"
    },
    {
      name: "guanwenting", email: "guanwenting@huawei.com",
      commits: 1, merges: 6, add: 77502, del: 0, net: 77502, files: 463,
      first: "2026-12-17 10:05", last: "2026-12-25 17:05",
      mergeOnly: false, domain: "data-frame（多阶段反馈）"
    },
    {
      name: "starwinner", email: "starwinner@yeah.net",
      commits: 2, merges: 0, add: 19396, del: 13, net: 19383, files: 137,
      first: "2026-12-21 15:11", last: "2026-12-22 09:22",
      mergeOnly: false, domain: "ai-agri（农业育种）"
    },
    {
      name: "xiaoqingzhu", email: "qingxiaopig@163.com",
      commits: 5, merges: 0, add: 16447, del: 2, net: 16445, files: 192,
      first: "2026-12-23 09:33", last: "2026-12-25 16:25",
      mergeOnly: false, domain: "sciaccel（材料计算昇腾）"
    },
    {
      name: "ww0205", email: "zhengjiwang@huawei.com",
      commits: 4, merges: 0, add: 7007, del: 5, net: 7002, files: 17,
      first: "2026-10-20 16:53", last: "2026-10-20 17:03",
      mergeOnly: false, domain: "AI-CHEM（化学假说生成）"
    },
    {
      name: "gcw_8EkgHHri", email: "larmelave@sina.com",
      commits: 1, merges: 0, add: 3440, del: 0, net: 3440, files: 30,
      first: "2026-10-30 18:33", last: "2026-10-30 18:33",
      mergeOnly: false, domain: "ai-bio（生命科学）"
    },
    {
      name: "lbchw", email: "xjtlbc@163.com",
      commits: 0, merges: 3, add: 0, del: 0, net: 0, files: 0,
      first: "2026-10-21 10:26", last: "2026-12-21 10:00",
      mergeOnly: true, domain: "合并"
    },
    {
      name: "gcw_8EkgHHri（hisilicon）", email: "zhangjunyu8@hisilicon.com",
      commits: 0, merges: 2, add: 0, del: 0, net: 0, files: 0,
      first: "2026-12-21 16:36", last: "2026-12-22 18:14",
      mergeOnly: true, domain: "合并"
    }
  ],

  skills: [
    {
      name: "riceatlas-plotting", domain: "ai-agri",
      path: "ai-agri/skills/riceatlas-plotting",
      files: 86, lines: 10922,
      py: 9197, md: 1339, config: 78, html: 0, other: 308,
      desc: "水稻文献绘图与品种图谱 Skill"
    },
    {
      name: "debateclaw-mcp-ws", domain: "AI-CHEM",
      path: "AI-CHEM/skills/debateclaw-mcp-ws",
      files: 16, lines: 6958,
      py: 5405, md: 1060, config: 172, html: 321, other: 0,
      desc: "化学辩论与假说生成 Skill，含 MCP WebSocket 服务、脚本与前端资源"
    },
    {
      name: "torchfold-prediction", domain: "ai-agri",
      path: "ai-agri/skills/torchfold-prediction",
      files: 8, lines: 1712,
      py: 678, md: 559, config: 0, html: 401, other: 74,
      desc: "蛋白折叠推理 Skill"
    },
    {
      name: "poppin-rice-ppi", domain: "ai-agri",
      path: "ai-agri/skills/poppin-rice-ppi",
      files: 4, lines: 1348,
      py: 968, md: 380, config: 0, html: 0, other: 0,
      desc: "水稻蛋白质互作预测 Skill"
    },
    {
      name: "pdb-gp-np-epitope", domain: "ai-bio",
      path: "ai-bio/skills/pdb-gp-np-epitope",
      files: 4, lines: 831,
      py: 710, md: 121, config: 0, html: 0, other: 0,
      desc: "PDB 糖蛋白 / 纳米颗粒表位分析 Skill"
    },
    {
      name: "datapf-with-pizeo-demo", domain: "data-frame",
      path: "data_processing_feedback_frame/skills/datapf-with-pizeo-demo",
      files: 2, lines: 297,
      py: 0, md: 297, config: 0, html: 0, other: 0,
      desc: "数据处理 Demo（文档）"
    },
    {
      name: "multi-stage-results-board", domain: "data-frame",
      path: "data_processing_feedback_frame/skills/multi-stage-results-board",
      files: 2, lines: 283,
      py: 0, md: 283, config: 0, html: 0, other: 0,
      desc: "多阶段结果看板（文档）"
    },
    {
      name: "antigen-x-nanobody-structure", domain: "ai-bio",
      path: "ai-bio/skills/antigen-x-nanobody-structure",
      files: 1, lines: 113,
      py: 0, md: 113, config: 0, html: 0, other: 0,
      desc: "抗原 × 纳米抗体结构说明 Skill（纯文档）"
    }
  ],

  categories: [
    { name: "实验流程自动化（tools 三件套）", files: 377, lines: 105807, pct: 33.7, color: "#1f6f5b" },
    { name: "知识与数据接入", files: 341, lines: 84267, pct: 26.8, color: "#3d9a7c" },
    { name: "多阶段反馈框架", files: 461, lines: 77494, pct: 24.7, color: "#c47b2b" },
    { name: "农业育种（ai-agri）", files: 137, lines: 19383, pct: 6.2, color: "#d9b47a" },
    { name: "材料计算（sciaccel 含昇腾）", files: 123, lines: 16441, pct: 5.2, color: "#7fa8c9" },
    { name: "化学（AI-CHEM）", files: 17, lines: 7002, pct: 2.2, color: "#a8b8ad" },
    { name: "生命科学（ai-bio）", files: 30, lines: 3440, pct: 1.1, color: "#b58eb5" }
  ],

  domains: [
    {
      name: "tools（实验流程自动化）", files: 377, lines: 105807, pct: 33.7, color: "#1f6f5b",
      children: [
        { name: "tools/LabBridgeFlow 实验室工作流编译", files: 152, lines: 43997 },
        { name: "tools/KGCheck 知识图谱证据核验", files: 87, lines: 33022 },
        { name: "tools/LabDesignBench 实验方案测评", files: 54, lines: 19291 },
        { name: "tools/LabDesignTrain 训练工具", files: 84, lines: 9497 }
      ]
    },
    {
      name: "knowledge_and_data_ingestion（知识接入）", files: 341, lines: 84267, pct: 26.8, color: "#3d9a7c",
      children: [
        { name: "knowledge/services 统一接入服务", files: 340, lines: 84237 },
        { name: "knowledge/README.md", files: 1, lines: 30 }
      ]
    },
    {
      name: "data_processing_feedback_frame（多阶段反馈）", files: 461, lines: 77494, pct: 24.7, color: "#c47b2b",
      children: [
        { name: "datapf-with-pizeo-demo 数据处理 Demo", files: 338, lines: 62295 },
        { name: "multi-stage-results-board 多阶段结果看板", files: 117, lines: 14577 },
        { name: "skills 小工具", files: 4, lines: 580 },
        { name: "README / .gitignore", files: 2, lines: 42 }
      ]
    },
    {
      name: "ai-agri（农业育种）", files: 137, lines: 19383, pct: 6.2, color: "#d9b47a",
      children: [
        { name: "skills（水稻绘图/蛋白预测 4 个）", files: 98, lines: 13982 },
        { name: "riceatlas-research-team 研究团队", files: 38, lines: 5304 },
        { name: "README.md", files: 1, lines: 97 }
      ]
    },
    {
      name: "sciaccel（材料计算 / 昇腾）", files: 123, lines: 16441, pct: 5.2, color: "#7fa8c9",
      children: [
        { name: "sevennet 材料网络（昇腾交付包）", files: 65, lines: 10614 },
        { name: "mace-ascend-diatomics MACE-MP-0 实践", files: 58, lines: 5827 }
      ]
    },
    {
      name: "AI-CHEM（化学假说生成）", files: 17, lines: 7002, pct: 2.2, color: "#a8b8ad",
      children: [
        { name: "skills/debateclaw-mcp-ws", files: 16, lines: 6958 },
        { name: "README.md（科研五步法）", files: 1, lines: 44 }
      ]
    },
    {
      name: "ai-bio（生命科学）", files: 30, lines: 3440, pct: 1.1, color: "#b58eb5",
      children: [
        { name: "services/bio-graphrag", files: 24, lines: 2446 },
        { name: "skills（抗体/抗原 2 个）", files: 5, lines: 944 },
        { name: "README.md", files: 1, lines: 50 }
      ]
    }
  ],

  /* 8 个新增 skill 的文件类型行数，合计 22,464 行 */
  skillTypes: [
    { name: "Python .py", lines: 16958 },
    { name: "文档 .md", lines: 4172 },
    { name: "HTML .html", lines: 722 },
    { name: "Skill 配置", lines: 250 },
    { name: "其他资源", lines: 382 }
  ],

  /* 非 skill 文件，合计 1,365 个文件 / 291,382 行 */
  fileTypes: [
    { name: "Python / 服务代码", files: 1020, lines: 245000 },
    { name: "前端 / 静态资源", files: 180, lines: 30000 },
    { name: "二进制模型资产", files: 24, lines: 0 },
    { name: "文档 .md", files: 80, lines: 5000 },
    { name: "配置 / 脚本 / 许可证", files: 61, lines: 11382 }
  ],

  /* ===== B. 算力作战体验和验证Lab · 工具清单 v6 ===== */
  lab: {
    meta: {
      title: "算力作战体验和验证Lab",
      category: "公共事业",
      version: "v6",
      asOf: "2026-11-12",
      range: "2026-02-04 ~ 2026-10-25",
      cardBase: "https://console.his.huawei.com/discoverypc/app#/preview?fieldId=5320&subtypeId=928859&id=",
      cardSuffix: "&WETITLE=算力作战体验和验证Lab&appId=131737878466280",
      repoBase: "https://codehub-g.huawei.com/ComputingPlatformAdvanceTeam/CPXLab/",
      sources: [
        "算力作战体验和验证Lab_工具清单_v6.xlsx",
        "卡片清单与代码统计.xlsx",
        "作者代码贡献统计.xlsx"
      ],
      contact: "陈义伟 00474392 · 算力平台先遣队 参谋部 · 战略支援部",
      locNote: "代码量为源码文件行数(LOC)；Agent 为 agents/ 目录下定义文件数；Skills 为 SKILL.md 数量（去除 .claude/.trae 镜像）；MCP 为 mcp 相关文件数；Tools 为 tools/ 目录文件数；Builder 为 builder 相关文件数。",
      gitNote: "仓库历史多为初始化提交，同一人存在多种提交名；Git 提交表已按邮箱归一化，提交行数不宜直接当作原创工作量。"
    },

    totals: {
      tools: 18, repos: 18, loc: 219665,
      agents: 13, skills: 127, mcp: 2, toolsCount: 1, builders: 1,
      likes: 77, views: 991,
      authors: 8,
      gitAuthors: 3, gitCommits: 51,
      gitAdd: 1476686, gitDel: 13, gitNet: 1476673,
      gitCodeAdd: 207840, gitCodeDel: 7,
      firstUpdate: "2026-02-04", lastUpdate: "2026-10-25"
    },

    /* 主题按工具卡片名称归并；LOC 合计 219,665 */
    themes: [
      { name: "AI4S 自动实验", tools: 9, loc: 125783, pct: 57.3, color: "#1f6f5b" },
      { name: "文旅 / AI 伴游", tools: 6, loc: 52848, pct: 24.1, color: "#c47b2b" },
      { name: "模型适配 AscendBridge", tools: 1, loc: 39413, pct: 17.9, color: "#3d9a7c" },
      { name: "多模态模型验证", tools: 2, loc: 1621, pct: 0.7, color: "#7fa8c9" }
    ],

    tools: [
      {
        card: "86", name: "AI数智化自动实验-数据处理及反馈Agent",
        author: "关文婷", empNo: "00579872", updated: "2026-10-25",
        likes: 1, views: 13, loc: 10220, agents: 0, skills: 6, mcp: 0, tools: 1, builders: 0,
        theme: "AI4S 自动实验",
        repo: "ai-digital-intelligent-automated-experiment-data-processing-and-feedback-agent",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22612188",
        desc: "科研五步法包括：文献分析、假说生成、理论计算、实验方案设计与执行、数据处理及反馈。本版将假说生成（调用文献知识图谱）、理论计算（CSP，基于mace-off模型）、数据分析与反馈（CSP场景）进行自主闭环，并多轮迭代。"
      },
      {
        card: "84", name: "AI数智化自动实验-L4科学假说生成系统",
        author: "郑寄望", empNo: "00614212", updated: "2026-10-19",
        likes: 2, views: 11, loc: 48767, agents: 0, skills: 2, mcp: 2, tools: 0, builders: 0,
        theme: "AI4S 自动实验",
        repo: "ai-digital-intelligent-automated-experiment-l4-scientific-hypothesis-generation-system",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22593896",
        desc: "面向材料化学、能源、催化等计算可验证领域，提供从科学问题到带证据链假说的自动化生成能力。采用「冷启动假说生成器 + 计算驱动修正器」双角色架构，产出带证据链的科研级假说和发现。"
      },
      {
        card: "85", name: "AI数智化自动实验-知识引擎",
        author: "杨鑫", empNo: "00907261", updated: "2026-10-19",
        likes: 2, views: 21, loc: 39084, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 1,
        theme: "AI4S 自动实验",
        repo: "ai-digital-intelligent-automated-experiment-knowledge-engine",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22596003",
        desc: "支撑下一代智能科研Agent的核心知识底座。通过持续吸收和理解科研文献、实验数据与领域知识，构建可计算、可推理、可演化的科研知识图谱，加速从知识发现到科学创新的全过程。"
      },
      {
        card: "83", name: "AI数智化自动实验-辩论与假说生成",
        author: "郑寄望", empNo: "00614212", updated: "2026-08-31",
        likes: 3, views: 29, loc: 5516, agents: 0, skills: 1, mcp: 0, tools: 0, builders: 0,
        theme: "AI4S 自动实验",
        repo: "ai-digital-intelligent-automated-experiment-debate-and-hypothesis-generation",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22492803",
        desc: "通过多模型并行辩论 + 联网搜索循证 + 协调者仲裁的框架，将分散、异构的领域知识汇聚为结构化的假说结论，为后续实验设计提供高质量的推理起点。"
      },
      {
        card: "82", name: "AI数智化自动实验-LabBridge-工作站Skill Creator工具",
        author: "郑寄望", empNo: "00614212", updated: "2026-08-17",
        likes: 4, views: 58, loc: 12217, agents: 5, skills: 25, mcp: 0, tools: 0, builders: 0,
        theme: "AI4S 自动实验",
        repo: "ai-digital-intelligent-automated-experiment-labbridge-workstation-skill-creator-tool",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22472429",
        desc: "面向化学实验工作站的智能适配框架，将工作站操作手册自动转换为可执行的自然语言及函数SKILL，支持实验方案设计、仿真验证和格式转换。"
      },
      {
        card: "72", name: "多模态生成大模型测试工作流",
        author: "许亮", empNo: "00616150", updated: "2026-07-07",
        likes: 3, views: 22, loc: 375, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "多模态模型验证",
        repo: "multimodal-generative-large-model-test-workflow",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22399699",
        desc: "基于OpenJiuwen平台的自动化评测工具，专为Vidu与Kling双模型横向对比而生。覆盖文生图、文生视频、图生视频、参考生视频、首尾帧生视频五大生成类型。"
      },
      {
        card: "64", name: "AI伴游Rokid眼镜",
        author: "樊曙", empNo: "00844458", updated: "2026-06-25",
        likes: 3, views: 39, loc: 2790, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "文旅 / AI 伴游",
        repo: "ai-travel-companion-rokid-glasses",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22378941",
        desc: "长安十二时辰Rokid眼镜AI伴游系统，通过MobileNetV3模型实时识别景点点位（准确率≥90%），支持语音问答，SSE流式输出边生成边播报。"
      },
      {
        card: "60", name: "文旅智数",
        author: "周维华", empNo: "00454601", updated: "2026-06-16",
        likes: 4, views: 25, loc: 1358, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "文旅 / AI 伴游",
        repo: "cultural-tourism-smart-data",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22360658",
        desc: "面向文旅行业的数据处理智能体，基于OpenJiuWen平台构建，聚焦OBS数据查询和视频筛选两大核心能力，通过自然语言交互完成文旅多模态数据的检索、筛选与处理。"
      },
      {
        card: "58", name: "多模态大模型验证平台",
        author: "周维华", empNo: "00454601", updated: "2026-06-11",
        likes: 5, views: 68, loc: 1246, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "多模态模型验证",
        repo: "multimodal-llm-validation-platform",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22349202",
        desc: "专注AI模型能力测试的工具，支持文本对话、图片理解、视频理解、语音合成四大核心功能，集成豆包、通义千问等多款主流大模型。"
      },
      {
        card: "56", name: "AI伴游小向导网页端",
        author: "樊曙", empNo: "00844458", updated: "2026-06-08",
        likes: 5, views: 54, loc: 46892, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "文旅 / AI 伴游",
        repo: "ai-travel-guide-web",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22342546",
        desc: "基于大模型与知识库的智能旅行伴游应用，支持文字聊天、语音提问、图片识别、视频分析四种交互方式，SSE流式输出即时响应。"
      },
      {
        card: "24", name: "模型自动适配工具AscendBridge2.0",
        author: "田昆阳", empNo: "00935552", updated: "2026-05-26",
        likes: 10, views: 173, loc: 39413, agents: 6, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "模型适配 AscendBridge",
        repo: "SLAI-AscendBridge2",
        blog: "https://codehub-g.huawei.com/ComputingPlatformAdvanceTeam/CPXLab/SLAI-AscendBridge2/files?ref=master",
        desc: "面向Hugging Face模型迁移至昇腾NPU的推理适配与性能优化工具，通过多智能体协同机制串联全流程。覆盖321个主流模型、142个发布方/组织、30+真实业务数据集。"
      },
      {
        card: "47", name: "AI数智化自动实验-实验方案设计与审核Agent",
        author: "毛明", empNo: "00561253", updated: "2026-05-20",
        likes: 5, views: 89, loc: 5658, agents: 2, skills: 41, mcp: 0, tools: 0, builders: 0,
        theme: "AI4S 自动实验",
        repo: "ai-smart-digital-auto-experiment-design-review-agent",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22293814",
        desc: "基于LLM和实验设备Skills自动设计和审核方案的多Agent系统，对实验需求校验和补充，自动进行方案审核、再修改和可执行workflow的格式转换。"
      },
      {
        card: "41", name: "AI数智化自动实验-文献分析Agent",
        author: "杨鑫", empNo: "00907261", updated: "2026-05-19",
        likes: 6, views: 65, loc: 506, agents: 0, skills: 1, mcp: 0, tools: 0, builders: 0,
        theme: "AI4S 自动实验",
        repo: "ai-smart-digital-auto-experiment-literature-analysis-agent",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22293543",
        desc: "对接Web of Science、PubMed、arXiv等全球学术数据库，基于研究主题自动执行多维度文献检索与智能分类，提取摘要与核心观点。"
      },
      {
        card: "43", name: "AI数智化自动实验-计算模拟",
        author: "关文婷", empNo: "00579872", updated: "2026-05-19",
        likes: 5, views: 73, loc: 1702, agents: 0, skills: 3, mcp: 0, tools: 0, builders: 0,
        theme: "AI4S 自动实验",
        repo: "ai-smart-digital-auto-experiment-computational-simulation",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22293688",
        desc: "将深奥的HPC软件与AI4S工具链打造成智能体的专属技能包（Skills），用户提出科研设想后AI一站式智选Skills，让科研计算开箱即用。"
      },
      {
        card: "44", name: "AI数智化自动实验-机器实验方案生成",
        author: "郑寄望", empNo: "00614212", updated: "2026-05-19",
        likes: 7, views: 35, loc: 2113, agents: 0, skills: 48, mcp: 0, tools: 0, builders: 0,
        theme: "AI4S 自动实验",
        repo: "ai-smart-digital-auto-experiment-scheme-generation",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22300221",
        desc: "可用于自动化实验生成与执行的高质量SKILL资产，基于学校真实实验室物理环境下的工作站类型和能力边界，生成可执行的实验方案。"
      },
      {
        card: "1", name: "文旅非遗场景处理Agent",
        author: "周维华", empNo: "00454601", updated: "2026-02-04",
        likes: 4, views: 107, loc: 741, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "文旅 / AI 伴游",
        repo: "cultural-tourism-intangible-heritage-scene-agent",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22115373",
        desc: "专注非遗数据非结构化痛点，通过「数据预处理+LLM标注」闭环流程，自动完成OBS数据获取、视觉清洗、大模型中英文标注到资产归档的全链路工作。"
      },
      {
        card: "6", name: "文旅图像合成质检闭环助手",
        author: "周维华", empNo: "00454601", updated: "2026-02-04",
        likes: 4, views: 54, loc: 495, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "文旅 / AI 伴游",
        repo: "cultural-tourism-image-synthesis-qc-closed-loop-assistant",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22117270",
        desc: "面向文旅行业的智能化素材生产工具，通过“质检→智能扩写→生成→再质检”的闭环流程，实现从“按张制作”到“批量生产”的跨越。"
      },
      {
        card: "12", name: "文旅图像智能标注工作流",
        author: "许亮", empNo: "00616150", updated: "2026-02-04",
        likes: 4, views: 55, loc: 572, agents: 0, skills: 0, mcp: 0, tools: 0, builders: 0,
        theme: "文旅 / AI 伴游",
        repo: "cultural-tourism-image-intelligent-annotation-workflow",
        blog: "https://3ms.huawei.com/km/groups/3958270/blogs/details/22118531",
        desc: "高效数据工程工具，从OBS平台批量获取原始图片，自动规划标注轮数，持续调用大模型进行精准结构化标注，实现从原始数据到高质量训练集的闭环流转。"
      }
    ],

    /* 8 位工具署名作者；LOC 合计 219,665，与工具表一致 */
    authors: [
      {
        rank: 1, name: "郑寄望", empNo: "00614212", tools: 4, loc: 68613,
        agents: 5, skills: 76, mcp: 2, toolsCount: 0, builders: 0,
        toolNames: [
          "AI数智化自动实验-L4科学假说生成系统",
          "AI数智化自动实验-辩论与假说生成",
          "AI数智化自动实验-LabBridge-工作站Skill Creator工具",
          "AI数智化自动实验-机器实验方案生成"
        ]
      },
      {
        rank: 2, name: "樊曙", empNo: "00844458", tools: 2, loc: 49682,
        agents: 0, skills: 0, mcp: 0, toolsCount: 0, builders: 0,
        toolNames: ["AI伴游Rokid眼镜", "AI伴游小向导网页端"]
      },
      {
        rank: 3, name: "杨鑫", empNo: "00907261", tools: 2, loc: 39590,
        agents: 0, skills: 1, mcp: 0, toolsCount: 0, builders: 1,
        toolNames: ["AI数智化自动实验-知识引擎", "AI数智化自动实验-文献分析Agent"]
      },
      {
        rank: 4, name: "田昆阳", empNo: "00935552", tools: 1, loc: 39413,
        agents: 6, skills: 0, mcp: 0, toolsCount: 0, builders: 0,
        toolNames: ["模型自动适配工具AscendBridge2.0"]
      },
      {
        rank: 5, name: "关文婷", empNo: "00579872", tools: 2, loc: 11922,
        agents: 0, skills: 9, mcp: 0, toolsCount: 1, builders: 0,
        toolNames: ["AI数智化自动实验-数据处理及反馈Agent", "AI数智化自动实验-计算模拟"]
      },
      {
        rank: 6, name: "毛明", empNo: "00561253", tools: 1, loc: 5658,
        agents: 2, skills: 41, mcp: 0, toolsCount: 0, builders: 0,
        toolNames: ["AI数智化自动实验-实验方案设计与审核Agent"]
      },
      {
        rank: 7, name: "周维华", empNo: "00454601", tools: 4, loc: 3840,
        agents: 0, skills: 0, mcp: 0, toolsCount: 0, builders: 0,
        toolNames: ["文旅智数", "多模态大模型验证平台", "文旅非遗场景处理Agent", "文旅图像合成质检闭环助手"]
      },
      {
        rank: 8, name: "许亮", empNo: "00616150", tools: 2, loc: 947,
        agents: 0, skills: 0, mcp: 0, toolsCount: 0, builders: 0,
        toolNames: ["多模态生成大模型测试工作流", "文旅图像智能标注工作流"]
      }
    ],

    /* 3 位 Git 提交作者，按邮箱归一化 */
    gitAuthors: [
      {
        rank: 1, name: "陈义伟", email: "c00474392@huawei.com",
        alias: "chenyiwei@huawei.com",
        repos: 18, commits: 45, add: 1308742, del: 5, net: 1308737,
        codeAdd: 119653, codeDel: 0,
        repoList: [
          "SLAI-AscendBridge2", "ai-digital-intelligent-automated-experiment-data-processing-and-feedback-agent",
          "ai-digital-intelligent-automated-experiment-debate-and-hypothesis-generation",
          "ai-digital-intelligent-automated-experiment-knowledge-engine",
          "ai-digital-intelligent-automated-experiment-l4-scientific-hypothesis-generation-system",
          "ai-digital-intelligent-automated-experiment-labbridge-workstation-skill-creator-tool",
          "ai-smart-digital-auto-experiment-computational-simulation",
          "ai-smart-digital-auto-experiment-design-review-agent",
          "ai-smart-digital-auto-experiment-literature-analysis-agent",
          "ai-smart-digital-auto-experiment-scheme-generation", "ai-travel-companion-rokid-glasses",
          "ai-travel-guide-web", "cultural-tourism-image-intelligent-annotation-workflow",
          "cultural-tourism-image-synthesis-qc-closed-loop-assistant",
          "cultural-tourism-intangible-heritage-scene-agent", "cultural-tourism-smart-data",
          "multimodal-generative-large-model-test-workflow", "multimodal-llm-validation-platform"
        ]
      },
      {
        rank: 2, name: "Giwme", email: "3206425229@qq.com",
        alias: "",
        repos: 3, commits: 3, add: 167937, del: 1, net: 167936,
        codeAdd: 88180, codeDel: 0,
        repoList: ["SLAI-AscendBridge2", "ai-travel-companion-rokid-glasses", "ai-travel-guide-web"]
      },
      {
        rank: 3, name: "周维华", email: "zhouweihua3@huawei.com",
        alias: "",
        repos: 1, commits: 3, add: 7, del: 7, net: 0,
        codeAdd: 7, codeDel: 7,
        repoList: ["ai-travel-companion-rokid-glasses"]
      }
    ],

    /* 跨源对齐：AtomGit 分支增量 ↔ Lab 工具清单 */
    alignment: [
      {
        item: "郑寄望 / ww0205",
        branch: "ww0205 · zhengjiwang@huawei.com · 4 提交 / +7,007 −5 · 7,002 净增",
        lab: "郑寄望 · 00614212 · 4 工具 / 68,613 LOC",
        note: "邮箱拼音一致，按同一人对照；Lab 记工具署名，AtomGit 记提交身份"
      },
      {
        item: "毛明 / maoming",
        branch: "maoming · 4 提交 / +105,807 · tools 三件套",
        lab: "毛明 · 00561253 · 1 工具 / 5,658 LOC · 实验方案设计与审核",
        note: "Lab 为实验方案 Agent 卡片，AtomGit 沉淀为 tools/LabDesign* 三件套"
      },
      {
        item: "杨鑫 / y00907261",
        branch: "y00907261 · 1 提交 / +84,267 · knowledge_and_data_ingestion",
        lab: "杨鑫 · 00907261 · 2 工具 / 39,590 LOC · 知识引擎 + 文献分析",
        note: "Lab 卡片对应知识引擎与文献分析两个 Agent；AtomGit 沉淀为统一知识接入服务"
      },
      {
        item: "关文婷 / guanwenting",
        branch: "guanwenting · 1 内容提交 / +77,502 · 多阶段反馈框架",
        lab: "关文婷 · 00579872 · 2 工具 / 11,922 LOC · 数据反馈 + 计算模拟",
        note: "Lab 为数据反馈 Agent 与计算模拟两个卡片；AtomGit 沉淀为 datapf 框架"
      },
      {
        item: "辩论与假说生成",
        branch: "debateclaw-mcp-ws · 6,958 行（分支 diff）",
        lab: "辩论与假说生成 · 5,516 LOC（仓库源码）",
        note: "同一产品的不同快照，diff 与仓库 LOC 口径不同，不相加"
      },
      {
        item: "gcw_8EkgHHri / ai-bio",
        branch: "3,440 行 · 30 文件 · 2 个抗体技能",
        lab: "无对应工具卡片",
        note: "两个来源覆盖范围不同：AtomGit 有 ai-bio 增量，Lab 清单未收录"
      },
      {
        item: "xiaoqingzhu / sciaccel",
        branch: "xiaoqingzhu · 5 提交 / +16,445 · 材料计算昇腾交付包",
        lab: "无对应工具卡片",
        note: "昇腾交付为新增能力，Lab 清单 v6 未收录"
      }
    ]
  }
};
