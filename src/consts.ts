export const SITE_TITLE = 'Zhenglizheng';
export const SITE_SUBTITLE = '工程笔记、工具实践与思考沉淀';
export const SITE_DESCRIPTION =
  'Zhenglizheng 的个人博客与数字花园——记录软件工程、自动化工具、系统架构与日常思考。';
export const SITE_AUTHOR = 'Zhenglizheng';
export const GITHUB_USERNAME = 'Zhonglizheng';
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
export const REPO_URL = `${GITHUB_URL}/${GITHUB_USERNAME}.github.io`;

export interface ProjectItem {
  name: string;
  tagline: string;
  description: string;
  url: string;
  tags: string[];
  year: string;
  status: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: 'ClaudeLink',
    tagline: 'Claude Code 跨平台网络环境自动配置工具',
    description:
      '面向 Windows 与 macOS 的终端网络环境自动化助手：按预设一键准备代理与 TUN 模式、处理 IPv6 与时区策略、执行连通性自检并启动会话，同时支持退出后无痕恢复原有系统设置。',
    url: 'https://github.com/Zhonglizheng/ClaudeLink',
    tags: ['Automation', 'Networking', 'CLI', 'Windows / macOS'],
    year: '2026',
    status: 'Open Source',
  },
  {
    name: 'iodraw-files',
    tagline: '系统架构图、流程图与可视化白板归档',
    description:
      '围绕流程图、思维导图、甘特图、在线白板与代码绘图的个人图示工作流仓库，用版本化方式沉淀架构设计与复杂系统的推演过程。',
    url: 'https://github.com/Zhonglizheng/iodraw-files',
    tags: ['Diagrams', 'Architecture', 'Mindmap', 'Workflow'],
    year: '2026',
    status: 'Archive',
  },
  {
    name: 'Zhonglizheng.github.io',
    tagline: '基于 Astro 与 GitHub Pages 的个人数字花园',
    description:
      '零运行时负担的静态个人博客：原生 Markdown 内容集合、明暗双色纸墨主题、全文检索与标签过滤、RSS 订阅以及 GitHub Actions 自动构建发布。',
    url: 'https://github.com/Zhonglizheng/Zhonglizheng.github.io',
    tags: ['Astro', 'Vanilla CSS', 'GitHub Pages', 'Markdown'],
    year: '2026',
    status: 'Live',
  },
];
