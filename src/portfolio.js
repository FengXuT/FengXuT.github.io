/* Personal portfolio content. Keep every public claim verifiable. */

import splashAnimation from "./assets/lottie/splashAnimation";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 1200
};

const illustration = {animated: true};

const greeting = {
  username: "Tianhao Wang",
  title: {
    en: "Hi, I'm Tianhao Wang",
    zh: "你好，我是王天昊"
  },
  subTitle: {
    en: "I'm a second-year Computer Science undergraduate at Fudan University. My interests lie in machine learning and deep learning for quantitative finance, and in combining natural language processing, agent frameworks, and financial research tools. I am currently studying automated factor mining under the guidance of Zenglin Xu and participating in project research.",
    zh: "我是复旦大学计算机科学与技术专业大二学生，关注机器学习与深度学习算法及其在量化金融中的应用，以及自然语言处理、Agent 框架与金融研究工具的结合。目前在徐增林老师指导下，围绕自动化因子挖掘开展学习与项目研究。"
  },
  resumeLink: "",
  displayGreeting: true
};

const socialMediaLinks = {
  github: "https://github.com/fengxut",
  linkedin: "",
  gmail: "",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  display: true
};

const skillsSection = {
  title: {en: "What I work with", zh: "技术与方向"},
  subTitle: {
    en: "Python and C/C++ for quantitative research, data analysis, and operator development.",
    zh: "使用 Python 与 C/C++ 开展量化研究、数据分析和算子开发。"
  },
  skills: [
    {
      en: "Developing custom operators with AscendC, including multicore partitioning and vectorized computation.",
      zh: "使用 AscendC 开发自定义算子，完成多核切分与向量化计算。"
    },
    {
      en: "Foundational knowledge of machine learning, deep learning, and agent frameworks.",
      zh: "掌握机器学习、深度学习与 Agent 框架的基本知识。"
    },
    {
      en: "Factor construction, portfolio backtesting, strategy reproduction, and robustness testing; familiar with basic stock and futures trading rules.",
      zh: "开展因子构建、组合回测、策略复现与稳健性检验，了解股票及期货市场的基本交易规则。"
    }
  ],
  softwareSkills: [
    {skillName: "Python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "C / C++", fontAwesomeClassname: "fas fa-code"},
    {skillName: "AscendC", fontAwesomeClassname: "fas fa-microchip"},
    {skillName: "PyTorch", fontAwesomeClassname: "fas fa-brain"},
    {skillName: "pandas", fontAwesomeClassname: ""},
    {skillName: "NumPy", fontAwesomeClassname: ""},
    {skillName: "MySQL", fontAwesomeClassname: ""},
    {skillName: "Git", fontAwesomeClassname: "fab fa-git-alt"},
    {skillName: "Linux", fontAwesomeClassname: "fab fa-linux"}
  ],
  display: true
};

const educationInfo = {
  title: {en: "Education", zh: "教育经历"},
  display: true,
  schools: [
    {
      schoolName: {en: "Fudan University", zh: "复旦大学"},
      logo: require("./assets/images/FudanLogo.png"),
      subHeader: {
        en: "B.Eng. in Computer Science and Technology",
        zh: "计算机科学与技术 · 本科"
      },
      duration: {en: "Sep 2025 — Present", zh: "2025年9月 — 至今"},
      desc: {
        en: "Second-year undergraduate · GPA: 3.98 / 4.00 · Top 2% in the school (6 / 368).",
        zh: "大二在读 · GPA：3.98 / 4.00 · 全院前 2%（6 / 368）。"
      }
    }
  ]
};

const courseworkSection = {
  title: {en: "Core Coursework", zh: "专业课成绩"},
  subtitle: {
    en: "Selected foundational courses · All graded A",
    zh: "核心基础课程 · 成绩均为 A 等"
  },
  display: true,
  courses: [
    {
      name: {en: "Advanced Mathematics A I", zh: "高等数学 A（上）"},
      grade: "A"
    },
    {
      name: {en: "Advanced Mathematics A II", zh: "高等数学 A（下）"},
      grade: "A"
    },
    {
      name: {en: "General Physics B", zh: "普通物理 B"},
      grade: "A"
    },
    {
      name: {en: "Programming", zh: "程序设计"},
      grade: "A"
    },
    {
      name: {en: "Linear Algebra", zh: "线性代数"},
      grade: "A"
    },
    {
      name: {
        en: "Fundamentals of Computer Systems",
        zh: "计算机系统基础"
      },
      grade: "A"
    }
  ]
};

const projectsSection = {
  title: {en: "Selected Projects", zh: "代表项目"},
  subtitle: {
    en: "A focused selection of practical work with clear technical depth.",
    zh: "聚焦具有实用价值与明确技术深度的作品。"
  },
  display: true,
  projects: [
    {
      name: {
        en: "quant-reproduction: Factor Research & Strategy Reproduction",
        zh: "quant-reproduction：自主因子研究与量化复现"
      },
      period: {en: "2026", zh: "2026年"},
      description: {
        en: "Research into A-share factors and systematic trading strategies, covering factor construction, portfolio backtesting, and robustness testing.",
        zh: "围绕 A 股因子与系统化交易策略开展研究，覆盖因子构建、组合回测和稳健性检验。"
      },
      highlights: [
        {
          en: "Constructed a relative-volatility factor on A-share stress days. Across the 2023–2026 out-of-sample period, mean IC was 0.0604 and non-annualized ICIR was 0.452.",
          zh: "自主构建 A 股承压日相对波动因子；2023–2026 年样本外平均 IC 为 0.0604，未年化 ICIR 为 0.452。"
        },
        {
          en: "Built a Shanghai/Shenzhen main-board stock-selection model combining value, cash-flow quality, stress-day relative volatility, medium-term momentum, and low turnover with equal weights. Selected the top 20% of stocks and rotated capital daily across 20 tranches; out-of-sample annualized return after fees was 13.93%.",
          zh: "构建沪深主板多因子选股模型，等权合成价值、现金流质量、承压日相对波动、中期动量和低换手信号；选取得分前 20% 的股票，资金分 20 份逐日轮换，样本外策略扣费年化收益为 13.93%。"
        },
        {
          en: "Reproduced AlphaGen's PPO-based formulaic factor search on the CSI 300, including data processing, factor-pool training, and backtesting; compared IC, Rank IC, and trading performance across seven random seeds.",
          zh: "复现 AlphaGen 基于 PPO 的沪深 300 公式因子搜索，完成数据处理、因子组合训练与回测，比较七组随机种子的 IC、Rank IC 及交易表现。"
        },
        {
          en: "Reproduced Huatai Futures' post-decline stabilization strategy using individual-contract data for signals, execution, and fee accounting; compared four indices and tested 25 parameter combinations.",
          zh: "复现华泰期货大跌后企稳策略，基于逐合约数据实现信号生成、交易执行与费用核算，开展四指数对比及 25 组参数检验。"
        }
      ],
      tags: ["Python", "pandas", "NumPy", "PPO", "Backtesting"]
    },
    {
      name: {
        en: "Mathematical Modeling: Microgrid Energy Scheduling",
        zh: "全国大学生数学建模竞赛：微网购电与储能调度"
      },
      period: {en: "Sep 2026", zh: "2026年9月"},
      description: {
        en: "Primarily responsible for data processing, mathematical modeling, and Python programming for microgrid electricity purchasing and energy-storage scheduling.",
        zh: "主要负责数据处理、模型建立与 Python 编程，研究微网购电与储能调度。"
      },
      highlights: [
        {
          en: "Built quantile forecasting, rolling optimization, and two-stage scenario-planning models.",
          zh: "构建分位预测、滚动优化与两阶段情景规划模型。"
        },
        {
          en: "Simulated purchasing and storage strategies and evaluated costs. Used historical forecast errors to characterize supply-demand uncertainty and coordinate purchase adjustments with storage decisions across time periods.",
          zh: "完成购电与储能策略仿真及成本评估，结合历史预测误差刻画供需不确定性，协调购电调整与跨时段储能决策。"
        }
      ],
      tags: [
        "Python",
        "Quantile Forecasting",
        "Rolling Optimization",
        "Scenario Planning"
      ]
    },
    {
      name: {en: "CANN Operator Challenge", zh: "CANN 算子挑战赛"},
      period: {en: "Jun 2026", zh: "2026年6月"},
      description: {
        en: "Implemented Addcmul, Lerp, and ClipByValue custom operators for Ascend 910B with AscendC. The work covers host-side registration and tiling, AI Core kernels, multicore partitioning, vectorized computation, unaligned data transfers, and broadcasting paths.",
        zh: "面向 Ascend 910B，使用 AscendC 实现 Addcmul、Lerp 与 ClipByValue 三个自定义算子，覆盖 Host 侧算子注册与 Tiling、AI Core Kernel、多核切分、向量化计算、非对齐数据搬运及广播路径处理。"
      },
      tags: ["AscendC", "C++", "Ascend 910B", "Operator Development"],
      link: "https://cannjudge.cn/fdu-aiops/fdu-competition-2026",
      linkText: {en: "Competition page", zh: "比赛页面"},
      icon: "fas fa-microchip"
    },
    {
      name: {en: "ChatGPT Folders", zh: "ChatGPT Folders"},
      period: {en: "Jul 2026", zh: "2026年7月"},
      description: {
        en: "A Chrome and Edge Manifest V3 extension that adds locally synchronized folder management to ChatGPT conversations. It supports folder organization, bulk assignment of visible conversations, custom display names, and chrome.storage.sync persistence without reading message content or operating a backend.",
        zh: "一款面向 Chrome 与 Edge 的 Manifest V3 扩展，为 ChatGPT 对话增加本地同步的文件夹管理能力，支持文件夹整理、批量归类当前可见对话、自定义显示名称及 chrome.storage.sync 持久化；不读取聊天正文，也不依赖后端服务。"
      },
      tags: ["TypeScript", "Manifest V3", "Vite", "Chrome Extension"],
      link: "https://github.com/FengXuT/GPT-Folder",
      linkText: {en: "View on GitHub", zh: "查看 GitHub"},
      icon: "fas fa-folder-open"
    }
  ]
};

const achievementSection = {
  title: {en: "Awards", zh: "奖项荣誉"},
  subtitle: {
    en: "Competition results and technical practice",
    zh: "竞赛成果与技术实践"
  },
  achievementsCards: [
    {
      title: {
        en: "China Undergraduate Mathematical Contest in Modeling — Third Prize, Shanghai Division",
        zh: "全国大学生数学建模竞赛上海赛区三等奖"
      },
      subtitle: {
        en: "2026 · Undergraduate division · Shanghai Division",
        zh: "2026年 · 本科组 · 上海赛区"
      },
      footerLink: []
    },
    {
      title: {
        en: "17th Chinese Mathematics Competitions — First Prize",
        zh: "第十七届全国大学生数学竞赛（高教社杯）一等奖"
      },
      subtitle: {
        en: "Non-Mathematics Category A · Shanghai Division · 2025 · Chinese Mathematical Society",
        zh: "非数学 A 类 · 上海赛区 · 2025年 · 中国数学会"
      },
      icon: "fas fa-award",
      footerLink: []
    },
    {
      title: {
        en: "Fudan University CANN Competition — Excellence Award",
        zh: "复旦大学 CANN 校内自办赛优胜奖"
      },
      subtitle: {
        en: "2026 · Individual entry · Addcmul, Lerp, and ClipByValue operators",
        zh: "2026年 · 个人参赛 · Addcmul、Lerp 与 ClipByValue 算子"
      },
      icon: "fas fa-microchip",
      footerLink: [
        {
          name: {en: "Competition page", zh: "比赛页面"},
          url: "https://cannjudge.cn/fdu-aiops/fdu-competition-2026"
        }
      ]
    }
  ],
  display: true
};

const techStack = {
  viewSkillBars: false,
  experience: [],
  displayCodersrank: false
};
const workExperiences = {
  title: {en: "Research Experience", zh: "科研实践"},
  display: true,
  experience: [
    {
      role: {en: "Research Group Study", zh: "课题组学习"},
      date: {en: "Sep 2026 — Present", zh: "2026年9月 — 至今"},
      desc: {
        en: "Reading literature and studying automated factor mining under the guidance of Zenglin Xu, while participating in project research.",
        zh: "在徐增林老师指导下，围绕自动化因子挖掘方向开展文献阅读与学习，并参与项目研究。"
      }
    }
  ]
};
const openSource = {showGithubProfile: "false", display: true};
const bigProjects = {projects: [], display: false};
const blogSection = {blogs: [], displayMediumBlogs: "false", display: false};
const talkSection = {talks: [], display: false};
const podcastSection = {podcast: [], display: false};
const resumeSection = {display: false};
const contactInfo = {title: "", subtitle: "", number: "", email_address: ""};
const twitterDetails = {userName: "", display: false};
const isHireable = false;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  courseworkSection,
  projectsSection,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
