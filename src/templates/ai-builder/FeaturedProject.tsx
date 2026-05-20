import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { aiBuilderTokens } from './tokens';
import { SectionHeader } from './SectionHeader';
import { FONT_INTER, FONT_NOTO_SANS_SC } from './fonts';
import { MetricsRow, Metric } from './MetricsRow';
import { WorkflowDiagram, WorkflowStep } from './WorkflowDiagram';
import { TerminalCard } from './TerminalCard';
import { CheckBadgeIcon } from './icons';

const t = aiBuilderTokens;

export interface Highlight {
  title: string;
  description: string;
}

export interface FeaturedProjectProps {
  name: string;
  subtitle: string;
  link: string;
  description: string;
  workflowSteps: WorkflowStep[];
  terminalLogs: string[];
  metrics: Metric[];
  highlights: Highlight[];
  title?: string;
}

const styles = StyleSheet.create({
  container: {
    marginBottom: t.spacing.section,
  },
  // 头部条：左侧标题 / 右侧 FEATURED PROJECT
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accentBar: {
    width: 3,
    height: 12,
    backgroundColor: t.color.primary,
    borderRadius: 2,
    marginRight: 6,
  },
  sectionTitle: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.base,
    color: t.color.textMain,
  },
  featuredLabel: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.xs,
    color: t.color.textLight,
    letterSpacing: 1,
  },
  // 左右双栏
  columns: {
    flexDirection: 'row',
    gap: 10,
  },
  leftCol: {
    flex: 2,
  },
  rightCol: {
    flex: 1,
  },
  projectName: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontWeight: 700,
    fontSize: t.fontSize.lg,
    color: t.color.textMain,
    marginBottom: 3,
  },
  projectLink: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.primary,
    marginBottom: 4,
  },
  description: {
    fontFamily: FONT_NOTO_SANS_SC,
    fontSize: t.fontSize.sm,
    color: t.color.textSecondary,
    lineHeight: 1.5,
    marginBottom: 8,
  },
  // 流程图框
  workflowBox: {
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.md,
    padding: 8,
  },
  workflowHeader: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.primary,
    marginBottom: 6,
  },
  // 指标整行
  metricsRow: {
    marginTop: 8,
  },
  // 亮点区
  highlightsSection: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: t.color.border,
    borderRadius: t.radius.md,
    backgroundColor: t.color.bgSoft,
    padding: 10,
  },
  highlightsHeader: {
    fontFamily: FONT_INTER,
    fontWeight: 700,
    fontSize: t.fontSize.sm,
    color: t.color.primary,
    marginBottom: 6,
  },
  highlightsGrid: {
    flexDirection: 'row',
    gap: 14,
  },
  highlightCol: {
    flex: 1,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  highlightIconWrap: {
    marginRight: 4,
    marginTop: 0.5,
  },
  highlightText: {
    fontFamily: FONT_INTER,
    fontSize: t.fontSize.xs,
    color: t.color.textSecondary,
    lineHeight: 1.5,
    flex: 1,
  },
  highlightTitle: {
    fontWeight: 700,
    color: t.color.textMain,
  },
});

export function FeaturedProject({
  name,
  link,
  description,
  workflowSteps,
  terminalLogs,
  metrics,
  highlights,
  title = 'Featured Project',
}: FeaturedProjectProps) {
  const mid = Math.ceil(highlights.length / 2);
  const highlightCols = [highlights.slice(0, mid), highlights.slice(mid)];

  return (
    <View style={styles.container}>
      {/* 头部条 */}
      <SectionHeader icon="project" title={title} rightLabel="FEATURED PROJECT" />

      {/* 双栏：左 项目信息+流程图 / 右 终端 */}
      <View style={styles.columns}>
        <View style={styles.leftCol}>
          <Text style={styles.projectName}>{name}</Text>
          <Text style={styles.projectLink}>{link}</Text>
          <Text style={styles.description}>{description}</Text>

          <View style={styles.workflowBox}>
            <Text style={styles.workflowHeader}>AI 软件交付流水线</Text>
            <WorkflowDiagram steps={workflowSteps} />
          </View>
        </View>

        <View style={styles.rightCol}>
          <TerminalCard lines={terminalLogs} />
        </View>
      </View>

      {/* 指标整行 */}
      <View style={styles.metricsRow}>
        <MetricsRow metrics={metrics} />
      </View>

      {/* 亮点区 — 双栏 */}
      <View style={styles.highlightsSection}>
        <Text style={styles.highlightsHeader}>核心能力亮点</Text>
        <View style={styles.highlightsGrid}>
          {highlightCols.map((col, ci) => (
            <View key={ci} style={styles.highlightCol}>
              {col.map((item, index) => (
                <View key={index} style={styles.highlightItem}>
                  <View style={styles.highlightIconWrap}>
                    <CheckBadgeIcon size={10} color={t.color.primary} />
                  </View>
                  <Text style={styles.highlightText}>
                    <Text style={styles.highlightTitle}>{item.title}：</Text>
                    {item.description}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
