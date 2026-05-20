/**
 * ai-builder 模板的可编辑标题文本类型。
 * 实际文本来自 resume/ai-builder.json 的 `labels` 字段。
 */
export interface AiBuilderLabels {
  /** 页眉右侧文档标题 */
  documentTitle: string;
  /** 核心能力 section 标题 */
  coreCapabilities: string;
  /** 核心能力 — AI 工程分组标题 */
  aiEngineering: string;
  /** 核心能力 — 工程栈分组标题 */
  engineeringStack: string;
  /** 核心项目 section 标题 */
  featuredProject: string;
  /** 实验项目 section 标题 */
  selectedExperiments: string;
  /** 工程理念 section 标题 */
  engineeringPhilosophy: string;
  /** 职业演进 section 标题 */
  careerEvolution: string;
  /** 工程能力 section 标题 */
  engineeringStrengths: string;
  /** 系统影响 section 标题 */
  systemImpact: string;
  /** 工程方法论 section 标题 */
  engineeringMethodology: string;
  /** 教育 section 标题 */
  education: string;
  /** 页脚标语 */
  footer: string;
}
